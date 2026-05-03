import { motion } from 'framer-motion';

function StandingsTable({ standings }) {
  return (
    <div className="table-container">
      <table className="table-modern w-full">
        <thead>
          <tr>
            <th className="px-4 py-4">#</th>
            <th className="px-4 py-4">Team</th>
            <th className="px-4 py-4 text-center">W</th>
            <th className="px-4 py-4 text-center">L</th>
            <th className="px-4 py-4 text-center">MP</th>
            <th className="px-4 py-4 text-center">Pts</th>
          </tr>
        </thead>
        <tbody>
          {standings?.map((team, index) => (
            <motion.tr
              key={team.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className={`hover:glass ${index < 4 ? 'top-4' : ''}`}
              style={{
                '--rank-color': index === 0 ? 'var(--gold-primary)' : 
                               index === 1 ? '#c0c0c0' : 
                               index === 2 ? '#f97316' : 'var(--text-secondary)'
              }}
            >
              <td className="px-4 py-4 font-bold" style={{color: 'var(--rank-color)'}}>
                {index + 1}
              </td>
              <td className="px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 glass rounded-full flex items-center justify-center overflow-hidden shrink-0">
                    {team.logo_url ? (
                      <img src={team.logo_url} alt={team.tag} className="w-full h-full object-cover rounded-full" />
                    ) : (
                      <span className="text-sm font-bold text-secondary">{team.tag?.charAt(0)}</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold h3-like">{team.name}</p>
                    <p className="text-muted text-xs">{team.tag}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-4 text-center font-semibold" style={{color: '#10b981'}}>{team.wins}</td>
              <td className="px-4 py-4 text-center font-semibold" style={{color: '#ef4444'}}>{team.losses}</td>
              <td className="px-4 py-4 text-center text-secondary">{team.matches_played}</td>
              <td className="px-4 py-4 text-center">
                <span className="text-purple-primary font-bold text-xl">{team.points}</span>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StandingsTable;
