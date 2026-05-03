const express = require('express');
const cors = require('cors');
const cron = require('node-cron');
require('dotenv').config();

const pool = require('./db');
const heroService = require('./services/heroService');
const esportsService = require('./services/esportsService');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT NOW()');
    res.json({ status: 'healthy', timestamp: new Date() });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// ====================
// HEROES API
// ====================

// Get all heroes with builds and skins
app.get('/api/heroes', async (req, res) => {
  try {
    const heroes = await heroService.getHeroesWithDetails();
    res.json(heroes);
  } catch (error) {
    console.error('Error fetching heroes:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get single hero details (MariaDB compatible)
app.get('/api/heroes/:name', async (req, res) => {
  try {
    const { name } = req.params;
    
// Get hero
    const [heroes] = await pool.query(`
      SELECT h.id, h.name, h.role, h.second_role, h.lane, h.description, h.emblem_set
      FROM heroes h
      WHERE h.name LIKE ?
      LIMIT 1
    `, [`%${name}%`]);
    
    if (heroes.length === 0) {
      return res.status(404).json({ error: 'Hero not found' });
    }
    
    const hero = heroes[0];
    
    // Get builds
    const [builds] = await pool.query(`
      SELECT build_type, items, emblem_talent, battle_spell, combo_text
      FROM hero_builds
      WHERE hero_id = ?
    `, [hero.id]);
    
    // Get skins
    const [skins] = await pool.query(`
      SELECT skin_name, image_url, rarity
      FROM hero_skins
      WHERE hero_id = ?
    `, [hero.id]);
    
    // Format builds
    const formattedBuilds = builds.map(b => ({
      build_type: b.build_type,
      items: typeof b.items === 'string' ? JSON.parse(b.items) : b.items,
      emblem_talent: b.emblem_talent,
      battle_spell: b.battle_spell,
      combo_text: b.combo_text
    }));
    
    // Format skins
    const formattedSkins = skins.map(s => ({
      skin_name: s.skin_name,
      image_url: s.image_url,
      rarity: s.rarity
    }));
    
    res.json({
      ...hero,
      builds: formattedBuilds,
      skins: formattedSkins
    });
  } catch (error) {
    console.error('Error fetching hero:', error);
    res.status(500).json({ error: error.message });
  }
});

// Manual hero data update (trigger)
app.post('/api/admin/update-heroes', async (req, res) => {
  try {
    const result = await heroService.updateAllHeroData();
    res.json(result);
  } catch (error) {
    console.error('Error updating heroes:', error);
    res.status(500).json({ error: error.message });
  }
});

// ====================
// MPL PH ESPORTS API
// ====================

// Get MPL PH standings
app.get('/api/mpl-ph/standings', async (req, res) => {
  try {
    const season = req.query.season || 'S13';
    const standings = await esportsService.getStandings(season);
    res.json(standings);
  } catch (error) {
    console.error('Error fetching standings:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get MPL PH players
app.get('/api/mpl-ph/players', async (req, res) => {
  try {
    const season = req.query.season || 'S13';
    const players = await esportsService.getPlayers(season);
    res.json(players);
  } catch (error) {
    console.error('Error fetching players:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get MPL PH matches
app.get('/api/mpl-ph/matches', async (req, res) => {
  try {
    const season = req.query.season || 'S13';
    const matches = await esportsService.getMatches(season);
    res.json(matches);
  } catch (error) {
    console.error('Error fetching matches:', error);
    res.status(500).json({ error: error.message });
  }
});

// Manual esports data update (trigger)
app.post('/api/admin/update-esports', async (req, res) => {
  try {
    const season = req.query.season || 'S13';
    const result = await esportsService.updateAllEsportsData(season);
    res.json(result);
  } catch (error) {
    console.error('Error updating esports:', error);
    res.status(500).json({ error: error.message });
  }
});

// ====================
// M-SERIES GALLERY API
// ====================

// Get all M-Series data
app.get('/api/mseries', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT * FROM mseries ORDER BY year DESC
    `);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching mseries:', error);
    res.status(500).json({ error: error.message });
  }
});

// ====================
// QUIZ API
// ====================

// Get random heroes for quiz
app.get('/api/quiz/random', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 5;
    const heroes = await heroService.getRandomHeroes(limit);
    res.json(heroes);
  } catch (error) {
    console.error('Error fetching quiz heroes:', error);
    res.status(500).json({ error: error.message });
  }
});

// ====================
// SCHEDULED CRON JOBS
// ====================

// Update heroes every Sunday at 2:00 AM
cron.schedule('0 2 * * 0', async () => {
  console.log('Running scheduled hero update...');
  try {
    await heroService.updateAllHeroData();
    console.log('Hero data updated successfully!');
  } catch (error) {
    console.error('Scheduled hero update failed:', error);
  }
});

// Update MPL PH data every 6 hours during season
cron.schedule('0 */6 * * *', async () => {
  console.log('Running scheduled esports update...');
  try {
    const season = 'S13';
    await esportsService.updateAllEsportsData(season);
    console.log('Esports data updated successfully!');
  } catch (error) {
    console.error('Scheduled esports update failed:', error);
  }
});

// ====================
// START SERVER
// ====================

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Handle graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, closing server...');
  await pool.end();
  process.exit(0);
});

module.exports = app;
