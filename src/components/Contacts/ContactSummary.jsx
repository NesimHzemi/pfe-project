import '../../styles/ContactSummary.css';

export function ContactSummary({ totalContacts, activeContacts, deciders, followUp }) {
  return (
    <div className="contact-summary">
      <div className="contact-summary__card contact-summary__card--total">
        <div className="contact-summary__icon">👥</div>
        <div className="contact-summary__content">
          <p className="contact-summary__label">Contacts Totaux</p>
          <p className="contact-summary__value">{totalContacts}</p>
        </div>
      </div>

      <div className="contact-summary__card contact-summary__card--active">
        <div className="contact-summary__icon">✅</div>
        <div className="contact-summary__content">
          <p className="contact-summary__label">Contacts Actifs</p>
          <p className="contact-summary__value">{activeContacts}</p>
        </div>
      </div>

      <div className="contact-summary__card contact-summary__card--deciders">
        <div className="contact-summary__icon">👔</div>
        <div className="contact-summary__content">
          <p className="contact-summary__label">Décideurs</p>
          <p className="contact-summary__value">{deciders}</p>
        </div>
      </div>

      <div className="contact-summary__card contact-summary__card--followup">
        <div className="contact-summary__icon">📋</div>
        <div className="contact-summary__content">
          <p className="contact-summary__label">À Suivre</p>
          <p className="contact-summary__value">{followUp}</p>
        </div>
      </div>
    </div>
  );
}
