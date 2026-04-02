import { useState } from 'react';
import '../../styles/FilterBar.css';

export function FilterBar({ onSearch, onFilterStatus, onFilterSource, onReset, sources, statuses }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedSource, setSelectedSource] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  const handleStatusChange = (e) => {
    const value = e.target.value;
    setSelectedStatus(value);
    onFilterStatus(value);
  };

  const handleSourceChange = (e) => {
    const value = e.target.value;
    setSelectedSource(value);
    onFilterSource(value);
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedStatus('');
    setSelectedSource('');
    onReset();
  };

  const hasActiveFilters = searchQuery || selectedStatus || selectedSource;

  return (
    <div className="filter-bar">
      {/* Search Input */}
      <div className="filter-bar__search">
        <input
          type="text"
          className="filter-bar__search-input"
          placeholder="Rechercher par nom ou entreprise..."
          value={searchQuery}
          onChange={handleSearch}
        />
        <span className="filter-bar__search-icon">🔍</span>
      </div>

      {/* Filter Toggle */}
      <button
        className={`filter-bar__toggle ${showFilters ? 'filter-bar__toggle--active' : ''}`}
        onClick={() => setShowFilters(!showFilters)}
      >
        ⚙️ Filtres {hasActiveFilters && <span className="filter-bar__badge">2</span>}
      </button>

      {/* Filters */}
      {showFilters && (
        <div className="filter-bar__filters">
          {/* Status Filter */}
          <div className="filter-bar__group">
            <label className="filter-bar__label">Statut</label>
            <select
              className="filter-bar__select"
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

          {/* Source Filter */}
          <div className="filter-bar__group">
            <label className="filter-bar__label">Source</label>
            <select
              className="filter-bar__select"
              value={selectedSource}
              onChange={handleSourceChange}
            >
              <option value="">Toutes les sources</option>
              {sources.map((source) => (
                <option key={source.value} value={source.value}>
                  {source.label}
                </option>
              ))}
            </select>
          </div>

          {/* Reset Button */}
          {hasActiveFilters && (
            <button
              className="filter-bar__reset"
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
