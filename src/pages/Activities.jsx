import { useState, useMemo } from 'react';
import { PageHeader } from '../components/Common/PageHeader';
import { ActivityFilterBar } from '../components/Activities/ActivityFilterBar';
import { ActivityTable } from '../components/Activities/ActivityTable';
import { activitiesData } from '../data/activitiesData';
import '../styles/Activities.css';

export function Activities() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedOwner, setSelectedOwner] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const filteredActivities = useMemo(() => {
    return activitiesData.filter(activity => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch =
        activity.sujet.toLowerCase().includes(searchLower) ||
        activity.relatifA.toLowerCase().includes(searchLower) ||
        activity.proprietaire.toLowerCase().includes(searchLower) ||
        activity.notes.toLowerCase().includes(searchLower);

      const matchesType = !selectedType || activity.type === selectedType;
      const matchesOwner = !selectedOwner || activity.proprietaire === selectedOwner;
      const matchesStatus = !selectedStatus || activity.statut === selectedStatus;

      return matchesSearch && matchesType && matchesOwner && matchesStatus;
    });
  }, [searchTerm, selectedType, selectedOwner, selectedStatus]);

  const handleReset = () => {
    setSearchTerm('');
    setSelectedType('');
    setSelectedOwner('');
    setSelectedStatus('');
  };

  return (
    <div className="page">
      <PageHeader
        title="Activités"
        subtitle="Gérez et suivez vos activités commerciales"
        icon="📅"
        action={<button className="btn btn--primary">+ Nouvelle Activité</button>}
      />

      <ActivityFilterBar
        searchTerm={searchTerm}
        selectedType={selectedType}
        selectedOwner={selectedOwner}
        selectedStatus={selectedStatus}
        onSearchChange={setSearchTerm}
        onTypeChange={setSelectedType}
        onOwnerChange={setSelectedOwner}
        onStatusChange={setSelectedStatus}
        onReset={handleReset}
      />

      <div className="activities-result-count">
        {filteredActivities.length} activité{filteredActivities.length !== 1 ? 's' : ''} trouvée{filteredActivities.length !== 1 ? 's' : ''}
      </div>

      <ActivityTable activities={filteredActivities} />
    </div>
  );
}
