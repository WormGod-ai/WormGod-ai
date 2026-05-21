import { useState } from 'react';
import Sidebar from './components/Sidebar';
import OverviewSection from './sections/OverviewSection';
import SpacesSection from './sections/SpacesSection';
import RoutesSection from './sections/RoutesSection';
import FeaturesSection from './sections/FeaturesSection';
import RolesSection from './sections/RolesSection';
import SharingSection from './sections/SharingSection';
import DesignSection from './sections/DesignSection';
import UserFlowsSection from './sections/UserFlowsSection';
import TechSection from './sections/TechSection';
import InnovationsSection from './sections/InnovationsSection';
import RoadmapSection from './sections/RoadmapSection';

const sectionComponents: Record<string, React.ComponentType> = {
  overview:    OverviewSection,
  spaces:      SpacesSection,
  routes:      RoutesSection,
  features:    FeaturesSection,
  roles:       RolesSection,
  sharing:     SharingSection,
  permissions: SharingSection,
  ui:          FeaturesSection,
  design:      DesignSection,
  userflows:   UserFlowsSection,
  tech:        TechSection,
  innovations: InnovationsSection,
  roadmap:     RoadmapSection,
};

export default function App() {
  const [active, setActive] = useState('overview');
  const Component = sectionComponents[active] ?? OverviewSection;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Sidebar activeSection={active} onSelect={setActive} />
      <main className="lg:ml-64 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 lg:py-12">
          <Component />
        </div>
      </main>
    </div>
  );
}
