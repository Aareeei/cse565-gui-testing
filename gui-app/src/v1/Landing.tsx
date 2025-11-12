import { Link } from 'react-router-dom';
import viteLogo from '/vite.svg';
import './Landing.css';

function Landing() {
  return (
    <div className="landing-container">
      <img src={viteLogo} alt="App Logo" className="landing-logo" />
      <h1>Expense Tracker App</h1>
      <div className="version-links">
        <Link to="/v1/add">
          <button className="landing-button">Version 1 - Add Expense</button>
        </Link>
        <Link to="/v2/add">
          <button className="landing-button">Version 2 - Add Expense</button>
        </Link>
      </div>
    </div>
  );
}

export default Landing;

