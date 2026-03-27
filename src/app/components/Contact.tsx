import { Mail, Phone, MessageSquare, Send, Github, Linkedin, Facebook } from 'lucide-react';

export function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'haan59.work@gmail.com',
      link: 'mailto:haan59.work@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+84 87 678 2805',
      link: 'tel:+84876782805',
    },
    {
      icon: MessageSquare,
      label: 'Telegram',
      value: '@haan059',
      link: 'https://t.me/haan059',
    },
  ];

  const socialLinks = [
    {
      icon: Facebook,
      name: 'Facebook',
      link: 'https://www.facebook.com/janbw059',
      color: 'text-blue-500 hover:text-blue-400',
    },
    {
      icon: Github,
      name: 'GitHub',
      link: '#',
      color: 'text-neutral-400 hover:text-white',
    },
    {
      icon: Linkedin,
      name: 'LinkedIn',
      link: '#',
      color: 'text-blue-400 hover:text-blue-300',
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Liên hệ <span className="text-emerald-500">với tôi</span>
          </h2>
          <p className="text-xl text-neutral-400">
            Sẵn sàng bắt đầu viết content gaming gear review cho bạn
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="p-8 bg-neutral-900/50 border border-neutral-800 rounded-2xl">
              <h3 className="text-2xl font-semibold text-white mb-6">📬 Thông tin liên hệ</h3>
              <div className="space-y-4">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon;

                  return (
                    <a
                      key={index}
                      href={method.link}
                      className="flex items-center gap-4 p-4 bg-black/30 rounded-lg hover:bg-black/50 transition-all duration-300 group"
                    >
                      <div className="p-3 bg-emerald-500/10 border border-emerald-500/10 rounded-lg group-hover:bg-emerald-500/20 transition-all duration-300">
                        <Icon className="text-emerald-500" size={24} />
                      </div>
                      <div>
                        <div className="text-neutral-500 text-sm">{method.label}</div>
                        <div className="text-white font-semibold">{method.value}</div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Social Links */}
            <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-xl">
              <h4 className="text-lg font-semibold text-white mb-4">🔗 Social Media</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 bg-black/30 rounded-lg ${social.color} transition-all duration-300 hover:scale-110`}
                      title={social.name}
                    >
                      <Icon size={24} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Info */}
            <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-xl">
              <h4 className="text-lg font-semibold text-white mb-4">⚡ Quick Info</h4>
              <div className="space-y-2 text-neutral-500">
                <p className="flex items-center gap-2">
                  <span className="text-emerald-500">▸</span>
                  <span>Available: Ngay lập tức</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-emerald-500">▸</span>
                  <span>Working Hours: Flexible</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-emerald-500">▸</span>
                  <span>Location: Việt Nam</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-emerald-500">▸</span>
                  <span>Response Time: Trong 24h</span>
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-8 bg-neutral-900/50 border border-neutral-800 rounded-2xl">
            <h3 className="text-2xl font-semibold text-white mb-6">💬 Gửi tin nhắn</h3>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-neutral-400 mb-2">
                  Tên của bạn
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 bg-black border border-neutral-800 rounded-lg text-white placeholder-neutral-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="Nhập tên của bạn"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-neutral-400 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 bg-black border border-neutral-800 rounded-lg text-white placeholder-neutral-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-neutral-400 mb-2">
                  Chủ đề
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-3 bg-black border border-neutral-800 rounded-lg text-white placeholder-neutral-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="Vị trí Content Writer Gaming Gear"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-neutral-400 mb-2">
                  Nội dung
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className="w-full px-4 py-3 bg-black border border-neutral-800 rounded-lg text-white placeholder-neutral-600 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                  placeholder="Mô tả công việc và yêu cầu..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-4 bg-emerald-600 rounded-lg font-semibold text-white hover:bg-emerald-700 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Send size={20} />
                <span>Gửi tin nhắn</span>
              </button>
            </form>

            <div className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
              <p className="text-emerald-400 text-sm text-center">
                💡 Có thể gửi writing sample test để đánh giá năng lực
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center p-8 bg-neutral-900/50 border border-neutral-800 rounded-2xl">
          <h3 className="text-3xl font-bold text-white mb-4">
            Sẵn sàng hợp tác? 🚀
          </h3>
          <p className="text-xl text-neutral-400 mb-6 max-w-2xl mx-auto">
            Tôi rất mong muốn được đóng góp vào cộng đồng gaming Việt Nam với những bài review
            gaming gear chất lượng, chi tiết và hữu ích. Hãy liên hệ để bắt đầu!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="px-8 py-4 bg-emerald-600 rounded-lg font-semibold text-white hover:bg-emerald-700 transition-all duration-300 inline-flex items-center gap-2"
            >
              <Mail size={20} />
              <span>Email ngay</span>
            </a>
            <a
              href="#portfolio"
              className="px-8 py-4 bg-neutral-900 border border-neutral-800 rounded-lg font-semibold text-white hover:bg-neutral-800 transition-all duration-300"
            >
              Xem Writing Samples
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
