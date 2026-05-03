import { useState } from 'react';
import { useHeroes } from '../hooks/useApi';
import HeroCard from '../components/HeroCard';
import { motion, AnimatePresence } from 'framer-motion';

// Role config with colors and icons
const roleConfig = {
  'Assassin': { icon: '🗡️', color: 'text-red-400', bg: 'bg-red-500', label: 'Assassins' },
  'Fighter': { icon: '⚔️', color: 'text-orange-400', bg: 'bg-orange-500', label: 'Fighters' },
  'Tank': { icon: '🛡️', color: 'text-blue-400', bg: 'bg-blue-500', label: 'Tanks' },
  'Mage': { icon: '🔮', color: 'text-purple-400', bg: 'bg-purple-500', label: 'Mages' },
  'Marksman': { icon: '🏹', color: 'text-yellow-400', bg: 'bg-yellow-500', label: 'Marksmen' },
  'Support': { icon: '💚', color: 'text-green-400', bg: 'bg-green-500', label: 'Supports' },
};

function HeroDetailModal({ hero, onClose }) {
  if (!hero) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-700 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative h-56 bg-gradient-to-br from-purple-900 via-blue-900 to-purple-900 flex items-center justify-center overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSJub25lIi8+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPgo8L3N2Zz4=')] opacity-30"></div>
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-sm z-10"
          >
            ✕
          </button>
          
          <div className="text-9xl relative z-10 drop-shadow-2xl">
            {hero.name?.charAt(0)}
          </div>
          
          {/* Role badge */}
          <div className="absolute bottom-4 left-4 flex gap-2">
            <span className={`px-4 py-1.5 rounded-full text-sm font-bold text-white ${roleConfig[hero.role]?.bg || 'bg-gray-500'}`}>
              {hero.role}
            </span>
            {hero.second_role && (
              <span className={`px-4 py-1.5 rounded-full text-sm font-bold text-white bg-gray-600`}>
                {hero.second_role}
              </span>
            )}
          </div>
        </div>
        
        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">{hero.name}</h2>
              <div className="flex items-center gap-3">
                <span className="text-gray-400">{hero.lane}</span>
                <span className="text-gray-600">•</span>
                <span className="px-3 py-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-white text-sm">
                  {hero.emblem_set}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gray-800/50 rounded-2xl p-5 mb-6">
            <p className="text-gray-300 text-lg leading-relaxed">{hero.description}</p>
          </div>

          {/* Builds */}
          {hero.builds && hero.builds.length > 0 && (
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                ⚙️ Recommended Builds
              </h3>
              <div className="grid gap-4">
                {hero.builds.slice(0, 2).map((build, i) => (
                  <div key={i} className="bg-gradient-to-r from-gray-800 to-gray-800/50 rounded-xl p-5 border border-gray-700">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-xl text-purple-400 capitalize">
                        {build.build_type} Build
                      </span>
                      <span className="text-gray-400 bg-gray-700 px-3 py-1 rounded-full text-sm">
                        Spell: {build.battle_spell}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      {build.items?.slice(0, 6).map((item, j) => (
                        <div key={j} className="bg-gray-700/50 rounded-lg p-2 text-center text-sm text-gray-300">
                          {item}
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-4 text-sm">
                      <p className="text-gray-400">
                        <span className="font-semibold text-white">Emblem:</span> {build.emblem_talent}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skins */}
          {hero.skins && hero.skins.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                🎨 Skin Gallery
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {hero.skins.map((skin, i) => (
                  <div key={i} className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700">
                    <div className="h-28 bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                      <span className="text-5xl">🖼️</span>
                    </div>
                    <div className="p-3">
                      <p className="text-white font-medium">{skin.skin_name}</p>
                      <p className="text-gray-500 text-xs">{skin.rarity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function RoleSection({ role, heroes, onHeroClick }) {
  const config = roleConfig[role];
  if (!config) return null;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12"
    >
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">{config.icon}</span>
        <h2 className={`text-3xl font-bold ${config.color}`}>
          {config.label}
        </h2>
        <span className="text-gray-500 text-lg">({heroes.length})</span>
      </div>

      {/* Hero Grid - more spacious */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {heroes.map((hero, index) => (
          <HeroCard
            key={hero.id}
            hero={hero}
            index={index}
            onClick={() => onHeroClick(hero)}
          />
        ))}
      </div>
    </motion.div>
  );
}




function HeroesPage() {
  const { data: heroes, loading, error } = useHeroes();
  const [selectedHero, setSelectedHero] = useState(null);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  // Get unique roles from heroes
  const uniqueRoles = ['Assassin', 'Fighter', 'Tank', 'Mage', 'Marksman', 'Support'];
  
  // Filter by search and role
  const searchLower = search.toLowerCase();
  const filteredHeroes = heroes?.filter(hero => {
    const matchesSearch = hero.name?.toLowerCase().includes(searchLower);
    const matchesRole = roleFilter === 'All' || hero.role === roleFilter || hero.second_role === roleFilter;
    return matchesSearch && matchesRole;
  }) || [];

  // Group heroes by role (when not searching)
  const heroesByRole = uniqueRoles.reduce((acc, role) => {
    acc[role] = filteredHeroes.filter(h => 
      h.role === role || h.second_role === role
    );
    return acc;
  }, {});

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="text-6xl mb-4"
        >
          🎮
        </motion.div>
        <p className="text-gray-400 text-xl">Loading heroes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="text-6xl mb-4">😵</div>
        <p className="text-red-400 text-xl mb-2">Error loading heroes: {error}</p>
        <p className="text-gray-500">Make sure the backend is running on port 5000</p>
      </div>
    );
  }

  // Calculate total hero count
  const totalHeroes = heroes?.length || 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black">
      {/* Hero Header */}
      <div className="relative py-16 px-4 overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/40 via-gray-900/80 to-gray-900"></div>
        
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-black text-white mb-4"
          >
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Hero Guides
            </span>
          </motion.h1>
          <p className="text-gray-400 text-xl md:text-2xl mb-8">
            Master every hero with optimal builds
          </p>
          
          <EnhancedSearch 
            search={search}
            setSearch={setSearch}
            roleFilter={roleFilter}
            setRoleFilter={setRoleFilter}
            totalHeroes={filteredHeroes.length}
          />
        </div>
      </div>

      {/* Hero Sections */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        {search ? (
          /* Search Results */
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              Search Results ({filteredHeroes.length})
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {filteredHeroes.map((hero, index) => (
                <HeroCard
                  key={hero.id}
                  hero={hero}
                  index={index}
                  onClick={() => setSelectedHero(hero)}
                />
              ))}
            </div>
            {filteredHeroes.length === 0 && (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-gray-400 text-xl">No heroes found</p>
              </div>
            )}
          </motion.div>
        ) : (
          /* Organized by Role */
          uniqueRoles.map(role => (
            heroesByRole[role]?.length > 0 && (
              <RoleSection
                key={role}
                role={role}
                heroes={heroesByRole[role]}
                onHeroClick={setSelectedHero}
              />
            )
          ))
        )}
      </div>

      {/* Hero Detail Modal */}
      <AnimatePresence>
        {selectedHero && (
          <HeroDetailModal
            hero={selectedHero}
            onClose={() => setSelectedHero(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default HeroesPage;
