import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="hero-detail w-full relative mb-8">
      <div 
        className="hero-slide w-full h-full flex items-center justify-center text-white"
        style={{
            // Sử dụng ảnh chủ đề bệnh viện/bác sĩ
            backgroundImage: `url('https://picsum.photos/1920/600?grayscale&blur=1')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-[#13864a]/30 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold uppercase mb-4 drop-shadow-lg leading-tight">
                Sức khỏe của bạn <br/> Hạnh phúc của chúng tôi
            </h2>
            <p className="text-lg md:text-xl opacity-90 max-w-3xl mx-auto font-light">
                Trung Tâm Y Tế Khu Vực Thanh Ba cam kết cung cấp dịch vụ y tế chất lượng cao, tận tâm và chuyên nghiệp.
            </p>
            <div className="mt-8 flex justify-center gap-4">
                 <button className="px-6 py-3 bg-white text-[#13864a] font-bold rounded-full hover:bg-gray-100 transition shadow-lg">
                    <i className="fas fa-phone-alt mr-2"></i> Cấp cứu: 115
                 </button>
                 <button className="px-6 py-3 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-[#13864a] transition">
                    Tìm hiểu thêm
                 </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;