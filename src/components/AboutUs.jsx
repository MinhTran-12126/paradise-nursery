import React from 'react';
import { Leaf, Heart, Sun } from 'lucide-react';

export default function AboutUs() {
  return (
    <section className="content-page about-page">
      <div className="section-heading">
        <span className="eyebrow">Our story</span>
        <h1>Growing greener homes, one plant at a time.</h1>
        <p>At Paradise Nursery, we believe that a little greenery can make a big difference.</p>
      </div>
      <div className="about-grid">
        <article className="about-card">
          <Leaf size={28} />
          <h2>Our mission</h2>
          <p>We make it simple to bring the beauty and benefits of nature into everyday spaces with carefully selected houseplants.</p>
        </article>
        <article className="about-card">
          <Heart size={28} />
          <h2>Our promise</h2>
          <p>From beginner-friendly favourites to statement foliage, we help plant lovers find greenery that fits their lifestyle.</p>
        </article>
        <article className="about-card">
          <Sun size={28} />
          <h2>Our approach</h2>
          <p>We share approachable plant descriptions so you can choose with confidence and enjoy growing at your own pace.</p>
        </article>
      </div>
    </section>
  );
}
