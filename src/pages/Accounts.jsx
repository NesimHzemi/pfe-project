import { useState, useMemo } from 'react';
import { PageHeader } from '../components/Common/PageHeader';
import { AccountFilterBar } from '../components/Accounts/AccountFilterBar';
import { AccountSummary } from '../components/Accounts/AccountSummary';
import { AccountTable } from '../components/Accounts/AccountTable';
import { accountsData } from '../data/accountsData';
import '../styles/Accounts.css';

export function Accounts() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  // Filter and search accounts
  const filteredAccounts = useMemo(() => {
    return accountsData.accounts.filter((account) => {
      const matchesSearch =
        account.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
        account.ville.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesIndustry = !selectedIndustry || account.secteur === selectedIndustry;
      const matchesStatus = !selectedStatus || account.statut === selectedStatus;

      return matchesSearch && matchesIndustry && matchesStatus;
    });
  }, [searchQuery, selectedIndustry, selectedStatus]);

  // Calculate summary metrics
  const metrics = useMemo(() => {
    const totalAccounts = accountsData.accounts.length;
    
    const activeClients = accountsData.accounts.filter(
      (acc) => acc.statut === 'Client' || acc.statut === 'Actif'
    ).length;

    // New accounts (created in last 2 months - Feb-Mar 2024)
    const newAccounts = accountsData.accounts.filter((acc) => {
      const accDate = new Date(acc.dateCreation);
      return (
        (accDate.getMonth() === 1 || accDate.getMonth() === 2) &&
        accDate.getFullYear() === 2024
      );
    }).length;

    const inactiveAccounts = accountsData.accounts.filter(
      (acc) => acc.statut === 'Inactif'
    ).length;

    return {
      totalAccounts,
      activeClients,
      newAccounts,
      inactiveAccounts
    };
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleFilterIndustry = (industry) => {
    setSelectedIndustry(industry);
  };

  const handleFilterStatus = (status) => {
    setSelectedStatus(status);
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedIndustry('');
    setSelectedStatus('');
  };

  const handleEdit = (accountId) => {
    console.log('Edit account:', accountId);
    // Future: Open edit modal or navigate to detail page
  };

  const handleDelete = (accountId) => {
    console.log('Delete account:', accountId);
    // Future: Delete with confirmation
  };

  return (
    <div className="page">
      {/* Page Header */}
      <PageHeader
        title="Comptes"
        subtitle="Gérez vos comptes clients et organisations. Filtrez par secteur et statut."
        icon="🏢"
        action={<button className="btn btn--primary">+ Nouveau Compte</button>}
      />

      {/* Summary Cards */}
      <AccountSummary
        totalAccounts={metrics.totalAccounts}
        activeClients={metrics.activeClients}
        newAccounts={metrics.newAccounts}
        inactiveAccounts={metrics.inactiveAccounts}
      />

      {/* Filter Bar */}
      <AccountFilterBar
        onSearch={handleSearch}
        onFilterIndustry={handleFilterIndustry}
        onFilterStatus={handleFilterStatus}
        onReset={handleReset}
        industries={accountsData.industries}
        statuses={accountsData.statuses}
      />

      {/* Results Info */}
      <div className="accounts__info">
        <p className="accounts__count">
          {filteredAccounts.length} compte{filteredAccounts.length !== 1 ? 's' : ''} trouvé{filteredAccounts.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Accounts Table */}
      <AccountTable
        accounts={filteredAccounts}
        onEdit={handleEdit}
        onDelete={handleDelete}
        statusColorMap={{
          'Actif': 'blue',
          'Client': 'green',
          'Prospect': 'yellow',
          'Inactif': 'gray'
        }}
        statusMap={accountsData.statuses}
      />
    </div>
  );
}
