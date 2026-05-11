import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import GetBooks from './components/GetBooks';
import AddBook from './components/AddBook';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Makepayment from './components/Makepayment';
import Cart from './components/Cart';
import Notfound from './components/Notfound';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

function NavBar({ cartCount }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/signin');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark px-3">
      <Link className="navbar-brand" to="/">📚 FictionBooks</Link>
      <div className="d-flex gap-2 ms-auto align-items-center flex-wrap">
        <Link to="/" className="btn btn-outline-light btn-sm">Browse</Link>
        <Link to="/addbook" className="btn btn-outline-warning btn-sm">Add Book</Link>

        <Link to="/cart" className="btn btn-outline-light btn-sm cart-badge">
          🛒 Cart
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </Link>

        {user ? (
          <>
            <span className="text-light small">Hi, {user.username}</span>
            <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/signin" className="btn btn-outline-info btn-sm">Sign In</Link>
            <Link to="/signup" className="btn btn-light btn-sm">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

function App() {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart')) || []; }
    catch { return []; }
  });

  const addToCart = (book) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === book.id);
      const updated = existing
        ? prev.map(item => item.id === book.id ? { ...item, qty: item.qty + 1 } : item)
        : [...prev, { ...book, qty: 1 }];
      localStorage.setItem('cart', JSON.stringify(updated));
      return updated;
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => {
      const updated = prev.filter(item => item.id !== id);
      localStorage.setItem('cart', JSON.stringify(updated));
      return updated;
    });
  };

  const updateQty = (id, delta) => {
    setCart(prev => {
      const updated = prev
        .map(item => item.id === id ? { ...item, qty: item.qty + delta } : item)
        .filter(item => item.qty > 0);
      localStorage.setItem('cart', JSON.stringify(updated));
      return updated;
    });
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('cart');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <Router>
      <NavBar cartCount={cartCount} />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<GetBooks addToCart={addToCart} />} />
          <Route path="/addbook" element={<AddBook />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/makepayment" element={<Makepayment clearCart={clearCart} />} />
          <Route path="/cart" element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              updateQty={updateQty}
              clearCart={clearCart}
            />
          } />
          <Route path="*" element={<Notfound />} />
        </Routes>
      </div>
      <Footer />
      <Chatbot />
    </Router>
  );
}

export default App;