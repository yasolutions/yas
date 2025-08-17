'use client';

export default function Pricing() {
  const bookkeepingPlans = [
    {
      name: "Starter",
      price: "S$300",
      period: "/month",
      description: "Perfect for small businesses",
      features: [
        "Monthly financial reports",
        "Bookkeeping (up to 30 transactions)",
        "Unaudited financial statements*",
        "Tax computation & filing (Form C/C-S)*"
      ],
      popular: false
    },
    {
      name: "Standard",
      price: "S$400",
      period: "/month",
      description: "Most popular choice",
      features: [
        "Monthly financial reports",
        "Bookkeeping (up to 60 transactions)",
        "GST computation",
        "Unaudited financial statements*",
        "Tax computation & filing (Form C/C-S)*",
        "ECI Computation"
      ],
      popular: true
    },
    {
      name: "Plus",
      price: "S$500",
      period: "/month",
      description: "For growing businesses",
      features: [
        "Everything in Standard",
        "Bookkeeping (up to 100 transactions)",
        "GST computation",
        "Unaudited financial statements*",
        "Tax computation & filing (Form C/C-S)*",
        "ECI Computation"
      ],
      popular: false
    }
  ];

  const yearlyPackage = {
    name: "Yearly Bookkeeping Package",
    description: "Pricing tailored to your transaction volume. Get in touch for your personalised quotation."
  };

  const payrollPackage = {
    name: "Payroll Package",
    basePrice: "S$300",
    period: "/month",
    description: "Comprehensive payroll solution",
    baseEmployees: "up to 10 employees",
    additionalEmployee: "S$15/month per additional employee",
    features: [
      "MOM-compliant itemised payslip",
      "Leave balance updates",
      "CPF submissions",
      "IR8A submissions"
    ]
  };

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-slate-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Plans & Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect package for your business needs
          </p>
        </div>

        {/* Bookkeeping Plans */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-12">
            Monthly Bookkeeping Packages
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bookkeepingPlans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-xl shadow-lg border-2 p-8 relative ${
                  plan.popular
                    ? 'border-yellow-400 bg-white transform scale-105'
                    : 'border-gray-200 bg-white'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="gold-gradient text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h4>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-bold gold-text">{plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                  
                  <ul className="space-y-3 mb-8 text-left">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <span className="gold-text mr-2 mt-0.5">✓</span>
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button
                    onClick={() => {
                      const message = `Hi! I'm interested in the ${plan.name} package (${plan.price}${plan.period}). Could you provide more details about this plan?`;
                      const whatsappUrl = `https://wa.me/6583748584?text=${encodeURIComponent(message)}`;
                      window.open(whatsappUrl, '_blank');
                    }}
                    className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                      plan.popular
                        ? 'gold-gradient text-white hover:opacity-90'
                        : 'border-2 gold-border gold-text hover:bg-yellow-50'
                    }`}
                  >
                    Choose Plan
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {/* Note for Monthly Packages */}
          <div className="text-center mt-8 mb-12">
            <p className="text-sm text-gray-600 italic">
              <span className="text-yellow-600">*</span>Only available with a minimum 12-month package subscription
            </p>
          </div>
        </div>

        {/* Yearly Bookkeeping Package */}
        <div className="mb-16">
          <div className="bg-gradient-to-br from-yellow-50 to-white rounded-2xl shadow-lg border border-gray-200 p-8 md:p-12 max-w-3xl mx-auto text-center">
            <div className="mb-6">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {yearlyPackage.name}
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
                {yearlyPackage.description}
              </p>
            </div>
            
            <button 
              onClick={() => {
                const message = `Hi! I'm interested in the ${yearlyPackage.name}. ${yearlyPackage.description} Please provide me with a personalised quotation.`;
                const whatsappUrl = `https://wa.me/6583748584?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
              }}
              className="gold-gradient text-white px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg"
            >
              Get Personalised Quote
            </button>
          </div>
        </div>

        {/* Payroll Package */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 max-w-2xl mx-auto">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {payrollPackage.name}
            </h3>
            <p className="text-gray-600 mb-6">{payrollPackage.description}</p>
            
            <div className="mb-6">
              <span className="text-3xl font-bold gold-text">{payrollPackage.basePrice}</span>
              <span className="text-gray-600">{payrollPackage.period}</span>
              <p className="text-sm text-gray-500 mt-1">({payrollPackage.baseEmployees})</p>
              <p className="text-sm gold-text mt-2">{payrollPackage.additionalEmployee}</p>
            </div>
            
            <ul className="space-y-3 mb-8 text-left max-w-md mx-auto">
              {payrollPackage.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <span className="gold-text mr-2 mt-0.5">✓</span>
                  <span className="text-gray-600">{feature}</span>
                </li>
              ))}
            </ul>
            
            <button 
              onClick={() => {
                const message = `Hi! I'm interested in the ${payrollPackage.name} (${payrollPackage.basePrice}${payrollPackage.period} for ${payrollPackage.baseEmployees}). Could you provide more details about this service?`;
                const whatsappUrl = `https://wa.me/6583748584?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
              }}
              className="gold-gradient text-white py-3 px-8 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Get Started
            </button>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6">
            Need a custom solution? Let's talk about your specific requirements.
          </p>
          <a
            href="#contact"
            className="border-2 gold-border gold-text px-8 py-3 rounded-lg text-lg font-semibold hover:bg-yellow-50 transition-colors inline-block"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
