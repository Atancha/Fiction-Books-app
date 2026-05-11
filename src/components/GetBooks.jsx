import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Loader from './Loader';
import { useNavigate } from 'react-router-dom';

const PRICE_FILTERS = [
  { label: 'All Prices', value: 'all' },
  { label: 'Under Ksh 500', value: 'under500' },
  { label: 'Ksh 500 – 1000', value: '500-1000' },
  { label: 'Over Ksh 1000', value: 'over1000' },
];

const GetBooks = ({ addToCart }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');
  const [addedIds, setAddedIds] = useState([]);

  const navigate = useNavigate();
  const img_url = 'https://mwikalii.alwaysdata.net/static/images/';

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://mwikalii.alwaysdata.net/api/get_products');
      setBooks(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBooks(); }, []);

  // Photos that are non-book or duplicate (cover.jpg was reused for all batch-2 uploads)
  const BAD_PHOTOS = new Set(['phone6.jpg', 'alionskettle.jpg', 'screen1.jpg', 'cover.jpg']);

  const filtered = books.filter(book => {
    if (BAD_PHOTOS.has(book.product_photo)) return false;
    const matchSearch = book.product_name.toLowerCase().includes(search.toLowerCase());
    const price = Number(book.product_cost);
    const matchPrice =
      priceFilter === 'all' ? true :
      priceFilter === 'under500' ? price < 500 :
      priceFilter === '500-1000' ? price >= 500 && price <= 1000 :
      price > 1000;
    return matchSearch && matchPrice;
  });

  const handleAddToCart = (book) => {
    addToCart(book);
    setAddedIds(prev => [...prev, book.id]);
    setTimeout(() => setAddedIds(prev => prev.filter(id => id !== book.id)), 1500);
  };

  return (
    <div>
      {/* Hero */}
      <div className="hero-section">
        <h1 className="hero-title">Discover Your Next Adventure</h1>
        <p className="hero-subtitle">Explore our curated collection of fiction books — delivered digitally.</p>
        <button className="btn btn-warning fw-semibold px-4" onClick={() => navigate('/signup')}>
          Join Now &rarr;
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="search-filter-bar">
        <div className="row g-3 align-items-center">
          <div className="col-md-5">
            <div className="search-input-wrap">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search by book title..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-7">
            <div className="d-flex gap-2 flex-wrap">
              {PRICE_FILTERS.map(f => (
                <button
                  key={f.value}
                  className={`filter-btn ${priceFilter === f.value ? 'active' : ''}`}
                  onClick={() => setPriceFilter(f.value)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="section-title mb-0">Fiction Books</h2>
        {!loading && books.length > 0 && (
          <span className="results-count">{filtered.length} book{filtered.length !== 1 ? 's' : ''} found</span>
        )}
      </div>

      {loading && <Loader />}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && filtered.length === 0 && books.length > 0 && (
        <div className="no-results">
          <div style={{ fontSize: '3rem' }}>📭</div>
          <h5 className="mt-2">No books match your search</h5>
          <button
            className="btn btn-outline-secondary btn-sm mt-2"
            onClick={() => { setSearch(''); setPriceFilter('all'); }}
          >
            Clear filters
          </button>
        </div>
      )}

      <div className="row g-4">
        {filtered.map(book => (
          <div className="col-md-3 col-sm-6" key={book.id}>
            <div className="card book-card shadow-sm">
              <div className="book-img-wrap">
                <img
                  src={img_url + book.product_photo}
                  alt={book.product_name}
                  className="book-img"
                />
                <div className="book-img-overlay">
                  <button
                    className="btn btn-warning btn-sm fw-semibold"
                    onClick={() => navigate('/makepayment', { state: { product: book } })}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
              <div className="card-body d-flex flex-column">
                <h6 className="book-title">{book.product_name}</h6>
                <p className="book-desc flex-grow-1">
                  {book.product_description.slice(0, 80)}...
                </p>
                <p className="price-tag">Ksh {book.product_cost}</p>
                <button
                  className={`btn btn-sm w-100 ${addedIds.includes(book.id) ? 'btn-success' : 'btn-dark'}`}
                  onClick={() => handleAddToCart(book)}
                >
                  {addedIds.includes(book.id) ? '✓ Added!' : '🛒 Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GetBooks;
