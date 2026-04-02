export const dashboardData = {
  stats: [
    {
      id: 1,
      label: 'Leads Totaux',
      value: '1,234',
      change: '+12%',
      changeType: 'positive',
      icon: '👥',
      color: 'blue'
    },
    {
      id: 2,
      label: 'Opportunités Totales',
      value: '456',
      change: '+8%',
      changeType: 'positive',
      icon: '🎯',
      color: 'purple'
    },
    {
      id: 3,
      label: 'Contrats Gagnés',
      value: '89',
      change: '+15%',
      changeType: 'positive',
      icon: '✅',
      color: 'green'
    },
    {
      id: 4,
      label: 'Chiffre d\'Affaires',
      value: '2,4 M€',
      change: '+22%',
      changeType: 'positive',
      icon: '💰',
      color: 'gold'
    }
  ],

  recentActivities: [
    {
      id: 1,
      type: 'call',
      title: 'Appel avec Acme Corp',
      description: 'Discussion sur les plans d\'expansion Q2',
      user: 'Sarah Johnson',
      timestamp: 'il y a 2 heures',
      icon: '☎️'
    },
    {
      id: 2,
      type: 'email',
      title: 'Email envoyé à TechStart Inc',
      description: 'Proposition envoyée pour solution entreprise',
      user: 'Mike Chen',
      timestamp: 'il y a 4 heures',
      icon: '📧'
    },
    {
      id: 3,
      type: 'meeting',
      title: 'Réunion avec Global Industries',
      description: 'Revue commerciale trimestrielle',
      user: 'Emma Wilson',
      timestamp: 'il y a 1 jour',
      icon: '📅'
    },
    {
      id: 4,
      type: 'deal',
      title: 'Contrat conclu avec DataFlow Solutions',
      description: 'Package entreprise - 150 K€',
      user: 'John Martinez',
      timestamp: 'il y a 2 jours',
      icon: '🎉'
    },
    {
      id: 5,
      type: 'note',
      title: 'Note ajoutée au compte CloudNext',
      description: 'Suivi prévu pour la semaine prochaine',
      user: 'Lisa Anderson',
      timestamp: 'il y a 3 jours',
      icon: '📝'
    }
  ],

  opportunitiesByStage: [
    {
      id: 1,
      stage: 'Prospection',
      count: 45,
      value: '450 K€',
      percentage: 15,
      topDeals: [
        { name: 'InitiaTech Solutions', amount: '120 K€' },
        { name: 'NexGen Enterprises', amount: '95 K€' },
        { name: 'CoreLogic Analytics', amount: '80 K€' }
      ]
    },
    {
      id: 2,
      stage: 'Qualification',
      count: 32,
      value: '480 K€',
      percentage: 18,
      topDeals: [
        { name: 'Velocity Systems', amount: '150 K€' },
        { name: 'OptiFlow Ltd', amount: '110 K€' },
        { name: 'Prime Digital', amount: '85 K€' }
      ]
    },
    {
      id: 3,
      stage: 'Proposition',
      count: 28,
      value: '560 K€',
      percentage: 22,
      topDeals: [
        { name: 'FutureTech Group', amount: '200 K€' },
        { name: 'SynergyX Corp', amount: '180 K€' },
        { name: 'Innovate Labs', amount: '90 K€' }
      ]
    },
    {
      id: 4,
      stage: 'Négociation',
      count: 18,
      value: '450 K€',
      percentage: 20,
      topDeals: [
        { name: 'Enterprise Solutions Ltd', amount: '250 K€' },
        { name: 'Global Systems Inc', amount: '120 K€' },
        { name: 'Scale Technologies', amount: '80 K€' }
      ]
    },
    {
      id: 5,
      stage: 'Fermé - Gagné',
      count: 12,
      value: '600 K€',
      percentage: 25,
      topDeals: [
        { name: 'TechCore Industries', amount: '300 K€' },
        { name: 'Digital Pioneers', amount: '200 K€' },
        { name: 'CloudEdge Solutions', amount: '100 K€' }
      ]
    }
  ]
};
