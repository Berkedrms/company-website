import React, { useState } from 'react';
import { Building2, Users, Award, Handshake, History, Menu, X, ChevronRight, Calendar, ArrowRight, TrendingUp, Globe, Shield, Zap, Target } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const companies = [
    {
      name: "TechVision Solutions",
      industry: "Technology",
      description: "Leading software development and digital transformation services",
      founded: "2018",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      name: "GreenEnergy Corp",
      industry: "Renewable Energy",
      description: "Sustainable energy solutions and solar panel manufacturing",
      founded: "2020",
      image: "https://images.pexels.com/photos/9800029/pexels-photo-9800029.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      name: "FinanceHub",
      industry: "Financial Services",
      description: "Digital banking and investment management platform",
      founded: "2019",
      image: "https://images.pexels.com/photos/534216/pexels-photo-534216.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ];

  const productions = [
    {
      title: "Digital Transformation Initiative",
      year: "2024",
      description: "Revolutionary enterprise software suite serving 500+ companies",
      value: "$50M",
      image: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      title: "Sustainable Infrastructure Project",
      year: "2023",
      description: "Large-scale solar farm development across 5 states",
      value: "$120M",
      image: "https://images.pexels.com/photos/2800832/pexels-photo-2800832.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ];

  const sponsors = [
    { name: "Global Bank", logo: "https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=200" },
    { name: "Innovation Fund", logo: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200" },
    { name: "Tech Ventures", logo: "https://images.pexels.com/photos/3184302/pexels-photo-3184302.jpeg?auto=compress&cs=tinysrgb&w=200" },
    { name: "Capital Partners", logo: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=200" }
  ];

  const partners = [
    { name: "Microsoft", type: "Technology Partner" },
    { name: "Amazon AWS", type: "Cloud Partner" },
    { name: "Goldman Sachs", type: "Financial Partner" },
    { name: "McKinsey & Co", type: "Strategy Partner" }
  ];

  const team = [
    {
      name: "Alexander Rodriguez",
      position: "Chief Executive Officer",
      bio: "20+ years of experience in corporate strategy and business development",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Sarah Chen",
      position: "Chief Operating Officer",
      bio: "Expert in operational excellence and business transformation",
      image: "https://images.pexels.com/photos/3727464/pexels-photo-3727464.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Michael Thompson",
      position: "Chief Financial Officer",
      bio: "Former investment banker with expertise in M&A and corporate finance",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Emma Wilson",
      position: "Chief Technology Officer",
      bio: "Technology visionary with 15+ years in enterprise software development",
      image: "https://images.pexels.com/photos/3727463/pexels-photo-3727463.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  const history = [
    { year: "2015", event: "Company founded with initial investment of $10M", milestone: "Foundation" },
    { year: "2017", event: "First major acquisition - TechVision Solutions", milestone: "Growth" },
    { year: "2019", event: "Expanded into financial services with FinanceHub", milestone: "Diversification" },
    { year: "2021", event: "Achieved $1B in total portfolio value", milestone: "Success" },
    { year: "2023", event: "Launched sustainability initiative across all companies", milestone: "Innovation" },
    { year: "2024", event: "Strategic partnerships with Fortune 500 companies", milestone: "Expansion" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-5">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg blur opacity-75"></div>
                <div className="relative bg-gradient-to-r from-blue-700 to-blue-900 p-2 rounded-lg">
                  <Building2 className="h-8 w-8 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Apex Holdings</h1>
                <p className="text-xs text-gray-500 font-medium tracking-wide">INVESTMENT MANAGEMENT</p>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-1">
              <a href="#about" className="px-4 py-2 text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg font-medium transition-all duration-200">About</a>
              <a href="#companies" className="px-4 py-2 text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg font-medium transition-all duration-200">Companies</a>
              <a href="#productions" className="px-4 py-2 text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg font-medium transition-all duration-200">Productions</a>
              <a href="#team" className="px-4 py-2 text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg font-medium transition-all duration-200">Team</a>
              <a href="#history" className="px-4 py-2 text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg font-medium transition-all duration-200">History</a>
            </nav>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-700 transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile menu */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-200">
              <div className="py-4 space-y-4">
                <a href="#about" className="block text-gray-700 hover:text-blue-700 font-medium">About</a>
                <a href="#companies" className="block text-gray-700 hover:text-blue-700 font-medium">Companies</a>
                <a href="#productions" className="block text-gray-700 hover:text-blue-700 font-medium">Productions</a>
                <a href="#team" className="block text-gray-700 hover:text-blue-700 font-medium">Team</a>
                <a href="#history" className="block text-gray-700 hover:text-blue-700 font-medium">History</a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-blue-100 mb-6">
                <TrendingUp className="h-4 w-4 mr-2" />
                Trusted by Fortune 500 Companies
              </div>
              <h2 className="text-6xl font-bold mb-8 leading-tight">
                Building Tomorrow's
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent"> Industry Leaders</span>
              </h2>
              <p className="text-xl text-blue-100 mb-10 leading-relaxed max-w-2xl">
                A diversified holding company managing a portfolio of innovative enterprises across technology, 
                finance, and sustainable energy sectors. We create value through strategic investments and 
                operational excellence.
              </p>
              <div className="flex flex-wrap gap-4 mb-12">
                <button className="group bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center">
                  Our Portfolio
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="border-2 border-white/30 text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-xl font-semibold transition-all duration-300 backdrop-blur-sm">
                  Learn More
                </button>
              </div>
              
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">$1.2B+</div>
                  <div className="text-sm text-blue-200">Assets Under Management</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">15+</div>
                  <div className="text-sm text-blue-200">Portfolio Companies</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">9</div>
                  <div className="text-sm text-blue-200">Years of Excellence</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl blur-2xl opacity-20 transform rotate-6"></div>
                <img 
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Modern Business" 
                  className="relative rounded-2xl shadow-2xl w-full h-96 object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-gradient-to-r from-white to-gray-50 text-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-100">
                <div className="flex items-center mb-2">
                  <Globe className="h-6 w-6 text-blue-700 mr-2" />
                  <span className="text-sm font-medium text-gray-600">Global Reach</span>
                </div>
                <div className="text-3xl font-bold text-gray-900">25+</div>
                <div className="text-sm font-medium text-gray-600">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
              <Shield className="h-4 w-4 mr-2" />
              Established 2015
            </div>
            <h3 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">About Apex Holdings</h3>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Founded in 2015, Apex Holdings has evolved into a premier investment and management company, 
              specializing in identifying, acquiring, and nurturing high-potential businesses across diverse industries.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="group bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-blue-200 hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <Award className="h-8 w-8 text-blue-700" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Operational Excellence</h4>
              <p className="text-gray-600 leading-relaxed">
                We maintain the highest standards of operational excellence and corporate governance across all our portfolio companies.
              </p>
            </div>

            <div className="group bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-yellow-200 hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <Zap className="h-8 w-8 text-yellow-600" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Digital Innovation</h4>
              <p className="text-gray-600 leading-relaxed">
                We foster innovation and digital transformation, helping our companies stay ahead of industry trends and technological advances.
              </p>
            </div>

            <div className="group bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-green-200 hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <Handshake className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Strategic Partnership</h4>
              <p className="text-gray-600 leading-relaxed">
                We believe in collaborative growth, working closely with management teams to unlock potential and drive sustainable success.
              </p>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-3xl p-12 text-white text-center">
            <Target className="h-16 w-16 text-yellow-400 mx-auto mb-6" />
            <h4 className="text-3xl font-bold mb-4">Our Mission</h4>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              To create lasting value through strategic investments, operational improvements, and sustainable growth initiatives 
              that benefit all stakeholders while contributing to economic development and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section id="companies" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
              <Building2 className="h-4 w-4 mr-2" />
              Portfolio Overview
            </div>
            <h3 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">Our Portfolio Companies</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A diverse collection of industry-leading companies across multiple sectors
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {companies.map((company, index) => (
              <div key={index} className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-blue-200 hover:-translate-y-2">
                <div className="relative">
                  <img src={company.image} alt={company.name} className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-900 px-4 py-2 rounded-full text-sm font-semibold">
                    Est. {company.founded}
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="text-2xl font-bold text-gray-900 mb-3">{company.name}</h4>
                  <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold mb-4">{company.industry}</div>
                  <p className="text-gray-600 mb-6 leading-relaxed">{company.description}</p>
                  <button className="group/btn text-blue-700 font-semibold hover:text-blue-900 transition-colors flex items-center">
                    Learn More <ChevronRight className="h-4 w-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Productions Section */}
      <section id="productions" className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-6">
              <TrendingUp className="h-4 w-4 mr-2" />
              Key Achievements
            </div>
            <h3 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">Major Productions</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Significant projects and initiatives that define our impact in the market
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {productions.map((production, index) => (
              <div key={index} className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-purple-200 hover:-translate-y-2">
                <div className="relative">
                  <img src={production.image} alt={production.title} className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-3xl font-bold">{production.value}</div>
                    <div className="text-sm opacity-90">Project Value</div>
                  </div>
                </div>
                <div className="p-10">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-2xl font-bold text-gray-900 flex-1 mr-4">{production.title}</h4>
                    <span className="bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold">
                      {production.year}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-8 leading-relaxed">{production.description}</p>
                  <div className="flex justify-end">
                    <button className="group/btn bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center">
                      View Details
                      <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-6">
              <Award className="h-4 w-4 mr-2" />
              Trusted Partners
            </div>
            <h3 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">Our Sponsors</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted by leading financial institutions and investment partners
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {sponsors.map((sponsor, index) => (
              <div key={index} className="group bg-white p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-indigo-200 hover:-translate-y-1 flex flex-col items-center">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <img src={sponsor.logo} alt={sponsor.name} className="relative w-20 h-20 object-cover rounded-xl grayscale group-hover:grayscale-0 transition-all duration-300" />
                </div>
                <div className="text-gray-700 font-semibold text-center group-hover:text-gray-900 transition-colors">{sponsor.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-6">
              <Handshake className="h-4 w-4 mr-2" />
              Global Network
            </div>
            <h3 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">Strategic Partners</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Collaborating with industry leaders to drive innovation and growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <div key={index} className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-emerald-200 hover:-translate-y-1 text-center">
                <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-700 transition-colors">{partner.name}</h4>
                <p className="text-emerald-600 font-medium bg-emerald-50 px-3 py-1 rounded-full text-sm">{partner.type}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-rose-100 text-rose-700 rounded-full text-sm font-medium mb-6">
              <Users className="h-4 w-4 mr-2" />
              Executive Leadership
            </div>
            <h3 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">Leadership Team</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experienced leaders driving strategic vision and operational excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-rose-200 hover:-translate-y-2">
                <div className="relative">
                  <img src={member.image} alt={member.name} className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h4>
                  <div className="inline-block bg-rose-100 text-rose-700 px-3 py-1 rounded-full text-sm font-semibold mb-4">{member.position}</div>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Section */}
      <section id="history" className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-6">
              <History className="h-4 w-4 mr-2" />
              Company Timeline
            </div>
            <h3 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">Our Journey</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A decade of strategic growth, innovation, and market leadership
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-blue-200 via-blue-300 to-blue-200 h-full hidden lg:block"></div>
            
            <div className="space-y-12">
              {history.map((item, index) => (
                <div key={index} className={`flex flex-col lg:flex-row items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className="lg:w-1/2 px-6 mb-6 lg:mb-0">
                    <div className="group bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-amber-200 hover:-translate-y-1">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mr-4">
                          <Calendar className="h-6 w-6 text-blue-700" />
                        </div>
                        <span className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent">{item.year}</span>
                        <span className="ml-auto bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold">
                          {item.milestone}
                        </span>
                      </div>
                      <p className="text-gray-700 leading-relaxed text-lg">{item.event}</p>
                    </div>
                  </div>
                  
                  <div className="lg:w-1/2 px-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-700 to-blue-900 rounded-2xl flex items-center justify-center mx-auto lg:mx-0 shadow-lg">
                      <History className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-lg blur opacity-75"></div>
                  <div className="relative bg-gradient-to-r from-yellow-500 to-orange-500 p-2 rounded-lg">
                    <Building2 className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div>
                  <h4 className="text-2xl font-bold">Apex Holdings</h4>
                  <p className="text-xs text-gray-400 font-medium tracking-wide">INVESTMENT MANAGEMENT</p>
                </div>
              </div>
              <p className="text-gray-300 mb-8 max-w-md leading-relaxed">
                Building tomorrow's industry leaders through strategic investments, 
                operational excellence, and sustainable growth initiatives.
              </p>
              <div className="text-gray-400 space-y-2">
                <p>1234 Business District</p>
                <p>New York, NY 10001</p>
                <p>Phone: (555) 123-4567</p>
                <p>Email: contact@apexholdings.com</p>
              </div>
            </div>

            <div>
              <h5 className="text-lg font-semibold mb-6 text-yellow-400">Quick Links</h5>
              <div className="space-y-3">
                <a href="#about" className="block text-gray-300 hover:text-yellow-400 transition-colors">About Us</a>
                <a href="#companies" className="block text-gray-300 hover:text-yellow-400 transition-colors">Portfolio</a>
                <a href="#team" className="block text-gray-300 hover:text-yellow-400 transition-colors">Team</a>
                <a href="#history" className="block text-gray-300 hover:text-yellow-400 transition-colors">History</a>
              </div>
            </div>

            <div>
              <h5 className="text-lg font-semibold mb-6 text-yellow-400">Industries</h5>
              <div className="space-y-3">
                <div className="text-gray-300">Technology</div>
                <div className="text-gray-300">Financial Services</div>
                <div className="text-gray-300">Renewable Energy</div>
                <div className="text-gray-300">Healthcare</div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-16 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Apex Holdings. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;