import { ImageWithFallback } from './figma/ImageWithFallback';
import { Gamepad2, TrendingUp, Zap } from 'lucide-react';

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm">
              <Zap size={16} />
              <span>Available for Content Writing</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-white">
                Content Writer
              </h1>
              <h2 className="text-4xl lg:text-5xl font-bold text-emerald-500">
                Gaming Gear Review
              </h2>
              <p className="text-xl text-neutral-400 leading-relaxed">
                Kết hợp giữa đam mê công nghệ, kinh nghiệm viết content chuyên nghiệp 
                và background technical để mang đến những bài review gaming gear 
                chi tiết, chính xác và dễ hiểu.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-emerald-600 rounded-lg font-semibold text-white hover:bg-emerald-700 transition-all duration-300"
              >
                Xem Portfolio
              </button>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-neutral-900 border border-neutral-800 rounded-lg font-semibold text-white hover:bg-neutral-800 transition-all duration-300"
              >
                Liên hệ ngay
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="text-center p-4 bg-neutral-900/50 rounded-lg border border-neutral-800">
                <div className="text-3xl font-bold text-emerald-500">1+</div>
                <div className="text-sm text-neutral-500 mt-1">Năm viết content</div>
              </div>
              <div className="text-center p-4 bg-neutral-900/50 rounded-lg border border-neutral-800">
                <div className="text-3xl font-bold text-emerald-500">150+</div>
                <div className="text-sm text-neutral-500 mt-1">Bài viết</div>
              </div>
              <div className="text-center p-4 bg-neutral-900/50 rounded-lg border border-neutral-800">
                <div className="text-3xl font-bold text-emerald-500">QA</div>
                <div className="text-sm text-neutral-500 mt-1">Testing</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border border-neutral-800">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1636489875239-10ada41d8e33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBnZWFyJTIwa2V5Ym9hcmQlMjBtb3VzZXxlbnwxfHx8fDE3NzQ2MDEzMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Gaming Gear Setup"
                className="w-full h-auto object-cover"
              />
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -bottom-6 -left-6 bg-neutral-900/95 backdrop-blur-sm border border-neutral-800 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-500/10 rounded-lg">
                  <Gamepad2 className="text-emerald-500" size={24} />
                </div>
                <div>
                  <div className="text-white font-semibold">Gaming Passion</div>
                  <div className="text-neutral-500 text-sm">Tech Enthusiast</div>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-neutral-900/95 backdrop-blur-sm border border-neutral-800 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-500/10 rounded-lg">
                  <TrendingUp className="text-emerald-500" size={24} />
                </div>
                <div>
                  <div className="text-white font-semibold">SEO Expert</div>
                  <div className="text-neutral-500 text-sm">Content Pro</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}