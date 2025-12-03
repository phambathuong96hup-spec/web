import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer 
        className="site-footer bg-[#032338]"
        style={{
            backgroundImage: "url('https://picsum.photos/1920/400?grayscale&blur=2')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}
    >
      <div className="container mx-auto px-4 site-footer-content">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
                <h3>LIÊN HỆ CÔNG TÁC</h3>
                <h4 className="font-bold mb-2 uppercase text-[#13864a]">TTYT Khu Vực Thanh Ba</h4>
                <p className="footer-icon-line"><i className="fas fa-map-marker-alt"></i> Thị trấn Thanh Ba, Huyện Thanh Ba, Tỉnh Phú Thọ</p>
                <p className="footer-icon-line"><i className="fas fa-phone"></i> (0210) 388 XXXX</p>
                <p className="footer-icon-line"><i className="fas fa-envelope"></i> lienhe@ttythanhba.gov.vn</p>
                <p className="footer-icon-line"><i className="fas fa-ambulance"></i> Cấp cứu 24/7: 115</p>
            </div>
            
            <div>
                <h3>LIÊN KẾT WEBSITE</h3>
                <ul className="space-y-2 text-white/90 text-sm">
                    <li><a href="#" className="hover:text-[#ffcb4c] transition">Bộ Y Tế</a></li>
                    <li><a href="#" className="hover:text-[#ffcb4c] transition">Sở Y Tế Phú Thọ</a></li>
                    <li><a href="#" className="hover:text-[#ffcb4c] transition">Bảo Hiểm Xã Hội Việt Nam</a></li>
                    <li><a href="#" className="hover:text-[#ffcb4c] transition">Cổng Dịch Vụ Công Quốc Gia</a></li>
                </ul>
            </div>

            <div>
                <h3>THỐNG KÊ TRUY CẬP</h3>
                <div className="bg-white/10 p-4 rounded text-sm">
                    <p className="mb-1 flex justify-between"><span>Đang online:</span> <span className="font-bold text-[#ffcb4c]">245</span></p>
                    <p className="mb-1 flex justify-between"><span>Hôm nay:</span> <span className="font-bold">1,678</span></p>
                    <p className="flex justify-between border-t border-white/20 pt-1 mt-1"><span>Tổng lượt truy cập:</span> <span className="font-bold">2,900,123</span></p>
                </div>
            </div>
        </div>

        <div className="footer-copy border-t border-white/10 pt-6 text-center md:text-left">
            <p>© 2024 Trung Tâm Y Tế Khu Vực Thanh Ba. Mọi quyền được bảo lưu.</p>
            <p className="text-xs text-white/60 mt-1">Vì sự nghiệp bảo vệ và chăm sóc sức khỏe nhân dân.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;