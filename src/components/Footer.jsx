import { Link } from 'react-router-dom';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=Lato:wght@300;400&display=swap');

  .fiction-footer {
    background: #111118;
    color: #b0aab8;
    font-family: 'Lato', sans-serif;
    font-weight: 300;
    margin-top: 64px;
    border-top: 1px solid #2a2535;
    position: relative;
  }

  .fiction-footer::before {
    content: '';
    display: block;
    height: 3px;
    background: linear-gradient(90deg, #6c3fa0, #c05e8a, #e8894a);
  }

  .fiction-footer-inner {
    max-width: 1100px;
    margin: 0 auto;
    padding: 48px 32px 0;
  }

  .fiction-footer-grid {
    display: grid;
    grid-template-columns: 1.8fr 1fr 1fr;
    gap: 48px;
    padding-bottom: 40px;
  }

  .fiction-footer-brand .brand-name {
    font-family: 'Playfair Display', serif;
    font-size: 1.6rem;
    color: #fff;
    margin: 0 0 10px;
    letter-spacing: -0.3px;
  }

  .fiction-footer-brand .brand-name em {
    color: #c05e8a;
    font-style: italic;
  }

  .fiction-footer-brand p {
    font-size: 0.85rem;
    line-height: 1.75;
    color: #6e697a;
    max-width: 280px;
    margin: 0 0 24px;
  }

  .fiction-footer-brand .tagline {
    display: inline-block;
    font-size: 0.7rem;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #6c3fa0;
    border: 1px solid #2a2535;
    padding: 5px 12px;
    border-radius: 2px;
  }

  .fiction-footer-col h5 {
    font-family: 'Lato', sans-serif;
    font-size: 0.65rem;
    font-weight: 400;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: #c05e8a;
    margin: 0 0 18px;
  }

  .fiction-footer-col ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 11px;
  }

  .fiction-footer-col ul li a,
  .fiction-footer-col ul li span {
    color: #6e697a;
    text-decoration: none;
    font-size: 0.875rem;
    transition: color 0.2s ease;
    cursor: pointer;
  }

  .fiction-footer-col ul li a:hover,
  .fiction-footer-col ul li span:hover {
    color: #e8e4f0;
  }

  .fiction-footer-divider {
    border: none;
    border-top: 1px solid #1e1a28;
    margin: 0;
  }

  .fiction-footer-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 0;
    flex-wrap: wrap;
    gap: 12px;
  }

  .fiction-footer-bottom p {
    font-size: 0.76rem;
    color: #3e3a4a;
    margin: 0;
  }

  .fiction-footer-bottom p span {
    color: #6c3fa0;
  }

  .fiction-footer-bottom-links {
    display: flex;
    gap: 20px;
  }

  .fiction-footer-bottom-links a {
    font-size: 0.76rem;
    color: #3e3a4a;
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .fiction-footer-bottom-links a:hover {
    color: #c05e8a;
  }

  @media (max-width: 700px) {
    .fiction-footer-grid {
      grid-template-columns: 1fr 1fr;
    }
    .fiction-footer-brand {
      grid-column: span 2;
    }
  }

  @media (max-width: 460px) {
    .fiction-footer-inner { padding: 40px 20px 0; }
    .fiction-footer-grid { grid-template-columns: 1fr; }
    .fiction-footer-brand { grid-column: span 1; }
    .fiction-footer-bottom { flex-direction: column; align-items: flex-start; }
  }
`;

export default function Footer() {
  return (
    <>
      <style>{styles}</style>
      <footer className="fiction-footer">
        <div className="fiction-footer-inner">
          <div className="fiction-footer-grid">

            <div className="fiction-footer-brand">
              <h2 className="brand-name">📚 Fiction<em>Books</em></h2>
              <p>Your digital fiction library — discover, collect, and lose yourself in stories worth reading.</p>
              <span className="tagline">Est. {new Date().getFullYear()}</span>
            </div>

            <div className="fiction-footer-col">
              <h5>Navigate</h5>
              <ul>
                <li><Link to="/">Browse Books</Link></li>
                <li><Link to="/addbook">Add a Book</Link></li>
                <li><Link to="/cart">My Cart</Link></li>
                <li><Link to="/makepayment">Checkout</Link></li>
              </ul>
            </div>

            <div className="fiction-footer-col">
              <h5>Account</h5>
              <ul>
                <li><Link to="/signin">Sign In</Link></li>
                <li><Link to="/signup">Sign Up</Link></li>
                <li><span>Help &amp; Support</span></li>
                <li><span>Contact Us</span></li>
              </ul>
            </div>

          </div>

          <hr className="fiction-footer-divider" />

          <div className="fiction-footer-bottom">
            <p>&copy; {new Date().getFullYear()} <span>FictionBooks</span>. All rights reserved.</p>
            <div className="fiction-footer-bottom-links">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}