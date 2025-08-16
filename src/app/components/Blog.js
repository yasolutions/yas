'use client';

import { useState } from 'react';

export default function Blog() {
  const blogPosts = [
    {
      title: "Outsourced Bookkeeping & Payroll Services for SMEs in Singapore",
      excerpt: "Managing your company's finances can be complex and time-consuming. From bookkeeping and ledger accounting to payroll processing and annual returns, small business owners often spend more time handling numbers than growing their business.",
      content: [
        "Here's how outsourcing your accounts can benefit small- and medium-sized businesses:",
        "1. Cut costs and reduce overheads with outsourced accounting - Avoid salaries, benefits, and staff training costs. Eliminate the need for expensive accounting software. Access professional bookkeeping and payroll management at a fraction of the cost.",
        "2. Gain expert accounting and payroll advice - Get professional guidance on cash flow management, budgeting, and payroll compliance without hiring a full-time accountant.",
        "3. Focus on growing your business while I handle your accounts - Outsourcing frees up your time so you can focus on scaling operations, improving productivity, or exploring new opportunities.",
        "4. Ensure accurate, secure, and compliant financial management - Your payroll and accounts are handled by a trained professional with careful monitoring and full compliance with Singapore regulations."
      ],
      date: "August 15, 2025",
      readTime: "5 min read",
      category: "Business Growth"
    },
    {
      title: "5 Ways Payroll Outsourcing Reduces HR Stress and Costs",
      excerpt: "Managing payroll can be one of the most time-consuming and stressful tasks for small business owners. From calculating salaries, CPF contributions, and tax deductions to issuing payslips and ensuring compliance with Singapore regulations.",
      content: [
        "Here are five ways outsourcing payroll benefits small- and medium-sized businesses in Singapore:",
        "1. Save time on payroll processing - Payroll requires careful calculation, constant updating of tax rates, and strict adherence to regulatory deadlines.",
        "2. Reduce HR workload and stress - Payslips are generated accurately and on time, CPF and tax contributions are calculated correctly, compliance deadlines are automatically managed.",
        "3. Cut costs without sacrificing quality - Access professional expertise for fewer hours and at a lower overall cost, without investing in expensive payroll software.",
        "4. Ensure compliance with Singapore regulations - Professional payroll service ensures your business stays compliant, avoiding costly errors, fines, or legal issues.",
        "5. Improve employee satisfaction and trust - Timely and accurate payroll with error-free payslips, correct CPF contributions, and confidential handling of sensitive information."
      ],
      date: "August 12, 2025",
      readTime: "4 min read",
      category: "Payroll Management"
    },
    {
      title: "Cloud Accounting Solutions for Busy Entrepreneurs",
      excerpt: "Managing business finances can be a time-consuming challenge for entrepreneurs. Cloud accounting solutions offer a modern, efficient way to manage your finances while saving time, reducing errors, and giving you real-time visibility.",
      content: [
        "Here's how cloud accounting can benefit busy entrepreneurs in Singapore:",
        "1. Access your finances anywhere, anytime - Cloud accounting platforms store your financial data securely online, allowing you to access your accounts from anywhere.",
        "2. Save time with automated processes - Automate bank reconciliations, invoice generation and tracking, payroll calculations, and GST filing.",
        "3. Reduce costs without compromising accuracy - Eliminate expensive software installations or IT infrastructure while getting accurate, compliant bookkeeping services.",
        "4. Real-time financial insights - Get up-to-date reports and dashboards with clear views of business financial health, revenue tracking, and profitability analysis.",
        "5. Enhance security and compliance - Reputable cloud accounting solutions use encryption and secure servers with professional management ensuring PDPA and tax compliance."
      ],
      date: "August 10, 2025",
      readTime: "6 min read",
      category: "Technology"
    }
  ];

  const [expandedPost, setExpandedPost] = useState(null);

  const togglePost = (index) => {
    setExpandedPost(expandedPost === index ? null : index);
  };

  return (
    <section id="blog" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Latest Insights
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert tips and insights on accounting, payroll, and business growth for Singapore SMEs
          </p>
          <div className="w-24 h-1 gold-gradient mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Blog Posts */}
        <div className="space-y-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="p-8 md:p-12">
                {/* Post Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div className="flex items-center space-x-4 mb-4 md:mb-0">
                    <span className="inline-block px-3 py-1 text-xs font-semibold gold-text bg-yellow-100 rounded-full">
                      {post.category}
                    </span>
                    <div className="flex items-center text-sm text-gray-500">
                      <time dateTime={post.date}>{post.date}</time>
                      <span className="mx-2">•</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => togglePost(index)}
                    className="flex items-center gold-text hover:text-yellow-700 font-semibold text-sm transition-colors duration-300"
                  >
                    {expandedPost === index ? 'Show Less' : 'Read More'}
                    <svg 
                      className={`w-4 h-4 ml-2 transform transition-transform duration-300 ${expandedPost === index ? 'rotate-180' : ''}`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
                
                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                  {post.title}
                </h3>
                
                {/* Excerpt */}
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  {post.excerpt}
                </p>
                
                {/* Expandable Content */}
                <div className={`overflow-hidden transition-all duration-500 ${expandedPost === index ? 'max-h-none opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="border-t border-gray-200 pt-6">
                    <div className="prose prose-lg max-w-none">
                      {post.content.map((paragraph, pIndex) => (
                        <p key={pIndex} className="text-gray-700 mb-4 leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    
                    {/* Call to Action within expanded content */}
                    <div className="mt-8 p-6 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                      <p className="text-gray-800 font-semibold mb-4">
                        Ready to simplify your {post.category.toLowerCase()} in Singapore?
                      </p>
                      <p className="text-gray-600 mb-4">
                        Contact me today to discuss your accounting needs and get a personalised quote.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <a
                          href="mailto:youracctsolutions@gmail.com"
                          className="inline-flex items-center px-4 py-2 gold-gradient text-white rounded-lg hover:opacity-90 transition-opacity"
                        >
                          Email Me
                        </a>
                        <a
                          href="tel:+6583748584"
                          className="inline-flex items-center px-4 py-2 border-2 gold-border gold-text rounded-lg hover:bg-yellow-50 transition-colors"
                        >
                          Call +65 8374 8584
                        </a>
                        <a
                          href="#contact"
                          className="inline-flex items-center px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          Contact Form
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6">
            Want to stay updated with the latest accounting and business tips?
          </p>
          <a
            href="#contact"
            className="gold-gradient text-white px-8 py-3 rounded-lg text-lg font-semibold hover:opacity-90 transition-opacity inline-block shadow-lg"
          >
            Subscribe for Updates
          </a>
        </div>
      </div>
    </section>
  );
}
