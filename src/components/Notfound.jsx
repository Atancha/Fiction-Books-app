import React from 'react';
import { Link } from 'react-router-dom';

const Notfound = () => {
  return (
    <div className="text-center mt-5">
      <h1 className="display-1 text-muted">404</h1>
      <h3>Page Not Found</h3>
      <p className="text-muted">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-dark">Go to Home</Link>
    </div>
  );
};

export default Notfound;
