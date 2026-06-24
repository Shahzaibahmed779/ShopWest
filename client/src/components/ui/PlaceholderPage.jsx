import { Link } from 'react-router-dom';

export default function PlaceholderPage({ title, description, actionLabel = 'Back to home', actionTo = '/' }) {
  return (
    <section className="placeholder-page page-container">
      <div className="placeholder-copy">
        <p className="page-marker">Shop West</p>
        <h1>{title}</h1>
        <p>{description}</p>
        <Link className="text-link" to={actionTo}>
          {actionLabel}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="placeholder-line" aria-hidden="true" />
    </section>
  );
}

