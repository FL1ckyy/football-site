import { Link, useLocation } from 'react-router-dom';
import '../App.css';

function Header() {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <div className="logo">Football</div>
          <div className="logo-text">
            <h1>Football Stats</h1>
            <p className="logo-subtitle">Сезон 2025/26</p>
          </div>
        </div>
        
        <nav className="nav-menu">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            Главная
          </Link>
          <Link 
            to="/news" 
            className={`nav-link ${isActive('/news') ? 'active' : ''}`}
          >
            Новости
          </Link>
          <Link 
            to="/standings" 
            className={`nav-link ${isActive('/standings') ? 'active' : ''}`}
          >
            Таблицы
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
