import axios from 'axios';
import React, { useState } from 'react';
import Loader from './Loader';

const AddBook = () => {
  const [product_name, setProductName] = useState("");
  const [product_description, setProductDescription] = useState("");
  const [product_cost, setProductCost] = useState("");
  const [product_photo, setProductPhoto] = useState(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formdata = new FormData();
      formdata.append("product_name", product_name);
      formdata.append("product_description", product_description);
      formdata.append("product_cost", product_cost);
      formdata.append("product_photo", product_photo);

      const response = await axios.post("https://mwikalii.alwaysdata.net/api/add_product", formdata);

      setLoading(false);
      setSuccess(response.data.message);

      setProductName("");
      setProductDescription("");
      setProductCost("");
      setProductPhoto(null);
      e.target.reset();

      setTimeout(() => setSuccess(""), 5000);
    } catch (err) {
      setLoading(false);
      setError(err.message);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 card addbook-card p-4">
        <h3 className="auth-header mb-1">Add a New Book</h3>
        <p className="text-muted small mb-3">Fill in the details to list a new fiction book</p>

        {loading && <Loader />}
        {success && <div className="alert alert-success">{success}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Book Title"
            className="form-control mb-3"
            required
            value={product_name}
            onChange={(e) => setProductName(e.target.value)}
          />

          <textarea
            placeholder="Book Description / Synopsis"
            className="form-control mb-3"
            rows={4}
            required
            value={product_description}
            onChange={(e) => setProductDescription(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price (Ksh)"
            className="form-control mb-3"
            required
            value={product_cost}
            onChange={(e) => setProductCost(e.target.value)}
          />

          <label className="form-label">Book Cover Image</label>
          <input
            type="file"
            className="form-control mb-3"
            required
            accept="image/*"
            onChange={(e) => setProductPhoto(e.target.files[0])}
          />

          <input
            type="submit"
            value="Add Book"
            className="btn btn-dark w-100"
          />
        </form>
      </div>
    </div>
  );
};

export default AddBook;
