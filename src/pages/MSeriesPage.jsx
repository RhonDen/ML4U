

import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { mseriesData } from '../data/mseriesData';

function MSeriesPage() {
  const navigate = useNavigate();
  const champions = Object.values(mseriesData).sort((a, b) => a.year - b.year);

  return (
    <section className="section">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-hero text-center mb-8"
      >
        M-Series Champions
      </motion.h1>
      <p className="text-center mb-12 text-secondary text-lg max-w-2xl mx-auto">
        Explore legendary moments from Mobile Legends M-Series history
      </p>
      
      <div className="mseries-grid">
        {champions.map((champ, index) => (
          <motion.div
            key={champ.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="card-hover pro-hover"
            whileHover={{ scale: 1.02 }}
            onClick={() => navigate(`/champion/${champ.id}`)}
          >
            <div className="overflow-hidden rounded-t-lg h-48">
              <img 
                src={champ.championPhoto}
                alt={champ.teamName}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex flex-col justify-between h-48">
              <div>
                <h3 className="h3 mb-2">{champ.teamName}</h3>
                <p className="text-muted mb-6">{champ.year} • {champ.region}</p>
              </div>
              <button className="btn btn-primary w-full">
                See Champions
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="section-divider mx-auto" style={{width: '200px'}}></div>
    </section>
  );
}

export default MSeriesPage;
