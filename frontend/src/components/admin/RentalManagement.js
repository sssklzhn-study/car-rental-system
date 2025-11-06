// import React, { useState, useEffect } from 'react';
// import { rentalAPI, carAPI, customerAPI } from '../../services/api';
// import '../../styles/components/RentalManagement.css';

// const RentalManagement = () => {
//   const [rentals, setRentals] = useState([]);
//   const [filteredRentals, setFilteredRentals] = useState([]);
//   const [cars, setCars] = useState([]);
//   const [customers, setCustomers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [filter, setFilter] = useState('all');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [sortBy, setSortBy] = useState('startDate');
//   const [selectedRental, setSelectedRental] = useState(null);
//   const [showRentalDetails, setShowRentalDetails] = useState(false);

//   useEffect(() => {
//     loadData();
//   }, []);

//   useEffect(() => {
//     filterAndSortRentals();
//   }, [rentals, filter, searchTerm, sortBy]);

//   const loadData = async () => {
//     try {
//       setLoading(true);
//       const [rentalsRes, carsRes, customersRes] = await Promise.all([
//         rentalAPI.getAll(),
//         carAPI.getAll(),
//         customerAPI.getAll()
//       ]);
      
//       setRentals(rentalsRes.data);
//       setCars(carsRes.data);
//       setCustomers(customersRes.data);
//     } catch (err) {
//       console.error('Жалға алу деректерін жүктеу қатесі:', err);
//       alert('Деректерді жүктеу сәтсіз аяқталды!');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const filterAndSortRentals = () => {
//     let filtered = rentals.filter(rental => {
//       const matchesFilter = filter === 'all' || rental.status === filter;
//       const matchesSearch = 
//         getCarInfo(rental.carId).toLowerCase().includes(searchTerm.toLowerCase()) ||
//         getCustomerInfo(rental.customerId).toLowerCase().includes(searchTerm.toLowerCase()) ||
//         rental.id.toLowerCase().includes(searchTerm.toLowerCase());
      
//       return matchesFilter && matchesSearch;
//     });

//     filtered.sort((a, b) => {
//       switch (sortBy) {
//         case 'startDate':
//           return new Date(b.startDate) - new Date(a.startDate);
//         case 'price':
//           return b.totalPrice - a.totalPrice;
//         case 'status':
//           return a.status.localeCompare(b.status);
//         case 'customer':
//           return getCustomerInfo(a.customerId).localeCompare(getCustomerInfo(b.customerId));
//         default:
//           return 0;
//       }
//     });

//     setFilteredRentals(filtered);
//   };

//   const getCarInfo = (carId) => {
//     const car = cars.find(c => c.id === carId);
//     return car ? `${car.brand} ${car.model}` : 'Белгісіз көлік';
//   };

//   const getCustomerInfo = (customerId) => {
//     const customer = customers.find(c => c.id === customerId);
//     return customer ? customer.name : 'Белгісіз тұтынушы';
//   };

//   const getCarDetails = (carId) => {
//     const car = cars.find(c => c.id === carId);
//     return car || null;
//   };

//   const getCustomerDetails = (customerId) => {
//     const customer = customers.find(c => c.id === customerId);
//     return customer || null;
//   };

//   const handleCompleteRental = async (rentalId) => {
//     if (window.confirm('Бұл жалға алуды аяқтағыңыз келетініне сенімдісіз бе?')) {
//       try {
//         await rentalAPI.complete(rentalId);
//         alert('Жалға алу сәтті аяқталды! ✅');
//         loadData();
//       } catch (err) {
//         alert('Қателік: ' + (err.response?.data?.message || err.message));
//       }
//     }
//   };

//   const handleCancelRental = async (rentalId) => {
//     if (window.confirm('Бұл жалға алуды шынымен болдырмау келесіз бе?')) {
//       try {
//         await rentalAPI.cancel(rentalId);
//         alert('Жалға алу сәтті болдырылды! 🗑️');
//         loadData();
//       } catch (err) {
//         alert('Қателік: ' + (err.response?.data?.message || err.message));
//       }
//     }
//   };

//   const handleViewDetails = (rental) => {
//     setSelectedRental(rental);
//     setShowRentalDetails(true);
//   };

//   const calculateRentalDays = (startDate, endDate) => {
//     const start = new Date(startDate);
//     const end = new Date(endDate);
//     const diffTime = Math.abs(end - start);
//     return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
//   };

//   const getRentalStats = () => {
//     const total = rentals.length;
//     const active = rentals.filter(r => r.status === 'ACTIVE').length;
//     const completed = rentals.filter(r => r.status === 'COMPLETED').length;
//     const cancelled = rentals.filter(r => r.status === 'CANCELLED').length;
//     const revenue = rentals.reduce((sum, rental) => sum + (rental.totalPrice || 0), 0);
//     const averageRevenue = total > 0 ? revenue / total : 0;

//     return { total, active, completed, cancelled, revenue, averageRevenue };
//   };

//   const getStatusBadge = (status) => {
//     const statusConfig = {
//       'ACTIVE': { class: 'rental-status-active', text: 'Белсенді', icon: '🟢' },
//       'COMPLETED': { class: 'rental-status-completed', text: 'Аяқталды', icon: '✅' },
//       'CANCELLED': { class: 'rental-status-cancelled', text: 'Болдырылды', icon: '❌' }
//     };
    
//     const config = statusConfig[status] || { class: 'rental-status-unknown', text: status, icon: '❓' };
//     return (
//       <span className={`rental-status-badge ${config.class}`}>
//         <span className="rental-status-icon">{config.icon}</span>
//         {config.text}
//       </span>
//     );
//   };

//   const stats = getRentalStats();

//   if (loading) {
//     return (
//       <div className="rental-management-loading">
//         <div className="rental-loading-spinner"></div>
//         <p>Жалға алулар жүктелуде...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="rental-management">
//       {/* Header */}
//       <div className="rental-management-header">
//         <div className="rental-header-content">
//           <h1>Жалға беруді басқару</h1>
//           <p>Барлық жалға алу операцияларын басқарыңыз және бақылаңыз</p>
//         </div>
//         <button className="rental-refresh-btn" onClick={loadData}>
//           🔄 Жаңарту
//         </button>
//       </div>

//       {/* Statistics Cards */}
//       <div className="rental-stats-grid">
//         <div className="rental-stat-card rental-stat-total">
//           <div className="rental-stat-icon">📋</div>
//           <div className="rental-stat-content">
//             <h3 className="rental-stat-number">{stats.total}</h3>
//             <p className="rental-stat-label">Жалпы жалдау</p>
//             <div className="rental-stat-trend">
//               <span className="rental-trend-up">+{stats.active} белсенді</span>
//             </div>
//           </div>
//         </div>

//         <div className="rental-stat-card rental-stat-active">
//           <div className="rental-stat-icon">✅</div>
//           <div className="rental-stat-content">
//             <h3 className="rental-stat-number">{stats.active}</h3>
//             <p className="rental-stat-label">Қазір белсенді</p>
//             <div className="rental-stat-trend">
//               <span className="rental-trend-neutral">{Math.round((stats.active / stats.total) * 100)}% жалпы</span>
//             </div>
//           </div>
//         </div>

//         <div className="rental-stat-card rental-stat-completed">
//           <div className="rental-stat-icon">🏁</div>
//           <div className="rental-stat-content">
//             <h3 className="rental-stat-number">{stats.completed}</h3>
//             <p className="rental-stat-label">Аяқталды</p>
//             <div className="rental-stat-trend">
//               <span className="rental-trend-up">+{Math.round((stats.completed / stats.total) * 100)}% сәтті</span>
//             </div>
//           </div>
//         </div>

//         <div className="rental-stat-card rental-stat-revenue">
//           <div className="rental-stat-icon">💰</div>
//           <div className="rental-stat-content">
//             <h3 className="rental-stat-number">${stats.revenue.toFixed(2)}</h3>
//             <p className="rental-stat-label">Жалпы табыс</p>
//             <div className="rental-stat-trend">
//               <span className="rental-trend-up">${stats.averageRevenue.toFixed(2)} орташа</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Filters and Search */}
//       <div className="rental-controls-section">
//         <div className="rental-search-box">
//           <input
//             type="text"
//             placeholder="Жалға алу іздеу..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="rental-search-input"
//           />
//           <span className="rental-search-icon">🔍</span>
//         </div>
        
//         <div className="rental-filter-controls">
//           <select 
//             value={filter}
//             onChange={(e) => setFilter(e.target.value)}
//             className="rental-filter-select"
//           >
//             <option value="all">Барлық жалға алу</option>
//             <option value="ACTIVE">Тек белсенді</option>
//             <option value="COMPLETED">Аяқталды</option>
//             <option value="CANCELLED">Болдырылды</option>
//           </select>

//           <select 
//             value={sortBy}
//             onChange={(e) => setSortBy(e.target.value)}
//             className="rental-sort-select"
//           >
//             <option value="startDate">Басталу күні бойынша</option>
//             <option value="price">Баға бойынша</option>
//             <option value="status">Статус бойынша</option>
//             <option value="customer">Тұтынушы бойынша</option>
//           </select>
//         </div>
//       </div>

//       {/* Rental Details Modal */}
//       {showRentalDetails && selectedRental && (
//         <div className="rental-modal-overlay">
//           <div className="rental-modal-content">
//             <div className="rental-modal-header">
//               <h2>Жалға алу мәліметтері</h2>
//               <button className="rental-close-btn" onClick={() => setShowRentalDetails(false)}>×</button>
//             </div>
            
//             <div className="rental-details-content">
//               <div className="rental-details-grid">
//                 <div className="rental-detail-section">
//                   <h4>Жалға алу ақпараты</h4>
//                   <div className="rental-detail-item">
//                     <span className="rental-detail-label">Жалға алу ID:</span>
//                     <span className="rental-detail-value">#{selectedRental.id.slice(-8)}</span>
//                   </div>
//                   <div className="rental-detail-item">
//                     <span className="rental-detail-label">Статус:</span>
//                     {getStatusBadge(selectedRental.status)}
//                   </div>
//                   <div className="rental-detail-item">
//                     <span className="rental-detail-label">Кезең:</span>
//                     <span className="rental-detail-value">
//                       {new Date(selectedRental.startDate).toLocaleDateString()} - {' '}
//                       {new Date(selectedRental.endDate).toLocaleDateString()}
//                     </span>
//                   </div>
//                   <div className="rental-detail-item">
//                     <span className="rental-detail-label">Жалпы күндер:</span>
//                     <span className="rental-detail-value">
//                       {calculateRentalDays(selectedRental.startDate, selectedRental.endDate)} күн
//                     </span>
//                   </div>
//                   <div className="rental-detail-item">
//                     <span className="rental-detail-label">Жалпы сома:</span>
//                     <span className="rental-detail-value rental-price">${selectedRental.totalPrice?.toFixed(2)}</span>
//                   </div>
//                 </div>

//                 <div className="rental-detail-section">
//                   <h4>Көлік ақпараты</h4>
//                   {getCarDetails(selectedRental.carId) && (
//                     <>
//                       <div className="rental-detail-item">
//                         <span className="rental-detail-label">Көлік:</span>
//                         <span className="rental-detail-value">
//                           {getCarInfo(selectedRental.carId)}
//                         </span>
//                       </div>
//                       <div className="rental-detail-item">
//                         <span className="rental-detail-label">Бренд/Модель:</span>
//                         <span className="rental-detail-value">
//                           {getCarDetails(selectedRental.carId).brand} {getCarDetails(selectedRental.carId).model}
//                         </span>
//                       </div>
//                       <div className="rental-detail-item">
//                         <span className="rental-detail-label">Жылы:</span>
//                         <span className="rental-detail-value">
//                           {getCarDetails(selectedRental.carId).productionYear}
//                         </span>
//                       </div>
//                       <div className="rental-detail-item">
//                         <span className="rental-detail-label">Күнделікті баға:</span>
//                         <span className="rental-detail-value">
//                           ${getCarDetails(selectedRental.carId).pricePerDay}
//                         </span>
//                       </div>
//                     </>
//                   )}
//                 </div>

//                 <div className="rental-detail-section">
//                   <h4>Тұтынушы ақпараты</h4>
//                   {getCustomerDetails(selectedRental.customerId) && (
//                     <>
//                       <div className="rental-detail-item">
//                         <span className="rental-detail-label">Тұтынушы:</span>
//                         <span className="rental-detail-value">
//                           {getCustomerInfo(selectedRental.customerId)}
//                         </span>
//                       </div>
//                       <div className="rental-detail-item">
//                         <span className="rental-detail-label">Email:</span>
//                         <span className="rental-detail-value">
//                           {getCustomerDetails(selectedRental.customerId).email}
//                         </span>
//                       </div>
//                       <div className="rental-detail-item">
//                         <span className="rental-detail-label">Телефон:</span>
//                         <span className="rental-detail-value">
//                           {getCustomerDetails(selectedRental.customerId).phone}
//                         </span>
//                       </div>
//                     </>
//                   )}
//                 </div>
//               </div>

//               <div className="rental-modal-actions">
//                 {selectedRental.status === 'ACTIVE' && (
//                   <>
//                     <button
//                       className="rental-btn rental-btn-success"
//                       onClick={() => handleCompleteRental(selectedRental.id)}
//                     >
//                       ✓ Аяқтау
//                     </button>
//                     <button
//                       className="rental-btn rental-btn-danger"
//                       onClick={() => handleCancelRental(selectedRental.id)}
//                     >
//                       ✕ Болдыру
//                     </button>
//                   </>
//                 )}
//                 <button
//                   className="rental-btn rental-btn-secondary"
//                   onClick={() => setShowRentalDetails(false)}
//                 >
//                   Жабу
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Rentals Table */}
//       <div className="rental-table-section">
//         <div className="rental-section-header">
//           <h3>Жалға алу тарихы</h3>
//           <span className="rental-badge">{filteredRentals.length} жалға алу</span>
//         </div>

//         <div className="rental-table-container">
//           <table className="rental-main-table">
//             <thead>
//               <tr>
//                 <th>Жалға алу ID</th>
//                 <th>Көлік</th>
//                 <th>Тұтынушы</th>
//                 <th>Кезең</th>
//                 <th>Күндер</th>
//                 <th>Жалпы баға</th>
//                 <th>Статус</th>
//                 <th>Әрекеттер</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredRentals.map(rental => (
//                 <tr key={rental.id} className="rental-table-row">
//                   <td>
//                     <div className="rental-id-cell">
//                       <strong>#{rental.id.slice(-8)}</strong>
//                     </div>
//                   </td>
//                   <td>
//                     <div className="rental-car-cell">
//                       <div className="rental-car-name">{getCarInfo(rental.carId)}</div>
//                       <div className="rental-car-id">ID: {rental.carId?.slice(-6)}</div>
//                     </div>
//                   </td>
//                   <td>
//                     <div className="rental-customer-cell">
//                       <div className="rental-customer-name">{getCustomerInfo(rental.customerId)}</div>
//                       <div className="rental-customer-id">ID: {rental.customerId?.slice(-6)}</div>
//                     </div>
//                   </td>
//                   <td>
//                     <div className="rental-period-cell">
//                       <div className="rental-start-date">
//                         {new Date(rental.startDate).toLocaleDateString()}
//                       </div>
//                       <div className="rental-end-date">
//                         {new Date(rental.endDate).toLocaleDateString()}
//                       </div>
//                     </div>
//                   </td>
//                   <td>
//                     <div className="rental-days-cell">
//                       {calculateRentalDays(rental.startDate, rental.endDate)} күн
//                     </div>
//                   </td>
//                   <td>
//                     <div className="rental-price-cell">
//                       <span className="rental-price-amount">${rental.totalPrice?.toFixed(2)}</span>
//                     </div>
//                   </td>
//                   <td>
//                     {getStatusBadge(rental.status)}
//                   </td>
//                   <td>
//                     <div className="rental-actions-cell">
//                       <button
//                         className="rental-btn rental-btn-outline rental-view-btn"
//                         onClick={() => handleViewDetails(rental)}
//                         title="Мәліметтерді көру"
//                       >
//                         👁️ Көру
//                       </button>
                      
//                       {rental.status === 'ACTIVE' && (
//                         <div className="rental-action-buttons">
//                           <button
//                             className="rental-btn rental-btn-success rental-complete-btn"
//                             onClick={() => handleCompleteRental(rental.id)}
//                             title="Жалға алуды аяқтау"
//                           >
//                             ✓
//                           </button>
//                           <button
//                             className="rental-btn rental-btn-danger rental-cancel-btn"
//                             onClick={() => handleCancelRental(rental.id)}
//                             title="Жалға алуды болдыру"
//                           >
//                             ✕
//                           </button>
//                         </div>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {filteredRentals.length === 0 && (
//           <div className="rental-empty-state">
//             <div className="rental-empty-icon">📋</div>
//             <h3>Жалға алулар табылмады</h3>
//             <p>
//               {filter === 'all' 
//                 ? "Әзірге жалға беру транзакциялары жоқ" 
//                 : `"${filter}" статусы бар жалға алулар табылмады`
//               }
//             </p>
//             <button 
//               className="rental-btn rental-btn-primary"
//               onClick={() => {
//                 setSearchTerm('');
//                 setFilter('all');
//               }}
//             >
//               Барлық жалға алуларды көрсету
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default RentalManagement;
import React, { useState, useEffect } from 'react';
import { rentalAPI, carAPI, customerAPI } from '../../services/api';
import '../../styles/components/RentalManagement.css';

const RentalManagement = () => {
  const [rentals, setRentals] = useState([]);
  const [filteredRentals, setFilteredRentals] = useState([]);
  const [cars, setCars] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('startDate');
  const [selectedRental, setSelectedRental] = useState(null);
  const [showRentalDetails, setShowRentalDetails] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterAndSortRentals();
  }, [rentals, filter, searchTerm, sortBy]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [rentalsRes, carsRes, customersRes] = await Promise.all([
        rentalAPI.getAll(),
        carAPI.getAll(),
        customerAPI.getAll()
      ]);
      
      setRentals(rentalsRes.data);
      setCars(carsRes.data);
      setCustomers(customersRes.data);
    } catch (err) {
      console.error('Жалға алу деректерін жүктеу қатесі:', err);
      alert('Деректерді жүктеу сәтсіз аяқталды!');
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortRentals = () => {
    let filtered = rentals.filter(rental => {
      const matchesFilter = filter === 'all' || rental.status === filter;
      const matchesSearch = 
        getCarInfo(rental.carId).toLowerCase().includes(searchTerm.toLowerCase()) ||
        getCustomerInfo(rental.customerId).toLowerCase().includes(searchTerm.toLowerCase()) ||
        rental.id.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesFilter && matchesSearch;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'startDate':
          return new Date(b.startDate) - new Date(a.startDate);
        case 'price':
          return b.totalPrice - a.totalPrice;
        case 'status':
          return a.status.localeCompare(b.status);
        case 'customer':
          return getCustomerInfo(a.customerId).localeCompare(getCustomerInfo(b.customerId));
        default:
          return 0;
      }
    });

    setFilteredRentals(filtered);
  };

  const getCarInfo = (carId) => {
    const car = cars.find(c => c.id === carId);
    return car ? `${car.brand} ${car.model}` : 'Белгісіз көлік';
  };

  const getCustomerInfo = (customerId) => {
    const customer = customers.find(c => c.id === customerId);
    return customer ? customer.name : 'Белгісіз тұтынушы';
  };

  const getCarDetails = (carId) => {
    const car = cars.find(c => c.id === carId);
    return car || null;
  };

  const getCustomerDetails = (customerId) => {
    const customer = customers.find(c => c.id === customerId);
    return customer || null;
  };

  const handleCompleteRental = async (rentalId) => {
    if (window.confirm('Бұл жалға алуды аяқтағыңыз келетініне сенімдісіз бе?')) {
      try {
        await rentalAPI.complete(rentalId);
        alert('Жалға алу сәтті аяқталды! ✅');
        loadData();
      } catch (err) {
        alert('Қателік: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  const handleCancelRental = async (rentalId) => {
    if (window.confirm('Бұл жалға алуды шынымен болдырмау келесіз бе?')) {
      try {
        await rentalAPI.cancel(rentalId);
        alert('Жалға алу сәтті болдырылды! 🗑️');
        loadData();
      } catch (err) {
        alert('Қателік: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  const handleViewDetails = (rental) => {
    setSelectedRental(rental);
    setShowRentalDetails(true);
  };

  const calculateRentalDays = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getRentalStats = () => {
    const total = rentals.length;
    const active = rentals.filter(r => r.status === 'ACTIVE').length;
    const completed = rentals.filter(r => r.status === 'COMPLETED').length;
    const cancelled = rentals.filter(r => r.status === 'CANCELLED').length;
    const revenue = rentals.reduce((sum, rental) => sum + (rental.totalPrice || 0), 0);
    const averageRevenue = total > 0 ? revenue / total : 0;

    return { total, active, completed, cancelled, revenue, averageRevenue };
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'ACTIVE': { class: 'rental-status-badge-modern rental-status-active-modern', text: 'Белсенді', icon: '🟢' },
      'COMPLETED': { class: 'rental-status-badge-modern rental-status-completed-modern', text: 'Аяқталды', icon: '✅' },
      'CANCELLED': { class: 'rental-status-badge-modern rental-status-cancelled-modern', text: 'Болдырылды', icon: '❌' }
    };
    
    const config = statusConfig[status] || { class: 'rental-status-badge-modern rental-status-unknown-modern', text: status, icon: '❓' };
    return (
      <span className={config.class}>
        <span className="rental-status-icon-modern">{config.icon}</span>
        {config.text}
      </span>
    );
  };

  const stats = getRentalStats();

  if (loading) {
    return (
      <div className="rental-management-loading-modern">
        <div className="rental-loading-spinner-modern"></div>
        <p>Жалға алулар жүктелуде...</p>
      </div>
    );
  }

  return (
    <div className="rental-management-modern">
      {/* Header */}
      <div className="rental-management-header-modern">
        <div className="rental-header-content-modern">
          <h1>Жалға беруді басқару</h1>
          <p>Барлық жалға алу операцияларын басқарыңыз және бақылаңыз</p>
        </div>
        <button className="rental-refresh-btn-modern" onClick={loadData}>
          <span className="rental-btn-icon-modern">🔄</span>
          Жаңарту
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="rental-stats-grid-modern">
        <div className="rental-stat-card-modern rental-stat-total-modern">
          <div className="rental-stat-icon-modern">📋</div>
          <div className="rental-stat-content-modern">
            <h3 className="rental-stat-number-modern">{stats.total}</h3>
            <p className="rental-stat-label-modern">Жалпы жалдау</p>
            <div className="rental-stat-trend-modern">
              <span className="rental-trend-up-modern">+{stats.active} белсенді</span>
            </div>
          </div>
        </div>

        <div className="rental-stat-card-modern rental-stat-active-modern">
          <div className="rental-stat-icon-modern">✅</div>
          <div className="rental-stat-content-modern">
            <h3 className="rental-stat-number-modern">{stats.active}</h3>
            <p className="rental-stat-label-modern">Қазір белсенді</p>
            <div className="rental-stat-trend-modern">
              <span className="rental-trend-neutral-modern">{Math.round((stats.active / stats.total) * 100)}% жалпы</span>
            </div>
          </div>
        </div>

        <div className="rental-stat-card-modern rental-stat-completed-modern">
          <div className="rental-stat-icon-modern">🏁</div>
          <div className="rental-stat-content-modern">
            <h3 className="rental-stat-number-modern">{stats.completed}</h3>
            <p className="rental-stat-label-modern">Аяқталды</p>
            <div className="rental-stat-trend-modern">
              <span className="rental-trend-up-modern">+{Math.round((stats.completed / stats.total) * 100)}% сәтті</span>
            </div>
          </div>
        </div>

        <div className="rental-stat-card-modern rental-stat-revenue-modern">
          <div className="rental-stat-icon-modern">💰</div>
          <div className="rental-stat-content-modern">
            <h3 className="rental-stat-number-modern">₸{stats.revenue.toFixed(2)}</h3>
            <p className="rental-stat-label-modern">Жалпы табыс</p>
            <div className="rental-stat-trend-modern">
              <span className="rental-trend-up-modern">₸{stats.averageRevenue.toFixed(2)} орташа</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="rental-controls-section-modern">
        <div className="rental-search-box-modern">
          <input
            type="text"
            placeholder="Жалға алу іздеу..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="rental-search-input-modern"
          />
          <span className="rental-search-icon-modern">🔍</span>
        </div>
        
        <div className="rental-filter-controls-modern">
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rental-filter-select-modern"
          >
            <option value="all">Барлық жалға алу</option>
            <option value="ACTIVE">Тек белсенді</option>
            <option value="COMPLETED">Аяқталды</option>
            <option value="CANCELLED">Болдырылды</option>
          </select>

          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rental-sort-select-modern"
          >
            <option value="startDate">Басталу күні бойынша</option>
            <option value="price">Баға бойынша</option>
            <option value="status">Статус бойынша</option>
            <option value="customer">Тұтынушы бойынша</option>
          </select>
        </div>
      </div>

      {/* Rental Details Modal */}
      {showRentalDetails && selectedRental && (
        <div className="rental-modal-overlay-modern">
          <div className="rental-modal-content-modern">
            <div className="rental-modal-header-modern">
              <h2>Жалға алу мәліметтері</h2>
              <button className="rental-close-btn-modern" onClick={() => setShowRentalDetails(false)}>×</button>
            </div>
            
            <div className="rental-details-content-modern">
              <div className="rental-details-grid-modern">
                <div className="rental-detail-section-modern">
                  <h4>Жалға алу ақпараты</h4>
                  <div className="rental-detail-item-modern">
                    <span className="rental-detail-label-modern">Жалға алу ID:</span>
                    <span className="rental-detail-value-modern">#{selectedRental.id.slice(-8)}</span>
                  </div>
                  <div className="rental-detail-item-modern">
                    <span className="rental-detail-label-modern">Статус:</span>
                    {getStatusBadge(selectedRental.status)}
                  </div>
                  <div className="rental-detail-item-modern">
                    <span className="rental-detail-label-modern">Кезең:</span>
                    <span className="rental-detail-value-modern">
                      {new Date(selectedRental.startDate).toLocaleDateString()} - {' '}
                      {new Date(selectedRental.endDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="rental-detail-item-modern">
                    <span className="rental-detail-label-modern">Жалпы күндер:</span>
                    <span className="rental-detail-value-modern">
                      {calculateRentalDays(selectedRental.startDate, selectedRental.endDate)} күн
                    </span>
                  </div>
                  <div className="rental-detail-item-modern">
                    <span className="rental-detail-label-modern">Жалпы сома:</span>
                    <span className="rental-detail-value-modern rental-price-modern">${selectedRental.totalPrice?.toFixed(2)}</span>
                  </div>
                </div>

                <div className="rental-detail-section-modern">
                  <h4>Көлік ақпараты</h4>
                  {getCarDetails(selectedRental.carId) && (
                    <>
                      <div className="rental-detail-item-modern">
                        <span className="rental-detail-label-modern">Көлік:</span>
                        <span className="rental-detail-value-modern">
                          {getCarInfo(selectedRental.carId)}
                        </span>
                      </div>
                      <div className="rental-detail-item-modern">
                        <span className="rental-detail-label-modern">Бренд/Модель:</span>
                        <span className="rental-detail-value-modern">
                          {getCarDetails(selectedRental.carId).brand} {getCarDetails(selectedRental.carId).model}
                        </span>
                      </div>
                      <div className="rental-detail-item-modern">
                        <span className="rental-detail-label-modern">Жылы:</span>
                        <span className="rental-detail-value-modern">
                          {getCarDetails(selectedRental.carId).productionYear}
                        </span>
                      </div>
                      <div className="rental-detail-item-modern">
                        <span className="rental-detail-label-modern">Күнделікті баға:</span>
                        <span className="rental-detail-value-modern">
                          ${getCarDetails(selectedRental.carId).pricePerDay}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                <div className="rental-detail-section-modern">
                  <h4>Тұтынушы ақпараты</h4>
                  {getCustomerDetails(selectedRental.customerId) && (
                    <>
                      <div className="rental-detail-item-modern">
                        <span className="rental-detail-label-modern">Тұтынушы:</span>
                        <span className="rental-detail-value-modern">
                          {getCustomerInfo(selectedRental.customerId)}
                        </span>
                      </div>
                      <div className="rental-detail-item-modern">
                        <span className="rental-detail-label-modern">Email:</span>
                        <span className="rental-detail-value-modern">
                          {getCustomerDetails(selectedRental.customerId).email}
                        </span>
                      </div>
                      <div className="rental-detail-item-modern">
                        <span className="rental-detail-label-modern">Телефон:</span>
                        <span className="rental-detail-value-modern">
                          {getCustomerDetails(selectedRental.customerId).phone}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="rental-modal-actions-modern">
                {selectedRental.status === 'ACTIVE' && (
                  <>
                    <button
                      className="rental-btn-modern rental-btn-success-modern"
                      onClick={() => handleCompleteRental(selectedRental.id)}
                    >
                      ✓ Аяқтау
                    </button>
                    <button
                      className="rental-btn-modern rental-btn-danger-modern"
                      onClick={() => handleCancelRental(selectedRental.id)}
                    >
                      ✕ Болдыру
                    </button>
                  </>
                )}
                <button
                  className="rental-btn-modern rental-btn-secondary-modern"
                  onClick={() => setShowRentalDetails(false)}
                >
                  Жабу
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rentals Grid */}
      <div className="rental-grid-section-modern">
        <div className="rental-section-header-modern">
          <h3>Жалға алу тарихы</h3>
          <span className="rental-badge-modern">{filteredRentals.length} жалға алу</span>
        </div>

        <div className="rental-grid-container-modern">
          {filteredRentals.map(rental => {
            const carDetails = getCarDetails(rental.carId);
            const customerDetails = getCustomerDetails(rental.customerId);
            
            return (
              <div key={rental.id} className="rental-card-modern">
                <div className="rental-card-header-modern">
                  <div className="rental-id-modern">
                    <strong>#{rental.id.slice(-8)}</strong>
                  </div>
                  {getStatusBadge(rental.status)}
                </div>

                <div className="rental-card-body-modern">
                  <div className="rental-info-section-modern">
                    <div className="rental-info-item-modern">
                      <span className="rental-info-label-modern">Көлік:</span>
                      <span className="rental-info-value-modern">{getCarInfo(rental.carId)}</span>
                    </div>
                    <div className="rental-info-item-modern">
                      <span className="rental-info-label-modern">Тұтынушы:</span>
                      <span className="rental-info-value-modern">{getCustomerInfo(rental.customerId)}</span>
                    </div>
                    <div className="rental-info-item-modern">
                      <span className="rental-info-label-modern">Кезең:</span>
                      <span className="rental-info-value-modern">
                        {new Date(rental.startDate).toLocaleDateString()} - {new Date(rental.endDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="rental-info-item-modern">
                      <span className="rental-info-label-modern">Ұзақтығы:</span>
                      <span className="rental-info-value-modern">
                        {calculateRentalDays(rental.startDate, rental.endDate)} күн
                      </span>
                    </div>
                  </div>

                  <div className="rental-price-section-modern">
                    <div className="rental-total-price-modern">₸{rental.totalPrice?.toFixed(2)}</div>
                    <div className="rental-price-label-modern">Жалпы сома</div>
                  </div>
                </div>

                <div className="rental-card-actions-modern">
                  <button
                    className="rental-btn-modern rental-btn-outline-modern rental-view-btn-modern"
                    onClick={() => handleViewDetails(rental)}
                  >
                    <span className="rental-btn-icon-modern">👁️</span>
                    Көру
                  </button>
                  
                  {rental.status === 'ACTIVE' && (
                    <div className="rental-action-buttons-modern">
                      <button
                        className="rental-btn-modern rental-btn-success-modern rental-complete-btn-modern"
                        onClick={() => handleCompleteRental(rental.id)}
                        title="Жалға алуды аяқтау"
                      >
                        <span className="rental-btn-icon-modern">✓</span>
                      </button>
                      <button
                        className="rental-btn-modern rental-btn-danger-modern rental-cancel-btn-modern"
                        onClick={() => handleCancelRental(rental.id)}
                        title="Жалға алуды болдыру"
                      >
                        <span className="rental-btn-icon-modern">✕</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filteredRentals.length === 0 && (
          <div className="rental-empty-state-modern">
            <div className="rental-empty-icon-modern">📋</div>
            <h3>Жалға алулар табылмады</h3>
            <p>
              {filter === 'all' 
                ? "Әзірге жалға беру транзакциялары жоқ" 
                : `"${filter}" статусы бар жалға алулар табылмады`
              }
            </p>
            <button 
              className="rental-btn-modern rental-btn-primary-modern"
              onClick={() => {
                setSearchTerm('');
                setFilter('all');
              }}
            >
              Барлық жалға алуларды көрсету
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RentalManagement;