'use client';

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-br from-slate-50 via-white to-yellow-50 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Outsource Your Accounting & Payroll —{' '}
            <span className="gold-text">Focus on Growth</span>
          </h1>
          
          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
            At YAS, I provide high-quality accounting and payroll services so you can focus on what matters most — Growing your business
          </p>
          
          {/* Description */}
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            As a certified accountant and financial expert, I bring deep expertise in regulatory compliance and industry best practices. From bookkeeping and payroll to comprehensive reporting packages, I ensure your processes are accurate, efficient, and fully compliant.
          </p>
          
          {/* Additional Description */}
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            By working with me, you avoid the cost and complexity of managing an in-house finance team. Whether you're a small business or scaling rapidly, I tailor my solutions to your unique needs — giving you a seamless, compliant, and competitive advantage in today's market.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#pricing"
              className="gold-gradient text-white px-8 py-4 rounded-lg text-lg font-semibold hover:opacity-90 transition-opacity shadow-lg"
            >
              View Our Packages
            </a>
            <button
              onClick={() => {
                const message = `Hi! I'm interested in a free consultation for your accounting and payroll services. Could we schedule a time to discuss my business needs?`;
                const whatsappUrl = `https://wa.me/6583748584?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
              }}
              className="border-2 gold-border gold-text px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-50 transition-colors"
            >
              Get Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
