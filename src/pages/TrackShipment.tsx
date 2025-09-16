import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Package, Truck, Plane, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const TrackShipment: React.FC = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Sample tracking data - in real app, this would come from API
  const sampleTrackingData = {
    'MJX123456789': {
      trackingNumber: 'MJX123456789',
      status: 'In Transit',
      service: 'Sea Freight',
      origin: 'Guangzhou, China',
      destination: 'Riyadh, Saudi Arabia',
      estimatedDelivery: '2024-01-15',
      currentLocation: 'Jeddah Port, Saudi Arabia',
      timeline: [
        {
          status: 'Order Received',
          location: 'Guangzhou, China',
          date: '2023-12-20',
          time: '09:00',
          completed: true,
          description: 'Shipment details received and processed'
        },
        {
          status: 'Collected',
          location: 'Guangzhou, China',
          date: '2023-12-21',
          time: '14:30',
          completed: true,
          description: 'Cargo collected from supplier'
        },
        {
          status: 'Departed Origin',
          location: 'Guangzhou Port, China',
          date: '2023-12-25',
          time: '18:00',
          completed: true,
          description: 'Container loaded and departed from origin port'
        },
        {
          status: 'In Transit',
          location: 'Jeddah Port, Saudi Arabia',
          date: '2024-01-10',
          time: '08:00',
          completed: true,
          description: 'Arrived at destination port, customs clearance in progress'
        },
        {
          status: 'Customs Clearance',
          location: 'Jeddah, Saudi Arabia',
          date: '2024-01-12',
          time: '10:00',
          completed: false,
          description: 'Processing customs documentation'
        },
        {
          status: 'Out for Delivery',
          location: 'Riyadh, Saudi Arabia',
          date: '2024-01-15',
          time: 'Estimated',
          completed: false,
          description: 'Final delivery to destination address'
        }
      ]
    },
    'MJX987654321': {
      trackingNumber: 'MJX987654321',
      status: 'Delivered',
      service: 'Air Freight',
      origin: 'Guangzhou, China',
      destination: 'Dammam, Saudi Arabia',
      estimatedDelivery: '2024-01-08',
      currentLocation: 'Delivered',
      timeline: [
        {
          status: 'Order Received',
          location: 'Guangzhou, China',
          date: '2024-01-05',
          time: '10:00',
          completed: true,
          description: 'Express shipment processed'
        },
        {
          status: 'Departed Origin',
          location: 'Guangzhou Airport, China',
          date: '2024-01-06',
          time: '02:30',
          completed: true,
          description: 'Air cargo departed'
        },
        {
          status: 'Arrived Destination',
          location: 'King Fahd Airport, Dammam',
          date: '2024-01-07',
          time: '14:20',
          completed: true,
          description: 'Customs cleared'
        },
        {
          status: 'Delivered',
          location: 'Dammam, Saudi Arabia',
          date: '2024-01-08',
          time: '11:45',
          completed: true,
          description: 'Successfully delivered to recipient'
        }
      ]
    }
  };

  const handleTrackShipment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const result = sampleTrackingData[trackingNumber as keyof typeof sampleTrackingData];
      setTrackingResult(result || null);
      setIsLoading(false);
    }, 1500);
  };

  const getStatusIcon = (status: string, completed: boolean) => {
    if (completed) {
      return <CheckCircle className="h-6 w-6 text-green-500" />;
    } else if (status === 'In Transit') {
      return <Truck className="h-6 w-6 text-blue-500" />;
    } else {
      return <Clock className="h-6 w-6 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'text-green-600 bg-green-100';
      case 'In Transit':
        return 'text-blue-600 bg-blue-100';
      case 'Processing':
        return 'text-yellow-600 bg-yellow-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Track Your Shipment</h1>
          <p className="text-xl text-red-100 max-w-2xl mx-auto leading-relaxed">
            Get real-time updates on your shipment status and location. 
            Enter your tracking number below to see detailed information.
          </p>
        </div>
      </section>

      {/* Tracking Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-xl p-8">
            <form onSubmit={handleTrackShipment} className="mb-8">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-grow">
                  <label htmlFor="tracking" className="block text-sm font-medium text-gray-700 mb-2">
                    Enter Tracking Number
                  </label>
                  <input
                    type="text"
                    id="tracking"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="e.g., MJX123456789"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-lg"
                    required
                  />
                </div>
                <div className="md:self-end">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full md:w-auto bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-300 flex items-center justify-center disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                        Tracking...
                      </>
                    ) : (
                      <>
                        <Search className="h-5 w-5 mr-2" />
                        Track Shipment
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>

            {/* Sample Tracking Numbers */}
            <div className="bg-blue-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">Try Sample Tracking Numbers:</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setTrackingNumber('MJX123456789')}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm hover:bg-blue-200 transition-colors duration-200"
                >
                  MJX123456789 (In Transit)
                </button>
                <button
                  onClick={() => setTrackingNumber('MJX987654321')}
                  className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm hover:bg-green-200 transition-colors duration-200"
                >
                  MJX987654321 (Delivered)
                </button>
              </div>
            </div>

            {/* Tracking Results */}
            {trackingResult && (
              <div className="border-t pt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Shipment Details</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tracking Number:</span>
                        <span className="font-semibold">{trackingResult.trackingNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Service:</span>
                        <span className="font-semibold">{trackingResult.service}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(trackingResult.status)}`}>
                          {trackingResult.status}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Current Location:</span>
                        <span className="font-semibold">{trackingResult.currentLocation}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Estimated Delivery:</span>
                        <span className="font-semibold">{trackingResult.estimatedDelivery}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Route Information</h3>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <MapPin className="h-5 w-5 text-green-500 mr-2" />
                        <div>
                          <div className="font-semibold">Origin</div>
                          <div className="text-gray-600">{trackingResult.origin}</div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-5 w-5 text-red-500 mr-2" />
                        <div>
                          <div className="font-semibold">Destination</div>
                          <div className="text-gray-600">{trackingResult.destination}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Shipment Timeline</h3>
                  <div className="space-y-6">
                    {trackingResult.timeline.map((event: any, index: number) => (
                      <div key={index} className="flex items-start">
                        <div className="flex-shrink-0 mr-4">
                          {getStatusIcon(event.status, event.completed)}
                        </div>
                        <div className={`flex-grow ${!event.completed ? 'opacity-50' : ''}`}>
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                            <div>
                              <h4 className="text-lg font-semibold text-gray-900">{event.status}</h4>
                              <p className="text-gray-600">{event.description}</p>
                              <p className="text-sm text-gray-500 mt-1">{event.location}</p>
                            </div>
                            <div className="text-sm text-gray-500 mt-2 md:mt-0">
                              {event.date} {event.time !== 'Estimated' && `at ${event.time}`}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {trackingNumber && !trackingResult && !isLoading && (
              <div className="border-t pt-8 text-center">
                <AlertCircle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Tracking Number Not Found</h3>
                <p className="text-gray-600 mb-6">
                  We couldn't find any shipment with this tracking number. 
                  Please check the number and try again, or contact our support team.
                </p>
                <Link
                  to="/contact"
                  className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-300 inline-flex items-center"
                >
                  Contact Support
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Need Help with Tracking?</h2>
            <p className="text-xl text-gray-600">
              Our support team is here to assist you 24/7
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Track Multiple Shipments</h3>
              <p className="text-gray-600">
                Use our dashboard to track multiple shipments at once and get consolidated updates.
              </p>
              <Link
                to="/dashboard"
                className="text-red-600 font-semibold hover:text-red-700 mt-2 inline-block"
              >
                Go to Dashboard →
              </Link>
            </div>

            <div className="text-center">
              <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Real-time Updates</h3>
              <p className="text-gray-600">
                Get instant notifications about your shipment status via WhatsApp or email.
              </p>
              <Link
                to="/contact"
                className="text-red-600 font-semibold hover:text-red-700 mt-2 inline-block"
              >
                Setup Notifications →
              </Link>
            </div>

            <div className="text-center">
              <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Location Services</h3>
              <p className="text-gray-600">
                View your shipment's exact location on our interactive map with detailed route information.
              </p>
              <Link
                to="/services"
                className="text-red-600 font-semibold hover:text-red-700 mt-2 inline-block"
              >
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TrackShipment;