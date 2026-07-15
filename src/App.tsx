import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import ClimaAgora from './components/ClimaAgora';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import EcoStore from './components/EcoStore';
import Dashboard from './components/Dashboard';
import Smartphone from './components/Smartphone';

export default function App() {
  const [currentView, setCurrentView] = useState<'portfolio' | 'ecostore' | 'dashboard' | 'smartphone'>('portfolio');

  // Automatically scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  if (currentView === 'ecostore') {
    return (
      <EcoStore onBackToPortfolio={() => setCurrentView('portfolio')} />
    );
  }

  if (currentView === 'dashboard') {
    return (
      <Dashboard onBackToPortfolio={() => setCurrentView('portfolio')} />
    );
  }

  if (currentView === 'smartphone') {
    return (
      <Smartphone onBackToPortfolio={() => setCurrentView('portfolio')} />
    );
  }

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-gray-100 font-sans antialiased selection:bg-[#f7971e] selection:text-black">
      {/* Navbar Header */}
      <Navbar />

      {/* Main Content Layout */}
      <main className="space-y-4">
        {/* Hero Section */}
        <Hero />

        {/* Projects Section */}
        <Projects 
          onOpenEcoStore={() => setCurrentView('ecostore')} 
          onOpenDashboard={() => setCurrentView('dashboard')} 
          onOpenSmartphone={() => setCurrentView('smartphone')} 
        />

        {/* Clima Agora Section */}
        <ClimaAgora />

        {/* About Section */}
        <About />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer copyright */}
      <Footer />
    </div>
  );
}
