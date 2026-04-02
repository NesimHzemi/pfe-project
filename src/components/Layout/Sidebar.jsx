import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navigationItems } from '../../data/navigationItems';
import '../../styles/Sidebar.css';

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside className={`sidebar ${isCollapsed ? 'sidebar--collapsed' : ''}`}>
      {/* Logo Area */}
      <div className="sidebar__header">
        <div className="sidebar__logo">
          <span className="sidebar__logo-icon">🚀</span>
          {!isCollapsed && <span className="sidebar__logo-text">CRM Pro</span>}
        </div>
        <button
          className="sidebar__toggle"
          onClick={() => setIsCollapsed(!isCollapsed)}
          aria-label={isCollapsed ? 'Dépliez la barre' : 'Repliez la barre'}
        >
          {isCollapsed ? '→' : '←'}
        </button>
      </div>

      {/* Navigation */}
      <nav className="sidebar__nav">
        <ul className="sidebar__list">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.id} className="sidebar__item">
                <Link
                  to={item.path}
                  className={`sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
                  title={isCollapsed ? item.label : ''}
                >
                  <span className="sidebar__icon">{item.icon}</span>
                  {!isCollapsed && <span className="sidebar__label">{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="sidebar__footer">
        {!isCollapsed && <p className="sidebar__version">v1.0.0</p>}
      </div>
    </aside>
  );
}
