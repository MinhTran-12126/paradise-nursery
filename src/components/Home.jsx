import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="eyebrow"><Leaf size={16} /> Bring nature home</span>
        <h1>Paradise Nursery</h1>
        <p>Make room for a little more green. Discover beautiful houseplants that make every space feel alive.</p>
        <Link to="/plants" className="primary-button">Get Started <ArrowRight size={18} /></Link>
        <span className="hero-note">Thoughtfully chosen plants. Happier spaces.</span>
      </div>
    </section>
  );
}
