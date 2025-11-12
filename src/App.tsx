import { ExternalLink, Bot, BarChart3, Activity, MessageSquare, Menu, X, ChevronRight, Home } from 'lucide-react';
import { useState } from 'react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const projects = [
    {
      id: 'borusan',
      name: 'Borusan',
      logo: '/BORUSAN OTOMOTIV LOGO 567x567px-03.jpg',
      image: '/BORUSAN OTOMOTIV LOGO 567x567px-03.jpg',
      primaryColor: 'from-blue-600 to-blue-700',
      secondaryColor: 'from-blue-50 to-blue-100',
      accentColor: 'blue-600',
      headerBg: 'from-blue-900 to-blue-800',
    },
    {
      id: 'renault',
      name: 'Renault',
      logo: '/renault-new-2021-seeklogo copy.png',
      image: '/renault-new-2021-seeklogo copy.png',
      primaryColor: 'from-yellow-500 to-yellow-600',
      secondaryColor: 'from-yellow-50 to-yellow-100',
      accentColor: 'yellow-600',
      headerBg: 'from-yellow-700 to-yellow-800',
    },
    {
      id: 'toyota',
      name: 'Toyota',
      logo: '/Toyota Logo Silhouette copy.jpg',
      image: '/Toyota Logo Silhouette copy.jpg',
      primaryColor: 'from-red-600 to-red-700',
      secondaryColor: 'from-red-50 to-red-100',
      accentColor: 'red-600',
      headerBg: 'from-red-900 to-red-800',
    },
  ];

  const dashboardLinks = [
    {
      title: 'Avatar',
      url: 'https://studio.soulmachines.cloud/dashboard',
      icon: Bot,
      color: 'from-blue-600 to-blue-700',
      bgGradient: 'from-blue-50 to-blue-100',
    },
    {
      title: 'Speech Analitik',
      url: 'http://192.168.205.164/#/auth/loginMt',
      icon: Activity,
      color: 'from-cyan-600 to-cyan-700',
      bgGradient: 'from-cyan-50 to-cyan-100',
    },
    {
      title: 'AI Agent',
      url: 'https://borusancctx.virtualvoicebridge.com',
      icon: MessageSquare,
      color: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100',
    },
    {
      title: 'Dashboard',
      url: 'https://app.powerbi.com/view?r=eyJrIjoiNTEzNmMzNTUtNWI3Ni00ODBiLWJhOTMtNjE1ZjM3YzczODIxIiwidCI6ImUxNWQ0NjllLTY0MGQtNGQxOS1hYmVhLTM3OGM1Y2UxMmVkNyIsImMiOjl9',
      icon: BarChart3,
      color: 'from-slate-600 to-slate-700',
      bgGradient: 'from-slate-50 to-slate-100',
    },
    {
      title: 'Knovvu',
      url: 'https://identity.ca.tr.knovvu.com/Account/Login?ReturnUrl=%2Fconnect%2Fauthorize%3Fresponse_type%3Dcode%26client_id%3DCA_App%26state%3DQXZDcDFPQldyVHJQdEFtTTctQWVpRFJoM3JTc0dvWVJ2bHZ4ZlRuWnhRU3dt%26redirect_uri%3Dhttps%253A%252F%252Fca.tr.knovvu.com%26scope%3Dopenid%2520offline_access%2520CA%26code_challenge%3DBvDxWxAW9MK03Rdy_VXv-S88B-MH_VA8-MahgjlRACw%26code_challenge_method%3DS256%26nonce%3DQXZDcDFPQldyVHJQdEFtTTctQWVpRFJoM3JTc0dvWVJ2bHZ4ZlRuWnhRU3dt%26culture%3Dtr%26ui-culture%3Dtr',
      icon: BarChart3,
      color: 'from-amber-600 to-amber-700',
      bgGradient: 'from-amber-50 to-amber-100',
    },
  ];

  const currentProject = projects.find(p => p.id === selectedProject);

  if (!selectedProject) {
    return (
      <div className="min-h-screen bg-white">
        <header className="header-blur sticky top-0 z-50">
          <nav className="container mx-auto px-4 py-4 flex items-center justify-center">
            <span className="text-2xl font-bold text-gray-900">Portals</span>
          </nav>
        </header>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Projenizi Seçin
              </h1>
              <p className="text-xl text-gray-600">Çalışmak istediğiniz projeyi seçerek başlayın</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => setSelectedProject(project.id)}
                  className="group relative bg-white rounded-2xl border-2 border-gray-200 hover:border-gray-900 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2 p-8"
                >
                  <div className="flex flex-col items-center space-y-4">
                    <div className="h-24 w-24 flex items-center justify-center">
                      <img
                        src={project.logo}
                        alt={project.name}
                        className="max-h-24 max-w-24 object-contain"
                      />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">{project.name}</h2>
                    <div className="flex items-center space-x-2 text-gray-600 group-hover:text-gray-900 transition-colors">
                      <span>Seç</span>
                      <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <header className={`header-blur sticky top-0 z-50 bg-gradient-to-r ${currentProject.headerBg}`}>
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src={currentProject.logo}
              alt={currentProject.name}
              className="h-10 w-auto"
            />
            <span className="text-xl font-bold text-white">Portal</span>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors text-white"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => setSelectedProject(null)}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white bg-opacity-20 hover:bg-opacity-30 transition-all text-white font-medium"
            >
              <Home size={18} />
              <span>Ana Sayfa</span>
            </button>
            <button
              onClick={() => setSelectedProject(null)}
              className="px-4 py-2 rounded-lg bg-white bg-opacity-20 hover:bg-opacity-30 transition-all text-white font-medium"
            >
              Proje Değiştir
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white border-opacity-20 bg-gradient-to-r from-black/20 to-transparent">
            <div className="container mx-auto px-4 py-4 flex flex-col space-y-2">
              <button
                onClick={() => {
                  setSelectedProject(null);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center space-x-2 w-full px-4 py-2 rounded-lg bg-white bg-opacity-20 hover:bg-opacity-30 transition-all text-white font-medium"
              >
                <Home size={18} />
                <span>Ana Sayfa</span>
              </button>
              <button
                onClick={() => setSelectedProject(null)}
                className="w-full px-4 py-2 rounded-lg bg-white bg-opacity-20 hover:bg-opacity-30 transition-all text-white font-medium"
              >
                Proje Değiştir
              </button>
            </div>
          </div>
        )}
      </header>

      <section className="relative overflow-hidden py-20 md:py-40 bg-gradient-to-b from-gray-50 to-white flex items-center">
        <div className="absolute inset-0 -z-10">
          <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${currentProject.primaryColor} rounded-full mix-blend-multiply filter blur-3xl opacity-5`}></div>
          <div className={`absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br ${currentProject.primaryColor} rounded-full mix-blend-multiply filter blur-3xl opacity-5`}></div>
        </div>

        <div className="container mx-auto px-4 flex items-center justify-center min-h-96">
          <div className="max-w-2xl mx-auto">
            <img
              src={currentProject.image}
              alt={currentProject.name}
              className="w-full h-auto object-contain max-h-96"
            />
          </div>
        </div>
      </section>

      <section id="dashboard" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Dijital Çözümlerimiz</h2>
            <p className="text-lg text-gray-600">Hızlı erişim için bir hizmet seçin</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {dashboardLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group card-base overflow-hidden hover:-translate-y-2"
                >
                  <div className={`h-32 bg-gradient-to-br ${link.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                  <div className={`p-8 bg-gradient-to-br ${link.bgGradient}`}>
                    <div className={`p-4 w-fit rounded-xl bg-gradient-to-br ${link.color} text-white shadow-lg mb-6`}>
                      <Icon size={28} strokeWidth={2} />
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{link.title}</h3>
                    <p className="text-gray-600 mb-6 text-sm">Hizmete erişmek için tıklayın</p>

                    <div className={`flex items-center space-x-2 font-semibold group-hover:space-x-3 transition-all`} style={{ color: `rgb(var(--color-${link.color.split('-')[1]}))` }}>
                      <span>Erişim Sağla</span>
                      <ExternalLink size={18} />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <footer className={`bg-gradient-to-r ${currentProject.headerBg} text-gray-200 py-12`}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-semibold mb-4">Hakkında</h4>
              <p className="text-sm">{currentProject.name}, modern teknolojiler ile hizmet sunmaktadır.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Hizmetler</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Avatar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Speech Analitik</a></li>
                <li><a href="#" className="hover:text-white transition-colors">AI Agent</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Kaynaklar</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Belgeler</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Destek</a></li>
                <li><a href="#" className="hover:text-white transition-colors">İletişim</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Yasal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Gizlilik</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Şartlar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Çerezler</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white border-opacity-20 pt-8 text-center text-sm">
            <p>&copy; 2024 {currentProject.name}. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
