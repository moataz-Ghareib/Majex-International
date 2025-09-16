import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Globe, Award, Target, CheckCircle, ArrowRight, Building2, MapPin } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { number: '15+', label: 'Years of Experience' },
    { number: '2M+', label: 'Cartons Shipped' },
    { number: '700+', label: 'Happy Clients' },
    { number: '99%', label: 'Success Rate' },
  ];

  const values = [
    {
      icon: CheckCircle,
      title: 'Reliability',
      description: 'Consistent, dependable service you can count on for every shipment.',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Extensive network connecting China and Saudi Arabia seamlessly.',
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description: 'Your success is our priority, with personalized solutions for every client.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Continuous improvement and innovation in logistics services.',
    },
  ];

  const team = [
    {
      name: 'Ahmed Al-Mahmoud',
      position: 'CEO & Founder',
      description: 'Visionary leader with 20+ years in international logistics',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Sarah Chen',
      position: 'Operations Director - China',
      description: 'Expert in China-Saudi trade corridors and supply chain management',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Mohammed Al-Rashid',
      position: 'Customs Director - Saudi Arabia',
      description: 'ZATCA compliance specialist with deep regulatory knowledge',
      image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  const milestones = [
    {
      year: '2009',
      title: 'Company Founded',
      description: 'MAJEX International established with a vision to connect China and Saudi Arabia',
    },
    {
      year: '2012',
      title: 'Guangzhou Office',
      description: 'Opened our first warehouse and office in Guangzhou, China',
    },
    {
      year: '2015',
      title: '100,000 Cartons',
      description: 'Reached milestone of 100,000 cartons shipped successfully',
    },
    {
      year: '2018',
      title: 'Digital Platform',
      description: 'Launched digital tracking and customer portal for enhanced service',
    },
    {
      year: '2020',
      title: '500+ Clients',
      description: 'Expanded client base to over 500 e-commerce businesses',
    },
    {
      year: '2024',
      title: '2M+ Cartons',
      description: 'Achieved 2 million+ cartons shipped with 700+ satisfied clients',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">About MAJEX International</h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto leading-relaxed mb-8">
              For over 15 years, we've been the trusted bridge connecting Chinese suppliers 
              with Saudi Arabian businesses, delivering excellence in every shipment.
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold mb-2">{stat.number}</div>
                  <div className="text-red-200">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  MAJEX International was born from a simple yet powerful vision: to create the most 
                  reliable and efficient logistics bridge between China and Saudi Arabia. Founded in 2009 
                  by industry veterans who recognized the growing trade potential between these two nations.
                </p>
                <p>
                  What started as a small freight forwarding operation has evolved into a comprehensive 
                  logistics powerhouse, handling everything from sea freight and air cargo to customs 
                  clearance and product sourcing. Our growth reflects the trust our clients place in us.
                </p>
                <p>
                  Today, we're proud to serve over 700 businesses, from small e-commerce startups to 
                  large enterprises, all benefiting from our deep expertise in China-Saudi trade corridors 
                  and our commitment to innovation in logistics technology.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4481942/pexels-photo-4481942.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="MAJEX warehouse operations"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-lg font-semibold">State-of-the-art facilities</p>
                <p className="text-sm opacity-90">Guangzhou & Riyadh operations</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <Target className="h-12 w-12 text-red-600 mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide exceptional logistics solutions that empower businesses to thrive in 
                international trade. We bridge distances, cultures, and markets with reliability, 
                transparency, and innovation, making global commerce accessible and profitable for all our clients.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <Globe className="h-12 w-12 text-red-600 mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the leading logistics partner connecting China and Saudi Arabia, recognized for 
                our smart solutions, exceptional service, and contribution to the growth of international 
                trade. We envision a future where distance is no barrier to business success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="bg-red-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:bg-red-100 transition-colors duration-300">
                  <value.icon className="h-10 w-10 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Leadership Team</h2>
            <p className="text-xl text-gray-600">
              Experienced professionals driving our success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-red-600 font-medium mb-3">{member.position}</p>
                  <p className="text-gray-600">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">
              Key milestones in our 15+ year history
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-red-200" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}>
                  <div className={`w-5/12 ${
                    index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'
                  }`}>
                    <div className="bg-white rounded-lg p-6 shadow-lg">
                      <div className="text-2xl font-bold text-red-600 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-red-600 rounded-full border-4 border-white shadow-lg" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Locations</h2>
            <p className="text-xl text-gray-600">
              Strategic presence in key trade hubs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <Building2 className="h-8 w-8 text-red-600 mr-3" />
                <h3 className="text-2xl font-semibold text-gray-900">Riyadh, Saudi Arabia</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-red-600 mr-3 mt-1" />
                  <div>
                    <p className="font-medium text-gray-900">Headquarters & Saudi Operations</p>
                    <p className="text-gray-600">King Fahd Road, Olaya District</p>
                    <p className="text-gray-600">Riyadh 12213, Saudi Arabia</p>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-gray-600">
                    Our main headquarters managing all Saudi Arabia operations, customs clearance, 
                    and client relationships across the Kingdom.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <Building2 className="h-8 w-8 text-red-600 mr-3" />
                <h3 className="text-2xl font-semibold text-gray-900">Guangzhou, China</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-red-600 mr-3 mt-1" />
                  <div>
                    <p className="font-medium text-gray-900">China Operations & Warehouse</p>
                    <p className="text-gray-600">Tianhe District, Guangzhou</p>
                    <p className="text-gray-600">Guangdong 510000, China</p>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-gray-600">
                    Strategic warehouse facility and operations center managing supplier relationships, 
                    cargo consolidation, and quality control services.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Work with Us?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join 700+ businesses who trust MAJEX with their China-Saudi Arabia logistics needs. 
            Experience the difference that 15+ years of expertise makes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/quote"
              className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 inline-flex items-center justify-center"
            >
              Get Free Quote <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/services"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors duration-300"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;