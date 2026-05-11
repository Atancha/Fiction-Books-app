import axios from 'axios';
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Loader from './Loader';

const Makepayment = ({ clearCart }) => {
  const { product, cart, total, isCart } = useLocation().state || {};
  const navigate = useNavigate();

  const img_url = 'https://mwikalii.alwaysdata.net/static/images/';

  const [number, setNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const amount = isCart ? total : product?.product_cost;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formdata = new FormData();
      formdata.append('phone', number);
      formdata.append('amount', amount);

      const response = await axios.post('https://kbenkamotho.alwaysdata.net/api/mpesa_payment', formdata);

      setLoading(false);
      setSuccess(response.data.message);

      if (isCart) clearCart();
    } catch (err) {
      setLoading(false);
      setError(err.message);
    }
  };

  if (!product && !isCart) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📚</div>
        <h4>No book selected.</h4>
        <button className="btn btn-dark mt-3" onClick={() => navigate('/')}>Back to Books</button>
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card payment-card p-4">
          <button
            className="btn btn-outline-secondary btn-sm mb-4"
            style={{ width: 'fit-content' }}
            onClick={() => navigate(isCart ? '/cart' : '/')}
          >
            &larr; {isCart ? 'Back to Cart' : 'Back'}
          </button>

          {/* Single book view */}
          {!isCart && product && (
            <>
              <img
                src={img_url + product.product_photo}
                alt={product.product_name}
                className="book-img mb-3"
                style={{ borderRadius: '10px' }}
              />
              <h3 className="book-title" style={{ fontSize: '1.4rem' }}>{product.product_name}</h3>
              <p className="text-muted small">{product.product_description}</p>
              <p className="price-tag" style={{ fontSize: '1.3rem' }}>Ksh {product.product_cost}</p>
            </>
          )}

          {/* Cart checkout summary */}
          {isCart && cart && (
            <>
              <h4 className="section-title mb-3" style={{ fontSize: '1.3rem' }}>Order Summary</h4>
              <div className="d-flex flex-column gap-2 mb-3">
                {cart.map(item => (
                  <div className="d-flex align-items-center gap-3" key={item.id}>
                    <img
                      src={img_url + item.product_photo}
                      alt={item.product_name}
                      style={{ width: 48, height: 60, objectFit: 'cover', borderRadius: 6 }}
                    />
                    <div className="flex-grow-1">
                      <div className="fw-semibold" style={{ fontSize: '0.9rem' }}>{item.product_name}</div>
                      <div className="text-muted" style={{ fontSize: '0.8rem' }}>
                        {item.qty} &times; Ksh {item.product_cost}
                      </div>
                    </div>
                    <span className="fw-bold" style={{ color: '#c9960c', fontSize: '0.9rem' }}>
                      Ksh {Number(item.product_cost) * item.qty}
                    </span>
                  </div>
                ))}
              </div>
              <hr />
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="fw-bold">Total</span>
                <span className="fw-bold fs-5" style={{ color: '#c9960c' }}>Ksh {total}</span>
              </div>
            </>
          )}

          <div className="mpesa-badge">
            <span>📱</span> Pay via M-Pesa
          </div>

          {loading && <Loader />}
          {success && (
            <div className="alert alert-success">
              <strong>Payment initiated!</strong> {success}
              <div className="mt-2">
                <button className="btn btn-dark btn-sm" onClick={() => navigate('/')}>Back to Books</button>
              </div>
            </div>
          )}
          {error && <div className="alert alert-danger">{error}</div>}

          {!success && (
            <form onSubmit={handleSubmit}>
              <label className="form-label fw-medium">M-Pesa Phone Number</label>
              <input
                type="number"
                className="form-control mb-3"
                placeholder="e.g. 254712345678"
                required
                value={number}
                onChange={e => setNumber(e.target.value)}
              />
              <button type="submit" className="btn btn-success w-100 py-2 fw-semibold">
                Pay Ksh {amount} Now
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Makepayment;
