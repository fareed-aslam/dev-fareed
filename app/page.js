import Portfolio from './portfolio-home';
import './entry-loader.css';

export default function Home() {
  return (
    <div className="s-home-entry">
      <div className="s-entry-loader" aria-hidden="true">
        <span className="s-entry-signature">
          <span className="s-entry-ink">Fareed.</span>
        </span>
        <span className="s-entry-progress" />
      </div>
      <Portfolio />
    </div>
  );
}
