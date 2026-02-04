import { useEffect, useState } from 'react';
import './StandingsPage.css';

const COMPETITIONS = [
  { id: 'PL', name: 'Английская Премьер-лига', country: 'Англия' },
  { id: 'PD', name: 'Ла Лига', country: 'Испания' },
  { id: 'SA', name: 'Серия A', country: 'Италия' },
  { id: 'BL1', name: 'Бундеслига', country: 'Германия' },
  { id: 'FL1', name: 'Лига 1', country: 'Франция' },
  { id: 'DED', name: 'Эредивизи', country: 'Нидерланды' }
];

function StandingsPage() {
  const [selected, setSelected] = useState('PL');
  const [standings, setStandings] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!selected) return;
    
    setLoading(true);
    setError(null);
    
    fetch(`/api/competitions/${selected}/standings`)
      .then(response => {
        if (!response.ok) throw new Error(`Ошибка ${response.status}`);
        return response.json();
      })
      .then(data => {
        setStandings(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Ошибка загрузки:', err);
        setError('Не удалось загрузить таблицу. Попробуйте позже.');
        setLoading(false);
      });
  }, [selected]);

  const getCompetitionName = (id) => {
    const comp = COMPETITIONS.find(c => c.id === id);
    return comp ? comp.name : 'Неизвестный чемпионат';
  };

  return (
    <div className="standings-container">
      <div className="standings-header">
        <h1>Таблицы чемпионатов 2025/26</h1>
        <p className="season-info">Сезон: {standings?.season?.startDate?.split('-')[0] || '2025'} - {standings?.season?.endDate?.split('-')[0] || '2026'}</p>
      </div>
      
      <div className="competition-selector">
        {COMPETITIONS.map(comp => (
          <button
            key={comp.id}
            className={`comp-btn ${selected === comp.id ? 'active' : ''}`}
            onClick={() => setSelected(comp.id)}
            title={comp.country}
          >
            <span className="comp-name">{comp.name}</span>
            <span className="comp-country">{comp.country}</span>
          </button>
        ))}
      </div>
      
      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Загрузка таблицы {getCompetitionName(selected)}...</p>
        </div>
      )}
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
      
      {standings && standings.standings && standings.standings[0] && (
        <div className="standings-card">
          <div className="table-header">
            <h2>{standings.competition.name} - Тур {standings.season.currentMatchday}</h2>
            <div className="league-info">
              <img src={standings.competition.emblem} alt={standings.competition.name} className="league-logo" />
              <span>{standings.area.name}</span>
            </div>
          </div>
          
          <div className="table-container">
            <table className="standings-table">
              <thead>
                <tr>
                  <th className="position-col">#</th>
                  <th className="team-col">Команда</th>
                  <th className="stats-col">И</th>
                  <th className="stats-col">В</th>
                  <th className="stats-col">Н</th>
                  <th className="stats-col">П</th>
                  <th className="stats-col">Голы</th>
                  <th className="stats-col">±</th>
                  <th className="points-col">Очки</th>
                  <th className="form-col">Форма</th>
                </tr>
              </thead>
              <tbody>
                {standings.standings[0].table.map((row, index) => {
                  const positionClass = 
                    row.position <= 4 ? 'champions-league' :
                    row.position <= 6 ? 'europa-league' :
                    row.position >= 18 ? 'relegation' : '';
                  
                  return (
                    <tr key={row.position} className={positionClass}>
                      <td className="position-cell">
                        <span className="position-badge">{row.position}</span>
                      </td>
                      <td className="team-cell">
                        <div className="team-info">
                          <img src={row.team.crest} alt={row.team.name} className="team-crest" />
                          <div className="team-details">
                            <span className="team-name">{row.team.shortName || row.team.name}</span>
                            <span className="team-tla">{row.team.tla}</span>
                          </div>
                        </div>
                      </td>
                      <td className="stats-cell">{row.playedGames}</td>
                      <td className="stats-cell">{row.won}</td>
                      <td className="stats-cell">{row.draw}</td>
                      <td className="stats-cell">{row.lost}</td>
                      <td className="goals-cell">
                        <span className="goals-scored">{row.goalsFor}</span>:<span className="goals-conceded">{row.goalsAgainst}</span>
                      </td>
                      <td className={`gd-cell ${row.goalDifference > 0 ? 'positive' : row.goalDifference < 0 ? 'negative' : ''}`}>
                        {row.goalDifference > 0 ? '+' : ''}{row.goalDifference}
                      </td>
                      <td className="points-cell">
                        <strong>{row.points}</strong>
                      </td>
                      <td className="form-cell">
                        {row.form ? (
                          <div className="form-icons">
                            {row.form.split(',').map((result, idx) => (
                              <span key={idx} className={`form-icon ${result.toLowerCase()}`}>
                                {result.charAt(0)}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="no-form">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          <div className="table-legend">
            <div className="legend-item">
              <span className="legend-color champions-league"></span>
              <span>Лига чемпионов</span>
            </div>
            <div className="legend-item">
              <span className="legend-color europa-league"></span>
              <span>Лига Европы</span>
            </div>
            <div className="legend-item">
              <span className="legend-color relegation"></span>
              <span>Вылет</span>
            </div>
          </div>
          
          <div className="table-footer">
            <p className="data-source">
              Данные предоставлены: <a href="https://www.football-data.org" target="_blank" rel="noopener noreferrer">Football-Data.org</a>
            </p>
            <p className="last-updated">
              Обновлено: {new Date().toLocaleDateString('ru-RU')} {new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>
      )}
      
      {standings && !standings.standings && !loading && (
        <div className="no-data">
          Нет данных о таблице для выбранного чемпионата
        </div>
      )}
    </div>
  );
}

export default StandingsPage;
