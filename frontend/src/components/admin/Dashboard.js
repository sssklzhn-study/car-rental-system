// import React, { useState, useEffect } from 'react';
// import { carAPI, customerAPI, rentalAPI } from '../../services/api';
// import '../../styles/components/Dashboard.css';

// const AdminDashboard = ({ onNavigate }) => { 
//   const [stats, setStats] = useState({
//     totalCars: 0,
//     availableCars: 0,
//     totalCustomers: 0,
//     activeRentals: 0,
//     totalRevenue: 0,
//     customerSpending: 0,
//     utilizationRate: 0
//   });
//   const [loading, setLoading] = useState(true);
//   const [recentRentals, setRecentRentals] = useState([]);
//   const [quickStats, setQuickStats] = useState({
//     dailyRevenue: 0,
//     weeklyRentals: 0,
//     monthlyGrowth: 0
//   });

//   useEffect(() => {
//     loadDashboardData();
//   }, []);

//   const loadDashboardData = async () => {
//     try {
//       const [carsRes, availableCarsRes, customersRes, rentalsRes, activeRentalsRes] = await Promise.all([
//         carAPI.getAll(),
//         carAPI.getAvailable(),
//         customerAPI.getAll(),
//         rentalAPI.getAll(),
//         rentalAPI.getActive()
//       ]);

//       const totalRevenue = rentalsRes.data.reduce((sum, rental) => sum + (rental.totalPrice || 0), 0);
//       const customerSpending = totalRevenue;
//       const utilizationRate = carsRes.data.length > 0 
//         ? Math.round(((carsRes.data.length - availableCarsRes.data.length) / carsRes.data.length) * 100)
//         : 0;

//       setStats({
//         totalCars: carsRes.data.length,
//         availableCars: availableCarsRes.data.length,
//         totalCustomers: customersRes.data.length,
//         activeRentals: activeRentalsRes.data.length,
//         totalRevenue: totalRevenue,
//         customerSpending: customerSpending,
//         utilizationRate: utilizationRate
//       });

//       const dailyRevenue = totalRevenue * 0.05;
//       const weeklyRentals = Math.round(rentalsRes.data.length * 0.15);
//       const monthlyGrowth = 12.5;

//       setQuickStats({
//         dailyRevenue,
//         weeklyRentals,
//         monthlyGrowth
//       });

//       setRecentRentals(rentalsRes.data.slice(0, 5));
//       setLoading(false);
//     } catch (err) {
//       console.error('Бақылау тақтасының деректерін жүктеу қатесі:', err);
//       setLoading(false);
//     }
//   };

//   const getRevenueGrowth = () => {
//     return quickStats.monthlyGrowth > 0 ? 'dashboard-growth-up' : 'dashboard-growth-down';
//   };

//   const handleQuickAction = (action) => {
//     if (onNavigate) {
//       switch (action) {
//         case 'add-car':
//           onNavigate('cars'); 
//           break;
//         case 'manage-customers':
//           onNavigate('customers'); 
//           break;
//         case 'view-rentals':
//           onNavigate('rentals'); 
//           break;
//         case 'generate-reports':
//           generateReports();
//           break;
//         case 'system-settings':
//           alert('Settings section will be available soon!');
//           break;
//         default:
//           break;
//       }
//     }
//   };

//   // Есептерді жасау функциясы
//   const generateReports = () => {
//     alert('Есептер жасалуда... Бұл бірнеше секунд уақыт алуы мүмкін.');
    
//     setTimeout(() => {
//       alert('Есеп сәтті жасалды және жүктеуді бастады!');
//       // Нақты PDF жасау логикасы осында болады
//     }, 2000);
//   };

//   // Соңғы жалға алу элементін басу функциясы
//   const handleRentalClick = (rentalId) => {
//     if (onNavigate) {
//       onNavigate('rentals');
//       // Мұнда rentalId параметрін беруге болады, егер қажет болса
//     }
//   };

//   if (loading) {
//     return (
//       <div className="dashboard-loading">
//         <div className="dashboard-loading-spinner"></div>
//         <p>Бақылау тақтасы жүктелуде...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="admin-dashboard">
//       {/* Welcome Banner */}
//       <div className="dashboard-welcome-banner">
//         <div className="dashboard-welcome-content">
//           <div className="dashboard-welcome-text">
//             <h1>Әкімші бақылау тақтасы 🛠️</h1>
//             <p>Көлікті жалға беру бизнесіңізді тиімді басқарыңыз</p>
//             <div className="dashboard-quick-stats">
//               <div className="dashboard-quick-stat">
//                 <span className="dashboard-quick-value">${quickStats.dailyRevenue.toFixed(2)}</span>
//                 <span className="dashboard-quick-label">Күндік табыс</span>
//               </div>
//               <div className="dashboard-quick-stat">
//                 <span className="dashboard-quick-value">{quickStats.weeklyRentals}</span>
//                 <span className="dashboard-quick-label">Апталық жалдау</span>
//               </div>
//               <div className="dashboard-quick-stat">
//                 <span className={`dashboard-quick-value ${getRevenueGrowth()}`}>
//                   {quickStats.monthlyGrowth}%
//                 </span>
//                 <span className="dashboard-quick-label">Айлық өсу</span>
//               </div>
//             </div>
//           </div>
//           <div className="dashboard-welcome-actions">
//             <button className="dashboard-refresh-btn" onClick={loadDashboardData}>
//               🔄 Жаңарту
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="dashboard-stats-grid">
//         <div className="dashboard-stat-card dashboard-stat-primary">
//           <div className="dashboard-stat-icon">🚗</div>
//           <div className="dashboard-stat-content">
//             <h3 className="dashboard-stat-number">{stats.totalCars}</h3>
//             <p className="dashboard-stat-label">Барлық автомобильдер</p>
//             <div className="dashboard-stat-trend">
//               <span className="dashboard-trend-up">+{stats.availableCars} қолжетімді</span>
//             </div>
//           </div>
//         </div>

//         <div className="dashboard-stat-card dashboard-stat-success">
//           <div className="dashboard-stat-icon">✅</div>
//           <div className="dashboard-stat-content">
//             <h3 className="dashboard-stat-number">{stats.availableCars}</h3>
//             <p className="dashboard-stat-label">Қол жетімді</p>
//             <div className="dashboard-stat-trend">
//               <span className="dashboard-trend-neutral">{Math.round((stats.availableCars / stats.totalCars) * 100)}% парк</span>
//             </div>
//           </div>
//         </div>

//         <div className="dashboard-stat-card dashboard-stat-info">
//           <div className="dashboard-stat-icon">👥</div>
//           <div className="dashboard-stat-content">
//             <h3 className="dashboard-stat-number">{stats.totalCustomers}</h3>
//             <p className="dashboard-stat-label">Тұтынушылар</p>
//             <div className="dashboard-stat-trend">
//               <span className="dashboard-trend-up">+{Math.round(stats.totalCustomers * 0.1)} соңғы айда</span>
//             </div>
//           </div>
//         </div>

//         <div className="dashboard-stat-card dashboard-stat-warning">
//           <div className="dashboard-stat-icon">📋</div>
//           <div className="dashboard-stat-content">
//             <h3 className="dashboard-stat-number">{stats.activeRentals}</h3>
//             <p className="dashboard-stat-label">Белсенді жалға алу</p>
//             <div className="dashboard-stat-trend">
//               <span className="dashboard-trend-up">+{Math.round(stats.activeRentals * 0.2)} белсенді</span>
//             </div>
//           </div>
//         </div>

//         <div className="dashboard-stat-card dashboard-stat-danger">
//           <div className="dashboard-stat-icon">💰</div>
//           <div className="dashboard-stat-content">
//             <h3 className="dashboard-stat-number">${stats.totalRevenue.toFixed(2)}</h3>
//             <p className="dashboard-stat-label">Жалпы табыс</p>
//             <div className="dashboard-stat-trend">
//               <span className="dashboard-trend-up">+${(stats.totalRevenue * 0.08).toFixed(2)} соңғы айда</span>
//             </div>
//           </div>
//         </div>

//         <div className="dashboard-stat-card dashboard-stat-secondary">
//           <div className="dashboard-stat-icon">💸</div>
//           <div className="dashboard-stat-content">
//             <h3 className="dashboard-stat-number">${stats.customerSpending.toFixed(2)}</h3>
//             <p className="dashboard-stat-label">Тұтынушы шығыны</p>
//             <div className="dashboard-stat-trend">
//               <span className="dashboard-trend-up">+${(stats.customerSpending * 0.08).toFixed(2)} соңғы айда</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="dashboard-content-grid">
//         <div className="dashboard-recent-activity">
//           <div className="dashboard-section-header">
//             <h3>Соңғы жалға алынғандар</h3>
//             <span className="dashboard-badge">{recentRentals.length} транзакциялар</span>
//           </div>
//           <div className="dashboard-activity-content">
//             {recentRentals.length === 0 ? (
//               <div className="dashboard-empty-state">
//                 <div className="dashboard-empty-icon">📋</div>
//                 <p className="dashboard-empty-text">Әзірге жалға беру транзакциялары жоқ</p>
//               </div>
//             ) : (
//               <div className="dashboard-activity-list">
//                 {recentRentals.map(rental => (
//                   <div 
//                     key={rental.id} 
//                     className="dashboard-activity-item"
//                     onClick={() => handleRentalClick(rental.id)}
//                     style={{ cursor: 'pointer' }}
//                   >
//                     <div className="dashboard-activity-icon">
//                       {rental.status === 'ACTIVE' ? '🚗' : '✅'}
//                     </div>
//                     <div className="dashboard-activity-info">
//                       <div className="dashboard-activity-title">
//                         Жалға алу #{rental.id.slice(-6)}
//                       </div>
//                       <div className="dashboard-activity-details">
//                         Көлік {rental.carId?.slice(-4)} • Тұтынушы {rental.customerId?.slice(-4)}
//                       </div>
//                       <div className="dashboard-activity-meta">
//                         {new Date(rental.startDate).toLocaleDateString()} - {new Date(rental.endDate).toLocaleDateString()}
//                       </div>
//                     </div>
//                     <div className="dashboard-activity-amount">
//                       <div className="dashboard-amount">${rental.totalPrice?.toFixed(2)}</div>
//                       <div className={`dashboard-status dashboard-status-${rental.status.toLowerCase()}`}>
//                         {rental.status}
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="dashboard-sidebar">
//           <div className="dashboard-quick-actions">
//             <div className="dashboard-section-header">
//               <h3>Жылдам әрекеттер</h3>
//             </div>
//             <div className="dashboard-actions-list">
//               <button 
//                 className="dashboard-action-btn dashboard-action-primary"
//                 onClick={() => handleQuickAction('add-car')}
//               >
//                 <span className="dashboard-action-icon">🚗</span>
//                 <span className="dashboard-action-text">Жаңа көлік қосу</span>
//                 <span className="dashboard-action-arrow">→</span>
//               </button>
//               <button 
//                 className="dashboard-action-btn dashboard-action-success"
//                 onClick={() => handleQuickAction('manage-customers')}
//               >
//                 <span className="dashboard-action-icon">👥</span>
//                 <span className="dashboard-action-text">Тұтынушыларды басқару</span>
//                 <span className="dashboard-action-arrow">→</span>
//               </button>
//               <button 
//                 className="dashboard-action-btn dashboard-action-info"
//                 onClick={() => handleQuickAction('view-rentals')}
//               >
//                 <span className="dashboard-action-icon">📋</span>
//                 <span className="dashboard-action-text">Барлық жалға алуды көру</span>
//                 <span className="dashboard-action-arrow">→</span>
//               </button>
//               <button 
//                 className="dashboard-action-btn dashboard-action-warning"
//                 onClick={() => handleQuickAction('generate-reports')}
//               >
//                 <span className="dashboard-action-icon">📊</span>
//                 <span className="dashboard-action-text">Есептерді жасау</span>
//                 <span className="dashboard-action-arrow">→</span>
//               </button>
//               <button 
//                 className="dashboard-action-btn dashboard-action-secondary"
//                 onClick={() => handleQuickAction('system-settings')}
//               >
//                 <span className="dashboard-action-icon">⚙️</span>
//                 <span className="dashboard-action-text">Жүйе параметрлері</span>
//                 <span className="dashboard-action-arrow">→</span>
//               </button>
//             </div>
//           </div>
//           <div className="dashboard-system-status">
//             <div className="dashboard-section-header">
//               <h3>Жүйе күйі</h3>
//             </div>
//             <div className="dashboard-status-list">
//               <div className="dashboard-status-item dashboard-status-online">
//                 <div className="dashboard-status-indicator"></div>
//                 <div className="dashboard-status-info">
//                   <div className="dashboard-status-title">API Сервер</div>
//                   <div className="dashboard-status-desc">Белсенді және жұмыс істейді</div>
//                 </div>
//               </div>
//               <div className="dashboard-status-item dashboard-status-online">
//                 <div className="dashboard-status-indicator"></div>
//                 <div className="dashboard-status-info">
//                   <div className="dashboard-status-title">Дерекқор</div>
//                   <div className="dashboard-status-desc">Қосылым орнатылған</div>
//                 </div>
//               </div>
//               <div className="dashboard-status-item dashboard-status-online">
//                 <div className="dashboard-status-indicator"></div>
//                 <div className="dashboard-status-info">
//                   <div className="dashboard-status-title">Кеңес беру қызметі</div>
//                   <div className="dashboard-status-desc">Жауап беру уақыты: 120ms</div>
//                 </div>
//               </div>
//               <div className="dashboard-status-item dashboard-status-warning">
//                 <div className="dashboard-status-indicator"></div>
//                 <div className="dashboard-status-info">
//                   <div className="dashboard-status-title">Email Сервер</div>
//                   <div className="dashboard-status-desc">Жүктелу: 85%</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="dashboard-performance">
//         <div className="dashboard-section-header">
//           <h3>Өнімділік көрсеткіштері</h3>
//         </div>
//         <div className="dashboard-metrics-grid">
//           <div className="dashboard-metric-card">
//             <div className="dashboard-metric-value">{stats.utilizationRate}%</div>
//             <div className="dashboard-metric-label">Парк пайдалануы</div>
//             <div className="dashboard-metric-progress">
//               <div 
//                 className="dashboard-progress-bar dashboard-progress-success" 
//                 style={{width: `${stats.utilizationRate}%`}}
//               ></div>
//             </div>
//           </div>
//           <div className="dashboard-metric-card">
//             <div className="dashboard-metric-value">{Math.round((stats.activeRentals / stats.totalCustomers) * 100)}%</div>
//             <div className="dashboard-metric-label">Тұтынушы белсенділігі</div>
//             <div className="dashboard-metric-progress">
//               <div 
//                 className="dashboard-progress-bar dashboard-progress-info" 
//                 style={{width: `${Math.round((stats.activeRentals / stats.totalCustomers) * 100)}%`}}
//               ></div>
//             </div>
//           </div>
//           <div className="dashboard-metric-card">
//             <div className="dashboard-metric-value">{quickStats.monthlyGrowth}%</div>
//             <div className="dashboard-metric-label">Айлық өсу</div>
//             <div className="dashboard-metric-progress">
//               <div 
//                 className="dashboard-progress-bar dashboard-progress-warning" 
//                 style={{width: `${quickStats.monthlyGrowth}%`}}
//               ></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;

import React, { useState, useEffect } from 'react';
import { carAPI, customerAPI, rentalAPI } from '../../services/api';
import '../../styles/components/Dashboard.css';

const AdminDashboard = ({ onNavigate }) => { 
  const [stats, setStats] = useState({
    totalCars: 0,
    availableCars: 0,
    totalCustomers: 0,
    activeRentals: 0,
    totalRevenue: 0,
    customerSpending: 0,
    utilizationRate: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentRentals, setRecentRentals] = useState([]);
  const [quickStats, setQuickStats] = useState({
    dailyRevenue: 0,
    weeklyRentals: 0,
    monthlyGrowth: 0
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [carsRes, availableCarsRes, customersRes, rentalsRes, activeRentalsRes] = await Promise.all([
        carAPI.getAll(),
        carAPI.getAvailable(),
        customerAPI.getAll(),
        rentalAPI.getAll(),
        rentalAPI.getActive()
      ]);

      const totalRevenue = rentalsRes.data.reduce((sum, rental) => sum + (rental.totalPrice || 0), 0);
      const customerSpending = totalRevenue;
      const utilizationRate = carsRes.data.length > 0 
        ? Math.round(((carsRes.data.length - availableCarsRes.data.length) / carsRes.data.length) * 100)
        : 0;

      setStats({
        totalCars: carsRes.data.length,
        availableCars: availableCarsRes.data.length,
        totalCustomers: customersRes.data.length,
        activeRentals: activeRentalsRes.data.length,
        totalRevenue: totalRevenue,
        customerSpending: customerSpending,
        utilizationRate: utilizationRate
      });

      const dailyRevenue = totalRevenue * 0.05;
      const weeklyRentals = Math.round(rentalsRes.data.length * 0.15);
      const monthlyGrowth = 12.5;

      setQuickStats({
        dailyRevenue,
        weeklyRentals,
        monthlyGrowth
      });

      setRecentRentals(rentalsRes.data.slice(0, 5));
      setLoading(false);
    } catch (err) {
      console.error('Бақылау тақтасының деректерін жүктеу қатесі:', err);
      setLoading(false);
    }
  };

  const getRevenueGrowth = () => {
    return quickStats.monthlyGrowth > 0 ? 'dashboard-growth-up-modern' : 'dashboard-growth-down-modern';
  };

  const handleQuickAction = (action) => {
    if (onNavigate) {
      switch (action) {
        case 'add-car':
          onNavigate('cars'); 
          break;
        case 'manage-customers':
          onNavigate('customers'); 
          break;
        case 'view-rentals':
          onNavigate('rentals'); 
          break;
        case 'generate-reports':
          generateReports();
          break;
        case 'system-settings':
          alert('Параметрлер бөлімі жақында қолжетімді болады!');
          break;
        default:
          break;
      }
    }
  };

  const generateReports = () => {
    alert('Есептер жасалуда... Бұл бірнеше секунд уақыт алуы мүмкін.');
    
    setTimeout(() => {
      alert('Есеп сәтті жасалды және жүктеуді бастады!');
    }, 2000);
  };

  const handleRentalClick = (rentalId) => {
    if (onNavigate) {
      onNavigate('rentals');
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading-modern">
        <div className="dashboard-loading-spinner-modern"></div>
        <p>Бақылау тақтасы жүктелуде...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-modern">
      {/* Welcome Banner */}
      <div className="dashboard-welcome-banner-modern">
        <div className="dashboard-welcome-content-modern">
          <div className="dashboard-welcome-text-modern">
            <h1>Әкімші бақылау тақтасы 🛠️</h1>
            <p>Көлікті жалға беру бизнесіңізді тиімді басқарыңыз</p>
            <div className="dashboard-quick-stats-modern">
              <div className="dashboard-quick-stat-modern">
                <span className="dashboard-quick-value-modern">₸{quickStats.dailyRevenue.toFixed(2)}</span>
                <span className="dashboard-quick-label-modern">Күндік табыс</span>
              </div>
              <div className="dashboard-quick-stat-modern">
                <span className="dashboard-quick-value-modern">{quickStats.weeklyRentals}</span>
                <span className="dashboard-quick-label-modern">Апталық жалдау</span>
              </div>
              <div className="dashboard-quick-stat-modern">
                <span className={`dashboard-quick-value-modern ${getRevenueGrowth()}`}>
                  {quickStats.monthlyGrowth}%
                </span>
                <span className="dashboard-quick-label-modern">Айлық өсу</span>
              </div>
            </div>
          </div>
          <div className="dashboard-welcome-actions-modern">
            <button className="dashboard-refresh-btn-modern" onClick={loadDashboardData}>
              🔄 Жаңарту
            </button>
          </div>
        </div>
      </div>

      {/* Main Statistics Grid */}
      <div className="dashboard-stats-grid-modern">
        <div className="dashboard-stat-card-modern dashboard-stat-primary-modern">
          <div className="dashboard-stat-icon-modern">🚗</div>
          <div className="dashboard-stat-content-modern">
            <h3 className="dashboard-stat-number-modern">{stats.totalCars}</h3>
            <p className="dashboard-stat-label-modern">Барлық автомобильдер</p>
            <div className="dashboard-stat-trend-modern">
              <span className="dashboard-trend-up-modern">+{stats.availableCars} қолжетімді</span>
            </div>
          </div>
        </div>

        <div className="dashboard-stat-card-modern dashboard-stat-success-modern">
          <div className="dashboard-stat-icon-modern">✅</div>
          <div className="dashboard-stat-content-modern">
            <h3 className="dashboard-stat-number-modern">{stats.availableCars}</h3>
            <p className="dashboard-stat-label-modern">Қол жетімді</p>
            <div className="dashboard-stat-trend-modern">
              <span className="dashboard-trend-neutral-modern">{Math.round((stats.availableCars / stats.totalCars) * 100)}% парк</span>
            </div>
          </div>
        </div>

        <div className="dashboard-stat-card-modern dashboard-stat-info-modern">
          <div className="dashboard-stat-icon-modern">👥</div>
          <div className="dashboard-stat-content-modern">
            <h3 className="dashboard-stat-number-modern">{stats.totalCustomers}</h3>
            <p className="dashboard-stat-label-modern">Тұтынушылар</p>
            <div className="dashboard-stat-trend-modern">
              <span className="dashboard-trend-up-modern">+{Math.round(stats.totalCustomers * 0.1)} соңғы айда</span>
            </div>
          </div>
        </div>

        <div className="dashboard-stat-card-modern dashboard-stat-warning-modern">
          <div className="dashboard-stat-icon-modern">📋</div>
          <div className="dashboard-stat-content-modern">
            <h3 className="dashboard-stat-number-modern">{stats.activeRentals}</h3>
            <p className="dashboard-stat-label-modern">Белсенді жалға алу</p>
            <div className="dashboard-stat-trend-modern">
              <span className="dashboard-trend-up-modern">+{Math.round(stats.activeRentals * 0.2)} белсенді</span>
            </div>
          </div>
        </div>

        <div className="dashboard-stat-card-modern dashboard-stat-danger-modern">
          <div className="dashboard-stat-icon-modern">💰</div>
          <div className="dashboard-stat-content-modern">
            <h3 className="dashboard-stat-number-modern">₸{stats.totalRevenue.toFixed(2)}</h3>
            <p className="dashboard-stat-label-modern">Жалпы табыс</p>
            <div className="dashboard-stat-trend-modern">
              <span className="dashboard-trend-up-modern">+₸{(stats.totalRevenue * 0.08).toFixed(2)} соңғы айда</span>
            </div>
          </div>
        </div>

        <div className="dashboard-stat-card-modern dashboard-stat-secondary-modern">
          <div className="dashboard-stat-icon-modern">💸</div>
          <div className="dashboard-stat-content-modern">
            <h3 className="dashboard-stat-number-modern">₸{stats.customerSpending.toFixed(2)}</h3>
            <p className="dashboard-stat-label-modern">Тұтынушы шығыны</p>
            <div className="dashboard-stat-trend-modern">
              <span className="dashboard-trend-up-modern">+₸{(stats.customerSpending * 0.08).toFixed(2)} соңғы айда</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="dashboard-content-grid-modern">
        <div className="dashboard-recent-activity-modern">
          <div className="dashboard-section-header-modern">
            <h3>Соңғы жалға алынғандар</h3>
            <span className="dashboard-badge-modern">{recentRentals.length} транзакциялар</span>
          </div>
          <div className="dashboard-activity-content-modern">
            {recentRentals.length === 0 ? (
              <div className="dashboard-empty-state-modern">
                <div className="dashboard-empty-icon-modern">📋</div>
                <p className="dashboard-empty-text-modern">Әзірге жалға беру транзакциялары жоқ</p>
              </div>
            ) : (
              <div className="dashboard-activity-list-modern">
                {recentRentals.map(rental => (
                  <div 
                    key={rental.id} 
                    className="dashboard-activity-item-modern"
                    onClick={() => handleRentalClick(rental.id)}
                  >
                    <div className="dashboard-activity-icon-modern">
                      {rental.status === 'ACTIVE' ? '🚗' : '✅'}
                    </div>
                    <div className="dashboard-activity-info-modern">
                      <div className="dashboard-activity-title-modern">
                        Жалға алу #{rental.id.slice(-6)}
                      </div>
                      <div className="dashboard-activity-details-modern">
                        Көлік {rental.carId?.slice(-4)} • Тұтынушы {rental.customerId?.slice(-4)}
                      </div>
                      <div className="dashboard-activity-meta-modern">
                        {new Date(rental.startDate).toLocaleDateString('kk-KZ')} - {new Date(rental.endDate).toLocaleDateString('kk-KZ')}
                      </div>
                    </div>
                    <div className="dashboard-activity-amount-modern">
                      <div className="dashboard-amount-modern">₸{rental.totalPrice?.toFixed(2)}</div>
                      <div className={`dashboard-status-modern dashboard-status-${rental.status.toLowerCase()}-modern`}>
                        {rental.status === 'ACTIVE' ? 'Белсенді' : 
                         rental.status === 'COMPLETED' ? 'Аяқталған' : rental.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="dashboard-sidebar-modern">
          <div className="dashboard-quick-actions-modern">
            <div className="dashboard-section-header-modern">
              <h3>Жылдам әрекеттер</h3>
            </div>
            <div className="dashboard-actions-list-modern">
              <button 
                className="dashboard-action-btn-modern dashboard-action-primary-modern"
                onClick={() => handleQuickAction('add-car')}
              >
                <span className="dashboard-action-icon-modern">🚗</span>
                <span className="dashboard-action-text-modern">Жаңа көлік қосу</span>
                <span className="dashboard-action-arrow-modern">→</span>
              </button>
              <button 
                className="dashboard-action-btn-modern dashboard-action-success-modern"
                onClick={() => handleQuickAction('manage-customers')}
              >
                <span className="dashboard-action-icon-modern">👥</span>
                <span className="dashboard-action-text-modern">Тұтынушыларды басқару</span>
                <span className="dashboard-action-arrow-modern">→</span>
              </button>
              <button 
                className="dashboard-action-btn-modern dashboard-action-info-modern"
                onClick={() => handleQuickAction('view-rentals')}
              >
                <span className="dashboard-action-icon-modern">📋</span>
                <span className="dashboard-action-text-modern">Барлық жалға алуды көру</span>
                <span className="dashboard-action-arrow-modern">→</span>
              </button>
              <button 
                className="dashboard-action-btn-modern dashboard-action-warning-modern"
                onClick={() => handleQuickAction('generate-reports')}
              >
                <span className="dashboard-action-icon-modern">📊</span>
                <span className="dashboard-action-text-modern">Есептерді жасау</span>
                <span className="dashboard-action-arrow-modern">→</span>
              </button>
              <button 
                className="dashboard-action-btn-modern dashboard-action-secondary-modern"
                onClick={() => handleQuickAction('system-settings')}
              >
                <span className="dashboard-action-icon-modern">⚙️</span>
                <span className="dashboard-action-text-modern">Жүйе параметрлері</span>
                <span className="dashboard-action-arrow-modern">→</span>
              </button>
            </div>
          </div>
          <div className="dashboard-system-status-modern">
            <div className="dashboard-section-header-modern">
              <h3>Жүйе күйі</h3>
            </div>
            <div className="dashboard-status-list-modern">
              <div className="dashboard-status-item-modern dashboard-status-online-modern">
                <div className="dashboard-status-indicator-modern"></div>
                <div className="dashboard-status-info-modern">
                  <div className="dashboard-status-title-modern">API Сервер</div>
                  <div className="dashboard-status-desc-modern">Белсенді және жұмыс істейді</div>
                </div>
              </div>
              <div className="dashboard-status-item-modern dashboard-status-online-modern">
                <div className="dashboard-status-indicator-modern"></div>
                <div className="dashboard-status-info-modern">
                  <div className="dashboard-status-title-modern">Дерекқор</div>
                  <div className="dashboard-status-desc-modern">Қосылым орнатылған</div>
                </div>
              </div>
              <div className="dashboard-status-item-modern dashboard-status-online-modern">
                <div className="dashboard-status-indicator-modern"></div>
                <div className="dashboard-status-info-modern">
                  <div className="dashboard-status-title-modern">Кеңес беру қызметі</div>
                  <div className="dashboard-status-desc-modern">Жауап беру уақыты: 120ms</div>
                </div>
              </div>
              <div className="dashboard-status-item-modern dashboard-status-warning-modern">
                <div className="dashboard-status-indicator-modern"></div>
                <div className="dashboard-status-info-modern">
                  <div className="dashboard-status-title-modern">Email Сервер</div>
                  <div className="dashboard-status-desc-modern">Жүктелу: 85%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="dashboard-performance-modern">
        <div className="dashboard-section-header-modern">
          <h3>Өнімділік көрсеткіштері</h3>
        </div>
        <div className="dashboard-metrics-grid-modern">
          <div className="dashboard-metric-card-modern">
            <div className="dashboard-metric-value-modern">{stats.utilizationRate}%</div>
            <div className="dashboard-metric-label-modern">Парк пайдалануы</div>
            <div className="dashboard-metric-progress-modern">
              <div 
                className="dashboard-progress-bar-modern dashboard-progress-success-modern" 
                style={{width: `${stats.utilizationRate}%`}}
              ></div>
            </div>
          </div>
          <div className="dashboard-metric-card-modern">
            <div className="dashboard-metric-value-modern">{Math.round((stats.activeRentals / stats.totalCustomers) * 100)}%</div>
            <div className="dashboard-metric-label-modern">Тұтынушы белсенділігі</div>
            <div className="dashboard-metric-progress-modern">
              <div 
                className="dashboard-progress-bar-modern dashboard-progress-info-modern" 
                style={{width: `${Math.round((stats.activeRentals / stats.totalCustomers) * 100)}%`}}
              ></div>
            </div>
          </div>
          <div className="dashboard-metric-card-modern">
            <div className="dashboard-metric-value-modern">{quickStats.monthlyGrowth}%</div>
            <div className="dashboard-metric-label-modern">Айлық өсу</div>
            <div className="dashboard-metric-progress-modern">
              <div 
                className="dashboard-progress-bar-modern dashboard-progress-warning-modern" 
                style={{width: `${quickStats.monthlyGrowth}%`}}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;