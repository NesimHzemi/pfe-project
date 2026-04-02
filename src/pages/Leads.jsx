import { useState, useMemo } from 'react';
import { PageHeader } from '../components/Common/PageHeader';
import { FilterBar } from '../components/Leads/FilterBar';
import { LeadTable } from '../components/Leads/LeadTable';
import { leadsData } from '../data/leadsData';
import '../styles/Leads.css';

export function Leads() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedSource, setSelectedSource] = useState('');

  // Filter and search leads
  const filteredLeads = useMemo(() => {
    return leadsData.leads.filter((lead) => {
      const matchesSearch =
        lead.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.entreprise.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = !selectedStatus || lead.statut === selectedStatus;
      const matchesSource = !selectedSource || lead.source === selectedSource;

      return matchesSearch && matchesStatus && matchesSource;
    });
  }, [searchQuery, selectedStatus, selectedSource]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleFilterStatus = (status) => {
    setSelectedStatus(status);
  };

  const handleFilterSource = (source) => {
    setSelectedSource(source);
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedStatus('');
    setSelectedSource('');
  };

  const handleEdit = (leadId) => {
    console.log('Edit lead:', leadId);
    // Future: Open edit modal or navigate to detail page
  };

  const handleDelete = (leadId) => {
    console.log('Delete lead:', leadId);
    // Future: Delete with confirmation
  };

  return (
    <div className="page">
      {/* Page Header */}
      <PageHeader
        title="Leads"
        subtitle="Gérez et suivez vos leads potentiels. Filtrez par statut et source."
        icon="👥"
        action={<button className="btn btn--primary">+ Créer un Lead</button>}
      />

      {/* Filter Bar */}
      <FilterBar
        onSearch={handleSearch}
        onFilterStatus={handleFilterStatus}
        onFilterSource={handleFilterSource}
        onReset={handleReset}
        sources={leadsData.sources}
        statuses={leadsData.statuses}
      />

      {/* Results Info */}
      <div className="leads__info">
        <p className="leads__count">
          {filteredLeads.length} lead{filteredLeads.length !== 1 ? 's' : ''} trouvé{filteredLeads.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Leads Table */}
      <LeadTable
        leads={filteredLeads}
        onEdit={handleEdit}
        onDelete={handleDelete}
        statusColorMap={{
          'Nouveau': 'blue',
          'Contacté': 'yellow',
          'Qualifié': 'green',
          'Non Qualifié': 'red'
        }}
        statusMap={leadsData.statuses}
      />
    </div>
  );
}
