import { Calendar } from 'lucide-react';

export function Experience() {
    const experiences = [
        {
            role: 'Frontend Developer',
            company: 'Freelance Projects',
            period: '2024 - Hiện tại',
            type: 'Full-time',
            description: 'Phát triển web applications với React và modern frontend technologies',
            achievements: ['Thành thạo HTML/CSS/JavaScript, React, Vite', 'Kinh nghiệm với Bootstrap, Tailwind CSS, Sass', 'Sử dụng Figma cơ bản để thiết kế wireframe/UI và phối hợp handoff với quy trình phát triển', 'Tạo animation giao diện cơ bản để tăng trải nghiệm người dùng (hover, transition, micro-interactions)', 'Khả năng đọc hiểu technical specs và documentation'],
        },
        {
            role: 'Content Writer (Freelance)',
            company: 'Thẩm Mỹ & Nha Khoa',
            period: 'Tháng 9/2023 - Hiện tại',
            type: 'Freelance',
            description: 'Viết content marketing cho các dịch vụ thẩm mỹ và nha khoa',
            achievements: ['Viết content thẩm mỹ: 100+ bài viết SEO', 'Viết kịch bản video cho Nha Khoa (content video marketing)', 'Tăng traffic website lên 150% trong 6 tháng', 'Chuyên về content dễ hiểu, thu hút người đọc'],
        },
        {
            role: 'QA, Game Tester',
            company: 'Winter Wolf - IEC Games Recruitment',
            period: 'Tháng 10/2022 - Tháng 5/2024',
            type: 'Part-time',
            description: 'Thực hiện kiểm thử chức năng, hồi quy và UAT cho các dự án game, phối hợp liên phòng ban để đảm bảo chất lượng trước khi phát hành',
            achievements: ['Hoàn thành 100% test case được phân công, đảm bảo đúng tiến độ sprint và mốc release', 'Phối hợp với Dev và PM để tái hiện lỗi, phân loại mức độ ảnh hưởng và theo dõi đến khi đóng ticket', 'Kiểm thử trên iOS và Windows với nhiều cấu hình thiết bị, xác nhận tính ổn định và trải nghiệm người dùng', 'Viết bug report có evidence đầy đủ (video/screenshot), giúp rút ngắn thời gian xử lý lỗi'],
        },
        {
            role: 'Game Tester',
            company: 'Mystic Games',
            period: 'Tháng 2/2023 - Tháng 9/2023',
            type: 'Contract',
            description: 'Kiểm thử các dự án mini game trên CH Play và App Store, tập trung vào chất lượng bản build và trải nghiệm người dùng trước khi phát hành',
            achievements: ['Thiết kế và thực thi test scenarios cho gameplay, UI/UX và các luồng chức năng chính', 'Đánh giá nội dung game description, metadata và keyword để tăng mức độ phù hợp trước release', 'Quản lý tài khoản phát hành, hỗ trợ quy trình submit/review/update game trên App Store', 'Theo dõi lỗi sau phát hành và đề xuất cải tiến cho các bản cập nhật tiếp theo'],
        },
        {
            role: 'Gaming Gear Enthusiast',
            company: 'Personal Research & Testing',
            period: '2019 - Hiện tại',
            type: 'Passion',
            description: 'Nghiên cứu và trải nghiệm gaming gear, tech gadgets',
            achievements: ['Research chuyên sâu qua YouTube channels (LTT, Hardware Canucks, etc.)', 'Thành viên active trong gaming/tech communities trên Facebook', 'Hands-on experience với mouse, keyboard, monitors, PC components', 'Theo dõi xu hướng và công nghệ mới trong ngành gaming gear'],
        },
    ];

    return (
        <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-950">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">
                        Kinh nghiệm <span className="text-emerald-500">& Background</span>
                    </h2>
                    <p className="text-xl text-neutral-400">Hành trình phát triển kỹ năng từ content writing đến technical expertise</p>
                </div>

                <div className="space-y-8">
                    {experiences.map((exp, index) => (
                        <div key={index} className="group relative p-8 bg-neutral-900/50 border border-neutral-800 rounded-xl hover:border-emerald-500/30 transition-all duration-300">
                            {/* Timeline Dot */}
                            <div className="absolute -left-4 top-8 w-8 h-8 bg-emerald-500/20 border-4 border-emerald-500 rounded-full group-hover:scale-125 transition-transform duration-300"></div>

                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="md:col-span-1">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-sm mb-3">{exp.type}</div>
                                    <h3 className="text-2xl font-bold text-white mb-2">{exp.role}</h3>
                                    <p className="text-lg text-neutral-300 mb-3">{exp.company}</p>
                                    <div className="flex items-center gap-2 text-neutral-500">
                                        <Calendar size={16} />
                                        <span>{exp.period}</span>
                                    </div>
                                </div>

                                <div className="md:col-span-2">
                                    <p className="text-neutral-300 mb-4">{exp.description}</p>
                                    <div className="space-y-2">
                                        {exp.achievements.map((achievement, achIndex) => (
                                            <div key={achIndex} className="flex items-start gap-2">
                                                <span className="text-emerald-500 mt-1 font-bold">✓</span>
                                                <span className="text-neutral-400">{achievement}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Skills */}
                <div className="mt-12 p-8 bg-neutral-900/50 border border-neutral-800 rounded-2xl">
                    <h3 className="text-2xl font-semibold text-white mb-6 text-center">🎮 Vì sao tôi phù hợp với Gaming Gear Content Writing</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="p-4 bg-black/30 rounded-lg">
                            <h4 className="text-emerald-500 font-semibold mb-2">Technical Understanding</h4>
                            <p className="text-neutral-500 text-sm">Background FE Developer giúp tôi hiểu rõ specs kỹ thuật (DPI, polling rate, response time, refresh rate, etc.) và giải thích chúng một cách dễ hiểu cho độc giả.</p>
                        </div>
                        <div className="p-4 bg-black/30 rounded-lg">
                            <h4 className="text-emerald-500 font-semibold mb-2">QA Mindset</h4>
                            <p className="text-neutral-500 text-sm">Kinh nghiệm QA game giúp tôi đánh giá sản phẩm một cách kỹ lưỡng, tìm ra điểm mạnh/yếu và đưa ra nhận xét khách quan, chi tiết.</p>
                        </div>
                        <div className="p-4 bg-black/30 rounded-lg">
                            <h4 className="text-emerald-500 font-semibold mb-2">Content Writing Skills</h4>
                            <p className="text-neutral-500 text-sm">Kinh nghiệm viết content SEO cho thẩm mỹ/nha khoa cho tôi kỹ năng viết dễ hiểu, thu hút và tối ưu cho search engines.</p>
                        </div>
                        <div className="p-4 bg-black/30 rounded-lg">
                            <h4 className="text-emerald-500 font-semibold mb-2">Genuine Passion</h4>
                            <p className="text-neutral-500 text-sm">Đam mê thực sự với gaming gear và công nghệ. Thích vọc vạch, tìm hiểu và chia sẻ trải nghiệm với cộng đồng.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
