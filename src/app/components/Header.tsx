import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMenuOpen(false);
        }
    };

    const menuItems = [
        { id: 'about', label: 'Giới thiệu' },
        { id: 'skills', label: 'Kỹ năng' },
        { id: 'experience', label: 'Kinh nghiệm' },
        { id: 'portfolio', label: 'Portfolio' },
        { id: 'contact', label: 'Liên hệ' },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-neutral-800">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-xl font-bold text-emerald-500 hover:text-emerald-400 transition-colors">
                        Portfolio - NHU HA AN
                    </button>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        {menuItems.map((item) => (
                            <button key={item.id} onClick={() => scrollToSection(item.id)} className="text-neutral-400 hover:text-emerald-500 transition-colors">
                                {item.label}
                            </button>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-neutral-400 hover:text-emerald-500 transition-colors">
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 space-y-4">
                        {menuItems.map((item) => (
                            <button key={item.id} onClick={() => scrollToSection(item.id)} className="block w-full text-left text-neutral-400 hover:text-emerald-500 transition-colors py-2">
                                {item.label}
                            </button>
                        ))}
                    </div>
                )}
            </nav>
        </header>
    );
}
