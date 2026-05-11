import React from 'react';
import { useNavigate } from 'react-router-dom';

const Cart = ({ cart, removeFromCart, updateQty, clearCart }) => {
  const navigate = useNavigate();
  const img_url = 'https://mwikalii.alwaysdata.net/static/images/';

  const total = cart.reduce((sum, item) => sum + Number(item.product_cost) * item.qty, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🛒</div>
        <h3 className="section-title">Your cart is empty</h3>
        <p className="text-muted">Browse books and add them to your cart to get started.</p>
        <button className="btn btn-dark px-4 mt-2" onClick={() => navigate('/')}>Browse Books</button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="section-title mb-4">My Cart ({totalItems} item{totalItems !== 1 ? 's' : ''})</h2>

      <div className="row g-4">
        {/* Cart Items */}
        <div className="col-lg-8">
          <div className="d-flex flex-column gap-3">
            {cart.map(item => (
              <div className="card cart-item-card p-3" key={item.id}>
                <div className="d-flex gap-3 align-items-center">
                  <img
                    src={img_url + item.product_photo}
                    alt={item.product_name}
                    className="cart-book-img"
                  />
                  <div className="flex-grow-1">
                    <h6 className="book-title mb-1">{item.product_name}</h6>
                    <p className="book-desc mb-2">
                      {item.product_description.slice(0, 70)}...
                    </p>
                    <span className="price-tag">Ksh {Number(item.product_cost) * item.qty}</span>
                    {item.qty > 1 && (
                      <small className="text-muted ms-2">(Ksh {item.product_cost} each)</small>
                    )}
                  </div>
                  <div className="d-flex flex-column align-items-end gap-2">
                    {/* Quantity Controls */}
                    <div className="d-flex align-items-center gap-2">
                      <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                      <span className="fw-semibold px-1">{item.qty}</span>
                      <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                    </div>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3">
            <button className="btn btn-outline-secondary btn-sm" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="col-lg-4">
          <div className="card order-summary-card p-4">
            <h5 className="section-title mb-3" style={{ fontSize: '1.2rem' }}>Order Summary</h5>

            <div className="d-flex flex-column gap-1 mb-3">
              {cart.map(item => (
                <div className="d-flex justify-content-between" key={item.id} style={{ fontSize: '0.85rem', color: '#666' }}>
                  <span className="text-truncate me-2" style={{ maxWidth: '160px' }}>
                    {item.product_name} &times; {item.qty}
                  </span>
                  <span className="fw-medium">Ksh {Number(item.product_cost) * item.qty}</span>
                </div>
              ))}
            </div>

            <hr className="my-2" />

            <div className="d-flex justify-content-between align-items-center mb-4">
              <span className="fw-bold fs-6">Total</span>
              <span className="fw-bold fs-5" style={{ color: '#c9960c' }}>Ksh {total}</span>
            </div>

            <button
              className="btn btn-success w-100 py-2 fw-semibold"
              onClick={() => navigate('/makepayment', { state: { cart, total, isCart: true } })}
            >
              Checkout &rarr;
            </button>
            <button
              className="btn btn-outline-dark w-100 mt-2"
              onClick={() => navigate('/')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
