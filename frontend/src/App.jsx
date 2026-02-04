import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import HomePage from './components/HomePage';
import NewsPage from './components/NewsPage';
import StandingsPage from './components/StandingsPage';
import Header from './components/Header';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <div className="main-container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/standings" element={<StandingsPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
