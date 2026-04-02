import '../../styles/AccountSummary.css';

export function AccountSummary({ totalAccounts, activeClients, newAccounts, inactiveAccounts }) {
  return (
    <div className="account-summary">
      <div className="account-summary__card account-summary__card--total">
        <div className="account-summary__icon">🏢</div>
        <div className="account-summary__content">
          <p className="account-summary__label">Comptes Totaux</p>
          <p className="account-summary__value">{totalAccounts}</p>
        </div>
      </div>

      <div className="account-summary__card account-summary__card--active">
        <div className="account-summary__icon">✅</div>
        <div className="account-summary__content">
          <p className="account-summary__label">Clients Actifs</p>
          <p className="account-summary__value">{activeClients}</p>
        </div>
      </div>

      <div className="account-summary__card account-summary__card--new">
        <div className="account-summary__icon">⭐</div>
        <div className="account-summary__content">
          <p className="account-summary__label">Nouveaux Comptes</p>
          <p className="account-summary__value">{newAccounts}</p>
        </div>
      </div>

      <div className="account-summary__card account-summary__card--inactive">
        <div className="account-summary__icon">⏸️</div>
        <div className="account-summary__content">
          <p className="account-summary__label">Comptes Inactifs</p>
          <p className="account-summary__value">{inactiveAccounts}</p>
        </div>
      </div>
    </div>
  );
}
