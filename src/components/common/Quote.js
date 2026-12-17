import { useState } from 'react';
import siteConfig from '../../config/site';
import './Quote.css';

export const Quote = () => {
  const [quote] = useState(
    () => siteConfig.quote[Math.floor(Math.random() * siteConfig.quote.length)],
  );

  return (
    <section className="quote-section">
      <blockquote className="quote">
        <span className="quote__mark">"</span>
        <p className="quote__text">{quote.text}</p>
        <footer className="quote__author">{quote.author}</footer>
      </blockquote>
    </section>
  );
};
