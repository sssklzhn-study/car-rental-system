import React from 'react';
import '../../styles/components/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-elitedrive">
      <div className="container py-5">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <h5 className="footer-brand-elitedrive">🏎️ EliteDrive жалға алу</h5>
            <p className="text-light">
              Сәнді және сенімді автокөлік жалдау бойынша сіздің премиум серіктесіңіз. 
              Біздің ерекше флотымыз бен қызметімізбен саяхатта болыңыз.
            </p>
            {/* <div className="social-links-elitedrive">
              <span className="text-light me-3">📘 Facebook</span>
              <span className="text-light me-3">🐦 Twitter</span>
              <span className="text-light">📷 Instagram</span>
            </div> */}
          </div>
          
          <div className="col-lg-2 col-md-6 mb-4">
            <h6 className="footer-links-section">Жылдам сілтемелер</h6>
            <ul className="list-unstyled">
              <li><span className="text-light text-decoration-none">Үй</span></li>
              <li><span className="text-light text-decoration-none">Көліктер</span></li>
              <li><span className="text-light text-decoration-none">Баға белгілеу</span></li>
              <li><span className="text-light text-decoration-none">Біз жайлы</span></li>
            </ul>
          </div>
          
          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="footer-links-section">Қызметтер</h6>
            <ul className="list-unstyled">
              <li><span className="text-light text-decoration-none">Сәнді жалға беру</span></li>
              <li><span className="text-light text-decoration-none">Іскерлік көліктер</span></li>
              <li><span className="text-light text-decoration-none">Ұзақ мерзімді жалға алу</span></li>
              <li><span className="text-light text-decoration-none">Әуежайдан алып кету</span></li>
            </ul>
          </div>
          
          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="footer-links-section">Байланыс ақпараты</h6>
            <ul className="list-unstyled text-light footer-contact-info">
              <li className="mb-2">
                📍 Мәңгілік Ел С1
              </li>
              <li className="mb-2">
                📞 +7 (775) 541-5390
              </li>
              <li className="mb-2">
                ✉️ sovetkalidemezan@gmail.com
              </li>
              <li>
                ⏰ 24/7 Тұтынушыларды қолдау
              </li>
            </ul>
          </div>
        </div>
        
        <hr className="footer-divider-elitedrive" />
        
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="footer-bottom-elitedrive mb-0">
              &copy; {currentYear} EliteDrive жалға алу. Барлық құқықтар қорғалған.
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <div className="footer-links-elitedrive">
              <span className="text-light text-decoration-none me-3">Құпиялылық саясаты</span>
              <span className="text-light text-decoration-none me-3">Қызмет көрсету шарттары</span>
              <span className="text-light text-decoration-none">Cookie саясаты</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;