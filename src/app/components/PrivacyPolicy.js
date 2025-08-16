'use client';

import { useState } from 'react';

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState(null);

  // Professional SVG Icons Component
  const IconComponent = ({ type, className = "w-6 h-6" }) => {
    const icons = {
      database: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      ),
      target: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      check: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      search: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      shield: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      archive: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8l6 6 6-6" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h18v4l-2 14H5L3 8V4z" />
        </svg>
      ),
      edit: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      user: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      refresh: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      )
    };
    return icons[type] || icons.check;
  };

  const sections = [
    {
      id: 1,
      title: "Personal Data I Collect",
      icon: "database",
      content: {
        intro: "I may collect the following types of personal and business data:",
        items: [
          { label: "Contact information", desc: "Name, email, phone number, mailing address" },
          { label: "Financial records", desc: "Invoices, receipts, bank statements, transaction data" },
          { label: "Payroll information", desc: "Employee names, salaries, CPF contributions, tax records" },
          { label: "Identification information", desc: "NRIC/FIN, business registration numbers when required for compliance" }
        ],
        footer: "Data is collected directly from you, your authorised representatives, or from regulatory authorities as required."
      }
    },
    {
      id: 2,
      title: "Purpose of Collection, Use, and Disclosure",
      icon: "target",
      content: {
        intro: "I collect and use your personal data only for purposes necessary to provide my services, including:",
        items: [
          { label: "Bookkeeping & Accounting", desc: "Preparation of financial statements" },
          { label: "Payroll Processing", desc: "Statutory contributions and compliance" },
          { label: "Tax Services", desc: "Computation, filing, and regulatory compliance" },
          { label: "Client Management", desc: "Account management and communications" },
          { label: "Legal Obligations", desc: "Meeting regulatory and professional requirements" }
        ],
        disclosure: {
          intro: "I may disclose personal data to:",
          items: [
            "Government and regulatory authorities (e.g., IRAS, ACRA) as required by law",
            "Third-party service providers supporting my services (e.g., cloud platforms, tax filing systems)"
          ]
        },
        footer: "Any transfer of personal data outside Singapore will be protected to a standard comparable to the PDPA."
      }
    },
    {
      id: 3,
      title: "Consent & Notification",
      icon: "check",
      content: {
        intro: "I collect, use, or disclose personal data only with your consent and will inform you of the purposes for collection. By engaging my services, you consent to the collection and use of your personal data in accordance with this policy."
      }
    },
    {
      id: 4,
      title: "Accuracy of Personal Data",
      icon: "search",
      content: {
        intro: "I take reasonable steps to ensure your personal data is accurate and up to date. You are encouraged to notify me promptly of any changes or corrections."
      }
    },
    {
      id: 5,
      title: "Protection of Personal Data",
      icon: "shield",
      content: {
        intro: "I adopt appropriate administrative, technical, and physical measures to safeguard your personal data, including:",
        items: [
          { label: "Secure Storage", desc: "Physical and electronic records protection" },
          { label: "Access Control", desc: "Restricted access to sensitive data" },
          { label: "Encryption", desc: "Digital data and secure transmission protocols" },
          { label: "Confidentiality", desc: "Measures for third-party services" }
        ]
      }
    },
    {
      id: 6,
      title: "Retention and Disposal",
      icon: "archive",
      content: {
        intro: "Personal data is retained only for as long as necessary for the purposes collected or as required by law. Once no longer needed, data is securely destroyed or anonymised."
      }
    },
    {
      id: 7,
      title: "Access and Correction",
      icon: "edit",
      content: {
        intro: "You have the right to request access to or correction of your personal data. Requests can be made to my Data Protection Officer (DPO), and I will respond within 14 business days, or within the statutory PDPA timeframe."
      }
    },
    {
      id: 8,
      title: "Data Protection Officer (DPO)",
      icon: "user",
      content: {
        intro: "As a solo practitioner, I have appointed myself as the Data Protection Officer to oversee all personal data matters and ensure PDPA compliance.",
        contact: true
      }
    },
    {
      id: 9,
      title: "Policy Updates",
      icon: "refresh",
      content: {
        intro: "I may update this policy from time to time to reflect changes in my practices or legal requirements. The latest version will always be available on my website, and the effective date will be updated accordingly."
      }
    }
  ];

  return (
    <section id="privacy" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 gold-gradient rounded-full mb-6">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.02-3.86l-.01 2.01M19 14v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Your data protection is my priority
          </p>
          <div className="inline-flex items-center px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            Effective Date: 08/08/2025
          </div>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 md:p-12 mb-12">
          <div className="flex items-start">
            <div className="flex-shrink-0 w-12 h-12 gold-gradient rounded-lg flex items-center justify-center mr-6">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment to Your Privacy</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                I, YAS, am committed to protecting your personal data in accordance with the Personal Data Protection Act 2012 (PDPA). This policy explains how I collect, use, disclose, and safeguard personal data in connection with my bookkeeping and payroll services.
              </p>
            </div>
          </div>
        </div>

        {/* Policy Sections */}
        <div className="space-y-6">
          {sections.map((section) => (
            <div
              key={section.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div
                className="p-6 md:p-8 cursor-pointer"
                onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-12 h-12 gold-gradient rounded-lg flex items-center justify-center mr-4 text-white">
                      <IconComponent type={section.icon} className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                        {section.id}. {section.title}
                      </h3>
                    </div>
                  </div>
                  <svg
                    className={`w-6 h-6 text-gray-400 transform transition-transform duration-300 ${
                      activeSection === section.id ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Expandable Content */}
              <div className={`overflow-hidden transition-all duration-500 ${
                activeSection === section.id ? 'max-h-screen pb-8' : 'max-h-0'
              }`}>
                <div className="px-6 md:px-8">
                  <div className="border-t border-gray-200 pt-6">
                    <p className="text-gray-700 mb-6 leading-relaxed">
                      {section.content.intro}
                    </p>

                    {section.content.items && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        {section.content.items.map((item, index) => (
                          <div
                            key={index}
                            className="bg-gray-50 rounded-lg p-4 border-l-4 border-yellow-400"
                          >
                            <h4 className="font-semibold text-gray-900 mb-2">
                              {item.label || item}
                            </h4>
                            {item.desc && (
                              <p className="text-sm text-gray-600">{item.desc}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {section.content.disclosure && (
                      <div className="mb-6">
                        <p className="text-gray-700 mb-4">{section.content.disclosure.intro}</p>
                        <div className="bg-red-50 rounded-lg p-4 border-l-4 border-red-400">
                          {section.content.disclosure.items.map((item, index) => (
                            <p key={index} className="text-red-800 mb-2 last:mb-0">
                              • {item}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {section.content.contact && (
                      <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-400">
                        <div className="flex items-center mb-4">
                          <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          <h4 className="font-semibold text-blue-900">Contact Information</h4>
                        </div>
                        <div className="space-y-2">
                          <p className="text-blue-800">
                            <strong>Email:</strong> youracctsolutions@gmail.com
                          </p>
                          <p className="text-blue-800">
                            <strong>Phone:</strong> +65 8374 8584
                          </p>
                        </div>
                      </div>
                    )}

                    {section.content.footer && (
                      <div className="bg-gray-100 rounded-lg p-4 border-l-4 border-gray-400">
                        <p className="text-gray-700 text-sm">{section.content.footer}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-2xl p-8 md:p-12 border border-yellow-200">
          <div className="text-center">
            <div className="w-16 h-16 gold-gradient rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Questions About This Policy?
            </h3>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              If you have any questions about this Privacy Policy or how your personal data is handled, please don't hesitate to contact me.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:youracctsolutions@gmail.com"
                className="inline-flex items-center px-8 py-4 gold-gradient text-white rounded-lg hover:opacity-90 transition-opacity font-semibold"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Me
              </a>
              <a
                href="tel:+6583748584"
                className="inline-flex items-center px-8 py-4 border-2 border-yellow-600 text-yellow-700 rounded-lg hover:bg-yellow-50 transition-colors font-semibold"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call +65 8374 8584
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
