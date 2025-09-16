import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Plane, FileCheck, Users, Star, CheckCircle, TrendingUp, Shield, Clock } from 'lucide-react';

const Home: React.FC = () => {
  const stats = [
    { number: '2M+', label: 'Cartons Shipped', icon: Truck },
    { number: '700+', label: 'E-commerce Clients', icon: Users },
    { number: '15+', label: 'Years Experience', icon: TrendingUp },
    { number: '99%', label: 'Damage-free Delivery', icon: Shield },
  ];

  const testimonials = [
    {
      name: 'Ahmed Al-Rashid',
      company: 'Saudi Electronics Co.',
      text: 'MAJEX has been our trusted logistics partner for over 5 years. Their reliability and competitive pricing make them the best choice for China-Saudi shipping.',
      rating: 5,
    },
    {
      name: 'Fatima Al-Zahra',
      company: 'Riyadh Fashion House',
      text: 'The real-time tracking and customs clearance support saved us countless hours. Professional service from start to finish.',
      rating: 5,
    },
    {
      name: 'Mohammed bin Salman',
      company: 'Gulf Trading LLC',
      text: 'MAJEX helped us scale our business by providing reliable shipping solutions from China. Their team is incredibly knowledgeable.',
      rating: 5,
    },
  ];

  const whyChooseUs = [
    {
      icon: CheckCircle,
      title: 'Real-time Tracking',
      description: 'Monitor your shipments 24/7 with our advanced tracking system',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Dedicated logistics professionals with deep market knowledge',
    },
    {
      icon: Clock,
      title: '15+ Years Experience',
      description: 'Proven track record in China-Saudi Arabia trade corridor',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: '99% damage-free delivery with comprehensive insurance',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-600 via-red-700 to-red-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-20" />
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-10" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Complete Shipping Solutions
              <span className="block text-3xl md:text-5xl mt-2 text-red-200">
                From China to Saudi Arabia
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-red-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Your trusted logistics partner with 15+ years of experience. 
              We deliver reliability, transparency, and competitive pricing for all your shipping needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link
                to="/quote"
                className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Start Shipment
                <ArrowRight className="inline ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/track"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-all duration-300"
              >
                Track Shipment
              </Link>
            </div>

            {/* Contact Info Bar */}
            <div className="bg-black bg-opacity-30 rounded-lg p-4 max-w-md mx-auto">
              <p className="text-red-200 text-sm mb-1">Contact us directly:</p>
              <p className="text-2xl font-bold">📞 920008235</p>
            </div>
          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-red-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
        <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-red-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000" />
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <stat.icon className="h-12 w-12 text-red-600 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose MAJEX */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose MAJEX?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We combine expertise, technology, and dedication to deliver exceptional logistics solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="text-center group">
                <div className="bg-red-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:bg-red-100 transition-colors duration-300">
                  <item.icon className="h-10 w-10 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">
              Comprehensive logistics solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <Truck className="h-12 w-12 text-red-600 mb-6" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Sea Freight</h3>
              <p className="text-gray-600 mb-6">
                Cost-effective ocean shipping with door-to-door delivery and real-time tracking
              </p>
              <Link
                to="/services#sea-freight"
                className="text-red-600 font-semibold hover:text-red-700 flex items-center"
              >
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <Plane className="h-12 w-12 text-red-600 mb-6" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Air Freight</h3>
              <p className="text-gray-600 mb-6">
                Fast delivery in 3-7 days for urgent shipments with competitive pricing
              </p>
              <Link
                to="/services#air-freight"
                className="text-red-600 font-semibold hover:text-red-700 flex items-center"
              >
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <FileCheck className="h-12 w-12 text-red-600 mb-6" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Customs Clearance</h3>
              <p className="text-gray-600 mb-6">
                ZATCA-compliant customs processing with fast clearance and expert support
              </p>
              <Link
                to="/services#customs"
                className="text-red-600 font-semibold hover:text-red-700 flex items-center"
              >
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-300 inline-flex items-center"
            >
              View All Services <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600">
              Trusted by 700+ e-commerce businesses across Saudi Arabia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600 text-sm">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Shipping?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get your free quote today and experience the MAJEX difference. 
            Join hundreds of satisfied clients who trust us with their logistics needs.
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

export default Home;