import { useState } from 'react';
import '../../styles/Navbar.css';

export function Navbar() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Recherche:', searchQuery);
  };

  return (
    <header className="navbar">
      <div className="navbar__container">
        {/* Search Bar */}
        <form className="navbar__search-form" onSubmit={handleSearch}>
          <div className="navbar__search-wrapper">
            <input
              type="text"
              className="navbar__search-input"
              placeholder="Rechercher..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="navbar__search-btn" aria-label="Rechercher">
              🔍
            </button>
          </div>
        </form>

        {/* Right Section */}
        <div className="navbar__right">
          {/* Notifications */}
          <button className="navbar__icon-btn navbar__notification" aria-label="Notifications">
            <span className="navbar__icon">🔔</span>
            <span className="navbar__badge">3</span>
          </button>

          {/* Messages */}
          <button className="navbar__icon-btn navbar__message" aria-label="Messages">
            <span className="navbar__icon">💬</span>
            <span className="navbar__badge">1</span>
          </button>

          {/* User Profile */}
          <div className="navbar__profile">
            <button
              className="navbar__profile-btn"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              aria-label="Profil utilisateur"
            >
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                alt="Avatar"
                className="navbar__avatar"
              />
              <span className="navbar__username">Jean Dupont</span>
            </button>

            {/* Profile Dropdown */}
            {isProfileOpen && (
              <div className="navbar__dropdown">
                <div className="navbar__dropdown-header">
                  <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                    alt="Avatar"
                    className="navbar__dropdown-avatar"
                  />
                  <div>
                    <p className="navbar__dropdown-name">Jean Dupont</p>
                    <p className="navbar__dropdown-email">jean.dupont@company.com</p>
                  </div>
                </div>
                <ul className="navbar__dropdown-menu">
                  <li>
                    <a href="#" className="navbar__dropdown-item">
                      👤 Mon Profil
                    </a>
                  </li>
                  <li>
                    <a href="#" className="navbar__dropdown-item">
                      ⚙️ Préférences
                    </a>
                  </li>
                  <li>
                    <a href="#" className="navbar__dropdown-item">
                      🔒 Sécurité
                    </a>
                  </li>
                  <li className="navbar__dropdown-divider"></li>
                  <li>
                    <a href="#" className="navbar__dropdown-item navbar__dropdown-logout">
                      🚪 Déconnexion
                    </a>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
