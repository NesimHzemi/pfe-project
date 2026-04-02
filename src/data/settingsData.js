export const settingsSections = [
  {
    id: 1,
    title: 'Profil Utilisateur',
    description: 'Gérez vos informations personnelles et photo de profil',
    icon: '👤',
    fields: [
      { label: 'Nom Complet', value: 'Alice Martin' },
      { label: 'Email', value: 'alice.martin@company.com' },
      { label: 'Département', value: 'Ventes' },
      { label: 'Téléphone', value: '+33 6 12 34 56 78' }
    ],
    actionLabel: 'Modifier le profil'
  },
  {
    id: 2,
    title: 'Préférences',
    description: 'Personnalisez vos paramètres d\'affichage et de langue',
    icon: '⚙️',
    preferences: [
      { label: 'Langue', value: 'Français' },
      { label: 'Fuseau horaire', value: 'Europe/Paris' },
      { label: 'Format date', value: 'JJ/MM/YYYY' },
      { label: 'Affichage', value: 'Mode clair' }
    ],
    actionLabel: 'Configurer'
  },
  {
    id: 3,
    title: 'Notifications',
    description: 'Gérez les notifications par email et push',
    icon: '🔔',
    toggles: [
      { label: 'Emails de suivi', enabled: true },
      { label: 'Alertes d\'opportunités', enabled: true },
      { label: 'Rappels de réunions', enabled: true },
      { label: 'Rapports hebdomadaires', enabled: false },
      { label: 'Mises à jour système', enabled: true }
    ],
    actionLabel: 'Gérer les notifications'
  },
  {
    id: 4,
    title: 'Sécurité',
    description: 'Modifiez votre mot de passe et gérez l\'authentification',
    icon: '🔒',
    securityItems: [
      { label: 'Mot de passe', status: 'À jour', lastChanged: '2026-01-15' },
      { label: 'Authentification 2FA', status: 'Activée', lastChanged: '2025-11-20' },
      { label: 'Sessions actives', status: '3 appareils' },
      { label: 'Historique de connexion', status: 'Consulter' }
    ],
    actionLabel: 'Paramètres de sécurité'
  },
  {
    id: 5,
    title: 'Paramètres du Système',
    description: 'Configuration générale du système CRM',
    icon: '🖥️',
    systemSettings: [
      { label: 'Version du système', value: 'v2.4.1' },
      { label: 'Dernière mise à jour', value: '2026-03-28' },
      { label: 'Espace de stockage', value: '2.4 GB / 10 GB' },
      { label: 'Sauvegardes automatiques', value: 'Activées' },
      { label: 'Export des données', value: 'Disponible' }
    ],
    actionLabel: 'Configuration avancée'
  }
];
