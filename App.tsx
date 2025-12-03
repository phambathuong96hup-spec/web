import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HomeCards from './components/HomeCards';
import VideoMarquee from './components/VideoMarquee';
import Membership from './components/Membership';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        
        {/* Main Content Area */}
        <div className="mb-12">
             <HomeCards />
        </div>

        <div className="bg-gray-50 py-10 mb-8 border-y border-gray-200">
             <VideoMarquee />
        </div>

        {/* Example Content Section */}
        <section className="container mx-auto px-4 mb-16">
            <div className="flex flex-col md:flex-row gap-8">
                {/* News List - Left Column */}
                <div className="w-full md:w-2/3">
                    <h2 className="text-2xl font-bold text-[#13864a] mb-6 uppercase border-b-2 border-[#13864a] inline-block pb-1">Tin tức & Sự kiện</h2>
                    <div className="space-y-6">
                        {[1, 2, 3].map((item) => (
                             <div key={item} className="news-card flex flex-col sm:flex-row gap-4 p-4 border border-gray-100 shadow-sm hover:shadow-md transition">
                                <div className="w-full sm:w-48 h-32 flex-shrink-0">
                                    <div className="news-thumb-wrapper h-full rounded overflow-hidden">
                                        <img src={`https://picsum.photos/300/200?random=${item + 30}`} alt="Medical News" className="news-thumb w-full h-full object-cover" />
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <h3 className="news-title font-bold text-lg mb-2 line-clamp-2 hover:text-[#13864a] cursor-pointer">
                                        Triển khai thành công kỹ thuật phẫu thuật nội soi mới tại Trung tâm
                                    </h3>
                                    <p className="text-sm text-gray-500 mb-2"><i className="far fa-clock mr-1"></i> {new Date().toLocaleDateString('vi-VN')}</p>
                                    <p className="text-gray-600 text-sm line-clamp-2">
                                        Các bác sĩ khoa Ngoại tổng hợp vừa thực hiện thành công ca phẫu thuật nội soi cắt túi mật cho bệnh nhân cao tuổi có nhiều bệnh lý nền...
                                    </p>
                                </div>
                             </div>
                        ))}
                    </div>
                </div>

                {/* Sidebar - Right Column */}
                <div className="w-full md:w-1/3">
                    <div className="bg-[#f8f9fa] p-4 rounded-lg border border-gray-200 mb-6">
                        <h4 className="font-bold text-[#333] mb-4 uppercase border-l-4 border-[#13864a] pl-2">Thông báo y tế</h4>
                        <div className="pdf-slider-list">
                            {[1, 2, 3, 4, 5].map(i => (
                                <a key={i} href="#" className="pdf-slider-item block mb-2 p-2 hover:bg-gray-100 rounded transition">
                                    <div className="text-sm font-semibold text-[#13864a] mb-1">Công văn số: {100+i}/SYT-NVY</div>
                                    <div className="text-xs text-gray-600 line-clamp-2">Về việc tăng cường công tác phòng chống dịch bệnh theo mùa...</div>
                                    <div className="tiny text-gray-400 mt-1 italic">Ngày ban hành: {new Date().toLocaleDateString('vi-VN')}</div>
                                </a>
                            ))}
                        </div>
                    </div>
                    
                    <div className="rounded-lg overflow-hidden shadow-md">
                        <img src="https://picsum.photos/400/500?random=99" alt="Banner Khám Chữa Bệnh" className="w-full h-auto" />
                    </div>
                </div>
            </div>
        </section>

        <Membership />
      </main>

      <Footer />
    </div>
  );
};

export default App;