import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, BookOpen, TrendingUp, Globe } from 'lucide-react';

const Blog: React.FC = () => {
  const featuredPost = {
    id: 1,
    title: 'Complete Guide to Importing from China to Saudi Arabia in 2024',
    excerpt: 'Everything you need to know about importing goods from China to Saudi Arabia, including regulations, costs, and best practices for successful international trade.',
    author: 'Ahmed Al-Mahmoud',
    date: '2024-01-15',
    readTime: '8 min read',
    category: 'Import Guide',
    image: 'https://images.pexels.com/photos/4481942/pexels-photo-4481942.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true,
  };

  const blogPosts = [
    {
      id: 2,
      title: 'Sea Freight vs Air Freight: Which is Right for Your Business?',
      excerpt: 'Compare the pros and cons of sea freight and air freight to make the best shipping decision for your business needs and budget.',
      author: 'Sarah Chen',
      date: '2024-01-10',
      readTime: '5 min read',
      category: 'Shipping Tips',
      image: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 3,
      title: 'Understanding ZATCA Compliance for Saudi Imports',
      excerpt: 'Navigate Saudi Arabia\'s customs regulations and ensure your imports meet all ZATCA requirements for smooth clearance.',
      author: 'Mohammed Al-Rashid',
      date: '2024-01-08',
      readTime: '6 min read',
      category: 'Customs & Regulations',
      image: 'https://images.pexels.com/photos/4481253/pexels-photo-4481253.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 4,
      title: 'Top 10 Products to Import from China in 2024',
      excerpt: 'Discover the most profitable and in-demand products to import from China to Saudi Arabia this year.',
      author: 'Fatima Al-Zahra',
      date: '2024-01-05',
      readTime: '7 min read',
      category: 'Market Insights',
      image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 5,
      title: 'How to Choose Reliable Suppliers in China',
      excerpt: 'Essential tips for finding and vetting trustworthy suppliers in China to ensure quality products and reliable partnerships.',
      author: 'Li Wei',
      date: '2024-01-03',
      readTime: '9 min read',
      category: 'Sourcing',
      image: 'https://images.pexels.com/photos/4481942/pexels-photo-4481942.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 6,
      title: 'Packaging and Labeling Requirements for Saudi Imports',
      excerpt: 'Comprehensive guide to packaging standards and labeling requirements for products entering Saudi Arabia.',
      author: 'Omar Al-Saud',
      date: '2024-01-01',
      readTime: '4 min read',
      category: 'Compliance',
      image: 'https://images.pexels.com/photos/4481253/pexels-photo-4481253.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 7,
      title: 'Cost Optimization Strategies for International Shipping',
      excerpt: 'Learn proven strategies to reduce your shipping costs while maintaining service quality and delivery reliability.',
      author: 'Ahmed Al-Mahmoud',
      date: '2023-12-28',
      readTime: '6 min read',
      category: 'Cost Management',
      image: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  const categories = [
    { name: 'Import Guide', count: 12, icon: BookOpen },
    { name: 'Shipping Tips', count: 8, icon: TrendingUp },
    { name: 'Customs & Regulations', count: 6, icon: Globe },
    { name: 'Market Insights', count: 10, icon: TrendingUp },
    { name: 'Sourcing', count: 5, icon: Globe },
    { name: 'Cost Management', count: 4, icon: BookOpen },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BookOpen className="h-16 w-16 mx-auto mb-6" />
          <h1 className="text-5xl font-bold mb-6">MAJEX Blog</h1>
          <p className="text-xl text-red-100 max-w-3xl mx-auto leading-relaxed">
            Expert insights, industry trends, and practical guides for successful 
            China-Saudi Arabia trade and logistics operations.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Article</h2>
          </div>

          <div className="bg-white rounded-lg shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                </div>
              </div>
              
              <div className="p-8 lg:p-12">
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-semibold mr-4">
                    {featuredPost.category}
                  </span>
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="mr-4">{featuredPost.date}</span>
                  <span>{featuredPost.readTime}</span>
                </div>
                
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                  {featuredPost.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <User className="h-5 w-5 text-gray-400 mr-2" />
                    <span className="text-gray-600">{featuredPost.author}</span>
                  </div>
                  
                  <Link
                    to={`/blog/${featuredPost.id}`}
                    className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-300 inline-flex items-center"
                  >
                    Read Article <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest Articles</h2>
                <p className="text-gray-600">
                  Stay updated with the latest insights and trends in international logistics
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {blogPosts.map((post) => (
                  <article key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    <div className="relative h-48">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-white text-gray-800 px-3 py-1 rounded-full text-xs font-semibold">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center text-sm text-gray-500 mb-3">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span className="mr-4">{post.date}</span>
                        <span>{post.readTime}</span>
                      </div>
                      
                      <h3 className="text-xl font-semibold text-gray-900 mb-3 leading-tight">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <User className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-600">{post.author}</span>
                        </div>
                        
                        <Link
                          to={`/blog/${post.id}`}
                          className="text-red-600 font-semibold hover:text-red-700 transition-colors duration-200 inline-flex items-center"
                        >
                          Read More <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Load More Button */}
              <div className="text-center mt-12">
                <button className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-300">
                  Load More Articles
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-8">
                {/* Categories */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Categories</h3>
                  <div className="space-y-3">
                    {categories.map((category, index) => (
                      <Link
                        key={index}
                        to={`/blog/category/${category.name.toLowerCase().replace(' ', '-')}`}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-white transition-colors duration-200 group"
                      >
                        <div className="flex items-center">
                          <category.icon className="h-5 w-5 text-red-600 mr-3" />
                          <span className="text-gray-700 group-hover:text-red-600">{category.name}</span>
                        </div>
                        <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-semibold">
                          {category.count}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Newsletter Signup */}
                <div className="bg-red-600 text-white rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-4">Stay Updated</h3>
                  <p className="text-red-100 mb-6">
                    Get the latest logistics insights and industry updates delivered to your inbox.
                  </p>
                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-300"
                    />
                    <button className="w-full bg-white text-red-600 px-4 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
                      Subscribe
                    </button>
                  </div>
                </div>

                {/* Popular Posts */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Popular Posts</h3>
                  <div className="space-y-4">
                    {blogPosts.slice(0, 3).map((post) => (
                      <Link
                        key={post.id}
                        to={`/blog/${post.id}`}
                        className="block group"
                      >
                        <h4 className="text-sm font-semibold text-gray-900 group-hover:text-red-600 transition-colors duration-200 mb-1">
                          {post.title}
                        </h4>
                        <p className="text-xs text-gray-500">{post.date}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Import Journey?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Put our expertise to work for your business. Get a free consultation 
            and discover how MAJEX can optimize your China-Saudi Arabia logistics.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/quote"
              className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 inline-flex items-center justify-center"
            >
              Get Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors duration-300"
            >
              Contact Our Experts
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;