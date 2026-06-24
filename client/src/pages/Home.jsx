import { Link } from 'react-router-dom';
import heroImage from '../assets/heroImage.js';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Everyday pieces, thoughtfully made.</h1>
          <p>A clean foundation for your next favorite wardrobe.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/products">
              Explore the collection
            </Link>
            <Link className="button button-outline" to="/register">
              Create an account
            </Link>
          </div>
        </div>
        <div className="hero-media">
          <img
            src={heroImage}
            alt="Folded ivory shirts arranged beside tailored taupe trousers"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="foundation" aria-labelledby="foundation-title">
        <h2 id="foundation-title">Built for what comes next</h2>
        <div className="foundation-list">
          <span>Shirts</span>
          <span>Pants</span>
          <span>Easy checkout</span>
        </div>
      </section>
    </>
  );
}
