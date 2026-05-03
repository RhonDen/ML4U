import { useState } from 'react';

const roleColors = {
  'All': 'var(--purple-primary)',
  'Assassin': '#ef4444',
  'Fighter': '#f97316',
  'Tank': '#3b82f6',
  'Mage': 'var(--purple-primary)',
  'Marksman': 'var(--gold-primary)',
  'Support': '#10b981',
};

const RoleFilter = ({ roleFilter, setRoleFilter }) => {
  const roles = ['All', 'Assassin', 'Fighter', 'Tank', 'Mage', 'Marksman', 'Support'];

  return (
    <div className="flex flex-wrap gap-2 mb-8 justify-center">
      {roles.map(role => (
        <button
          key={role}
          onClick={() => setRoleFilter(role)}
          className={`btn px-4 py-2 text-sm font-medium transition-all pro-hover ${
            roleFilter === role ? 'btn-primary shadow-lg scale-[1.05]' : 'glass'
          }`}
        >
          {role === 'All' ? 'All Heroes' : role}
        </button>
      ))}
    </div>
  );
};

export default RoleFilter;

