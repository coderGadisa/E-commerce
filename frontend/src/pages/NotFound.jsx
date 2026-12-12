import { Link } from "react-router-dom";
import '../styles/notfound.css';

const NotFound = () => (
  <div className="notfound-page">
    <div className="notfound-code">404</div>
    <h1 className="notfound-title">Page not found</h1>
    <p className="notfound-body">The page you're looking for doesn't exist or has been moved.</p>
    <Link to="/" className="notfound-btn">Back to Home</Link>
  </div>
);

export default NotFound;
