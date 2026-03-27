import { useState } from 'react';
import { ExternalLink, FileText, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { PortfolioSampleModal } from './PortfolioSampleModal';
import { portfolioSampleContent } from './portfolioSampleContent';

export function Portfolio() {
    const [selectedSample, setSelectedSample] = useState<keyof typeof portfolioSampleContent | null>(null);
    const writingSamples = [
        {
            id: 'gamingMouse' as const,
            title: 'Review Gaming Mouse',
            category: 'Sample',
            description: 'Mẫu bài review chi tiết về gaming mouse với focus vào sensor, switches, ergonomics và performance trong gaming thực tế.',
            tags: ['Gaming Mouse', 'Review', 'Technical'],
            image: 'https://images.unsplash.com/photo-1636489875239-10ada41d8e33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBnZWFyJTIwa2V5Ym9hcmQlMjBtb3VzZXxlbnwxfHx8fDE3NzQ2MDEzMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
        },
        {
            id: 'gamingKeyboard' as const,
            title: 'So sánh Gaming Keyboard',
            category: 'Sample',
            description: 'Bài viết so sánh các loại switches (mechanical, optical, membrane), layout và tính năng của gaming keyboards phổ biến.',
            tags: ['Keyboard', 'Comparison', 'Guide'],
            image: 'https://images.unsplash.com/photo-1760553120955-b67aa3662355?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwd29ya3NwYWNlJTIwZ2FtaW5nJTIwc2V0dXB8ZW58MXx8fHwxNzc0NjAxMzIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
        },
        {
            id: 'gamingMonitor' as const,
            title: 'Guide chọn Gaming Monitor',
            category: 'Sample',
            description: 'Hướng dẫn chi tiết về refresh rate, response time, panel types (IPS/VA/TN) và cách chọn monitor phù hợp với nhu cầu gaming.',
            tags: ['Monitor', 'Guide', 'Buying Guide'],
            image: '/images/Monitor.jpg',
        },
        {
            id: 'gamingMouseTop5' as const,
            title: 'Top 5 chuột Valorant',
            category: 'Sample',
            description: 'Xếp hạng 5 chuột gaming tốt nhất cho Valorant dưới 2 triệu với focus vào trọng lượng nhẹ, sensor ổn định và độ trễ thấp.',
            tags: ['Gaming Mouse', 'Ranking', 'Valorant'],
            image: '/images/Mouse.webp',
        },
    ];

    const contentExamples = [
        {
            title: 'Thẩm Mỹ Content',
            description: '100+ bài viết SEO về dịch vụ thẩm mỹ',
            metric: '100+',
            metricLabel: 'Bài viết',
        },
        {
            title: 'Nha Khoa Content',
            description: 'Kịch bản video marketing cho nha khoa',
            metric: '30+',
            metricLabel: 'Scripts',
        },
        {
            title: 'Technical Docs',
            description: 'Documentation cho dev projects',
            metric: '10+',
            metricLabel: 'Projects',
        },
    ];

    return (
        <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">
                        Portfolio <span className="text-emerald-500">& Writing Samples</span>
                    </h2>
                    <p className="text-xl text-neutral-400">Mẫu bài viết và portfolio content writing</p>
                </div>

                {/* Writing Samples */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {writingSamples.map((sample, index) => (
                        <div key={index} className="group bg-neutral-950/50 border border-neutral-800 rounded-xl overflow-hidden hover:border-emerald-500/30 transition-all duration-300">
                            <div className="relative h-48 overflow-hidden">
                                <ImageWithFallback src={sample.image} alt={sample.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-emerald-600 text-white rounded-full text-sm">{sample.category}</div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-lg font-bold text-white mb-3">{sample.title}</h3>
                                <p className="text-neutral-500 text-sm mb-4 leading-relaxed">{sample.description}</p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {sample.tags.map((tag, tagIndex) => (
                                        <span key={tagIndex} className="px-2 py-1 bg-neutral-900 text-neutral-400 text-xs rounded">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <button onClick={() => setSelectedSample(sample.id)} className="flex items-center gap-2 text-emerald-500 hover:text-emerald-400 transition-colors">
                                    <FileText size={16} />
                                    <span className="text-sm">Xem sample</span>
                                    <ExternalLink size={14} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Previous Content Work */}
                <div className="bg-neutral-950/50 border border-neutral-800 rounded-2xl p-8">
                    <h3 className="text-2xl font-semibold text-white mb-8 text-center">📝 Previous Content Writing Work</h3>

                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                        {contentExamples.map((example, index) => (
                            <div key={index} className="p-6 bg-neutral-900/50 rounded-lg text-center hover:bg-neutral-900 transition-all duration-300">
                                <div className="flex items-center justify-center gap-2 mb-2">
                                    <Star className="text-emerald-500" size={20} />
                                    <h4 className="text-lg font-semibold text-white">{example.title}</h4>
                                </div>
                                <p className="text-neutral-500 text-sm mb-4">{example.description}</p>
                                <div className="text-3xl font-bold text-emerald-500 mb-1">{example.metric}</div>
                                <div className="text-neutral-500 text-sm">{example.metricLabel}</div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center">
                        <p className="text-neutral-400 mb-4">Sẵn sàng tạo mẫu bài review gaming gear theo yêu cầu để chứng minh năng lực</p>
                        <button
                            onClick={() => {
                                const contactElement = document.getElementById('contact');
                                if (contactElement) {
                                    contactElement.scrollIntoView({ behavior: 'smooth' });
                                }
                            }}
                            className="px-6 py-3 bg-emerald-600 rounded-lg font-semibold text-white hover:bg-emerald-700 transition-all duration-300">
                            Liên hệ để nhẫn writing sample
                        </button>
                    </div>
                </div>

                {/* Content Writing Approach */}
                <div className="mt-12 grid md:grid-cols-2 gap-8">
                    <div className="p-6 bg-neutral-950/50 border border-neutral-800 rounded-xl">
                        <h4 className="text-xl font-semibold text-white mb-4">✍️ Phong cách viết</h4>
                        <ul className="space-y-2 text-neutral-500">
                            <li className="flex items-start gap-2">
                                <span className="text-emerald-500 mt-1">▸</span>
                                <span>Dễ hiểu, rõ ràng, phù hợp với độc giả Việt Nam</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-emerald-500 mt-1">▸</span>
                                <span>Kết hợp thông tin kỹ thuật với trải nghiệm thực tế</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-emerald-500 mt-1">▸</span>
                                <span>Đưa ra pros/cons khách quan, không thiên vị</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-emerald-500 mt-1">▸</span>
                                <span>Tối ưu SEO để dễ tìm kiếm trên Google</span>
                            </li>
                        </ul>
                    </div>

                    <div className="p-6 bg-neutral-950/50 border border-neutral-800 rounded-xl">
                        <h4 className="text-xl font-semibold text-white mb-4">🎯 Content Structure</h4>
                        <ul className="space-y-2 text-neutral-500">
                            <li className="flex items-start gap-2">
                                <span className="text-emerald-500 mt-1">▸</span>
                                <span>Mở đầu hấp dẫn, giới thiệu sản phẩm ngắn gọn</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-emerald-500 mt-1">▸</span>
                                <span>Phân tích chi tiết specs và features</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-emerald-500 mt-1">▸</span>
                                <span>Chia sẻ trải nghiệm thực tế, use cases</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-emerald-500 mt-1">▸</span>
                                <span>Kết luận với recommendation cụ thể</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Portfolio Sample Modal */}
            <PortfolioSampleModal
                isOpen={selectedSample !== null}
                onClose={() => setSelectedSample(null)}
                sample={
                    selectedSample
                        ? {
                              title: portfolioSampleContent[selectedSample].title,
                              category: portfolioSampleContent[selectedSample].category,
                              content: portfolioSampleContent[selectedSample].content,
                          }
                        : null
                }
            />
        </section>
    );
}
