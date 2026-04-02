import { useState, useMemo } from 'react';
import { PageHeader } from '../components/Common/PageHeader';
import { ContactFilterBar } from '../components/Contacts/ContactFilterBar';
import { ContactSummary } from '../components/Contacts/ContactSummary';
import { ContactTable } from '../components/Contacts/ContactTable';
import { contactsData } from '../data/contactsData';
import '../styles/Contacts.css';

export function Contacts() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAccount, setSelectedAccount] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  // Filter and search contacts
  const filteredContacts = useMemo(() => {
    return contactsData.contacts.filter((contact) => {
      const matchesSearch =
        contact.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.poste.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesAccount = !selectedAccount || contact.compte === selectedAccount;
      const matchesStatus = !selectedStatus || contact.statut === selectedStatus;

      return matchesSearch && matchesAccount && matchesStatus;
    });
  }, [searchQuery, selectedAccount, selectedStatus]);

  // Calculate summary metrics
  const metrics = useMemo(() => {
    const totalContacts = contactsData.contacts.length;

    const activeContacts = contactsData.contacts.filter(
      (contact) => contact.statut === 'Actif'
    ).length;

    const deciders = contactsData.contacts.filter(
      (contact) => contact.statut === 'Décideur'
    ).length;

    const followUp = contactsData.contacts.filter(
      (contact) => contact.statut === 'À Suivre'
    ).length;

    return {
      totalContacts,
      activeContacts,
      deciders,
      followUp
    };
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleFilterAccount = (account) => {
    setSelectedAccount(account);
  };

  const handleFilterStatus = (status) => {
    setSelectedStatus(status);
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedAccount('');
    setSelectedStatus('');
  };

  const handleEdit = (contactId) => {
    console.log('Edit contact:', contactId);
    // Future: Open edit modal or navigate to detail page
  };

  const handleDelete = (contactId) => {
    console.log('Delete contact:', contactId);
    // Future: Delete with confirmation
  };

  return (
    <div className="page">
      {/* Page Header */}
      <PageHeader
        title="Contacts"
        subtitle="Gérez les contacts de vos comptes. Filtrez par compte et statut."
        icon="📇"
        action={<button className="btn btn--primary">+ Nouveau Contact</button>}
      />

      {/* Summary Cards */}
      <ContactSummary
        totalContacts={metrics.totalContacts}
        activeContacts={metrics.activeContacts}
        deciders={metrics.deciders}
        followUp={metrics.followUp}
      />

      {/* Filter Bar */}
      <ContactFilterBar
        onSearch={handleSearch}
        onFilterAccount={handleFilterAccount}
        onFilterStatus={handleFilterStatus}
        onReset={handleReset}
        accounts={contactsData.accounts}
        statuses={contactsData.statuses}
      />

      {/* Results Info */}
      <div className="contacts__info">
        <p className="contacts__count">
          {filteredContacts.length} contact{filteredContacts.length !== 1 ? 's' : ''} trouvé{filteredContacts.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Contacts Table */}
      <ContactTable
        contacts={filteredContacts}
        onEdit={handleEdit}
        onDelete={handleDelete}
        statusColorMap={{
          'Actif': 'blue',
          'Décideur': 'purple',
          'À Suivre': 'yellow',
          'Inactif': 'gray'
        }}
        statusMap={contactsData.statuses}
      />
    </div>
  );
}
