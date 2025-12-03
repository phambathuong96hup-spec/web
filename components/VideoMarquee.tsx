import React from 'react';

const VideoMarquee: React.FC = () => {
  const videos = [
    { title: "Hướng dẫn phòng chống sốt xuất huyết", img: "https://picsum.photos/300/180?random=10" },
    { title: "Hội nghị khoa học kỹ thuật năm 2024", img: "https://picsum.photos/300/180?random=11" },
    { title: "Kỹ thuật mổ nội soi hiện đại", img: "https://picsum.photos/300/180?random=12" },
    { title: "Tư vấn dinh dưỡng cho trẻ nhỏ", img: "https://picsum.photos/300/180?random=13" },
    { title: "Lễ kỷ niệm ngày Thầy thuốc Việt Nam", img: "https://picsum.photos/300/180?random=14" },
  ];

  return (
    <section className="container mx-auto px-4 mb-8">
      <div className="video-section-wrapper">
        <h3 className="video-section-title">Video hoạt động & Truyền thông sức khỏe</h3>
        <div className="video-marquee">
            <div className="video-track">
                {/* Double the list for seamless loop */}
                {[...videos, ...videos].map((video, idx) => (
                    <div key={idx} className="video-item cursor-pointer hover:opacity-80 transition">
                        <img src={video.img} alt={video.title} className="thumb shadow-sm" />
                        <div className="title truncate max-w-[250px] mx-auto">{video.title}</div>
                        <div className="text-xs text-gray-500 mt-1"><i className="fas fa-play-circle mr-1"></i> Xem video</div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default VideoMarquee;