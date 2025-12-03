import React from 'react';

const HomeCards: React.FC = () => {
  const cards = [
    { title: "Lịch khám bệnh", img: "https://picsum.photos/400/500?random=1" },
    { title: "Bảng giá dịch vụ", img: "https://picsum.photos/400/500?random=2" },
    { title: "Tra cứu BHYT", img: "https://picsum.photos/400/500?random=3" },
    { title: "Hướng dẫn đi khám", img: "https://picsum.photos/400/500?random=4" }
  ];

  return (
    <section className="container mx-auto px-4 mb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <div key={index} className="home-card-big group cursor-pointer">
            <img src={card.img} alt={card.title} />
            <div className="home-card-overlay"></div>
            <div className="home-card-content">
              <button className="btn-see rounded-full text-white uppercase tracking-wider">
                Truy cập ngay
              </button>
              <div className="card-title-highlight">
                {card.title}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomeCards;