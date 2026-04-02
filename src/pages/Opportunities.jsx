import { useState, useMemo } from 'react';
import { PageHeader } from '../components/Common/PageHeader';
import { OpportunityFilterBar } from '../components/Opportunities/OpportunityFilterBar';
import { OpportunitySummary } from '../components/Opportunities/OpportunitySummary';
import { OpportunityTable } from '../components/Opportunities/OpportunityTable';
import { opportunitiesData } from '../data/opportunitiesData';
import '../styles/Opportunities.css';

export function Opportunities() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStage, setSelectedStage] = useState('');
  const [selectedOwner, setSelectedOwner] = useState('');

  // Filter and search opportunities
  const filteredOpportunities = useMemo(() => {
    return opportunitiesData.opportunities.filter((opp) => {
      const matchesSearch =
        opp.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opp.compte.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStage = !selectedStage || opp.etape === selectedStage;
      const matchesOwner = !selectedOwner || opp.proprietaire === selectedOwner;

      return matchesSearch && matchesStage && matchesOwner;
    });
  }, [searchQuery, selectedStage, selectedOwner]);

  // Calculate summary metrics
  const metrics = useMemo(() => {
    const openOpps = opportunitiesData.opportunities.filter(
      (opp) => opp.etape !== 'Fermé - Gagné' && opp.etape !== 'Fermé - Perdu'
    );

    const totalValue = openOpps.reduce((sum, opp) => sum + opp.valeur, 0);

    // Won this month (March 2024)
    const wonThisMonth = opportunitiesData.opportunities
      .filter((opp) => {
        const oppDate = new Date(opp.dateClôture);
        return (
          opp.etape === 'Fermé - Gagné' &&
          oppDate.getMonth() === 2 && // March is month 2
          oppDate.getFullYear() === 2024
        );
      })
      .reduce((sum, opp) => sum + opp.valeur, 0);

    // Conversion rate
    const closed = opportunitiesData.opportunities.filter(
      (opp) => opp.etape === 'Fermé - Gagné' || opp.etape === 'Fermé - Perdu'
    );
    const won = closed.filter((opp) => opp.etape === 'Fermé - Gagné').length;
    const conversionRate = closed.length > 0 ? Math.round((won / closed.length) * 100) : 0;

    return {
      totalOpen: openOpps.length,
      totalValue,
      wonThisMonth: wonThisMonth / 1000, // in thousands for display
      conversionRate
    };
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleFilterStage = (stage) => {
    setSelectedStage(stage);
  };

  const handleFilterOwner = (owner) => {
    setSelectedOwner(owner);
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedStage('');
    setSelectedOwner('');
  };

  const handleEdit = (oppId) => {
    console.log('Edit opportunity:', oppId);
    // Future: Open edit modal or navigate to detail page
  };

  const handleDelete = (oppId) => {
    console.log('Delete opportunity:', oppId);
    // Future: Delete with confirmation
  };

  return (
    <div className="page">
      {/* Page Header */}
      <PageHeader
        title="Opportunités"
        subtitle="Suivi de votre pipeline de ventes. Gérez vos opportunités par étape."
        icon="🎯"
        action={<button className="btn btn--primary">+ Créer une Opportunité</button>}
      />

      {/* Summary Cards */}
      <OpportunitySummary
        totalOpen={metrics.totalOpen}
        totalValue={metrics.totalValue}
        wonThisMonth={metrics.wonThisMonth}
        conversionRate={metrics.conversionRate}
      />

      {/* Filter Bar */}
      <OpportunityFilterBar
        onSearch={handleSearch}
        onFilterStage={handleFilterStage}
        onFilterOwner={handleFilterOwner}
        onReset={handleReset}
        stages={opportunitiesData.stages}
        owners={opportunitiesData.owners}
      />

      {/* Results Info */}
      <div className="opportunities__info">
        <p className="opportunities__count">
          {filteredOpportunities.length} opportunité{filteredOpportunities.length !== 1 ? 's' : ''} trouvée{filteredOpportunities.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Opportunities Table */}
      <OpportunityTable
        opportunities={filteredOpportunities}
        onEdit={handleEdit}
        onDelete={handleDelete}
        stageColorMap={{
          'Prospection': 'blue',
          'Qualification': 'cyan',
          'Proposition': 'yellow',
          'Négociation': 'orange',
          'Fermé - Gagné': 'green',
          'Fermé - Perdu': 'red'
        }}
        stageMap={opportunitiesData.stages}
      />
    </div>
  );
}
