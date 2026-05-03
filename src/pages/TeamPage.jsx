import { useParams, useNavigate } from 'react-router-dom';
import { mseriesData } from '../data/mseriesData';
import PlayerCard from '../components/PlayerCard';
import ImageGallery from '../components/ImageGallery';

function TeamPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const team = mseriesData[id];

  if (!team) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a 0%, #1a0d2e 50%, #16213e 100%)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{ textAlign: 'center', background: 'rgba(31,41,55,0.8)', padding: '2rem', borderRadius: '1rem', backdropFilter: 'blur(10px)' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Team Not Found</h1>
          <button 
            onClick={() => navigate('/')}
            style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', color: 'white', border: 'none', padding: '1rem 2rem', borderRadius: '0.75rem', cursor: 'pointer', fontSize: '1.1rem', boxShadow: '0 10px 30px rgba(59,130,246,0.4)', transition: 'all 0.3s ease' }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            ← Back to Champions Gallery
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a 0%, #1a0d2e 50%, #16213e 100%)', color: 'white', padding: '2rem 1rem', fontFamily: 'system-ui' }}>
      {/* Sticky Back Button */}
      <button 
        onClick={() => navigate('/')}
        style={{ 
          position: 'sticky', top: '1rem', zIndex: 10,
          color: '#60a5fa', background: 'rgba(31,41,55,0.9)', 
          border: '1px solid rgba(96,165,250,0.3)', 
          fontSize: '1rem', fontWeight: '600',
          padding: '0.75rem 1.5rem', borderRadius: '0.5rem',
          cursor: 'pointer', backdropFilter: 'blur(20px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          transition: 'all 0.3s ease',
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          marginBottom: '3rem'
        }}
        onMouseEnter={(e) => {
          e.target.style.background = 'rgba(59,130,246,0.2)';
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 12px 40px rgba(59,130,246,0.4)';
        }}
        onMouseLeave={(e) => {
          e.target.style.background = 'rgba(31,41,55,0.9)';
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 8px 32px rgba(0,0,0,0.3)';
        }}
      >
        ← Back to Gallery
      </button>

      {/* Hero Section */}
      <section style={{ textAlign: 'center', marginBottom: '4rem', position: 'relative' }}>
        <div style={{ 
          position: 'relative', 
          background: 'rgba(31,41,55,0.6)', 
          borderRadius: '2rem', 
          padding: '3rem 2rem', 
          backdropFilter: 'blur(20px)', 
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)'
        }}>
          <div style={{ position: 'absolute', top: '-50px', left: '50%', transform: 'translateX(-50%)', width: '120px', height: '120px', background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 'bold', boxShadow: '0 0 40px rgba(251,191,36,0.6)' }}>
            🏆
          </div>
          <img 
            src={team.championPhoto}
            alt={team.teamName}
            style={{ 
              width: 'min(80vw, 400px)', 
              height: 'min(50vw, 250px)', 
              objectFit: 'cover', 
              borderRadius: '1.5rem', 
              marginBottom: '2rem', 
              display: 'block', 
              margin: '0 auto',
              boxShadow: '0 20px 60px rgba(0,0,0,0.4)'
            }}
          />
          <h1 style={{ 
            fontSize: 'clamp(2rem, 5vw, 4rem)', 
            marginBottom: '1rem',
            background: 'linear-gradient(135deg, #ffffff, #e5e7eb, #fbbf24)', 
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: '900'
          }}>{team.teamName}</h1>
          <p style={{ color: '#a1a1aa', fontSize: '1.3rem', marginBottom: '1.5rem' }}>
            {team.year} World Champions • {team.region}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', maxWidth: '800px', margin: '0 auto 2rem' }}>
            <div style={{ background: 'rgba(96,165,250,0.2)', padding: '1rem', borderRadius: '1rem', border: '1px solid rgba(96,165,250,0.3)' }}>
              <p style={{ color: '#60a5fa', fontSize: '0.9rem', marginBottom: '0.25rem', fontWeight: '600' }}>GRAND FINALS</p>
              <p style={{ fontSize: '1.3rem', fontWeight: '700' }}>{team.grandFinals.score} vs {team.grandFinals.opponent}</p>
            </div>
            <div style={{ background: 'rgba(251,191,36,0.2)', padding: '1rem', borderRadius: '1rem', border: '1px solid rgba(251,191,36,0.3)' }}>
              <p style={{ color: '#fbbf24', fontSize: '0.9rem', marginBottom: '0.25rem', fontWeight: '600' }}>PRIZE POOL</p>
              <p style={{ fontSize: '1.3rem', fontWeight: '700' }}>{team.prize}</p>
            </div>
          </div>
          <p style={{ fontSize: '1.2rem', color: '#d1d5db', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
            {team.description}
          </p>
        </div>
      </section>

      {/* Roster Section */}
      <section style={{ marginBottom: '4rem' }}>
<h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', marginBottom: '2rem', background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: '800' }}>
          Main Roster
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {team.players.map((player, idx) => (
            <PlayerCard key={idx} player={player} />
          ))}
        </div>
      </section>

      {/* Subs & Coach */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
          <div>
<h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: '#60a5fa' }}>Substitutes</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
              {team.substitutes.map((sub, idx) => (
                <PlayerCard key={idx} player={sub} />
              ))}
            </div>
          </div>
          <div>
<h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: '#fbbf24' }}>Head Coach</h3>
            <PlayerCard player={team.coach} />
          </div>
        </div>
      </section>

      {/* Staff */}
      {team.coachingStaff && team.coachingStaff.length > 0 && (
        <section style={{ marginBottom: '4rem' }}>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: '#9ca3af' }}>Coaching Staff</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {team.coachingStaff.map((staff, idx) => (
              <div key={idx} style={{ 
                background: 'rgba(31,41,55,0.6)', 
                padding: '1rem 1.5rem', 
                borderRadius: '2rem', 
                border: '1px solid rgba(148,163,184,0.3)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(148,163,184,0.2)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(31,41,55,0.6)';
                e.target.style.transform = 'translateY(0)';
              }}
              >
                <div style={{ fontWeight: '600', color: 'white' }}>{staff.name}</div>
                <div style={{ fontSize: '0.9rem', color: '#9ca3af' }}>{staff.role}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Standings */}
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '2rem', color: '#60a5fa' }}>Tournament Performance</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div style={{ background: 'rgba(31,41,55,0.8)', padding: '2rem', borderRadius: '1.5rem', backdropFilter: 'blur(20px)', border: '1px solid rgba(96,165,250,0.2)' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: '#60a5fa' }}>🏅 MPL Regular Season</h3>
            <p><strong>Season:</strong> {team.mplStandings.season}</p>
            <p><strong>Record:</strong> {team.mplStandings.record}</p>
            <p><strong>Placement:</strong> {team.mplStandings.placement}</p>
            <p><strong>Playoffs:</strong> {team.mplStandings.playoffs}</p>
          </div>
          <div style={{ background: 'rgba(31,41,55,0.8)', padding: '2rem', borderRadius: '1.5rem', backdropFilter: 'blur(20px)', border: '1px solid rgba(251,191,36,0.2)' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: '#fbbf24' }}>🏆 M-Series Tournament</h3>
            <p><strong>Group Stage:</strong> {team.mseriesStandings.group}</p>
            <p><strong>Playoffs Run:</strong> {team.mseriesStandings.playoffs}</p>
          </div>
        </div>
      </section>

      {/* MVP */}
      <section style={{ marginBottom: '4rem', textAlign: 'center' }}>
<h2 style={{ fontSize: '2.2rem', marginBottom: '2rem', background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Finals MVP</h2>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', maxWidth: '600px', margin: '0 auto' }}>
          <img 
            src={team.finalsMVP.photo}
            alt={team.finalsMVP.name}
            style={{ 
              width: '180px', 
              height: '180px', 
              borderRadius: '50%', 
              objectFit: 'cover', 
              border: '4px solid #fbbf24',
              boxShadow: '0 0 40px rgba(251,191,36,0.6)'
            }}
          />
          <div>
            <h3 style={{ fontSize: '2.2rem', marginBottom: '0.5rem', fontWeight: '800' }}>{team.finalsMVP.name}</h3>
            <p style={{ color: '#60a5fa', fontSize: '1.3rem', marginBottom: '1rem' }}>{team.finalsMVP.role}</p>
            <blockquote style={{ 
              fontSize: '1.2rem', 
              fontStyle: 'italic', 
              color: '#d1d5db', 
              background: 'rgba(251,191,36,0.1)', 
              padding: '2rem', 
              borderRadius: '1rem', 
              borderLeft: '6px solid #fbbf24',
              lineHeight: 1.6
            }}>
              "{team.finalsMVP.quote}"
            </blockquote>
          </div>
        </div>
      </section>

      {/* Skins */}
      {(team.skins.finalsMVPSkin || team.skins.championshipSkin) && (
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '2rem', color: '#a1a1aa' }}>Skins & Cosmetics</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {team.skins.finalsMVPSkin && (
              <div style={{ 
                background: 'rgba(251,191,36,0.1)', 
                border: '1px solid rgba(251,191,36,0.3)',
                borderRadius: '1.5rem', 
                padding: '2rem', 
                textAlign: 'center',
                backdropFilter: 'blur(10px)'
              }}>
                <h3 style={{ fontSize: '1.5rem', color: '#fbbf24', marginBottom: '1rem' }}>✨ Finals MVP Skin</h3>
                <div style={{ 
                  width: '200px', height: '300px', 
                  background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', 
                  borderRadius: '1rem', 
                  margin: '0 auto 1rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontSize: '1.2rem', 
                  fontWeight: '600', 
                  color: '#1f2937'
                }}>
                  {team.skins.finalsMVPSkin}
                </div>
              </div>
            )}
            {team.skins.championshipSkin && (
              <div style={{ 
                background: 'rgba(59,130,246,0.1)', 
                border: '1px solid rgba(59,130,246,0.3)',
                borderRadius: '1.5rem', 
                padding: '2rem', 
                textAlign: 'center',
                backdropFilter: 'blur(10px)'
              }}>
                <h3 style={{ fontSize: '1.5rem', color: '#60a5fa', marginBottom: '1rem' }}>🎭 Championship Skin</h3>
                <div style={{ 
                  width: '200px', height: '300px', 
                  background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', 
                  borderRadius: '1rem', 
                  margin: '0 auto 1rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontSize: '1.2rem', 
                  fontWeight: '600', 
                  color: 'white'
                }}>
                  {team.skins.championshipSkin}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Gallery */}
      <section>
        <ImageGallery images={team.gallery} />
      </section>

      {/* Bottom Back Button */}
      <div style={{ textAlign: 'center', marginTop: '4rem', paddingTop: '3rem', borderTop: '1px solid rgba(148,163,184,0.3)' }}>
        <button 
          onClick={() => navigate('/')}
          style={{ 
            background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', 
            color: 'white', 
            border: 'none', 
            padding: '1.2rem 3rem', 
            borderRadius: '0.75rem', 
            cursor: 'pointer', 
            fontSize: '1.2rem', fontWeight: '600',
            boxShadow: '0 15px 35px rgba(59,130,246,0.4)',
            transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-4px)';
            e.target.style.boxShadow = '0 20px 45px rgba(59,130,246,0.6)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 15px 35px rgba(59,130,246,0.4)';
          }}
        >
          ← Return to Champions Gallery
        </button>
      </div>
    </div>
  );
}

export default TeamPage;
