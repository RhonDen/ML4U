import { motion } from 'framer-motion';

function TeamCard({ team, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="card-hover flex items-center gap-4 p-4"
    >
      <div className="w-16 h-16 glass rounded-full flex items-center justify-center overflow-hidden shrink-0">
        {team.logo_url ? (
          <img src={team.logo_url} alt={team.name} className="w-full h-full object-cover rounded-full" />
        ) : (
          <span className="text-2xl font-bold text-secondary">
            {team.tag?.charAt(0) || '?'}
          </span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="h3">{team.name}</h3>
        <p className="text-muted text-sm">{team.tag}</p>
      </div>
      <div className="text-right shrink-0">
        <div className="text-2xl font-bold" style={{background: 'linear-gradient(135deg, var(--purple-primary), var(--gold-primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>{team.points || 0}</div>
        <p className="text-muted text-xs">points</p>
      </div>
    </motion.div>
  );
}

export default TeamCard;
