import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PortfolioHome } from './pages/PortfolioHome';
import { ExperienceJourney } from './pages/ExperienceJourney';
import { ProjectCaseStudies } from './pages/ProjectCaseStudies';
import { SkillsMatrix } from './pages/SkillsMatrix';
import { ContactCV } from './pages/ContactCV';
import { DashboardLogin } from './pages/DashboardLogin';
import { AdminCommandDashboard } from './pages/AdminCommandDashboard';

function AppShell() {
  const { route, isAuthenticated } = useApp();

  if (route === 'login') {
    return <DashboardLogin />;
  }

  if (route === 'admin') {
    return isAuthenticated ? <AdminCommandDashboard /> : <DashboardLogin />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        {route === 'home' && <PortfolioHome />}
        {route === 'experience' && <ExperienceJourney />}
        {route === 'projects' && <ProjectCaseStudies />}
        {route === 'skills' && <SkillsMatrix />}
        {route === 'contact' && <ContactCV />}
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen relative bg-light-background dark:bg-dark-background text-light-on-surface dark:text-dark-on-surface font-body antialiased selection:bg-electric-blue selection:text-on-electric-blue">
        {/* Ambient Blueprint Grid Layer */}
        <div
          className="fixed inset-0 pointer-events-none blueprint-grid opacity-70 z-0"
          aria-hidden="true"
        />
        <AppShell />
      </div>
    </AppProvider>
  );
}
