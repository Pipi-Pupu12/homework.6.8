import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [characters, setCharacters] = useState([]);
  const [stats, setStats] = useState({ count: 0, locations: 0, episodes: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const charRes = await fetch('https://rickandmortyapi.com/api/character');
        const charData = await charRes.json();
        setCharacters(charData.results);
        setStats({ 
          count: charData.info.count, 
          locations: 126, 
          episodes: 51 
        });
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="site-wrapper">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <img src="https://rickandmortyapi.com/icons/icon-72x72.png" alt="Logo" />
          </div>
          <nav className="nav">
            <a href="#">Документы</a>
            <a href="#">О</a>
            <button className="support-btn">ПОДДЕРЖИТЕ НАС</button>
          </nav>
        </div>
      </header>

      <section className="hero">
        <h1>API Рика и Морти</h1>
      </section>

      <main className="main-content">
        <div className="characters-grid">
          {characters.map((char) => (
            <div key={char.id} className="character-card">
              <div className="character-image">
                <img src={char.image} alt={char.name} />
              </div>
              <div className="character-info">
                <div className="section">
                  <h2>{char.name}</h2>
                  <span className="status">
                    <span className={`status-icon ${char.status.toLowerCase()}`}></span>
                    {char.status === 'Alive' ? 'Живой' : char.status === 'Dead' ? 'Мертв' : 'Неизвестно'} - {char.species}
                  </span>
                </div>
                <div className="section">
                  <span className="text-gray">Последнее известное местоположение:</span>
                  <p>{char.location.name}</p>
                </div>
                <div className="section">
                  <span className="text-gray">Впервые появилось в:</span>
                  <p>{char.origin.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="footer">
        <div className="footer-stats">
          <span>СИМВОЛОВ: {stats.count}</span>
          <span>ЛОКАЦИЙ: {stats.locations}</span>
          <span>ЭПИЗОДОВ: {stats.episodes}</span>
        </div>
        <div className="server-status">
          СТАТУС СЕРВЕРА <span className="status-dot"></span>
        </div>
        <div className="footer-logos">
          <span className="powered-by">Powered by Netlify</span>
          <span className="powered-by">Powered by Stellate</span>
          <span className="powered-by">Powered by DigitalOcean</span>
        </div>
        <div className="footer-author">
          <span>Автор: <strong>Аксель Фухрманн</strong>, 2026 год</span>
        </div>
      </footer>
    </div>
  )
}

export default App