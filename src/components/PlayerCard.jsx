import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

function PlayerCard({ player, index = 0 }) {
  const [ref, inView] = useInView({ 
    triggerOnce: true, 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  const getRoleBadgeColor = (role) => {
    const colors = {
      'Mid': 'var(--purple-primary)',
      'Gold': 'var(--gold-primary)',
      'Jungle': '#10b981',
      'Exp': '#ef4444',
      'Tank': 'var(--purple-primary)',
      'Support': '#ec4899',
      'Roam': '#06b6d4',
    };
    return colors[role] || 'var(--bg-secondary)';
  };

  const getPhotoUrl = () => {
    return player.photo || player.image_url || `https://picsum.photos/id/${(index + 1) * 10}/150/150`;
  };

  const getName = () => {
    return player.name || player.in_game_name;
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="card-hover group"
    >
      <div className="relative h-32 bg-gradient-to-t from-gray-900 to-gray-800 flex items-end justify-center overflow-hidden">
        <img 
          src={getPhotoUrl()} 
          alt={getName()} 
          className="w-24 h-24 object-cover rounded-t-lg group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="p-4 pt-12 text-center">
        <div className="flex justify-center gap-2 mb-2">
          <span className="text-xs font-bold px-2 py-1 rounded-full shadow-lg" style={{backgroundColor: getRoleBadgeColor(player.role), color: 'white'}}>
            {player.role}
          </span>
        </div>
        <h3 className="text-lg font-bold text-white">{getName()}</h3>
        {player.realName && (
          <p className="text-gray-400 text-sm">{player.realName}</p>
        )}
        {player.team_name && (
          <p className="text-purple-400 text-xs mt-2">{player.team_name}</p>
        )}
      </div>
    </motion.div>
  );
}

export default PlayerCard;
