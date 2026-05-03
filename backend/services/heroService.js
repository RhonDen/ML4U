const axios = require('axios');
const pool = require('../db');

// MLBB API endpoints (community-created)
const fandomScraper = require('./fandomScraper');

/**
 * Fetch all heroes from external API and store in database
 */
async function fetchHeroesFromAPI() {
  try {
    console.log('Fetching heroes from API...');
    
    const response = await axios.get(ALTERNATIVE_HERO_API, {
      timeout: 10000,
      headers: {
        'Accept': 'application/json'
      }
    });
    
    const heroes = response.data;
    console.log(`Fetched ${heroes.length} heroes from API`);
    
    // Upsert heroes into database
    for (const hero of heroes) {
      await pool.query(`
        INSERT INTO heroes (name, role, lane, description, emblem_set)
        VALUES (?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          role = VALUES(role),
          lane = VALUES(lane),
          description = VALUES(description),
          emblem_set = VALUES(emblem_set),
          updated_at = NOW()
      `, [
        hero.hero_name || hero.name,
        hero.role || 'Unknown',
        hero.lane || 'Any',
        hero.description || '',
        hero.emblem || 'Custom'
      ]);
    }
    
    console.log('Heroes updated successfully!');
    return { success: true, count: heroes.length };
  } catch (error) {
    console.error('Error fetching heroes:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Fetch hero builds from API
 */
async function fetchHeroBuildsFromAPI() {
  try {
    console.log('Fetching hero builds from API...');
    const [result] = await pool.query('SELECT id, name FROM heroes');
    const heroes = result;
    
    const buildTypes = ['pro', 'top', 'burst', 'sustain'];
    
    for (const hero of heroes) {
      for (const buildType of buildTypes) {
        const items = getSampleBuild(buildType);
        
        await pool.query(`
          INSERT INTO hero_builds (hero_id, build_type, items, emblem_talent, battle_spell, combo_text)
          VALUES (?, ?, ?, ?, ?, ?)
        `, [
          hero.id,
          buildType,
          JSON.stringify(items.items),
          items.emblem,
          items.spell,
          items.combo
        ]);
      }
    }
    
    console.log('Hero builds updated successfully!');
    return { success: true };
  } catch (error) {
    console.error('Error fetching hero builds:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Fetch hero skins from API
 */
async function fetchHeroSkinsFromAPI() {
  try {
    console.log('Fetching hero skins from API...');
    const [heroes] = await pool.query('SELECT id, name FROM heroes');
    
    for (const hero of heroes) {
      const [existingSkins] = await pool.query(
        'SELECT id FROM hero_skins WHERE hero_id = ?',
        [hero.id]
      );
      
      if (existingSkins.length === 0) {
        await pool.query(`
          INSERT INTO hero_skins (hero_id, skin_name, image_url, rarity, is_available)
          VALUES (?, ?, ?, ?, ?)
        `, [
          hero.id,
          'Original',
          `https://example.com/${hero.name.toLowerCase()}.jpg`,
          'Original',
          true
        ]);
      }
    }
    
    console.log('Hero skins updated successfully!');
    return { success: true };
  } catch (error) {
    console.error('Error fetching hero skins:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Get sample build items based on type
 */
function getSampleBuild(buildType) {
  const builds = {
    pro: {
      items: ['Blade of Despair', 'Berserker\'s Fury', 'Windtalker', 'Endless Battle', 'Malefic Roar', 'Immortality'],
      emblem: 'Assassin lvl 40',
      spell: 'Flicker',
      combo: 'Skill 2 > Basic > Skill 1 > Basic > Ultimate > Basic'
    },
    top: {
      items: ['Blade of Despair', 'Berserker\'s Fury', 'Windtalker', 'Endless Battle', 'Malefic Roar', 'Brute Force'],
      emblem: 'Assassin lvl 30',
      spell: 'Execute',
      combo: 'Ultimate > Basic > Skill 1 > Basic > Skill 2'
    },
    burst: {
      items: ['Lightning Truncheon', 'Concentrated Energy', 'Aether Lens', 'Necklace of Durance', 'Spear of Magi', 'Immortality'],
      emblem: 'Custom',
      spell: 'Flicker',
      combo: 'Skill 2 > Ultimate > Skill 1 > Basic'
    },
    sustain: {
      items: ['Blood Wings', 'Concentrated Energy', 'Necklace of Durance', 'Cursed Helix', 'Aegis', 'Immortality'],
      emblem: 'Tank lvl 30',
      spell: 'Flicker',
      combo: 'Skill 1 > Basic > Skill 2 > Ultimate > Basic'
    }
  };
  
  return builds[buildType] || builds.pro;
}

/**
 * Main function to update all hero data
 */
async function updateAllHeroData() {
  console.log('Starting Fandom wiki scrape update...');
  const result = await fandomScraper.updateAllFromFandom();
  return result;
}

/**
 * Get all heroes with builds and skins (MariaDB compatible)
 */
async function getHeroesWithDetails() {
  // Get all heroes (image_url optional to avoid DB error if column missing)
  const [heroes] = await pool.query(`
    SELECT h.id, h.name, h.role, h.second_role, h.lane, h.description, h.emblem_set
    FROM heroes h
    ORDER BY h.role, h.second_role, h.name
  `);
  
  // Get all builds and skins separately (MariaDB compatible)
  const [builds] = await pool.query(`
    SELECT hero_id, build_type, items, emblem_talent, battle_spell, combo_text
    FROM hero_builds
  `);
  
  const [skins] = await pool.query(`
    SELECT hero_id, skin_name, image_url, rarity
    FROM hero_skins
  `);
  
  // Combine data in JavaScript
  return heroes.map(hero => {
    const heroBuilds = builds
      .filter(b => b.hero_id === hero.id)
      .map(b => ({
        build_type: b.build_type,
        items: typeof b.items === 'string' ? JSON.parse(b.items) : b.items,
        emblem_talent: b.emblem_talent,
        battle_spell: b.battle_spell,
        combo_text: b.combo_text
      }));
    
    const heroSkins = skins
      .filter(s => s.hero_id === hero.id)
      .map(s => ({
        skin_name: s.skin_name,
        image_url: s.image_url,
        rarity: s.rarity
      }));
    
    return {
      ...hero,
      image_url: hero.image_url,
      builds: heroBuilds,
      skins: heroSkins
    };
  });
}

/**
 * Get random heroes for quiz
 */
async function getRandomHeroes(limit = 5) {
  const [rows] = await pool.query(`
    SELECT name, role, lane, description
    FROM heroes
    ORDER BY RAND()
    LIMIT ?
  `, [limit]);
  
  return rows;
}

module.exports = {
  fetchHeroesFromAPI,
  fetchHeroBuildsFromAPI,
  fetchHeroSkinsFromAPI,
  updateAllHeroData,
  getHeroesWithDetails,
  getRandomHeroes
};
