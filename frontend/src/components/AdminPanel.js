import React, { useState, useEffect } from 'react';
import { sweetsAPI } from '../services/api';
import './AdminPanel.css';

const AdminPanel = ({ user }) => {
  const [sweets, setSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingSweet, setEditingSweet] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    quantity: ''
  });
  const [restockData, setRestockData] = useState({});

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
      setError('Failed to load sweets. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSweet) {
        await sweetsAPI.update(editingSweet._id, formData);
      } else {
        await sweetsAPI.create(formData);
      }
      setShowForm(false);
      setEditingSweet(null);
      setFormData({ name: '', category: '', price: '', quantity: '' });
      await loadSweets();
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed. Please try again.');
    }
  };

  const handleEdit = (sweet) => {
    setEditingSweet(sweet);
    setFormData({
      name: sweet.name,
      category: sweet.category,
      price: sweet.price,
      quantity: sweet.quantity
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this sweet?')) {
      try {
        await sweetsAPI.delete(id);
        await loadSweets();
      } catch (err) {
        setError(err.response?.data?.message || 'Delete failed. Please try again.');
      }
    }
  };

  const handleRestock = async (id) => {
    const quantity = restockData[id];
    if (!quantity || quantity <= 0) {
      alert('Please enter a valid quantity');
      return;
    }
    try {
      await sweetsAPI.restock(id, Number(quantity));
      setRestockData({ ...restockData, [id]: '' });
      await loadSweets();
    } catch (err) {
      alert(err.response?.data?.message || 'Restock failed. Please try again.');
    }
  };

  const cancelForm = () => {
    setShowForm(false);
    setEditingSweet(null);
    setFormData({ name: '', category: '', price: '', quantity: '' });
  };

  return (
    <div className="admin-panel">
      <div className="admin-container">
        <h1>🔧 Admin Panel</h1>
        <p className="admin-subtitle">Manage your sweet shop inventory</p>

        <div className="admin-actions">
          <button onClick={() => setShowForm(true)} className="add-button">
            + Add New Sweet
          </button>
        </div>

        {showForm && (
          <div className="admin-form-card">
            <h2>{editingSweet ? 'Edit Sweet' : 'Add New Sweet'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Sweet name"
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    placeholder="Category"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                  />
                </div>
                <div className="form-group">
                  <label>Quantity</label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    required
                    min="0"
                    placeholder="0"
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="submit-button">
                  {editingSweet ? 'Update' : 'Create'}
                </button>
                <button type="button" onClick={cancelForm} className="cancel-button">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading sweets...</div>
        ) : (
          <div className="admin-sweets-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sweets.map(sweet => (
                  <tr key={sweet._id}>
                    <td>{sweet.name}</td>
                    <td><span className="category-badge">{sweet.category}</span></td>
                    <td>${sweet.price.toFixed(2)}</td>
                    <td>{sweet.quantity}</td>
                    <td>
                      <div className="action-buttons">
                        <input
                          type="number"
                          placeholder="Qty"
                          value={restockData[sweet._id] || ''}
                          onChange={(e) => setRestockData({ ...restockData, [sweet._id]: e.target.value })}
                          className="restock-input"
                          min="1"
                        />
                        <button
                          onClick={() => handleRestock(sweet._id)}
                          className="restock-button"
                        >
                          Restock
                        </button>
                        <button
                          onClick={() => handleEdit(sweet)}
                          className="edit-button"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(sweet._id)}
                          className="delete-button"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;

