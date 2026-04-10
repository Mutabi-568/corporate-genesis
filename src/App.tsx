import { Toaster } from 'sonner';
import { Navbar, Footer } from './components/Layout';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Team } from './components/Team';
import { Testimonials } from './components/Testimonials';
import { Timeline } from './components/Timeline';
import { CaseStudies } from './components/CaseStudies';
import { Blog } from './components/Blog';
import { Contact } from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Toaster position="top-center" expand={true} richColors />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Timeline />
        <Team />
        <CaseStudies />
        <Testimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;