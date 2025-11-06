import React, { useState, useEffect } from 'react';
import { customerAPI, rentalAPI } from '../../services/api';
import '../../styles/components/CustomerManagement.css';

const CustomerManagement = () => {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [customerRentals, setCustomerRentals] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showRentals, setShowRentals] = useState(false);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    licenseNumber: '',
    dateOfBirth: ''
  });

  useEffect(() => {
    loadCustomers();
  }, []);

  useEffect(() => {
    filterAndSortCustomers();
  }, [customers, searchTerm, sortBy]);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      const response = await customerAPI.getAll();
      setCustomers(response.data);
    } catch (err) {
      console.error('Тұтынушыларды жүктеу қатесі:', err);
      alert('Тұтынушыларды жүктеу сәтсіз аяқталды!');
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortCustomers = () => {
    let filtered = customers.filter(customer => {
      return customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
             customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
             customer.phone.includes(searchTerm);
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'rentals':
          return getRentalStats(b.id).totalRentals - getRentalStats(a.id).totalRentals;
        case 'spent':
          return getRentalStats(b.id).totalSpent - getRentalStats(a.id).totalSpent;
        default:
          return 0;
      }
    });

    setFilteredCustomers(filtered);
  };

  const loadCustomerRentals = async (customerId) => {
    try {
      const response = await rentalAPI.getByCustomerId(customerId);
      setCustomerRentals(prev => ({
        ...prev,
        [customerId]: response.data
      }));
    } catch (err) {
      console.error('Тұтынушы жалдау ақысын жүктеу қатесі:', err);
    }
  };

  const handleViewRentals = (customer) => {
    setSelectedCustomer(customer);
    if (!customerRentals[customer.id]) {
      loadCustomerRentals(customer.id);
    }
    setShowRentals(true);
  };

  const handleAddCustomer = async (e) => {
    e.preventDefault();
    try {
      await customerAPI.create(formData);
      setShowCustomerModal(false);
      resetForm();
      loadCustomers();
      alert('Тұтынушы сәтті қосылды! 🎉');
    } catch (err) {
      alert('Қателік: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDeleteCustomer = async (id) => {
    if (window.confirm('Осы тұтынушыны шынымен жойғыңыз келе ме? Бұл әрекетті қайтару мүмкін емес!')) {
      try {
        await customerAPI.delete(id);
        loadCustomers();
        alert('Тұтынушы сәтті жойылды!');
      } catch (err) {
        alert('Қателік: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  const getRentalStats = (customerId) => {
    const rentals = customerRentals[customerId] || [];
    const totalRentals = rentals.length;
    const activeRentals = rentals.filter(r => r.status === 'ACTIVE').length;
    const completedRentals = rentals.filter(r => r.status === 'COMPLETED').length;
    const totalSpent = rentals.reduce((sum, rental) => sum + (rental.totalPrice || 0), 0);

    return { totalRentals, activeRentals, completedRentals, totalSpent };
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      licenseNumber: '',
      dateOfBirth: ''
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const getCustomerLevel = (customerId) => {
    const stats = getRentalStats(customerId);
    if (stats.totalSpent > 10000) return { level: 'VIP', color: '#ff6b6b' };
    if (stats.totalSpent > 5000) return { level: 'Premium', color: '#4ecdc4' };
    if (stats.totalRentals > 5) return { level: 'Regular', color: '#45b7d1' };
    return { level: 'New', color: '#96ceb4' };
  };

  if (loading) {
    return (
      <div className="customer-management-loading">
        <div className="customer-loading-spinner"></div>
        <p>Тұтынушылар жүктелуде...</p>
      </div>
    );
  }

  return (
    <div className="customer-management">
      <div className="customer-management-header">
        <div className="customer-header-content">
          <h1>Тұтынушыны басқару</h1>
          <p>Тұтынушылардың ақпаратын және жалға алу тарихын басқарыңыз</p>
        </div>
        <button 
          className="customer-add-btn"
          onClick={() => setShowCustomerModal(true)}
        >
          <span className="customer-btn-icon">+</span>
          Жаңа тұтынушы
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="customer-stats-cards">
        <div className="customer-stat-card">
          <div className="customer-stat-icon customer-total">👥</div>
          <div className="customer-stat-info">
            <h3>{customers.length}</h3>
            <p>Барлық тұтынушылар</p>
          </div>
        </div>
        <div className="customer-stat-card">
          <div className="customer-stat-icon customer-active">⭐</div>
          <div className="customer-stat-info">
            <h3>{customers.filter(c => getRentalStats(c.id).totalRentals > 0).length}</h3>
            <p>Белсенді тұтынушылар</p>
          </div>
        </div>
        <div className="customer-stat-card">
          <div className="customer-stat-icon customer-revenue">💰</div>
          <div className="customer-stat-info">
            <h3>₸{customers.reduce((sum, c) => sum + getRentalStats(c.id).totalSpent, 0).toLocaleString()}</h3>
            <p>Жалпы шығын</p> {/* ТҮЗЕТІЛДІ: табыс -> шығын */}
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="customer-filters-section">
        <div className="customer-search-box">
          <input
            type="text"
            placeholder="Тұтынушы іздеу..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="customer-search-input"
          />
          <span className="customer-search-icon">🔍</span>
        </div>
        <div className="customer-filter-controls">
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="customer-filter-select"
          >
            <option value="name">Аты бойынша</option>
            <option value="rentals">Жалға алу саны бойынша</option>
            <option value="spent">Шығын бойынша</option> {/* ТҮЗЕТІЛДІ: revenue -> spent */}
          </select>
          <button className="customer-btn customer-btn-outline customer-refresh-btn" onClick={loadCustomers}>
            🔄 Жаңарту
          </button>
        </div>
      </div>

      {/* Add Customer Modal */}
      {showCustomerModal && (
        <div className="customer-modal-overlay">
          <div className="customer-modal-content">
            <div className="customer-modal-header">
              <h2>Жаңа тұтынушы қосу</h2>
              <button className="customer-close-btn" onClick={() => setShowCustomerModal(false)}>×</button>
            </div>
            <form onSubmit={handleAddCustomer} className="customer-form">
              <div className="customer-form-grid">
                <div className="customer-form-group">
                  <label>Аты-жөні *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="customer-form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="customer-form-group">
                  <label>Телефон нөмірі *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="customer-form-group">
                  <label>Жеке куәлік нөмірі</label>
                  <input
                    type="text"
                    name="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={handleChange}
                  />
                </div>
                <div className="customer-form-group customer-full-width">
                  <label>Мекен-жайы</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>
                <div className="customer-form-group">
                  <label>Туған күні</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="customer-form-actions">
                <button type="submit" className="customer-btn customer-btn-primary">
                  Тұтынушыны қосу
                </button>
                <button type="button" className="customer-btn customer-btn-secondary" onClick={() => setShowCustomerModal(false)}>
                  Болдырмау
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Customer Rentals Modal */}
      {showRentals && selectedCustomer && (
        <div className="customer-modal-overlay">
          <div className="customer-modal-content customer-modal-large">
            <div className="customer-modal-header">
              <h2>{selectedCustomer.name} - Жалға алу тарихы</h2>
              <button className="customer-close-btn" onClick={() => setShowRentals(false)}>×</button>
            </div>
            <div className="customer-modal-body">
              <div className="customer-profile">
                <div className="customer-profile-header">
                  <div className="customer-avatar">
                    {selectedCustomer.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="customer-profile-info">
                    <h3>{selectedCustomer.name}</h3>
                    <p>{selectedCustomer.email} • {selectedCustomer.phone}</p>
                    <div className="customer-level" style={{ 
                      backgroundColor: getCustomerLevel(selectedCustomer.id).color 
                    }}>
                      {getCustomerLevel(selectedCustomer.id).level}
                    </div>
                  </div>
                </div>
              </div>

              <div className="customer-rental-stats-cards">
                <div className="customer-rental-stat-card">
                  <div className="customer-rental-stat-number">{getRentalStats(selectedCustomer.id).totalRentals}</div>
                  <div className="customer-rental-stat-label">Жалпы жалдау</div>
                </div>
                <div className="customer-rental-stat-card">
                  <div className="customer-rental-stat-number">{getRentalStats(selectedCustomer.id).activeRentals}</div>
                  <div className="customer-rental-stat-label">Белсенді</div>
                </div>
                <div className="customer-rental-stat-card">
                  <div className="customer-rental-stat-number">{getRentalStats(selectedCustomer.id).completedRentals}</div>
                  <div className="customer-rental-stat-label">Аяқталған</div>
                </div>
                <div className="customer-rental-stat-card">
                  <div className="customer-rental-stat-number">${getRentalStats(selectedCustomer.id).totalSpent.toFixed(2)}</div>
                  <div className="customer-rental-stat-label">Жалпы шығын</div> {/* ТҮЗЕТІЛДІ */}
                </div>
              </div>

              <div className="customer-rentals-table-section">
                <h4>Жалға алу тарихы</h4>
                <div className="customer-table-responsive">
                  <table className="customer-rentals-table">
                    <thead>
                      <tr>
                        <th>Жалға алу ID</th>
                        <th>Көлік</th>
                        <th>Кезең</th>
                        <th>Күндер</th>
                        <th>Сома</th>
                        <th>Статус</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(customerRentals[selectedCustomer.id] || []).map(rental => (
                        <tr key={rental.id}>
                          <td><strong>#{rental.id.slice(-8)}</strong></td>
                          <td>Көлік {rental.carId?.slice(-6)}</td>
                          <td>
                            <div>{new Date(rental.startDate).toLocaleDateString()}</div>
                            <div className="customer-text-muted">to {new Date(rental.endDate).toLocaleDateString()}</div>
                          </td>
                          <td>
                            {Math.ceil((new Date(rental.endDate) - new Date(rental.startDate)) / (1000 * 60 * 60 * 24))} күн
                          </td>
                          <td className="customer-text-success customer-fw-bold">${rental.totalPrice?.toFixed(2)}</td>
                          <td>
                            <span className={`customer-status-badge ${
                              rental.status === 'ACTIVE' ? 'customer-active' : 
                              rental.status === 'COMPLETED' ? 'customer-completed' : 'customer-cancelled'
                            }`}>
                              {rental.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {(customerRentals[selectedCustomer.id] || []).length === 0 && (
                  <div className="customer-empty-state">
                    <div className="customer-empty-icon">📋</div>
                    <h4>Жалға алу тарихы жоқ</h4>
                    <p>Бұл тұтынушы әлі жалға алу жасаған жоқ</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Customers Table */}
      <div className="customer-table-section">
        <div className="customer-section-header">
          <h3>Тұтынушылар тізімі</h3>
          <span className="customer-badge">{filteredCustomers.length} тұтынушы</span>
        </div>
        
        <div className="customer-table-responsive">
          <table className="customer-main-table">
            <thead>
              <tr>
                <th>Тұтынушы</th>
                <th>Контакті</th>
                <th>Статус</th>
                <th>Жалға алу статистикасы</th>
                <th>Жалпы шығын</th> {/* ТҮЗЕТІЛДІ: жұмсалған -> шығын */}
                <th>Әрекеттер</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map(customer => {
                const stats = getRentalStats(customer.id);
                const level = getCustomerLevel(customer.id);
                return (
                  <tr key={customer.id}>
                    <td>
                      <div className="customer-table-cell">
                        <div className="customer-avatar-small">
                          {customer.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="customer-table-info">
                          <div className="customer-table-name">{customer.name}</div>
                          <div className="customer-table-id">ID: #{customer.id.slice(-6)}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="customer-contact-info">
                        <div className="customer-email">{customer.email}</div>
                        <div className="customer-phone">{customer.phone}</div>
                      </div>
                    </td>
                    <td>
                      <div className="customer-level-small" style={{ backgroundColor: level.color }}>
                        {level.level}
                      </div>
                    </td>
                    <td>
                      <div className="customer-table-stats">
                        <div className="customer-table-stat">
                          <span className="customer-table-stat-value">{stats.totalRentals}</span>
                          <span className="customer-table-stat-label">жалдау</span>
                        </div>
                        <div className="customer-table-stat">
                          <span className="customer-table-stat-value">{stats.activeRentals}</span>
                          <span className="customer-table-stat-label">белсенді</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="customer-total-spent">₸{stats.totalSpent.toFixed(2)}</div>
                    </td>
                    <td>
                      <div className="customer-action-buttons">
                        <button
                          className="customer-btn customer-btn-outline customer-view-rentals-btn"
                          onClick={() => handleViewRentals(customer)}
                          title="Жалға алу тарихын көру"
                        >
                          📋
                        </button>
                        <button
                          className="customer-btn customer-btn-outline customer-delete-btn"
                          onClick={() => handleDeleteCustomer(customer.id)}
                          title="Тұтынушыны жою"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredCustomers.length === 0 && (
          <div className="customer-empty-state">
            <div className="customer-empty-icon">👥</div>
            <h3>Тұтынушылар табылмады</h3>
            <p>Сіздің іздеу шарттарыңыз бойынша тұтынушылар табылмады</p>
            <button 
              className="customer-btn customer-btn-primary"
              onClick={() => {
                setSearchTerm('');
                setSortBy('name');
              }}
            >
              Барлық тұтынушыларды көрсету
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerManagement;