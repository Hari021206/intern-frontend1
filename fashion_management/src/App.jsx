import './App.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Collection from './components/Collection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import TaskManager from './components/TaskManager';

function App() {

  const men = [
    {
      title: "Formal Black Suit",
      price: "₹3499",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200"
    },
    {
      title: "Casual Street Wear",
      price: "₹2299",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200"
    },
    {
      title: "Denim Fashion",
      price: "₹1899",
      image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?q=80&w=1200"
    }
  ];

  const women = [
    {
      title: "Elegant Floral Dress",
      price: "₹2499",
      image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200"
    },
    {
      title: "Party Wear Outfit",
      price: "₹3199",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200"
    },
    {
      title: "Modern Casual Style",
      price: "₹1999",
      image: "https://images.unsplash.com/photo-1495385794356-15371f348c31?q=80&w=1200"
    }
  ];

  return (
    <>
      <Navbar />
      <Hero />
      <Features />

      <Collection title="Men's Collection" items={men} />

      <Collection title="Women's Collection" items={women} />

      <TaskManager />

      <Newsletter />
      <Footer />
    </>
  );
}

export default App;