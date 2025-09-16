import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Plane, FileCheck, Warehouse, Search, ArrowRight, CheckCircle, Clock, Shield, Globe } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      id: 'sea-freight',
      icon: Truck,
      title: 'Sea Freight',
      subtitle: 'Cost-effective ocean shipping',
      description: 'Our sea freight service offers the most economical solution for large volume shipments from China to Saudi Arabia. With competitive rates and reliable transit times, we handle everything from documentation to final delivery.',
      features: [
        'Door-to-door delivery service',
        'Real-time shipment tracking',
        'Full container load (FCL) and less than container load (LCL)',
        'Comprehensive cargo insurance',
        'Competitive transit times (15-25 days)',
        'Professional cargo handling',
      ],
      image: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 'air-freight',
      icon: Plane,
      title: 'Air Freight',
      subtitle: 'Fast delivery in 3-7 days',
      description: 'When time is critical, our air freight service delivers your goods quickly and securely. Perfect for urgent shipments, high-value items, and time-sensitive cargo that needs to reach Saudi Arabia fast.',
      features: [
        'Express delivery (3-7 days)',
        'Priority handling for urgent cargo',
        'Temperature-controlled options',
        'Dangerous goods certification',
        'Airport-to-airport and door-to-door service',
        '24/7 customer support',
      ],
      image: 'https://images.pexels.com/photos/62623/wing-plane-flying-airplane-62623.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 'customs',
      icon: FileCheck,
      title: 'Customs Clearance - XAJEX',
      subtitle: 'ZATCA-compliant processing',
      description: 'Our expert customs clearance team ensures smooth and compliant processing of your shipments. We handle all documentation, regulations, and requirements to get your goods cleared quickly through Saudi customs.',
      features: [
        'ZATCA-compliant documentation',
        'Fast customs processing',
        'Duty and tax calculation',
        'Import license assistance',
        'Regulatory compliance expertise',
        'Customs bond and insurance',
      ],
      image: 'https://images.pexels.com/photos/4481253/pexels-photo-4481253.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 'warehousing',
      icon: Warehouse,
      title: 'Warehousing & Delivery',
      subtitle: 'Complete storage solutions',
      description: 'Our state-of-the-art warehousing facilities in Guangzhou and domestic delivery network in Saudi Arabia provide comprehensive storage and distribution solutions for your business needs.',
      features: [
        'Free Guangzhou warehouse storage',
        'Inventory management system',
        'Pick and pack services',
        'Domestic delivery throughout Saudi Arabia',
        'Order consolidation',
        'Quality control inspections',
      ],
      image: 'https://images.pexels.com/photos/4481942/pexels-photo-4481942.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 'sourcing',
      icon: Search,
      title: 'Product Sourcing & QC',
      subtitle: 'End-to-end procurement',
      description: 'Leverage our extensive network of verified suppliers in China. We help you source quality products, conduct thorough quality control, and manage the entire procurement process from selection to shipment.',
      features: [
        'Verified supplier network',
        'Product sourcing and negotiation',
        'Quality control inspections',
        'Factory audits and certification',
        'Sample coordination',
        'Purchase order management',
      ],
      image: 'https://images.pexels.com/photos/4481942/pexels-photo-4481942.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const whyChooseOurServices = [
    {
      icon: CheckCircle,
      title: 'Proven Reliability',
      description: '99% on-time delivery rate with 15+ years of experience',
    },
    {
      icon: Shield,
      title: 'Comprehensive Insurance',
      description: 'Full cargo protection with comprehensive insurance coverage',
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock customer support and real-time tracking',
    },
    {
      icon: Globe,
      title: 'Global Network',
      description: 'Extensive network covering China and Saudi Arabia',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-red-100 max-w-3xl mx-auto leading-relaxed">
            Comprehensive logistics solutions designed to streamline your China-Saudi Arabia trade operations. 
            From shipping to customs clearance, we've got you covered.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div key={service.id} id={service.id} className="scroll-mt-20">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}>
                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <div className="flex items-center mb-6">
                      <div className="bg-red-100 p-3 rounded-lg mr-4">
                        <service.icon className="h-8 w-8 text-red-600" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900">{service.title}</h2>
                        <p className="text-red-600 font-medium">{service.subtitle}</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link
                        to="/quote"
                        className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-300 inline-flex items-center justify-center"
                      >
                        Request Quote <ArrowRight className="ml-2 h-5 w-5" />
                      </Link>
                      <Link
                        to="/contact"
                        className="border-2 border-red-600 text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-red-600 hover:text-white transition-colors duration-300 text-center"
                      >
                        Learn More
                      </Link>
                    </div>
                  </div>

                  {/* Image */}
                  <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                    <div className="relative rounded-lg overflow-hidden shadow-xl">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-96 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose MAJEX Services?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We deliver excellence through every step of your logistics journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseOurServices.map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-red-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <item.icon className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let us handle your logistics needs while you focus on growing your business. 
            Get a free quote today and see why 700+ clients trust MAJEX.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/quote"
              className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 inline-flex items-center justify-center"
            >
              Get Free Quote <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;