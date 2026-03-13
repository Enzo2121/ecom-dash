function Header({ activeTab }) {
  const getTitle = () => {
    switch(activeTab) {
      case 'dashboard': return 'Vue d\'ensemble'
      case 'tasks': return 'Gestion des tâches'
      case 'events': return 'Événements'
      default: return 'Dashboard'
    }
  }

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-800">{getTitle()}</h1>
        <p className="text-sm text-gray-500">Bienvenue sur votre tableau de bord</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-600 font-semibold">AD</span>
          </div>
          <div className="text-right">
            <p className="font-medium text-sm">Admin</p>
            <p className="text-xs text-gray-500">Administrateur</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
