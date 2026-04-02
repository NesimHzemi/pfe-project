import '../../styles/SettingCard.css';

export function SettingCard({ section }) {
  return (
    <div className="setting-card">
      <div className="setting-card__header">
        <div className="setting-card__icon">{section.icon}</div>
        <div className="setting-card__title-section">
          <h3 className="setting-card__title">{section.title}</h3>
          <p className="setting-card__description">{section.description}</p>
        </div>
      </div>

      <div className="setting-card__content">
        {/* Profile Fields */}
        {section.fields && (
          <div className="setting-card__fields">
            {section.fields.map((field, idx) => (
              <div key={idx} className="setting-field">
                <label className="setting-field__label">{field.label}</label>
                <div className="setting-field__value">{field.value}</div>
              </div>
            ))}
          </div>
        )}

        {/* Preferences */}
        {section.preferences && (
          <div className="setting-card__preferences">
            {section.preferences.map((pref, idx) => (
              <div key={idx} className="setting-preference">
                <span className="setting-preference__label">{pref.label}</span>
                <span className="setting-preference__value">{pref.value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Toggle Notifications */}
        {section.toggles && (
          <div className="setting-card__toggles">
            {section.toggles.map((toggle, idx) => (
              <div key={idx} className="setting-toggle">
                <label className="setting-toggle__label">{toggle.label}</label>
                <div className={`setting-toggle__switch ${toggle.enabled ? 'enabled' : ''}`}>
                  <div className="setting-toggle__slider"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Security Items */}
        {section.securityItems && (
          <div className="setting-card__security">
            {section.securityItems.map((item, idx) => (
              <div key={idx} className="security-item">
                <div className="security-item__info">
                  <span className="security-item__label">{item.label}</span>
                  <span className="security-item__status">{item.status}</span>
                </div>
                {item.lastChanged && (
                  <span className="security-item__date">{item.lastChanged}</span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* System Settings */}
        {section.systemSettings && (
          <div className="setting-card__system">
            {section.systemSettings.map((sys, idx) => (
              <div key={idx} className="system-item">
                <span className="system-item__label">{sys.label}</span>
                <span className="system-item__value">{sys.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="setting-card__footer">
        <button className="setting-card__action">{section.actionLabel}</button>
      </div>
    </div>
  );
}
