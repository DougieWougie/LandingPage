import { useTheme } from './hooks/useTheme';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ForageCta } from './components/ForageCta';
import { FeaturedLinks } from './components/FeaturedLinks';
import { Skills } from './components/Skills';
import { Footer } from './components/Footer';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header theme={theme} onToggle={toggleTheme} />
      <main id="main-content">
        <Hero />
        <ForageCta />
        <FeaturedLinks />
        <Skills />
      </main>
      <Footer />
    </>
  );
}

export default App;
