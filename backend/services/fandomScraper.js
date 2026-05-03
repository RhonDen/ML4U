const axios = require('axios');
const cheerio = require('cheerio');
const pool = require('../db.js');

async function scrapeHeroesList() {
  try {
    console.log('Scraping MLBB heroes list...');
    const { data } = await axios.get('https://mobilelegends.fandom.com/wiki/List_of_heroes', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    const $ = cheerio.load(data);
    
    const heroes = [];
    // Parse hero table (inspect page structure)
    // Updated selector for actual Fandom table structure
    $('.mw-datatable tbody tr').each((i, row) => {
      const $row = $(row);
      const nameCell = $row.find('td a[title]').first();
      if (nameCell.length) {
        const name = nameCell.text().trim();
        if (name && name.length > 1 && !name.includes('Role') && !name.includes('Hero')) {
          const roleCell = $row.find('td').eq(1);
          const laneCell = $row.find('td').eq(2);
          heroes.push({
            name,
            url: 'https://mobilelegends.fandom.com/wiki/' + encodeURIComponent(name),
            role: roleCell.text().trim() || 'Fighter',
            lane: laneCell.text().trim() || 'EXP Lane',
            image: nameCell.find('img').attr('data-src') || nameCell.find('img').attr('src') || ''
          });
        }
      }
    });
    if (heroes.length < 50) {
      // Fallback: parse hero links from main content
      $('a[href*="/wiki/"]').each((i, a) => {
        const name = $(a).text().trim();
        if (name.length > 1 && !heroes.some(h => h.name === name)) {
          heroes.push({
            name,
            url: 'https://mobilelegends.fandom.com' + $(a).attr('href'),
            role: 'Fighter',
            lane: 'EXP Lane',
            image: ''
          });
        }
      });
    }
    console.log(`Scraped ${heroes.length} heroes`);
    return heroes;
  } catch (error) {
    console.error('Scrape list error:', error.message);
    return [];
  }
}

async function scrapeHeroDetails(heroUrl) {
  try {
    const { data } = await axios.get(heroUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    const $ = cheerio.load(data);
    
    const description = $('[data-source="description"]').first().text().trim() || 
      $('.infobox .description').first().text().trim().substring(0, 200);
    
    // Builds (from builds section or infobox)
    const builds = [];
    $('.builds-table, .recommended-builds tbody tr').each((i, tr) => {
      const $tr = $(tr);
      const items = [];
      $tr.find('img.item-icon').each((j, img) => {
        items.push($(img).attr('alt') || $(img).attr('title'));
      });
      if (items.length > 3) {
        builds.push({
          build_type: `Build ${i+1}`,
          items,
          emblem_talent: $tr.find('.emblem').text() || 'Custom Assassin',
          battle_spell: $tr.find('.spell').text() || 'Flicker',
          combo_text: 'Standard combo'
        });
      }
    });

    // Skins
    const skins = [];
    $('.skins-gallery img, .skin-list img').each((i, img) => {
      const skinName = $(img).attr('alt') || `Skin ${i+1}`;
      if (skinName !== 'Portrait') {
        skins.push({
          skin_name: skinName,
          image_url: $(img).attr('data-src') || $(img).attr('src'),
          rarity: 'Epic'
        });
      }
    });

    return {
      description: description.substring(0, 500) + '...',
      builds: builds.slice(0, 3),
      skins: skins.slice(0, 8)
    };
  } catch (error) {
    console.error(`Scrape details error for ${heroUrl}:`, error.message);
    return { description: '', builds: [], skins: [] };
  }
}

async function updateAllFromFandom() {
  const heroes = await scrapeHeroesList();
  let updated = 0;

  for (const hero of heroes) {
    try {
      // Upsert hero
      const [result] = await pool.query(`
        INSERT INTO heroes (name, role, lane, description, emblem_set)
        VALUES (?, ?, ?, '', 'Assassin')
        ON DUPLICATE KEY UPDATE role = VALUES(role), lane = VALUES(lane)
      `, [hero.name, hero.role, hero.lane]);
      
      const heroId = result.insertId || (await pool.query('SELECT id FROM heroes WHERE name = ?', [hero.name]))[0][0].id;

      // Details (throttle)
      const details = await scrapeHeroDetails(hero.url);
      
      // Upsert builds
      for (const build of details.builds) {
        await pool.query(`
          INSERT INTO hero_builds (hero_id, build_type, items, emblem_talent, battle_spell)
          VALUES (?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE items = VALUES(items)
        `, [heroId, build.build_type, JSON.stringify(build.items), build.emblem_talent, build.battle_spell]);
      }

      // Upsert skins
      for (const skin of details.skins) {
        await pool.query(`
          INSERT INTO hero_skins (hero_id, skin_name, image_url, rarity)
          VALUES (?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE image_url = VALUES(image_url)
        `, [heroId, skin.skin_name, skin.image_url, skin.rarity]);
      }

      updated++;
      console.log(`Updated ${hero.name}`);
      await new Promise(r => setTimeout(r, 2000)); // Rate limit
    } catch (error) {
      console.error(`Error updating ${hero.name}:`, error.message);
    }
  }

  console.log(`Fandom scrape complete: ${updated}/${heroes.length} heroes`);
  return { success: true, updated };
}

module.exports = { updateAllFromFandom, scrapeHeroesList };

