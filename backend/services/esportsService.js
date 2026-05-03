const axios = require('axios');
const pool = require('../db');

// PandaScore API configuration
const PANDASCORE_API_KEY = process.env.PANDASCORE_API_KEY || '';
const PANDASCORE_BASE_URL = 'https://api.pandascore.co';
const MPL_PH_LEAGUE_ID = 'mlbb-pro-league-ph';

/**
 * Fetch MPL PH teams from PandaScore or use sample data
 */
async function fetchTeamsFromAPI() {
  try {
    if (!PANDASCORE_API_KEY) {
      console.log('No PandaScore API key found, using sample data');
      return { success: false, usingSampleData: true };
    }

    const response = await axios.get(`${PANDASCORE_BASE_URL}/teams`, {
      params: {
        'league[id]': MPL_PH_LEAGUE_ID,
        'sort': '-modified_at',
        'page[size]': 50
      },
      headers: {
        'Authorization': `Bearer ${PANDASCORE_API_KEY}`,
        'Accept': 'application/json'
      }
    });

    const teams = response.data.data;
    
    for (const team of teams) {
      await pool.query(`
        INSERT INTO teams (name, tag, logo_url)
        VALUES (?, ?, ?)
        ON DUPLICATE KEY UPDATE logo_url = VALUES(logo_url)
      `, [
        team.name,
        team.acronym || team.name.substring(0, 3).toUpperCase(),
        team.image_url || null
      ]);
    }

    console.log(`Updated ${teams.length} teams from PandaScore`);
    return { success: true, count: teams.length };
  } catch (error) {
    console.error('Error fetching teams:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Fetch MPL PH players from PandaScore or use sample data
 */
async function fetchPlayersFromAPI(season = 'S13') {
  try {
    const [teams] = await pool.query('SELECT id, name FROM teams');
    const teamsMap = {};

    for (const team of teams) {
      teamsMap[team.name] = team.id;
    }

    const samplePlayers = [
      { name: 'Benedict', in_game_name: 'BennyQ', role: 'Mid', team: 'Blacklist International' },
      { name: 'Mark', in_game_name: 'EJ', role: 'Gold', team: 'RSG PH' },
      { name: 'Jordan', in_game_name: 'Owl', role: 'Exp', team: 'TNC Predator' },
      { name: 'AJ', in_game_name: 'Aj', role: 'Jungle', team: 'Execration' },
      { name: 'Django', in_game_name: 'Duke', role: 'Tank', team: 'Fnatic PH' },
      { name: 'Lsupport', in_game_name: 'LSuper', role: 'Support', team: 'T1' },
      { name: 'Raizen', in_game_name: 'Raizen', role: 'Mid', team: 'Blacklist International' },
      { name: 'Kyo', in_game_name: 'Kyo', role: 'Gold', team: 'TNC Predator' },
      { name: 'Flame', in_game_name: 'Flame', role: 'Jungle', team: 'RSG PH' },
      { name: 'H2O', in_game_name: 'H2O', role: 'Tank', team: 'Execration' }
    ];

    for (const player of samplePlayers) {
      const teamId = teamsMap[player.team];
      
      if (teamId) {
        await pool.query(`
          INSERT INTO players (name, in_game_name, team_id, role, current_season, image_url)
          VALUES (?, ?, ?, ?, ?, ?)
        `, [
          player.name,
          player.in_game_name,
          teamId,
          player.role,
          season,
          `https://example.com/${player.in_game_name.toLowerCase()}.jpg`
        ]);
      }
    }

    console.log(`Updated ${samplePlayers.length} players`);
    return { success: true, count: samplePlayers.length };
  } catch (error) {
    console.error('Error fetching players:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Fetch standings from database
 */
async function fetchStandingsFromAPI(season = 'S13') {
  try {
    const [rows] = await pool.query(`
      SELECT 
        t.id,
        t.name,
        t.tag,
        t.logo_url,
        COALESCE(SUM(CASE WHEN m.winner_id = t.id THEN 1 ELSE 0 END), 0) as wins,
        COALESCE(SUM(CASE WHEN m.winner_id != t.id AND m.winner_id IS NOT NULL THEN 1 ELSE 0 END), 0) as losses,
        COUNT(m.id) as matches_played
      FROM teams t
      LEFT JOIN matches m ON (m.team_a_id = t.id OR m.team_b_id = t.id)
        AND m.season = ?
        AND m.is_played = true
      GROUP BY t.id, t.name, t.tag, t.logo_url
      ORDER BY wins DESC, losses ASC
    `, [season]);

    const standings = rows.map(row => ({
      ...row,
      points: row.wins * 3
    }));

    for (const standing of standings) {
      await pool.query(`
        INSERT INTO standings (team_id, season, wins, losses, points, matches_played)
        VALUES (?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE 
          wins = VALUES(wins),
          losses = VALUES(losses),
          points = VALUES(points),
          matches_played = VALUES(matches_played)
      `, [
        standing.id,
        season,
        standing.wins,
        standing.losss,
        standing.points,
        standing.matches_played
      ]);
    }

    console.log(`Updated standings for season ${season}`);
    return { success: true, standings };
  } catch (error) {
    console.error('Error fetching standings:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Fetch matches from database
 */
async function fetchMatchesFromAPI(season = 'S13') {
  try {
    const [teams] = await pool.query('SELECT id, name FROM teams');
    const teamsMap = {};

    for (const team of teams) {
      teamsMap[team.name] = team.id;
    }

    const sampleMatches = [
      { team_a: 'Blacklist International', team_b: 'TNC Predator', score_a: 2, score_b: 1, played: true },
      { team_a: 'Execration', team_b: 'RSG PH', score_a: 0, score_b: 2, played: true },
      { team_a: 'Fnatic PH', team_b: 'T1', score_a: 1, score_b: 2, played: true },
      { team_a: 'Blacklist International', team_b: 'RSG PH', score_a: 2, score_b: 0, played: true },
      { team_a: 'TNC Predator', team_b: 'Execration', score_a: 2, score_b: 1, played: true },
      { team_a: 'T1', team_b: 'Blacklist International', score_a: null, score_b: null, played: false },
      { team_a: 'RSG PH', team_b: 'TNC Predator', score_a: null, score_b: null, played: false },
      { team_a: 'Execration', team_b: 'Fnatic PH', score_a: null, score_b: null, played: false }
    ];

    for (const match of sampleMatches) {
      const teamAId = teamsMap[match.team_a];
      const teamBId = teamsMap[match.team_b];

      if (teamAId && teamBId) {
        let winnerId = null;
        if (match.played && match.score_a !== null) {
          winnerId = match.score_a > match.score_b ? teamAId : teamBId;
        }

        await pool.query(`
          INSERT INTO matches (season, team_a_id, team_b_id, score_a, score_b, winner_id, match_date, is_played)
          VALUES (?, ?, ?, ?, ?, ?, NOW(), ?)
        `, [
          season,
          teamAId,
          teamBId,
          match.score_a,
          match.score_b,
          winnerId,
          match.played
        ]);
      }
    }

    console.log(`Updated ${sampleMatches.length} matches`);
    return { success: true, count: sampleMatches.length };
  } catch (error) {
    console.error('Error fetching matches:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Main function to update all esports data
 */
async function updateAllEsportsData(season = 'S13') {
  console.log('Starting esports data update...');

  const teamResult = await fetchTeamsFromAPI();
  const playerResult = await fetchPlayersFromAPI(season);
  const matchResult = await fetchMatchesFromAPI(season);
  const standingResult = await fetchStandingsFromAPI(season);

  return {
    teams: teamResult,
    players: playerResult,
    matches: matchResult,
    standings: standingResult
  };
}

/**
 * Get MPL PH standings
 */
async function getStandings(season = 'S13') {
  const [rows] = await pool.query(`
    SELECT 
      t.name,
      t.tag,
      t.logo_url,
      s.wins,
      s.losses,
      s.points,
      s.matches_played
    FROM standings s
    JOIN teams t ON s.team_id = t.id
    WHERE s.season = ?
    ORDER BY s.points DESC, s.wins DESC
  `, [season]);

  return rows;
}

/**
 * Get MPL PH players
 */
async function getPlayers(season = 'S13') {
  const [rows] = await pool.query(`
    SELECT 
      p.name,
      p.in_game_name,
      p.role,
      p.image_url,
      p.stats,
      t.name as team_name,
      t.logo_url as team_logo
    FROM players p
    LEFT JOIN teams t ON p.team_id = t.id
    WHERE p.current_season = ?
    ORDER BY t.name, p.role
  `, [season]);

  return rows;
}

/**
 * Get MPL PH matches
 */
async function getMatches(season = 'S13') {
  const [rows] = await pool.query(`
    SELECT 
      m.id,
      m.season,
      m.score_a,
      m.score_b,
      m.match_date,
      m.is_played,
      ta.name as team_a_name,
      ta.logo_url as team_a_logo,
      tb.name as team_b_name,
      tb.logo_url as team_b_logo,
      CASE 
        WHEN m.winner_id = ta.id THEN ta.name
        WHEN m.winner_id = tb.id THEN tb.name
        ELSE NULL
      END as winner
    FROM matches m
    JOIN teams ta ON m.team_a_id = ta.id
    JOIN teams tb ON m.team_b_id = tb.id
    WHERE m.season = ?
    ORDER BY m.match_date DESC
  `, [season]);

  return rows;
}

module.exports = {
  fetchTeamsFromAPI,
  fetchPlayersFromAPI,
  fetchStandingsFromAPI,
  fetchMatchesFromAPI,
  updateAllEsportsData,
  getStandings,
  getPlayers,
  getMatches
};
