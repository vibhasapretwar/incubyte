import React, { useState, useEffect } from 'react';
import { sweetsAPI } from '../services/api';
import SweetCard from './SweetCard';
import './Dashboard.css';

const Dashboard = ({ user }) => {
  const [sweets, setSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    loadSweets();
  }, []);

  const loadSweets = async () => {
    try {
      setLoading(true);
      const response = await sweetsAPI.getAll();
      setSweets(response.data);
      setError('');
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to load sweets. Please try again.';
      setError(errorMessage);
      console.error('Error loading sweets:', err.response?.data || err.message);
      // If 401, the interceptor will handle redirect
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      const params = {};
      if (searchTerm) params.name = searchTerm;
      if (categoryFilter) params.category = categoryFilter;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;

      const response = await sweetsAPI.search(params);
      setSweets(response.data);
      setError('');
    } catch (err) {
      setError('Search failed. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (sweetId) => {
    try {
      await sweetsAPI.purchase(sweetId, 1);
      await loadSweets();
    } catch (err) {
      alert(err.response?.data?.message || 'Purchase failed. Please try again.');
    }
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setCategoryFilter('');
    setMinPrice('');
    setMaxPrice('');
    loadSweets();
  };

  const categories = [...new Set(sweets.map(sweet => sweet.category))];

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <h1>🍬 Sweet Shop Dashboard</h1>
        <p className="dashboard-subtitle">Browse and purchase your favorite sweets!</p>

        <div className="search-section">
          <div className="search-filters">
            <input
              type="text"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="filter-select"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Min Price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="price-input"
            />
            <input
              type="number"
              placeholder="Max Price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="price-input"
            />
            <button onClick={handleSearch} className="search-button">
              Search
            </button>
            <button onClick={handleClearFilters} className="clear-button">
              Clear
            </button>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading sweets...</div>
        ) : sweets.length === 0 ? (
          <div className="no-sweets">No sweets found. Try adjusting your search filters.</div>
        ) : (
          <div className="sweets-grid">
            {sweets.map(sweet => (
              <SweetCard
                key={sweet._id}
                sweet={sweet}
                onPurchase={handlePurchase}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

