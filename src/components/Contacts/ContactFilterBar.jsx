import { useState } from 'react';
import '../../styles/ContactFilterBar.css';

export function ContactFilterBar({ onSearch, onFilterAccount, onFilterStatus, onReset, accounts, statuses }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAccount, setSelectedAccount] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  const handleAccountChange = (e) => {
    const value = e.target.value;
    setSelectedAccount(value);
    onFilterAccount(value);
  };

  const handleStatusChange = (e) => {
    const value = e.target.value;
    setSelectedStatus(value);
    onFilterStatus(value);
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedAccount('');
    setSelectedStatus('');
    onReset();
  };

  const hasActiveFilters = searchQuery || selectedAccount || selectedStatus;

  return (
    <div className="contact-filter-bar">
      {/* Search Input */}
      <div className="contact-filter-bar__search">
        <input
          type="text"
          className="contact-filter-bar__search-input"
          placeholder="Rechercher par nom ou poste..."
          value={searchQuery}
          onChange={handleSearch}
        />
        <span className="contact-filter-bar__search-icon">🔍</span>
      </div>

      {/* Filter Toggle */}
      <button
        className={`contact-filter-bar__toggle ${showFilters ? 'contact-filter-bar__toggle--active' : ''}`}
        onClick={() => setShowFilters(!showFilters)}
      >
        ⚙️ Filtres {hasActiveFilters && <span className="contact-filter-bar__badge">2</span>}
      </button>

      {/* Filters */}
      {showFilters && (
        <div className="contact-filter-bar__filters">
          {/* Account Filter */}
          <div className="contact-filter-bar__group">
            <label className="contact-filter-bar__label">Compte</label>
            <select
              className="contact-filter-bar__select"
              value={selectedAccount}
              onChange={handleAccountChange}
            >
              <option value="">Tous les comptes</option>
              {accounts.map((account) => (
                <option key={account.value} value={account.value}>
                  {account.label}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="contact-filter-bar__group">
            <label className="contact-filter-bar__label">Statut</label>
            <select
              className="contact-filter-bar__select"
              value={selectedStatus}
              onChange={handleStatusChange}
            >
              <option value="">Tous les statuts</option>
              {statuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>

          {/* Reset Button */}
          {hasActiveFilters && (
            <button
              className="contact-filter-bar__reset"
              onClick={handleReset}
            >
              🔄 Réinitialiser
            </button>
          )}
        </div>
      )}
    </div>
  );
}
