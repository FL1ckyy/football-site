import { Link } from 'react-router-dom';
import './HomePage.css';

function HomePage() {
  const currentYear = 2025;
  const nextYear = 2026;
  
  const featuredLeagues = [
    { id: 'PL', name: 'Premier League', country: 'Англия', matches: 380, teams: 20 },
    { id: 'PD', name: 'La Liga', country: 'Испания', matches: 380, teams: 20 },
    { id: 'SA', name: 'Serie A', country: 'Италия', matches: 380, teams: 20 },
    { id: 'BL1', name: 'Bundesliga', country: 'Германия', matches: 306, teams: 18 },
  ];
  
  const topScorers = [
    { name: 'Эрлинг Холанд', team: 'Манчестер Сити', goals: 24, assists: 8 },
    { name: 'Килиан Мбаппе', team: 'Реал Мадрид', goals: 22, assists: 10 },
    { name: 'Винисиус Жуниор', team: 'Реал Мадрид', goals: 19, assists: 12 },
    { name: 'Хари Кейн', team: 'Бавария', goals: 18, assists: 9 },
  ];

  return (
    <div className="home-container">
      {/* Герой-секция */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Добро пожаловать на футбольный портал 
            <span className="season-highlight"> {currentYear}/{nextYear.toString().slice(-2)}</span>
          </h1>
          <p className="hero-subtitle">
            Самые актуальные новости, статистика и таблицы европейских чемпионатов в реальном времени
          </p>
          <div className="hero-buttons">
            <Link to="/news" className="btn btn-primary">
              Читать новости
            </Link>
            <Link to="/standings" className="btn btn-secondary">
              Смотреть таблицы
            </Link>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <div className="stat-number">6</div>
            <div className="stat-label">Топ-лиг</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">380+</div>
            <div className="stat-label">Матчей за сезон</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Обновление данных</div>
          </div>
        </div>
      </section>

      {/* Секция чемпионатов */}
      <section className="leagues-section">
        <h2>Основные чемпионаты</h2>
        <p className="section-description">
          Следите за таблицами топ-европейских лиг сезона {currentYear}/{nextYear.toString().slice(-2)}
        </p>
        
        <div className="leagues-grid">
          {featuredLeagues.map(league => (
            <Link to="/standings" key={league.id} className="league-card">
              <div className="league-header">
                <h3>{league.name}</h3>
                <span className="league-country">{league.country}</span>
              </div>
              <div className="league-stats">
                <div className="league-stat">
                  <span className="stat-value">{league.teams}</span>
                  <span className="stat-label">команд</span>
                </div>
                <div className="league-stat">
                  <span className="stat-value">{league.matches}</span>
                  <span className="stat-label">матчей</span>
                </div>
              </div>
              <div className="league-action">
                <span className="action-text">Смотреть таблицу →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Секция лучших бомбардиров */}
      <section className="scorers-section">
        <h2>Лучшие бомбардиры сезона</h2>
        <div className="scorers-table">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Игрок</th>
                <th>Команда</th>
                <th>Голы</th>
                <th>Ассисты</th>
                <th>Г+П</th>
              </tr>
            </thead>
            <tbody>
              {topScorers.map((player, index) => (
                <tr key={index}>
                  <td className="rank">{index + 1}</td>
                  <td className="player">
                    <strong>{player.name}</strong>
                  </td>
                  <td className="team">{player.team}</td>
                  <td className="goals">{player.goals}</td>
                  <td className="assists">{player.assists}</td>
                  <td className="total">
                    <strong>{player.goals + player.assists}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">*Данные обновляются после каждого тура</p>
      </section>

      {/* Секция финального призыва */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Не пропустите важные события!</h2>
          <p>
            Подпишитесь на обновления, чтобы первыми получать новости о трансферах, 
            результатах матчей и изменениях в таблицах.
          </p>
          <div className="cta-form">
            <input 
              type="email" 
              placeholder="Ваш email" 
              className="email-input"
            />
            <button className="subscribe-btn">
              Подписаться
            </button>
          </div>
          <p className="privacy-note">
            Нажимая кнопку, вы соглашаетесь с нашей политикой конфиденциальности
          </p>
        </div>
      </section>

      {/* Информация об API */}
      <footer className="api-footer">
        <p>
          Данные предоставлены API{' '}
          <a href="https://www.football-data.org" target="_blank" rel="noopener noreferrer">
            Football-Data.org
          </a>
        </p>
        <p className="copyright">
          © {currentYear} Football Stats Portal. Все права защищены.
        </p>
      </footer>
    </div>
  );
}

export default HomePage;
