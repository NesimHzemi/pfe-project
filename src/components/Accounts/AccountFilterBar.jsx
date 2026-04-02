import { useState } from 'react';
import '../../styles/AccountFilterBar.css';

export function AccountFilterBar({ onSearch, onFilterIndustry, onFilterStatus, onReset, industries, statuses }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  const handleIndustryChange = (e) => {
    const value = e.target.value;
    setSelectedIndustry(value);
    onFilterIndustry(value);
  };

  const handleStatusChange = (e) => {
    const value = e.target.value;
    setSelectedStatus(value);
    onFilterStatus(value);
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedIndustry('');
    setSelectedStatus('');
    onReset();
  };

  const hasActiveFilters = searchQuery || selectedIndustry || selectedStatus;

  return (
    <div className="account-filter-bar">
      {/* Search Input */}
      <div className="account-filter-bar__search">
        <input
          type="text"
          className="account-filter-bar__search-input"
          placeholder="Rechercher par nom ou ville..."
          value={searchQuery}
          onChange={handleSearch}
        />
        <span className="account-filter-bar__search-icon">🔍</span>
      </div>

      {/* Filter Toggle */}
      <button
        className={`account-filter-bar__toggle ${showFilters ? 'account-filter-bar__toggle--active' : ''}`}
        onClick={() => setShowFilters(!showFilters)}
      >
        ⚙️ Filtres {hasActiveFilters && <span className="account-filter-bar__badge">2</span>}
      </button>

      {/* Filters */}
      {showFilters && (
        <div className="account-filter-bar__filters">
          {/* Industry Filter */}
          <div className="account-filter-bar__group">
            <label className="account-filter-bar__label">Secteur</label>
            <select
              className="account-filter-bar__select"
              value={selectedIndustry}
              onChange={handleIndustryChange}
            >
              <option value="">Tous les secteurs</option>
              {industries.map((industry) => (
                <option key={industry.value} value={industry.value}>
                  {industry.label}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="account-filter-bar__group">
            <label className="account-filter-bar__label">Statut</label>
            <select
              className="account-filter-bar__select"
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
              className="account-filter-bar__reset"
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
