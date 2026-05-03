import { useState } from 'react';
import { useStandings, usePlayers, useMatches } from '../hooks/useApi';
import StandingsTable from '../components/StandingsTable';
import PlayerCard from '../components/PlayerCard';
import { motion } from 'framer-motion';

function EsportsPage() {
  const [activeTab, setActiveTab] = useState('standings');
  const [season, setSeason] = useState('S13');
  
  const { data: standings, loading: standingsLoading, error: standingsError } = useStandings(season);
  const { data: players, loading: playersLoading, error: playersError } = usePlayers(season);
  const { data: matches, loading: matchesLoading, error: matchesError } = useMatches(season);

  const tabs = [
    { id: 'standings', label: 'Standings' },
    { id: 'players', label: 'Players' },
    { id: 'matches', label: 'Matches' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'standings':
        if (standingsLoading) return <LoadingState />;
        if (standingsError) return <ErrorState error={standingsError} />;
        return <StandingsTable standings={standings} />;
      
      case 'players':
        if (playersLoading) return <LoadingState />;
        if (playersError) return <ErrorState error={playersError} />;
        return (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {players?.map((player, index) => (
              <PlayerCard key={player.in_game_name} player={player} index={index} />
            ))}
          </div>
        );
      
      case 'matches':
        if (matchesLoading) return <LoadingState />;
        if (matchesError) return <ErrorState error={matchesError} />;
        return (
          <div className="space-y-4">
            {matches?.map((match, index) => (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gray-800 rounded-xl p-4 ${
                  !match.is_played ? 'opacity-60' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center">
                      {match.team_a_logo ? (
                        <img src={match.team_a_logo} alt="" className="w-full h-full object-cover rounded-full" />
                      ) : (
                        <span className="text-lg font-bold text-gray-400">
                          {match.team_a_name?.charAt(0)}
                        </span>
                      )}
                    </div>
                    <span className="text-white font-bold">{match.team_a_name}</span>
                  </div>
                  
                  <div className="px-4">
                    {match.is_played ? (
                      <div className="text-2xl font-bold text-white">
                        {match.score_a} - {match.score_b}
                        {match.winner && (
                          <span className="block text-xs text-purple-400 text-center">
                            {match.winner} wins
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-gray-500 text-sm">vs</span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3 flex-1 justify-end">
                    <span className="text-white font-bold">{match.team_b_name}</span>
                    <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center">
                      {match.team_b_logo ? (
                        <img src={match.team_b_logo} alt="" className="w-full h-full object-cover rounded-full" />
                      ) : (
                        <span className="text-lg font-bold text-gray-400">
                          {match.team_b_name?.charAt(0)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="mt-2 text-center text-gray-500 text-sm">
                  {match.match_date && new Date(match.match_date).toLocaleDateString('en-PH', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">MPL PH Esports</h1>
        <p className="text-gray-400">Follow the Philippine professional league</p>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-xl font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        <select
          value={season}
          onChange={(e) => setSeason(e.target.value)}
          className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-2 text-white focus:outline-none"
        >
          <option value="S13">Season 13</option>
          <option value="S12">Season 12</option>
          <option value="S11">Season 11</option>
        </select>
      </div>

      {renderContent()}
    </div>
  );
}

function LoadingState() {
  return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="animate-spin text-4xl">🎮</div>
    </div>
  );
}

function ErrorState({ error }) {
  return (
    <div className="text-center py-12">
      <p className="text-red-400 mb-4">Error: {error}</p>
      <p className="text-gray-500">Make sure the backend is running</p>
    </div>
  );
}

export default EsportsPage;
