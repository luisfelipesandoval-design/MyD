import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WelcomeMessage } from './components/WelcomeMessage';
import { Countdown } from './components/Countdown';
import { CalendarSection } from './components/CalendarSection';
import { OurStory } from './components/OurStory';
import { Itinerary } from './components/Itinerary';
import { Venues } from './components/Venues';
import { DressCodeAndDetails } from './components/DressCodeAndDetails';
import { RSVPSection } from './components/RSVPSection';
import { GiftRegistryAndFooter } from './components/GiftRegistryAndFooter';
import { AudioPlayer } from './components/AudioPlayer';
import { MapModal } from './components/MapModal';
import { VenueInfo } from './types';

export default function App() {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [selectedVenueForMap, setSelectedVenueForMap] = useState<VenueInfo | null>(null);

  const toggleAudio = () => {
    setIsPlayingAudio((prev) => !prev);
  };

  return (
    <div className="relative min-h-screen bg-[#FDFCF9] text-[#2D312E] selection:bg-[#EBE4D8] selection:text-[#2D312E] overflow-x-hidden">
      {/* Top Navbar */}
      <Navbar isPlayingAudio={isPlayingAudio} onToggleAudio={toggleAudio} />

      {/* Main Sections */}
      <main className="max-w-7xl mx-auto">
        <Hero isPlayingAudio={isPlayingAudio} onToggleAudio={toggleAudio} />
        <WelcomeMessage />
        <Countdown />
        <CalendarSection />
        <OurStory />
        <Itinerary />
        <Venues onOpenMap={(venue) => setSelectedVenueForMap(venue)} />
        <DressCodeAndDetails />
        <RSVPSection />
      </main>

      {/* Footer and Gift Registry */}
      <GiftRegistryAndFooter />

      {/* Audio Engine / Player Widget */}
      <AudioPlayer isPlaying={isPlayingAudio} onTogglePlay={toggleAudio} />

      {/* Interactive Map Modal */}
      <MapModal venue={selectedVenueForMap} onClose={() => setSelectedVenueForMap(null)} />
    </div>
  );
}
