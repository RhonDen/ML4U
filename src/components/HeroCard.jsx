import { motion } from 'framer-motion';

function HeroCard({ hero, onClick, index = 0 }) {
const getRoleColor = (role) => {
    const gradients = {
      'Assassin': 'linear-gradient(135deg, #ef4444, #b91c1c)',
      'Mage': 'linear-gradient(135deg, #a855f7, #9333ea)',
      'Tank': 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
      'Support': 'linear-gradient(135deg, #10b981, #059669)',
      'Marksman': 'linear-gradient(135deg, #eab308, #ca8a04)',
      'Fighter': 'linear-gradient(135deg, #f97316, #c2410c)',
    };
    return gradients[role] || 'linear-gradient(135deg, #6b7280, #4b5563)';
  };

  const getSecondaryRoleColor = (role) => {
    const colors = {
      'Assassin': '#ef4444',
      'Mage': '#a855f7',
      'Tank': '#3b82f6',
      'Support': '#10b981',
      'Marksman': '#eab308',
      'Fighter': '#f97316',
    };
    return colors[role] || '#6b7280';
  };

  const getAllRoles = () => {
    const roles = [hero.role];
    if (hero.second_role) {
      roles.push(hero.second_role);
    }
    return roles;
  };

  // Professional design - no emojis, relies on hero images
  const getHeroEmoji = () => '🎮';

  return (
      <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ scale: 1.08, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="card-hover relative cursor-pointer group"
      style={{background: `${getRoleColor(hero.role)}`}}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-2 right-2 text-6xl font-bold text-white/20">
          {hero.name?.charAt(0)}
        </div>
      </div>
      
      {/* Hero image or emoji */}
      <div className="relative h-32 flex items-center justify-center bg-gradient-to-b from-black/50 to-transparent">
        {hero.image_url ? (
          <img 
            src={hero.image_url} 
            alt={hero.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-white/20 shadow-2xl group-hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'block';
            }}
          />
        ) : null}
        <div className="text-6xl drop-shadow-xl group-hover:scale-110 transition-transform duration-300 absolute opacity-0">
          {/* Emoji placeholder removed for professional design */}
        </div>
        
        {/* Role badges - now more prominent */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {getAllRoles().map((role, i) => (
            <span 
              key={i} 
              className="px-2 py-0.5 rounded-full text-xs font-bold text-white shadow-lg"
              style={{backgroundColor: i === 0 ? getSecondaryRoleColor(role) : 'var(--bg-secondary)'}}
            >
              {role}
            </span>
          ))}
        </div>
      </div>

      {/* Hero info */}
      <div className="p-3 glass">
        <h3 className="h3 text-center">{hero.name}</h3>
        <p className="text-muted text-xs text-center mt-1">{hero.lane}</p>
      </div>
    </motion.div>
  );
}

export default HeroCard;
