import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CollegePredictor from './components/CollegePredictor';
import Footer from './components/Footer';

function App() {

  return (
    <div className="min-h-screen bg-premium-gradient relative overflow-hidden">
      {/* Enhanced Floating Background Blobs with Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse shadow-glow-soft"></div>
        <div className="absolute top-1/2 right-10 w-96 h-96 bg-tertiary/10 rounded-full blur-3xl animate-pulse delay-1000 shadow-glow-purple"></div>
        <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-accent-secondary/10 rounded-full blur-3xl animate-pulse delay-500 shadow-glow"></div>
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-2xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/4 w-56 h-56 bg-tertiary/5 rounded-full blur-2xl animate-pulse delay-3000"></div>
      </div>

      {/* Cinematic Overlay with Enhanced Blur */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-xs"></div>

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <CollegePredictor />
        <Footer />
      </div>
    </div>
  );
}

export default App;
