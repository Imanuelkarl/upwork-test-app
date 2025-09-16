import { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

function WebCheckLanding() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  const serviceCategories = [
    {
      name: 'Website',
      services: ['Website Creation', 'WordPress', 'Web App', 'Redesign', 'Maintenance', 'Web Hosting'],
      icon: '🌐'
    },
    {
      name: 'E-Commerce',
      services: ['Online Shop', 'Shopware', 'Magento', 'Payment Integration', 'Product Import', 'Shop Optimization'],
      icon: '🛒'
    },
    {
      name: 'Online Marketing',
      services: ['SEO', 'Google Ads', 'Social Media', 'Content Marketing', 'Email Marketing', 'Analytics'],
      icon: '📈'
    },
    {
      name: 'Graphic Design',
      services: ['Logo Design', 'Branding', 'Illustration', 'Print Design', 'Packaging', 'UX/UI Design'],
      icon: '🎨'
    }
  ];

  const steps = [
    {
      title: 'Configure your project',
      description: 'Tell us about your needs and budget in our simple form',
      icon: '📋'
    },
    {
      title: 'Receive agency offers',
      description: 'Get tailored quotes from our curated network within hours',
      icon: '📨'
    },
    {
      title: 'Compare & decide',
      description: 'Review offers side by side and choose the best fit',
      icon: '⚖️'
    },
    {
      title: 'Start your project',
      description: 'Begin working with your selected agency',
      icon: '🚀'
    }
  ];

  const benefits = [
    {
      title: 'Transparent',
      description: 'Compare offers side by side with clear pricing',
      icon: '🔍'
    },
    {
      title: 'Easy',
      description: 'Create a request in just 2 minutes',
      icon: '✨'
    },
    {
      title: 'Secure',
      description: 'All agencies are verified and vetted',
      icon: '🛡️'
    },
    {
      title: 'Fair',
      description: 'No hidden fees or commissions',
      icon: '⚖️'
    }
  ];

  const samplePrices = [
    { service: 'Website Creation', priceRange: '$2,000 - $10,000' },
    { service: 'E-Commerce Shop', priceRange: '$5,000 - $25,000' },
    { service: 'SEO Package', priceRange: '$500 - $5,000/mo' },
    { service: 'Logo Design', priceRange: '$300 - $2,000' }
  ];

  const partnerLogos = [
    'Agency 1', 'Agency 2', 'Agency 3', 'Agency 4', 'Agency 5', 'Agency 6'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-20">
        <div className="container mx-auto px-4 flex flex-col items-center text-center">
          <h1 
            className="text-4xl md:text-5xl font-bold mb-6"
            data-aos="fade-up"
          >
            Compare agency services – fast, transparent, and free
          </h1>
          <p 
            className="text-xl mb-8 max-w-2xl opacity-90"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Find the right agency for your project – in just a few minutes
          </p>
          <button 
            className="bg-white text-blue-700 font-bold py-3 px-8 rounded-full text-lg hover:bg-blue-50 transition-colors shadow-lg"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Start Your Request Now
          </button>
          
          {/* Simple Configurator Start */}
          <div 
            className="mt-12 bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl text-gray-800"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Tell us about your project</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">Budget</label>
                <select className="w-full p-2 border border-gray-300 rounded-md bg-white">
                  <option>Under $2,000</option>
                  <option>$2,000 - $5,000</option>
                  <option>$5,000 - $10,000</option>
                  <option>$10,000+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">Category</label>
                <select className="w-full p-2 border border-gray-300 rounded-md bg-white">
                  <option>Website</option>
                  <option>E-Commerce</option>
                  <option>Online Marketing</option>
                  <option>Graphic Design</option>
                </select>
              </div>
              <div className="flex items-end">
                <button className="w-full bg-blue-700 text-white py-2 rounded-md hover:bg-blue-800 transition-colors">
                  Continue
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16 text-gray-800" data-aos="fade-up">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div 
                key={index}
                className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="text-4xl mb-4">{step.icon}</div>
                <div className="w-12 h-12 bg-blue-100 text-blue-700 font-bold rounded-full flex items-center justify-center mx-auto mb-4">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16 text-gray-800" data-aos="fade-up">Service Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceCategories.map((category, index) => (
              <div 
                key={index}
                className={`p-6 rounded-lg cursor-pointer transition-all border ${
                  selectedCategory === category.name 
                    ? 'bg-blue-700 text-white shadow-lg transform -translate-y-1 border-blue-700' 
                    : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-md'
                }`}
                onClick={() => setSelectedCategory(category.name)}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="text-3xl mb-3">{category.icon}</div>
                <h3 className="text-xl font-semibold mb-4">{category.name}</h3>
                <ul className="space-y-2">
                  {category.services.map((service, i) => (
                    <li key={i} className="flex items-center text-sm">
                      <span className="mr-2">•</span>
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why WebCheck24? */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16 text-gray-800" data-aos="fade-up">Why WebCheck24?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div 
              className="bg-gray-50 p-6 rounded-lg border border-gray-200"
              data-aos="fade-up"
            >
              <div className="text-yellow-400 text-2xl mb-2">★★★★★</div>
              <p className="text-gray-600 italic mb-4">"Saved me hours of research and got me better offers than I could find on my own."</p>
              <p className="font-semibold text-gray-800">- Sarah M., E-Commerce Store Owner</p>
            </div>
            <div 
              className="bg-gray-50 p-6 rounded-lg border border-gray-200"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="text-yellow-400 text-2xl mb-2">★★★★★</div>
              <p className="text-gray-600 italic mb-4">"The transparency in pricing helped me budget accurately for our new website."</p>
              <p className="font-semibold text-gray-800">- Michael T., Startup Founder</p>
            </div>
            <div 
              className="bg-gray-50 p-6 rounded-lg border border-gray-200"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="text-yellow-400 text-2xl mb-2">★★★★★</div>
              <p className="text-gray-600 italic mb-4">"Received three qualified offers within 24 hours. Incredibly efficient!"</p>
              <p className="font-semibold text-gray-800">- Jennifer K., Marketing Director</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Prices */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16 text-gray-800" data-aos="fade-up">Sample Pricing</h2>
          <div className="max-w-2xl mx-auto" data-aos="fade-up">
            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
              <div className="bg-blue-700 text-white p-4">
                <h3 className="text-xl font-semibold">What do agency services cost?</h3>
              </div>
              <div className="p-4">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 text-gray-800 font-semibold">Service</th>
                      <th className="text-right py-2 text-gray-800 font-semibold">Price Range</th>
                    </tr>
                  </thead>
                  <tbody>
                    {samplePrices.map((item, index) => (
                      <tr key={index} className="border-b border-gray-200 last:border-b-0">
                        <td className="py-3 text-gray-700">{item.service}</td>
                        <td className="text-right py-3 font-semibold text-blue-700">{item.priceRange}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-gray-100 p-4 text-center">
                <p className="text-gray-600 text-sm">Prices vary based on project requirements - compare offers to find the best value</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners & Trust Signals */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16 text-gray-800" data-aos="fade-up">Our Partner Agencies</h2>
          <div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center mb-16"
            data-aos="fade-up"
          >
            {partnerLogos.map((logo, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200 h-24 w-24 flex items-center justify-center">
                {logo}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div 
              className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center"
              data-aos="fade-up"
            >
              <div className="text-3xl mb-4">🇪🇺</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Made in Europe</h3>
              <p className="text-gray-600">All agencies based in EU countries</p>
            </div>
            <div 
              className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="text-3xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">GDPR Compliant</h3>
              <p className="text-gray-600">Your data is always protected</p>
            </div>
            <div 
              className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="text-3xl mb-4">🛡️</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Secure Data Handling</h3>
              <p className="text-gray-600">Encrypted connections and secure servers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold mb-6"
            data-aos="fade-up"
          >
            Start your request now – get tailored offers within hours
          </h2>
          <button 
            className="bg-white text-blue-700 font-bold py-3 px-8 rounded-full text-lg hover:bg-blue-50 transition-colors shadow-lg"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Start Your Request Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">WebCheck</h3>
              <p className="text-gray-300">Compare agency services – fast, transparent, and free</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-gray-100">Categories</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Website</li>
                <li>E-Commerce</li>
                <li>Online Marketing</li>
                <li>Graphic Design</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-gray-100">Company</h4>
              <ul className="space-y-2 text-gray-300">
                <li>About Us</li>
                <li>Contact</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>FAQ</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-gray-100">Newsletter</h4>
              <p className="text-gray-300 mb-4">Stay updated with the latest agency trends</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-gray-700 text-white px-4 py-2 rounded-l-md w-full border border-gray-600"
                />
                <button className="bg-blue-600 px-4 py-2 rounded-r-md hover:bg-blue-700 transition-colors">Subscribe</button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>© {new Date().getFullYear()} WebCheck. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default WebCheckLanding;