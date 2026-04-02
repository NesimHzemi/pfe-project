import { useState } from 'react';
import '../../styles/OpportunityFilterBar.css';

export function OpportunityFilterBar({ onSearch, onFilterStage, onFilterOwner, onReset, stages, owners }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStage, setSelectedStage] = useState('');
  const [selectedOwner, setSelectedOwner] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  const handleStageChange = (e) => {
    const value = e.target.value;
    setSelectedStage(value);
    onFilterStage(value);
  };

  const handleOwnerChange = (e) => {
    const value = e.target.value;
    setSelectedOwner(value);
    onFilterOwner(value);
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedStage('');
    setSelectedOwner('');
    onReset();
  };

  const hasActiveFilters = searchQuery || selectedStage || selectedOwner;

  return (
    <div className="opportunity-filter-bar">
      {/* Search Input */}
      <div className="opportunity-filter-bar__search">
        <input
          type="text"
          className="opportunity-filter-bar__search-input"
          placeholder="Rechercher par nom ou compte..."
          value={searchQuery}
          onChange={handleSearch}
        />
        <span className="opportunity-filter-bar__search-icon">🔍</span>
      </div>

      {/* Filter Toggle */}
      <button
        className={`opportunity-filter-bar__toggle ${showFilters ? 'opportunity-filter-bar__toggle--active' : ''}`}
        onClick={() => setShowFilters(!showFilters)}
      >
        ⚙️ Filtres {hasActiveFilters && <span className="opportunity-filter-bar__badge">2</span>}
      </button>

      {/* Filters */}
      {showFilters && (
        <div className="opportunity-filter-bar__filters">
          {/* Stage Filter */}
          <div className="opportunity-filter-bar__group">
            <label className="opportunity-filter-bar__label">Étape</label>
            <select
              className="opportunity-filter-bar__select"
              value={selectedStage}
              onChange={handleStageChange}
            >
              <option value="">Toutes les étapes</option>
              {stages.map((stage) => (
                <option key={stage.value} value={stage.value}>
                  {stage.label}
                </option>
              ))}
            </select>
          </div>

          {/* Owner Filter */}
          <div className="opportunity-filter-bar__group">
            <label className="opportunity-filter-bar__label">Propriétaire</label>
            <select
              className="opportunity-filter-bar__select"
              value={selectedOwner}
              onChange={handleOwnerChange}
            >
              <option value="">Tous les propriétaires</option>
              {owners.map((owner) => (
                <option key={owner.value} value={owner.value}>
                  {owner.label}
                </option>
              ))}
            </select>
          </div>

          {/* Reset Button */}
          {hasActiveFilters && (
            <button
              className="opportunity-filter-bar__reset"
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
