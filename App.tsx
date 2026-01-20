import './App.css';
import Header from './Header';
import Hero from './Hero';
import Products from './Products';
import Features from './Features';
import Pricing from './Pricing';
import FAQ from './FAQ';
import Footer from './Footer';

function App() {
  return (
    <div className="store-digital">
      <Header />
      <main>
        <Hero />
        <Products />
        <Features />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
