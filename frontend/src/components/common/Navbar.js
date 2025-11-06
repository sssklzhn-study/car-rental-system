// // // import React from 'react';
// // // import { useAuth } from '../../contexts/AuthContext';
// // // import '../../styles/components/Navbar.css';

// // // const Navbar = () => {
// // //   const { user, logout, isAdmin, isCustomer } = useAuth();

// // //   const handleLogout = () => {
// // //     logout();
// // //   };

// // //   return (
// // //     <nav className="navbar navbar-expand-lg navbar-dark navbar-elitedrive">
// // //       <div className="container">
// // //         <span className="navbar-brand navbar-brand-elitedrive">
// // //           🏎️ EliteDrive Rentals
// // //         </span>
        
// // //         <button 
// // //           className="navbar-toggler" 
// // //           type="button" 
// // //           data-bs-toggle="collapse" 
// // //           data-bs-target="#navbarNav"
// // //         >
// // //           <span className="navbar-toggler-icon"></span>
// // //         </button>
        
// // //         <div className="collapse navbar-collapse" id="navbarNav">
// // //           {user ? (
// // //             <>
// // //               <ul className="navbar-nav me-auto navbar-nav-elitedrive">
// // //                 <li className="nav-item">
// // //                   <span className="nav-link">
// // //                     Қош келдіңіз, {user.name}!
// // //                   </span>
// // //                 </li>
// // //                 {isAdmin() && (
// // //                   <li className="nav-item">
// // //                     <span className="nav-link admin-badge-elitedrive">
// // //                       Admin
// // //                     </span>
// // //                   </li>
// // //                 )}
// // //                 {isCustomer() && (
// // //                   <li className="nav-item">
// // //                     <button 
// // //                       className="nav-link btn btn-link text-light p-0 quick-rent-btn"
// // //                       style={{textDecoration: 'none'}}
// // //                     >
// // //                       🚗 Quick Rent
// // //                     </button>
// // //                   </li>
// // //                 )}
// // //               </ul>
              
// // //               <div className="navbar-nav">
// // //                 <button 
// // //                   className="btn btn-outline-light btn-sm"
// // //                   onClick={handleLogout}
// // //                 >
// // //                   Шығу
// // //                 </button>
// // //               </div>
// // //             </>
// // //           ) : (
// // //             <ul className="navbar-nav ms-auto">
// // //               <li className="nav-item">
// // //                 <span className="nav-link">
// // //                   Жалғастыру үшін кіріңіз
// // //                 </span>
// // //               </li>
// // //             </ul>
// // //           )}
// // //         </div>
// // //       </div>
// // //     </nav>
// // //   );
// // // };

// // // export default Navbar;
// // import React from 'react';
// // import { useAuth } from '../../contexts/AuthContext';
// // import '../../styles/components/Navbar.css';

// // const Navbar = () => {
// //   const { user, logout, isAdmin, isCustomer } = useAuth();

// //   const handleLogout = () => {
// //     logout();
// //   };

// //   return (
// //     <nav className="navbar-elitedrive">
// //       <div className="nav-container">
// //         {/* Brand Logo */}
// //         <div className="nav-brand">
// //           <div className="brand-logo">
// //             <span className="logo-icon">🏎️</span>
// //           </div>
// //           <div className="brand-text">
// //             <span className="brand-title">EliteDrive</span>
// //             <span className="brand-subtitle">Premium Rentals</span>
// //           </div>
// //         </div>

// //         {/* Navigation Links */}
// //         <div className="nav-links">
// //           {user ? (
// //             <>
// //               {/* User Info Section */}
// //               <div className="user-section">
// //                 <div className="user-avatar">
// //                   {user.name?.charAt(0).toUpperCase()}
// //                 </div>
// //                 <div className="user-info">
// //                   <span className="user-greeting">Қош келдіңіз!</span>
// //                   <span className="user-name">{user.name}</span>
// //                 </div>
                
// //                 {/* User Badges */}
// //                 <div className="user-badges">
// //                   {isAdmin() && (
// //                     <span className="badge admin-badge">
// //                       <span className="badge-icon">⚡</span>
// //                       Admin
// //                     </span>
// //                   )}
// //                   {isCustomer() && (
// //                     <span className="badge customer-badge">
// //                       <span className="badge-icon">👑</span>
// //                       Premium
// //                     </span>
// //                   )}
// //                 </div>
// //               </div>

// //               {/* Quick Actions */}
// //               {/* {isCustomer() && (
// //                 <button className="quick-action-btn">
// //                   <span className="action-icon">🚗</span>
// //                   <span className="action-text">Quick Rent</span>
// //                   <span className="action-hint">Быстрое бронирование</span>
// //                 </button>
// //               )} */}

// //               {/* Logout Button */}
// //               <button 
// //                 className="logout-btn"
// //                 onClick={handleLogout}
// //                 title="Шығу"
// //               >
// //                 <span className="logout-icon">🚪</span>
// //                 <span className="logout-text">Шығу</span>
// //               </button>
// //             </>
// //           ) : (
// //             <div className="guest-section">
// //               <span className="guest-message">
// //                 Жалғастыру үшін кіріңіз
// //               </span>
// //               <div className="guest-actions">
// //                 <button className="login-btn">
// //                   <span className="btn-icon">🔑</span>
// //                   Кіру
// //                 </button>
// //                 <button className="register-btn">
// //                   <span className="btn-icon">👤</span>
// //                   Тіркелу
// //                 </button>
// //               </div>
// //             </div>
// //           )}
// //         </div>

// //         {/* Mobile Menu Button */}
// //         <button className="mobile-menu-btn">
// //           <span className="menu-bar"></span>
// //           <span className="menu-bar"></span>
// //           <span className="menu-bar"></span>
// //         </button>
// //       </div>
// //     </nav>
// //   );
// // };

// // export default Navbar;

// import React from 'react';
// import { useAuth } from '../../contexts/AuthContext';
// import '../../styles/components/Navbar.css';

// const Navbar = () => {
//   const { user, logout, isAdmin, isCustomer } = useAuth();

//   const handleLogout = () => {
//     logout();
//   };

//   return (
//     <nav className="navbar-elitedrive">
//       <div className="nav-container">
//         {/* Бренд логотипы */}
//         <div className="nav-brand">
//           <div className="brand-logo">
//             <span className="logo-icon">🏎️</span>
//           </div>
//           <div className="brand-text">
//             <span className="brand-title">EliteDrive</span>
//             <span className="brand-subtitle">Премиум Жалға Алу</span>
//           </div>
//         </div>

//         {/* Навигация сілтемелері */}
//         <div className="nav-links">
//           {user ? (
//             <>
//               {/* Пайдаланушы ақпараты бөлімі */}
//               <div className="user-section">
//                 <div className="user-avatar">
//                   {user.name?.charAt(0).toUpperCase()}
//                 </div>
//                 <div className="user-info">
//                   <span className="user-greeting">Қош келдіңіз!</span>
//                   <span className="user-name">{user.name}</span>
//                 </div>
                
//                 {/* Пайдаланушы белгішелері */}
//                 <div className="user-badges">
//                   {isAdmin() && (
//                     <span className="badge admin-badge">
//                       <span className="badge-icon">⚡</span>
//                       Админ
//                     </span>
//                   )}
//                   {isCustomer() && (
//                     <span className="badge customer-badge">
//                       <span className="badge-icon">👑</span>
//                       Премиум
//                     </span>
//                   )}
//                 </div>
//               </div>

//               {/* Жедел әрекеттер */}
//               {/* {isCustomer() && (
//                 <button className="quick-action-btn">
//                   <span className="action-icon">🚗</span>
//                   <span className="action-text">Жедел Жалға Алу</span>
//                   <span className="action-hint">Жедел брондау</span>
//                 </button>
//               )} */}

//               {/* Шығу түймесі */}
//               <button 
//                 className="logout-btn"
//                 onClick={handleLogout}
//                 title="Шығу"
//               >
//                 <span className="logout-icon">🚪</span>
//                 <span className="logout-text">Шығу</span>
//               </button>
//             </>
//           ) : (
//             <div className="guest-section">
//               <span className="guest-message">
//                 Жалғастыру үшін жүйеге кіріңіз
//               </span>
//               <div className="guest-actions">
//                 <button className="login-btn">
//                   <span className="btn-icon">🔑</span>
//                   Кіру
//                 </button>
//                 <button className="register-btn">
//                   <span className="btn-icon">👤</span>
//                   Тіркелу
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Мобильді мәзір түймесі */}
//         <button className="mobile-menu-btn">
//           <span className="menu-bar"></span>
//           <span className="menu-bar"></span>
//           <span className="menu-bar"></span>
//         </button>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/components/Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin, isCustomer } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className={`navbar-elitedrive ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Бренд логотипы */}
        <div className="nav-brand">
        <div className="brand-logo">
         <img 
           src="/images/logo.jpg" 
          alt="EliteDrive Logo" 
          className="logo-image" 
    />
  </div>
  <div className="brand-text">
    <span className="brand-title">EliteDrive</span>
    <span className="brand-subtitle">Премиум Жалға Алу</span>
  </div>
</div>


        {/* Навигация сілтемелері */}
        <div className="nav-content">
          {user ? (
            <div className="user-section">
              {/* Пайдаланушы ақпараты */}
              <div className="user-info">
                <div className="user-avatar">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <div className="user-details">
                  <span className="user-greeting">Қош келдіңіз!</span>
                  <span className="user-name">{user.name}</span>
                </div>
              </div>

              {/* Пайдаланушы белгішелері */}
              <div className="user-badges">
                {isAdmin() && (
                  <span className="badge admin-badge">
                    <span className="badge-icon">⚡</span>
                    Админ
                  </span>
                )}
                {isCustomer() && (
                  <span className="badge customer-badge">
                    {/* <span className="badge-icon">👑</span> */}
                    Премиум
                  </span>
                )}
              </div>

              {/* Шығу түймесі */}
              <button 
                className="logout-btn"
                onClick={handleLogout}
                title="Шығу"
              >
                {/* <span className="logout-icon">🚪</span> */}
                <span className="logout-text">Шығу</span>
              </button>
            </div>
          ) : (
            <div className="guest-section">
              <span className="guest-message">
                Жалғастыру үшін жүйеге кіріңіз
              </span>
              <div className="guest-actions">
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;