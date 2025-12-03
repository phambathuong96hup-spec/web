import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header className="site-header">
        <div className="container mx-auto px-4">
          <div className="header-top">
            <a href="#" className="logo-link">
              <div className="flex items-center gap-3">
                 <img 
                    src="https://placehold.co/80x80/13864a/ffffff?text=Y+TE" 
                    alt="Logo TTYT Thanh Ba" 
                    className="logo-img" 
                 />
                 <div className="hidden md:block">
                    <h1 className="text-xl md:text-2xl font-bold text-[#13864a] uppercase leading-tight">Trung Tâm Y Tế Khu Vực Thanh Ba</h1>
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Sở Y Tế Tỉnh Phú Thọ</p>
                 </div>
              </div>
            </a>

            <div className="header-buttons">
              <button className="icon-btn hidden md:block" title="Tìm kiếm">
                <i className="fas fa-search"></i>
              </button>
              
              <button className="header-login-btn">
                <i className="fas fa-calendar-check mr-2"></i> Đặt lịch khám
              </button>

              <button className="icon-btn" title="English">
                <img src="https://flagcdn.com/w40/vn.png" alt="Vietnam" className="flag-icon" />
              </button>

              {/* Mobile Toggle */}
              <button 
                id="mobileMenuToggle" 
                className="md:hidden ml-2 text-[#13864a] text-2xl"
                onClick={toggleMenu}
              >
                <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
              </button>
            </div>
          </div>

          <nav className={`main-menu main-nav ${isMobileMenuOpen ? 'is-open' : ''}`}>
            <ul className="flex flex-col md:flex-row md:justify-center md:items-center">
              <li>
                <a href="#" className="nav-link active">
                  <span>Trang chủ</span>
                </a>
              </li>
              <li className="has-sub group">
                <a href="#" className="nav-link">
                  <span>Giới thiệu</span>
                </a>
                <ul>
                    <li><a href="#">Lời chào ban giám đốc</a></li>
                    <li><a href="#">Cơ cấu tổ chức</a></li>
                    <li><a href="#">Lịch sử phát triển</a></li>
                </ul>
              </li>
              <li className="has-sub group">
                <a href="#" className="nav-link">
                  <span>Khoa - Phòng</span>
                </a>
                 <ul>
                    <li><a href="#">Khối Lâm sàng</a></li>
                    <li><a href="#">Khối Cận lâm sàng</a></li>
                    <li><a href="#">Khối Hành chính</a></li>
                </ul>
              </li>
              <li>
                <a href="#" className="nav-link">
                  <span>Tin y tế</span>
                </a>
              </li>
              <li>
                <a href="#" className="nav-link">
                  <span>Dịch vụ kỹ thuật</span>
                </a>
              </li>
               <li>
                <a href="#" className="nav-link">
                  <span>Lịch khám</span>
                </a>
              </li>
              <li>
                <a href="#" className="nav-link">
                  <span>Liên hệ</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      {/* Spacer to push content down because header is fixed */}
      <div className="mt-nav"></div>
    </>
  );
};

export default Header;