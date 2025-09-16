import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Calculator, Truck, Plane, Package, MapPin, Phone, Mail, CheckCircle } from 'lucide-react';

interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  shipmentType: string;
  serviceType: string;
  origin: string;
  destination: string;
  weight: string;
  dimensions: string;
  value: string;
  description: string;
  urgency: string;
}

const RequestQuote: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<QuoteFormData>();

  const onSubmit = async (data: QuoteFormData) => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Quote request:', data);
      setIsSubmitted(true);
      setIsLoading(false);
      reset();
    }, 2000);
  };

  const serviceTypes = [
    { value: 'sea-freight', label: 'Sea Freight', icon: Truck, description: 'Cost-effective for large shipments' },
    { value: 'air-freight', label: 'Air Freight', icon: Plane, description: 'Fast delivery in 3-7 days' },
    { value: 'combined', label: 'Combined Service', icon: Package, description: 'Sea + Air for optimal cost/speed' },
  ];

  const urgencyOptions = [
    { value: 'standard', label: 'Standard (15-25 days)', price: 'Best Price' },
    { value: 'express', label: 'Express (7-14 days)', price: '+20%' },
    { value: 'urgent', label: 'Urgent (3-7 days)', price: '+50%' },
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-xl p-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Quote Request Received!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for your interest in MAJEX services. Our team will review your requirements and 
            send you a detailed quote within 2 hours.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => setIsSubmitted(false)}
              className="w-full bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-300"
            >
              Submit Another Quote
            </button>
            <p className="text-sm text-gray-500">
              Reference ID: MJX-{Date.now().toString().slice(-6)}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Calculator className="h-16 w-16 mx-auto mb-6" />
          <h1 className="text-5xl font-bold mb-6">Request a Quote</h1>
          <p className="text-xl text-red-100 max-w-3xl mx-auto leading-relaxed">
            Get a personalized shipping quote tailored to your specific needs. 
            Our competitive rates and transparent pricing will help you make informed decisions.
          </p>
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-xl overflow-hidden">
            <div className="bg-red-600 text-white p-6">
              <h2 className="text-2xl font-bold mb-2">Get Your Free Quote</h2>
              <p className="text-red-100">Fill out the form below and we'll get back to you within 2 hours</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-8">
              {/* Contact Information */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                  <Phone className="h-6 w-6 text-red-600 mr-2" />
                  Contact Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      {...register('name', { required: 'Name is required' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      {...register('email', { 
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address'
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      placeholder="your.email@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      {...register('phone', { required: 'Phone number is required' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      placeholder="+966 50 123 4567"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      {...register('company')}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      placeholder="Your company name"
                    />
                  </div>
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                  <Package className="h-6 w-6 text-red-600 mr-2" />
                  Service Selection
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {serviceTypes.map((service) => (
                    <label key={service.value} className="relative cursor-pointer">
                      <input
                        type="radio"
                        {...register('serviceType', { required: 'Please select a service type' })}
                        value={service.value}
                        className="sr-only"
                      />
                      <div className="border-2 border-gray-300 rounded-lg p-4 hover:border-red-500 transition-colors duration-200 has-[:checked]:border-red-500 has-[:checked]:bg-red-50">
                        <service.icon className="h-8 w-8 text-red-600 mb-3" />
                        <h4 className="font-semibold text-gray-900 mb-1">{service.label}</h4>
                        <p className="text-sm text-gray-600">{service.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
                {errors.serviceType && (
                  <p className="mt-1 text-sm text-red-600">{errors.serviceType.message}</p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Urgency *
                    </label>
                    <select
                      {...register('urgency', { required: 'Please select urgency' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    >
                      <option value="">Select timing</option>
                      {urgencyOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label} ({option.price})
                        </option>
                      ))}
                    </select>
                    {errors.urgency && (
                      <p className="mt-1 text-sm text-red-600">{errors.urgency.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Shipment Type *
                    </label>
                    <select
                      {...register('shipmentType', { required: 'Please select shipment type' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    >
                      <option value="">Select type</option>
                      <option value="general">General Cargo</option>
                      <option value="electronics">Electronics</option>
                      <option value="textiles">Textiles & Clothing</option>
                      <option value="machinery">Machinery</option>
                      <option value="food">Food Products</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.shipmentType && (
                      <p className="mt-1 text-sm text-red-600">{errors.shipmentType.message}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Shipment Details */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                  <MapPin className="h-6 w-6 text-red-600 mr-2" />
                  Shipment Details
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Origin City (China) *
                    </label>
                    <select
                      {...register('origin', { required: 'Please select origin' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    >
                      <option value="">Select origin</option>
                      <option value="guangzhou">Guangzhou</option>
                      <option value="shenzhen">Shenzhen</option>
                      <option value="shanghai">Shanghai</option>
                      <option value="beijing">Beijing</option>
                      <option value="yiwu">Yiwu</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.origin && (
                      <p className="mt-1 text-sm text-red-600">{errors.origin.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Destination City (Saudi Arabia) *
                    </label>
                    <select
                      {...register('destination', { required: 'Please select destination' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    >
                      <option value="">Select destination</option>
                      <option value="riyadh">Riyadh</option>
                      <option value="jeddah">Jeddah</option>
                      <option value="dammam">Dammam</option>
                      <option value="mecca">Mecca</option>
                      <option value="medina">Medina</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.destination && (
                      <p className="mt-1 text-sm text-red-600">{errors.destination.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Total Weight (kg) *
                    </label>
                    <input
                      type="number"
                      {...register('weight', { required: 'Weight is required' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      placeholder="e.g., 500"
                    />
                    {errors.weight && (
                      <p className="mt-1 text-sm text-red-600">{errors.weight.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Dimensions (L×W×H cm)
                    </label>
                    <input
                      type="text"
                      {...register('dimensions')}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      placeholder="e.g., 100×80×60"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cargo Value (USD)
                    </label>
                    <input
                      type="number"
                      {...register('value')}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      placeholder="e.g., 5000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cargo Description *
                  </label>
                  <textarea
                    {...register('description', { required: 'Description is required' })}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    placeholder="Please describe your cargo in detail (type, quantity, packaging, special requirements, etc.)"
                  />
                  {errors.description && (
                    <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="border-t pt-8">
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-red-600 text-white py-4 px-8 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-300 flex items-center justify-center disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Calculator className="h-5 w-5 mr-2" />
                        Get Free Quote
                      </>
                    )}
                  </button>
                  
                  <a
                    href="https://wa.me/966920008235?text=Hello MAJEX! I would like to get a shipping quote."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm:w-auto bg-green-500 text-white py-4 px-8 rounded-lg font-semibold hover:bg-green-600 transition-colors duration-300 flex items-center justify-center"
                  >
                    <Mail className="h-5 w-5 mr-2" />
                    WhatsApp Quote
                  </a>
                </div>
                
                <p className="text-sm text-gray-500 mt-4 text-center">
                  We typically respond within 2 hours during business hours (9 AM - 6 PM GST)
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Why Choose Us for Quotes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Get a Quote from MAJEX?</h2>
            <p className="text-xl text-gray-600">
              Transparent pricing with no hidden fees
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Calculator className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Competitive Rates</h3>
              <p className="text-gray-600">Best-in-market pricing with volume discounts</p>
            </div>

            <div className="text-center">
              <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">All-Inclusive</h3>
              <p className="text-gray-600">No hidden fees - everything included upfront</p>
            </div>

            <div className="text-center">
              <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Custom Solutions</h3>
              <p className="text-gray-600">Tailored logistics solutions for your needs</p>
            </div>

            <div className="text-center">
              <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Fast Response</h3>
              <p className="text-gray-600">Quote delivered within 2 hours</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RequestQuote;