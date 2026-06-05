import { useState, useCallback } from 'react';
import type { TabId } from '@/types';
import Navbar from '@/components/Navbar';
import DashboardSection from '@/sections/DashboardSection';
import TravelersSection from '@/sections/TravelersSection';
import MatchingSection from '@/sections/MatchingSection';
import ConflictsSection from '@/sections/ConflictsSection';
import TripsSection from '@/sections/TripsSection';

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');

  const renderSection = useCallback(() => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardSection />;
      case 'travelers':
        return <TravelersSection />;
      case 'matching':
        return <MatchingSection />;
      case 'conflicts':
        return <ConflictsSection />;
      case 'trips':
        return <TripsSection />;
      default:
        return <DashboardSection />;
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen relative">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="relative z-10 pt-[88px] pb-12 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
        <div className="animate-fade-in">
          {renderSection()}
        </div>
      </main>
    </div>
  );
}

export default App;
