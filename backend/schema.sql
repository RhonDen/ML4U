-- ML4U Database Schema for MySQL
-- Run this script in your MySQL database (via phpMyAdmin or CLI)

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS mlbb_guidebook;
USE mlbb_guidebook;

-- 1. Heroes
CREATE TABLE IF NOT EXISTS heroes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    role VARCHAR(50) NOT NULL,
    lane VARCHAR(50),
    description TEXT,
    emblem_set VARCHAR(100),
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Hero Builds (items, spells)
CREATE TABLE IF NOT EXISTS hero_builds (
    id INT AUTO_INCREMENT PRIMARY KEY,
    hero_id INT REFERENCES heroes(id) ON DELETE CASCADE,
    build_type VARCHAR(50),
    items JSON,
    emblem_talent VARCHAR(255),
    battle_spell VARCHAR(50),
    combo_text TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Skin Gallery
CREATE TABLE IF NOT EXISTS hero_skins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    hero_id INT REFERENCES heroes(id) ON DELETE CASCADE,
    skin_name VARCHAR(200),
    image_url TEXT,
    rarity VARCHAR(50),
    is_available BOOLEAN DEFAULT TRUE
);

-- 4. Teams (MPL PH)
CREATE TABLE IF NOT EXISTS teams (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    tag VARCHAR(10),
    logo_url TEXT,
    region VARCHAR(10) DEFAULT 'PH'
);

-- 5. Players (current season, with image)
CREATE TABLE IF NOT EXISTS players (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    in_game_name VARCHAR(50),
    team_id INT REFERENCES teams(id) ON DELETE SET NULL,
    role VARCHAR(50),
    image_url TEXT,
    current_season VARCHAR(20),
    stats JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 6. Standings (per season)
CREATE TABLE IF NOT EXISTS standings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    team_id INT REFERENCES teams(id) ON DELETE CASCADE,
    season VARCHAR(20) NOT NULL,
    wins INT DEFAULT 0,
    losses INT DEFAULT 0,
    points INT DEFAULT 0,
    matches_played INT DEFAULT 0,
    UNIQUE(team_id, season)
);

-- 7. Matches
CREATE TABLE IF NOT EXISTS matches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    season VARCHAR(20),
    team_a_id INT REFERENCES teams(id),
    team_b_id INT REFERENCES teams(id),
    score_a INT,
    score_b INT,
    winner_id INT REFERENCES teams(id),
    match_date TIMESTAMP,
    is_played BOOLEAN DEFAULT FALSE
);

-- 8. M-Series Gallery
CREATE TABLE IF NOT EXISTS mseries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    year INT NOT NULL UNIQUE,
    champion_team VARCHAR(100),
    runner_up VARCHAR(100),
    grand_finals_score VARCHAR(50),
    mvp_player VARCHAR(100),
    venue VARCHAR(200),
    image_url TEXT
);

-- Indexes for performance
CREATE INDEX idx_heroes_name ON heroes(name);
CREATE INDEX idx_players_team ON players(team_id);
CREATE INDEX idx_standings_season ON standings(season);
CREATE INDEX idx_matches_date ON matches(match_date);

-- Insert sample M-Series data
INSERT INTO mseries (year, champion_team, runner_up, grand_finals_score, mvp_player, venue) VALUES
(2024, 'T1', 'Fnatic', '4-2', 'Klean', 'Manila Arena'),
(2023, 'Blacklist International', 'TNC', '4-1', 'BennyQ', 'SMX Convention Center'),
(2022, 'RSG PH', 'Nexus', '4-2', 'EJ', 'Manila Arena'),
(2021, 'Execration', 'BRY', '4-3', 'Raffles', 'Online'),
(2020, 'TNC Predator', 'Tempest', '4-2', 'Gong', 'Manila Arena');

-- Insert sample teams for MPL PH
INSERT INTO teams (name, tag, logo_url) VALUES
('Blacklist International', 'BLC', 'https://example.com/blc.png'),
('TNC Predator', 'TNC', 'https://example.com/tnc.png'),
('Execration', 'EXC', 'https://example.com/exc.png'),
('RSG PH', 'RSG', 'https://example.com/rsg.png'),
('Fnatic', 'FNC', 'https://example.com/fnc.png'),
('T1', 'T1', 'https://example.com/t1.png');

-- Insert sample heroes
INSERT INTO heroes (name, role, lane, description, emblem_set) VALUES
('Lancelot', 'Assassin', 'Gold Lane', 'A master of the blade with high burst damage and mobility.', 'Assassin Emblem'),
('Valir', 'Mage', 'Mid Lane', 'Fire mage with explosive area damage and cc abilities.', 'Mage Emblem'),
('Tigreal', 'Tank', 'Exp Lane', 'Hard engage tank with strong initiation and crowd control.', 'Tank Emblem'),
('Estes', 'Support', 'Roam', 'Healer hero who provides sustain and regen to the team.', 'Support Emblem'),
('Claude', 'Marksman', 'Gold Lane', 'Late game hyper carry with clone abilities.', 'Marksman Emblem'),
('Gusion', 'Assassin', 'Mid Lane', 'High mobility mage assassin with burst combos.', 'Assassin Emblem'),
('Khufra', 'Tank', 'Exp Lane', 'Crowd control tank with strong frontline presence.', 'Tank Emblem'),
('Angela', 'Support', 'Roam', 'Puppet master who can push lanes and shield allies.', 'Support Emblem');

-- Insert sample hero builds
INSERT INTO hero_builds (hero_id, build_type, items, emblem_talent, battle_spell, combo_text) 
SELECT 
    h.id,
    'pro',
    '["Blade of Despair", "Berserker\'s Fury", "Windtalker", "Endless Battle", "Malefic Roar", "Immortality"]',
    'Assassin lvl 40',
    'Flicker',
    'Combo: Skill 2 > Basic > Skill 1 > Basic > Ultimate > Basic'
FROM heroes h WHERE h.name = 'Lancelot';

-- Insert sample hero skins
INSERT INTO hero_skins (hero_id, skin_name, image_url, rarity, is_available)
SELECT h.id, 'Original', 'https://example.com/lancelot.jpg', 'Original', TRUE
FROM heroes h WHERE h.name = 'Lancelot';

-- Insert sample players
INSERT INTO players (name, in_game_name, role, current_season, image_url, team_id)
SELECT 'Benalol', 'BennyQ', 'Mid', 'S13', 'https://example.com/bennyq.jpg', t.id
FROM teams t WHERE t.tag = 'BLC'
UNION ALL
SELECT 'Daniel', 'EJC', 'Gold', 'S13', 'https://example.com/ejc.jpg', t.id
FROM teams t WHERE t.tag = 'EXC';

-- Insert sample standings
INSERT INTO standings (team_id, season, wins, losses, points, matches_played)
SELECT t.id, 'S13', 8, 2, 24, 10
FROM teams t WHERE t.tag = 'BLC'
UNION ALL
SELECT t.id, 'S13', 7, 3, 21, 10
FROM teams t WHERE t.tag = 'TNC';
