import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { customerAPI, rentalAPI, carAPI } from '../../services/api';
import '../../styles/components/Profile.css';

const Profile = ({ onNavigate }) => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [rentals, setRentals] = useState([]);
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [saving, setSaving] = useState(false);
  const [viewState, setViewState] = useState('entering');

  console.log('Профиль деректері:', { profile, rentals, cars, loading, user });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    licenseNumber: ''
  });

  useEffect(() => {
    setViewState('entering');
    const timer = setTimeout(() => setViewState('entered'), 100);
    return () => clearTimeout(timer);
  }, []);

  console.log('Debug Profile Data:', {
    profile,
    rentals,
    cars,
    loading,
    user,
    activeTab,
    editing
  });

  const loadProfileData = useCallback(async () => {
    try {
      const [profileRes, rentalsRes, carsRes] = await Promise.all([
        customerAPI.getById(user.id),
        rentalAPI.getByCustomerId(user.id),
        carAPI.getAll()
      ]);
      
      setProfile(profileRes.data);
      setRentals(rentalsRes.data);
      setCars(carsRes.data);
      setFormData({
        name: profileRes.data.name || '',
        email: profileRes.data.email || '',
        phone: profileRes.data.phone || '',
        address: profileRes.data.address || '',
        licenseNumber: profileRes.data.licenseNumber || ''
      });
      setLoading(false);
    } catch (err) {
      console.error('Профильді жүктеу кезінде қате:', err);
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      loadProfileData();
    }
  }, [user, loadProfileData]);

  const handleEdit = () => {
    setEditing(true);
  };

  const handleCancel = () => {
    setEditing(false);
    setFormData({
      name: profile.name,
      email: profile.email,
      phone: profile.phone,
      address: profile.address || '',
      licenseNumber: profile.licenseNumber || ''
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updatedProfile = await customerAPI.update(user.id, formData);
      setProfile(updatedProfile.data);
      setEditing(false);
    } catch (err) {
      console.error('Профильді жаңарту кезінде қате:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getCarInfo = (carId) => {
    const car = cars.find(c => c.id === carId);
    return car ? `${car.brand} ${car.model}` : 'Белгісіз көлік';
  };

  const getRentalStats = () => {
    const totalRentals = rentals.length;
    const activeRentals = rentals.filter(r => r.status === 'ACTIVE').length;
    const completedRentals = rentals.filter(r => r.status === 'COMPLETED').length;
    const totalSpent = rentals.reduce((sum, rental) => sum + (rental.totalPrice || 0), 0);
    
    // Сүйікті көлік түрін есептеу
    const carTypes = rentals.map(rental => {
      const car = cars.find(c => c.id === rental.carId);
      return car?.type;
    }).filter(Boolean);
    
    const favoriteType = carTypes.length > 0 
      ? Object.entries(carTypes.reduce((acc, type) => {
          acc[type] = (acc[type] || 0) + 1;
          return acc;
        }, {})).sort((a, b) => b[1] - a[1])[0][0]
      : 'Әлі жоқ';

    return { totalRentals, activeRentals, completedRentals, totalSpent, favoriteType };
  };

  const stats = getRentalStats();

  const getMembershipTier = () => {
    if (stats.totalRentals >= 15) return { name: 'Платина', color: '#E5E4E2', progress: 100 };
    if (stats.totalRentals >= 10) return { name: 'Алтын', color: '#FFD700', progress: (stats.totalRentals / 15) * 100 };
    if (stats.totalRentals >= 5) return { name: 'Күміс', color: '#C0C0C0', progress: (stats.totalRentals / 10) * 100 };
    return { name: 'Стандарт', color: '#CD7F32', progress: (stats.totalRentals / 5) * 100 };
  };

  const membership = getMembershipTier();

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="loading-spinner"></div>
        <p>Профиліңіз жүктелуде...</p>
      </div>
    );
  }

  return (
    <div className={`profile-modern ${viewState}`}>
      {/* Header Section */}
      <div className="profile-header">
        <div className="header-content">
          <div className="user-info">
            <div className="avatar-section">
              <div className="profile-avatar">
                {profile?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="online-indicator"></div>
            </div>
            <div className="user-details">
              <h1>{profile?.name}</h1>
              <p className="user-email">{profile?.email}</p>
              <div className="user-badges">
                <span className="badge membership-badge" style={{ backgroundColor: membership.color }}>
                  {membership.name} Мүшесі
                </span>
                <span className="badge verified-badge">✅ Расталған</span>
              </div>
            </div>
          </div>
          <div className="header-actions">
            <button 
              className={`action-btn ${editing ? 'secondary' : 'primary'}`}
              onClick={editing ? handleCancel : handleEdit}
            >
              {editing ? '✕ Бас тарту' : 'Профильді өңдеу'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="profile-content">
        <div className="content-grid">
          
          {/* Left Sidebar */}
          <div className="sidebar-section">
            {/* Stats Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📋</div>
                <div className="stat-info">
                  <h3>{stats.totalRentals}</h3>
                  <span>Барлық жалға алулар</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⏳</div>
                <div className="stat-info">
                  <h3>{stats.activeRentals}</h3>
                  <span>Қазір белсенді</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">💰</div>
                <div className="stat-info">
                  <h3>₸{stats.totalSpent.toFixed(0)}</h3>
                  <span>Жиналған сома</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⭐</div>
                <div className="stat-info">
                  <h3>{stats.completedRentals}</h3>
                  <span>Аяқталған</span>
                </div>
              </div>
            </div>

            {/* Membership Card */}
            <div className="membership-card">
              <div className="card-header">
                <h3>Мүшелік мәртебесі</h3>
                <div className="membership-icon">🏆</div>
              </div>
              <div className="membership-content">
                <div className="tier-info">
                  <span className="tier-name" style={{ color: membership.color }}>
                    {membership.name} Дәрежесі
                  </span>
                  <span className="tier-progress">{stats.totalRentals} жалға алу</span>
                </div>
                <div className="progress-container">
                  <div 
                    className="progress-bar" 
                    style={{ 
                      width: `${membership.progress}%`,
                      backgroundColor: membership.color
                    }}
                  ></div>
                </div>
                <div className="next-tier">
                  {membership.name === 'Стандарт' && `${5 - stats.totalRentals} Күміске дейін`}
                  {membership.name === 'Күміс' && `${10 - stats.totalRentals} Алтынға дейін`}
                  {membership.name === 'Алтын' && `${15 - stats.totalRentals} Платинаға дейін`}
                  {membership.name === 'Платина' && 'Максималды деңгейге жетті!'}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
              <h4>Жедел әрекеттер</h4>
              <div className="action-buttons">
                <button className="action-btn outline">
                  <span className="icon">📱</span>
                  Қолданбаны жүктеу
                </button>
                <button className="action-btn outline">
                  <span className="icon">🎁</span>
                  Досыңызбен бөлісу
                </button>
                <button className="action-btn outline">
                  <span className="icon">🔒</span>
                  Құпиялық баптаулары
                </button>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="main-section">
            {/* Navigation Tabs */}
            <div className="profile-tabs">
              <button 
                className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                Шолу
              </button>
              <button 
                className={`tab ${activeTab === 'rentals' ? 'active' : ''}`}
                onClick={() => setActiveTab('rentals')}
              >
                Жалға алу тарихы
              </button>
              <button 
                className={`tab ${activeTab === 'settings' ? 'active' : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                Баптаулар
              </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
              
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="tab-pane">
                  {!editing ? (
                    <div className="profile-info">
                      <div className="info-section">
                        <h3>Жеке ақпарат</h3>
                        <div className="info-grid">
                          <div className="info-item">
                            <label>Толық аты</label>
                            <p>{profile?.name}</p>
                          </div>
                          <div className="info-item">
                            <label>Электрондық пошта</label>
                            <p>{profile?.email}</p>
                          </div>
                          <div className="info-item">
                            <label>Телефон нөмірі</label>
                            <p>{profile?.phone || 'Көрсетілмеген'}</p>
                          </div>
                          <div className="info-item">
                            <label>Жүргізуші куәлігі</label>
                            <p>{profile?.licenseNumber || 'Көрсетілмеген'}</p>
                          </div>
                        </div>
                      </div>

                      {/* Recent Activity */}
                      <div className="activity-section">
                        <h3>Соңғы белсенділік</h3>
                        {rentals.length === 0 ? (
                          <div className="empty-state">
                            <div className="empty-icon">🚗</div>
                            <h4>Әлі жалға алу жоқ</h4>
                            <p>Белсенділікті көру үшін алғашқы жалға алуды бастаңыз</p>
                            <button className="action-btn primary" onClick={() => onNavigate('catalog')} >Көліктерге шолу</button>
                          </div>
                        ) : (
                          <div className="activity-list">
                            {rentals.slice(0, 3).map(rental => (
                              <div key={rental.id} className="activity-item">
                                <div className="activity-icon">
                                  {rental.status === 'ACTIVE' ? '🚗' : 
                                   rental.status === 'COMPLETED' ? '✅' : '📅'}
                                </div>
                                <div className="activity-content">
                                  <p className="activity-title">
                                    {getCarInfo(rental.carId)} - {rental.status === 'ACTIVE' ? 'белсенді' : 
                                                                  rental.status === 'COMPLETED' ? 'аяқталған' : 'жуықтаған'}
                                  </p>
                                  <p className="activity-desc">
                                    {new Date(rental.startDate).toLocaleDateString('kk-KZ')} • ₸{rental.totalPrice?.toFixed(2)}
                                  </p>
                                </div>
                                <div className={`activity-status ${rental.status.toLowerCase()}`}>
                                  {rental.status === 'ACTIVE' ? 'Белсенді' : 
                                   rental.status === 'COMPLETED' ? 'Аяқталған' : 'Жуықтаған'}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="edit-form">
                      <h3>Профильді өңдеу</h3>
                      <div className="form-grid">
                        <div className="form-group">
                          <label>Толық аты *</label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Толық атыңызды енгізіңіз"
                          />
                        </div>
                        <div className="form-group">
                          <label>Электрондық пошта *</label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Электрондық поштаңызды енгізіңіз"
                          />
                        </div>
                        <div className="form-group">
                          <label>Телефон нөмірі</label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Телефон нөміріңізді енгізіңіз"
                          />
                        </div>
                        <div className="form-group">
                          <label>Мекен-жайы</label>
                          <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Мекен-жайыңызды енгізіңіз"
                          />
                        </div>
                        <div className="form-group">
                          <label>Жүргізуші куәлігі</label>
                          <input
                            type="text"
                            name="licenseNumber"
                            value={formData.licenseNumber}
                            onChange={handleChange}
                            placeholder="Куәлік нөмірін енгізіңіз"
                          />
                        </div>
                      </div>
                      <div className="form-actions">
                        <button 
                          className="action-btn primary" 
                          onClick={handleSave}
                          disabled={saving}
                        >
                          {saving ? (
                            <>
                              <div className="button-spinner"></div>
                              Сақтау...
                            </>
                          ) : (
                            '💾 Өзгерістерді сақтау'
                          )}
                        </button>
                        <button 
                          className="action-btn secondary" 
                          onClick={handleCancel}
                        >
                          Бас тарту
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Rentals Tab */}
              {activeTab === 'rentals' && (
                <div className="tab-pane">
                  <div className="rentals-header">
                    <h3>Жалға алу тарихы</h3>
                    <div className="rentals-filter">
                      <select className="filter-select">
                        <option>Барлық жалға алулар</option>
                        <option>Белсенді</option>
                        <option>Аяқталған</option>
                        <option>Жуықтаған</option>
                      </select>
                    </div>
                  </div>
                  
                  {rentals.length === 0 ? (
                    <div className="empty-state">
                      <div className="empty-icon">📋</div>
                      <h4>Жалға алу тарихы жоқ</h4>
                      <p>Сіз әлі ешқандай жалға алу жасаған жоқсыз</p>
                      <button className="action-btn primary" onClick={() => onNavigate('catalog')}>Қолжетімді көліктерге шолу</button>
                    </div>
                  ) : (
                    <div className="rentals-list">
                      {rentals.map(rental => (
                        <div key={rental.id} className="rental-card">
                          <div className="rental-header">
                            <div className="car-info">
                              <h4>{getCarInfo(rental.carId)}</h4>
                              <span className="rental-id">#{rental.id.slice(-8)}</span>
                            </div>
                            <div className={`status-badge ${rental.status.toLowerCase()}`}>
                              {rental.status === 'ACTIVE' ? 'Белсенді' : 
                               rental.status === 'COMPLETED' ? 'Аяқталған' : 'Жуықтаған'}
                            </div>
                          </div>
                          <div className="rental-details">
                            <div className="detail">
                              <span className="label">Қабылдау</span>
                              <span className="value">{new Date(rental.startDate).toLocaleDateString('kk-KZ')}</span>
                            </div>
                            <div className="detail">
                              <span className="label">Қайтару</span>
                              <span className="value">{new Date(rental.endDate).toLocaleDateString('kk-KZ')}</span>
                            </div>
                            <div className="detail">
                              <span className="label">Ұзақтығы</span>
                              <span className="value">
                                {Math.ceil((new Date(rental.endDate) - new Date(rental.startDate)) / (1000 * 60 * 60 * 24))} күн
                              </span>
                            </div>
                            <div className="detail">
                              <span className="label">Барлығы</span>
                              <span className="value price">₸{rental.totalPrice?.toFixed(2)}</span>
                            </div>
                          </div>
                          <div className="rental-actions">
                            <button className="action-btn outline">Толығырақ</button>
                            {rental.status === 'ACTIVE' && (
                              <button className="action-btn primary">Ұзарту</button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className="tab-pane">
                  <h3>Хабарландыру баптаулары</h3>
                  <div className="settings-grid">
                    <div className="setting-item">
                      <div className="setting-info">
                        <h4>Электрондық пошта хабарландырулары</h4>
                        <p>Жалға алулар және акциялар туралы жаңартуларды алыңыз</p>
                      </div>
                      <label className="switch">
                        <input type="checkbox" defaultChecked />
                        <span className="slider"></span>
                      </label>
                    </div>
                    <div className="setting-item">
                      <div className="setting-info">
                        <h4>SMS хабарламалар</h4>
                        <p>Маңызды жаңартуларды SMS арқылы алыңыз</p>
                      </div>
                      <label className="switch">
                        <input type="checkbox" defaultChecked />
                        <span className="slider"></span>
                      </label>
                    </div>
                    <div className="setting-item">
                      <div className="setting-info">
                        <h4>Акциялық хаттар</h4>
                        <p>Арнайы ұсыныстар мен жеңілдіктерді алыңыз</p>
                      </div>
                      <label className="switch">
                        <input type="checkbox" defaultChecked />
                        <span className="slider"></span>
                      </label>
                    </div>
                    <div className="setting-item">
                      <div className="setting-info">
                        <h4>Жалға алу еске салулары</h4>
                        <p>Жуықтаған қайтарулар туралы еске салуларды алыңыз</p>
                      </div>
                      <label className="switch">
                        <input type="checkbox" defaultChecked />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="settings-actions">
                    <button className="action-btn primary">Баптауларды сақтау</button>
                    <button className="action-btn secondary">Әдепкіге қайтару</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;