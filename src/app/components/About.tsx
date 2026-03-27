import { Code2, Wrench, Search, Users } from 'lucide-react';

export function About() {
  const highlights = [
    {
      icon: Code2,
      title: 'Technical Background',
      description: 'Frontend Developer với kinh nghiệm HTML/CSS/JS/React, hiểu rõ về công nghệ và specs kỹ thuật',
    },
    {
      icon: Wrench,
      title: 'Hands-on Experience',
      description: 'Thích vọc vạch, trải nghiệm thực tế với gaming gear và đưa ra đánh giá cá nhân chân thực',
    },
    {
      icon: Search,
      title: 'Deep Research',
      description: 'Research chuyên sâu qua YouTube, AI, Facebook để nắm bắt trải nghiệm người dùng và xu hướng thị trường',
    },
    {
      icon: Users,
      title: 'Content Writing',
      description: 'Kinh nghiệm viết content cho Nha Khoa, Thẩm Mỹ - viết SEO, dễ hiểu và thu hút người đọc',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Về <span className="text-emerald-500">Tôi</span>
          </h2>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
            Là một người đam mê công nghệ, đặc biệt là gaming gear và thiết bị máy tính. 
            Tôi kết hợp kinh nghiệm viết content chuyên nghiệp với background kỹ thuật và 
            khả năng testing để tạo ra những bài review chất lượng, chi tiết và đáng tin cậy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            
            return (
              <div
                key={index}
                className="group p-6 bg-neutral-900/50 border border-neutral-800 rounded-xl hover:border-emerald-500/30 transition-all duration-300"
              >
                <div className="inline-flex p-3 bg-emerald-500/10 border border-emerald-500/10 rounded-lg mb-4 group-hover:bg-emerald-500/20 transition-all duration-300">
                  <Icon className="text-emerald-500" size={28} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-neutral-500 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 p-8 bg-neutral-900/50 border border-neutral-800 rounded-2xl">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-4">🎯 Mục tiêu nghề nghiệp</h3>
              <p className="text-neutral-400 leading-relaxed">
                Trở thành Content Writer chuyên về Gaming Gear Review, mang đến những bài viết 
                chi tiết, khách quan và hữu ích cho cộng đồng game thủ và tech enthusiasts Việt Nam. 
                Tôi muốn kết hợp kiến thức kỹ thuật với khả năng viết content để tạo ra những bài 
                review vừa chuyên sâu vừa dễ hiểu.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-white mb-4">💡 Điểm mạnh</h3>
              <ul className="space-y-2 text-neutral-400">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-1">▸</span>
                  <span>Hiểu rõ specs kỹ thuật nhờ background FE Developer</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-1">▸</span>
                  <span>Kinh nghiệm QA giúp đánh giá sản phẩm kỹ lưỡng</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-1">▸</span>
                  <span>Kỹ năng viết SEO từ kinh nghiệm content trước đây</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-1">▸</span>
                  <span>Đam mê thực sự với gaming gear và công nghệ</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}