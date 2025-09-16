import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Truck, Plane, FileCheck, Warehouse, Search } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const services = [
    { name: 'Sea Freight', path: '/services#sea-freight', icon: Truck },
    { name: 'Air Freight', path: '/services#air-freight', icon: Plane },
    { name: 'Customs Clearance', path: '/services#customs', icon: FileCheck },
    { name: 'Warehousing & Delivery', path: '/services#warehousing', icon: Warehouse },
    { name: 'Product Sourcing & QC', path: '/services#sourcing', icon: Search },
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-red-600 p-2 rounded-lg group-hover:bg-red-700 transition-colors duration-200">
              <Truck className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">MAJEX</span>
            <span className="text-sm text-gray-600 hidden sm:inline">International</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-gray-700 hover:text-red-600 font-medium transition-colors duration-200 ${
                isActive('/') ? 'text-red-600' : ''
              }`}
            >
              Home
            </Link>
            
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <Link
                to="/services"
                className={`flex items-center text-gray-700 hover:text-red-600 font-medium transition-colors duration-200 ${
                  isActive('/services') ? 'text-red-600' : ''
                }`}
              >
                Our Services
                <ChevronDown className="ml-1 h-4 w-4" />
              </Link>
              
              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border py-2 z-50">
                  {services.map((service) => (
                    <a
                      key={service.name}
                      href={service.path}
                      className="flex items-center px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors duration-200"
                    >
                      <service.icon className="h-5 w-5 mr-3 text-red-600" />
                      {service.name}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/track"
              className={`text-gray-700 hover:text-red-600 font-medium transition-colors duration-200 ${
                isActive('/track') ? 'text-red-600' : ''
              }`}
            >
              Track Shipment
            </Link>
            <Link
              to="/quote"
              className={`text-gray-700 hover:text-red-600 font-medium transition-colors duration-200 ${
                isActive('/quote') ? 'text-red-600' : ''
              }`}
            >
              Request Quote
            </Link>
            <Link
              to="/about"
              className={`text-gray-700 hover:text-red-600 font-medium transition-colors duration-200 ${
                isActive('/about') ? 'text-red-600' : ''
              }`}
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className={`text-gray-700 hover:text-red-600 font-medium transition-colors duration-200 ${
                isActive('/contact') ? 'text-red-600' : ''
              }`}
            >
              Contact
            </Link>
            <Link
              to="/dashboard"
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium"
            >
              Dashboard
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-md text-gray-600 hover:text-red-600 hover:bg-gray-100 transition-colors duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link
                to="/"
                className="text-gray-700 hover:text-red-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/services"
                className="text-gray-700 hover:text-red-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Our Services
              </Link>
              <Link
                to="/track"
                className="text-gray-700 hover:text-red-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Track Shipment
              </Link>
              <Link
                to="/quote"
                className="text-gray-700 hover:text-red-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Request Quote
              </Link>
              <Link
                to="/about"
                className="text-gray-700 hover:text-red-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className="text-gray-700 hover:text-red-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                to="/dashboard"
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;