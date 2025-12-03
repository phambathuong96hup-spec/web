import React from 'react';

const Membership: React.FC = () => {
  return (
    <section className="membership-section">
      <div className="container mx-auto px-4">
        <div className="membership-box">
            <div className="membership-content">
                <h2>Đăng ký khám bệnh trực tuyến</h2>
                <p>Đặt lịch hẹn trước để tiết kiệm thời gian chờ đợi. <br className="hidden md:block"/> Ưu tiên khám đúng giờ, chọn bác sĩ chuyên khoa và nhận tư vấn sức khỏe miễn phí.</p>
                <a href="#" className="membership-btn">
                    <i className="fas fa-calendar-alt mr-2"></i> Đặt lịch ngay
                </a>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Membership;