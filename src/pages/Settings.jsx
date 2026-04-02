import { PageHeader } from '../components/Common/PageHeader';
import { SettingCard } from '../components/Settings/SettingCard';
import { settingsSections } from '../data/settingsData';
import '../styles/Settings.css';

export function Settings() {
  return (
    <div className="page">
      <PageHeader
        title="Paramètres"
        subtitle="Gérez votre compte, préférences et paramètres du système"
        icon="⚙️"
      />

      <div className="page__content">
        <div className="settings-grid">
          {settingsSections.map(section => (
            <SettingCard key={section.id} section={section} />
          ))}
        </div>
      </div>
    </div>
  );
}
