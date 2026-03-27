import { FileText, Code, TestTube, Sparkles, Youtube, Facebook, Cpu, Gamepad2 } from 'lucide-react';

export function Skills() {
    const skillCategories = [
        {
            title: 'Content Writing',
            icon: FileText,
            skills: [
                { name: 'SEO Writing', level: 90 },
                { name: 'Product Review', level: 85 },
                { name: 'Technical Writing', level: 88 },
                { name: 'Copywriting', level: 85 },
            ],
        },
        {
            title: 'Technical Skills',
            icon: Code,
            skills: [
                { name: 'HTML/CSS/JS', level: 90 },
                { name: 'React/Vite', level: 85 },
                { name: 'Bootstrap/Tailwind', level: 90 },
                { name: 'Sass', level: 80 },
                { name: 'Figma (Basic UI Design)', level: 75 },
                { name: 'UI Animation (CSS/Motion)', level: 72 },
            ],
        },
        {
            title: 'Testing & QA',
            icon: TestTube,
            skills: [
                { name: 'App Testing', level: 85 },
                { name: 'Game Testing', level: 80 },
                { name: 'Bug Reporting', level: 90 },
                { name: 'User Experience', level: 88 },
            ],
        },
        {
            title: 'Gaming Gear Fundamentals',
            icon: Gamepad2,
            skills: [
                { name: 'Mouse/Keyboard Basics', level: 70 },
                { name: 'Monitor Specs (Basic)', level: 66 },
                { name: 'PC Components (Foundation)', level: 68 },
                { name: 'Gaming Accessories (Practical Use)', level: 65 },
            ],
        },
    ];

    const researchTools = [
        { icon: Youtube, name: 'YouTube Reviews', color: 'text-red-500' },
        { icon: Facebook, name: 'FB Communities', color: 'text-blue-500' },
        { icon: Sparkles, name: 'AI Research', color: 'text-purple-500' },
        { icon: Cpu, name: 'Tech Specs', color: 'text-green-500' },
    ];

    return (
        <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">
                        Kỹ năng <span className="text-emerald-500">& Năng lực</span>
                    </h2>
                    <p className="text-xl text-neutral-400">Sự kết hợp độc đáo giữa content writing, technical skills và đam mê gaming</p>
                </div>

                {/* Skill Categories */}
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    {skillCategories.map((category, index) => {
                        const Icon = category.icon;

                        return (
                            <div key={index} className="p-6 bg-neutral-950/50 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-all duration-300">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 bg-emerald-500/10 rounded-lg">
                                        <Icon className="text-emerald-500" size={24} />
                                    </div>
                                    <h3 className="text-2xl font-semibold text-white">{category.title}</h3>
                                </div>

                                <div className="space-y-4">
                                    {category.skills.map((skill, skillIndex) => (
                                        <div key={skillIndex}>
                                            <div className="flex justify-between mb-2">
                                                <span className="text-neutral-300">{skill.name}</span>
                                                <span className="text-emerald-500">{skill.level}%</span>
                                            </div>
                                            <div className="h-2 bg-neutral-900 rounded-full overflow-hidden">
                                                <div className="h-full bg-emerald-600 rounded-full transition-all duration-1000 ease-out" style={{ width: `${skill.level}%` }}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Research Tools */}
                <div className="p-8 bg-neutral-950/50 border border-neutral-800 rounded-2xl">
                    <h3 className="text-2xl font-semibold text-white mb-6 text-center">🔍 Research & Learning Tools</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {researchTools.map((tool, index) => {
                            const Icon = tool.icon;
                            return (
                                <div key={index} className="flex flex-col items-center gap-3 p-4 bg-neutral-900/50 rounded-lg hover:bg-neutral-900 transition-all duration-300">
                                    <Icon className={tool.color} size={32} />
                                    <span className="text-neutral-400 text-center text-sm">{tool.name}</span>
                                </div>
                            );
                        })}
                    </div>
                    <p className="text-neutral-500 text-center mt-6">Chủ động học từ nhiều nguồn để cập nhật thuật ngữ chuyên môn và cải thiện chất lượng đánh giá theo thời gian</p>
                </div>
            </div>
        </section>
    );
}
