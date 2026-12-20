import AskRny from './components/AskRny';
import './App.css';
import Navbar from './layout/Navbar';
import Hero from './components/hero/Hero';
import About from './components/about/About';
import Location, { VisitStrip } from './sections/location/Location';
import Footer from './layout/Footer';

export default function App() {
  return <>
    <Navbar />
    <main>
      <Hero />
      <VisitStrip />
      <About />
      <Location />
    </main>
    <Footer />
    <AskRny />
  </>;
}
