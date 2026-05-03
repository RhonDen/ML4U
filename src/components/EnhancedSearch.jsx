import { useState } from 'react';

function EnhancedSearch({ search, setSearch, roleFilter, setRoleFilter, totalHeroes }) {
  const roles = ['All', 'Assassin', 'Fighter', 'Tank', 'Mage', 'Marksman', 'Support'];
  
  const roleColors = {
    'All': 'from-purple-500 to-pink-500',
    'Assassin': 'from-red-500 to-red-700',
    'Fighter': 'from-orange-500 to-orange-700',
    'Tank': 'from-blue-500 to-blue-700',
    'Mage': 'from-purple-500 to-purple-700',
    'Marksman': 'from-yellow-500 to-yellow-700',
    'Support': 'from-green-500 to-green-700',
  };

  const quickSearches = [
    { label: ' assassins', emoji: '🗡️' },
    { label: 'mages', emoji: '🔮' },
    { label: 'tanks', emoji: '🛡️' },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      {/* Search Input */}
      <div className="relative mb-6">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
          🔍
        </div>
        <input
          type="text"
          placeholder="Search hero by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-gray-800/90 backdrop-blur-sm border-2 border-gray-600 
                   rounded-2xl pl-14 pr-32 py-4 text-lg text-white placeholder-gray-500 
                   focus:outline-none focus:border-purple-500 focus:ring-2 
                   focus:ring-purple-500/20 transition-all shadow-xl"
        />
        {/* Role Filter Dropdown */}
        <div className="absolute right-2 top-1/2 -translate-y-1/2">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="bg-gray-700/90 border border-gray-600 rounded-xl px-3 py-2 text-white 
                     focus:outline-none focus:border-purple-500 cursor-pointer mr-1"
          >
            {roles.map(role => (
              <option key={role} value={role} className="bg-gray-800">
                {role === 'All' ? 'All Roles' : role}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Filters */}
      <div className="flex flex-wrap justify-center gap-2">
        <span className="text-gray-400 text-sm py-2">Quick:</span>
        {roles.slice(1).map(role => (
          <button
            key={role}
            onClick={() => {
              setSearch('');
              setRoleFilter(role === roleFilter ? 'All' : role);
            }}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all
                      ${roleFilter === role 
                        ? `bg-gradient-to-r ${roleColors[role]} text-white shadow-lg scale-105` 
                        : 'bg-gray-700/70 text-gray-300 hover:bg-gray-600'}`}
          >
            {role}
          </button>
        ))}
        {search && (
          <button
            onClick={() => setSearch('')}
            className="px-3 py-1.5 rounded-full text-sm font-medium bg-red-500/20 text-red-400 
                     hover:bg-red-500/30 transition-all flex items-center gap-1"
          >
            ✕ Clear
          </button>
        )}
      </div>

      {/* Results count */}
      <div className="text-center mt-4 text-gray-400">
        <span className="bg-gray-800/70 px-4 py-1.5 rounded-full text-sm">
          {totalHeroes} hero{totalHeroes !== 1 ? 'es' : ''} found
        </span>
      </div>
    </div>
  );
}

export default EnhancedSearch;

