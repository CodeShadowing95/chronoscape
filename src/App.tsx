import Header from './components/Header';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Destinations from './components/Destinations';
import AIExperience from './components/AIExperience';
import TimeTravelerCard from './components/TimeTravelerCard';
import AboutAgency from './components/AboutAgency';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-teal-900">
      <Header />
      <Hero />
      <Timeline />
      <Destinations />
      <AIExperience />
      <TimeTravelerCard />
      <AboutAgency />
      <Footer />
    </div>
  );
}

export default App;
