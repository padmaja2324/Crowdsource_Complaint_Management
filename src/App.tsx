import React, { useState } from 'react';
import { Moon, Sun, Upload, Camera, MessageSquare, CheckCircle, ArrowRight, MapPin, Clock, Users, Search, Menu, X } from 'lucide-react';

function App() {
  const [isDark, setIsDark] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [complaintId, setComplaintId] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Handle form submission here
    console.log('Report submitted:', { file: selectedFile, description, location });
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Thank you for your civic report! We will analyze and forward it to the relevant ministry.');
    }, 2000);
  };

  const handleComplaintSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Searching for complaint:', complaintId);
    alert(`Searching for complaint ID: ${complaintId}`);
  };

  const themeClasses = isDark 
    ? 'bg-gray-900 text-white' 
    : 'bg-stone-50 text-amber-900';

  const cardClasses = isDark 
    ? 'bg-gray-800 border-gray-700' 
    : 'bg-stone-100 border-stone-200';

  const inputClasses = isDark 
    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
    : 'bg-white border-stone-300 text-amber-900 placeholder-stone-500';

  const primaryColor = '#B08401';
  const secondaryColor = '#D49E8D';
  const accentColor = '#683B2B';

  return (
    <div className={`min-h-screen transition-all duration-500 ease-in-out ${themeClasses}`} style={{
      backgroundImage: isDark 
        ? `radial-gradient(circle at 25% 25%, rgba(176, 132, 1, 0.1) 0%, transparent 50%), 
           radial-gradient(circle at 75% 75%, rgba(212, 158, 141, 0.08) 0%, transparent 50%),
           linear-gradient(135deg, rgba(104, 59, 43, 0.03) 0%, rgba(176, 132, 1, 0.02) 100%)`
        : `radial-gradient(circle at 25% 25%, rgba(176, 132, 1, 0.08) 0%, transparent 50%), 
           radial-gradient(circle at 75% 75%, rgba(212, 158, 141, 0.06) 0%, transparent 50%),
           linear-gradient(135deg, rgba(222, 209, 189, 0.3) 0%, rgba(250, 246, 242, 0.8) 100%)`
    }}>
      {/* Navigation Bar */}
      <nav className={`sticky top-0 z-50 backdrop-blur-md transition-all duration-300 ${isDark ? 'bg-gray-900/90 border-gray-700' : 'bg-stone-50/90 border-stone-200'} border-b`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}>
                <Users className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold transition-colors duration-300 hover:opacity-80" style={{ color: primaryColor }}>CivicSense</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="hover:opacity-75 transition-all duration-200 hover:scale-105">Home</a>
              <a href="#report" className="hover:opacity-75 transition-all duration-200 hover:scale-105">Report Issue</a>
              <a href="#track" className="hover:opacity-75 transition-all duration-200 hover:scale-105">Track Complaint</a>
              <a href="#about" className="hover:opacity-75 transition-all duration-200 hover:scale-105">About</a>
              
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg transition-all duration-300 hover:bg-stone-200 dark:hover:bg-gray-700 hover:scale-110 hover:rotate-12"
              >
                {isDark ? (
                  <Sun className="w-5 h-5" style={{ color: primaryColor }} />
                ) : (
                  <Moon className="w-5 h-5 text-stone-600" />
                )}
              </button>

              {/* Auth Buttons */}
              <div className="flex items-center space-x-3">
                <button className={`px-4 py-2 rounded-lg border transition-all duration-200 hover:scale-105 hover:shadow-md ${isDark ? 'border-gray-600 hover:bg-gray-700' : 'border-stone-300 hover:bg-stone-200'}`}>
                  Sign In
                </button>
                <button 
                  className="px-4 py-2 rounded-lg text-white font-medium transition-all duration-200 hover:opacity-90 hover:scale-105 hover:shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                >
                  Sign Up
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-lg transition-all duration-300 hover:bg-stone-200 dark:hover:bg-gray-700 hover:scale-110"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className={`py-4 border-t ${isDark ? 'border-gray-700' : 'border-stone-200'}`}>
              <div className="flex flex-col space-y-4">
                <a href="#home" className="hover:opacity-75 transition-all duration-200 hover:translate-x-2">Home</a>
                <a href="#report" className="hover:opacity-75 transition-all duration-200 hover:translate-x-2">Report Issue</a>
                <a href="#track" className="hover:opacity-75 transition-all duration-200 hover:translate-x-2">Track Complaint</a>
                <a href="#about" className="hover:opacity-75 transition-all duration-200 hover:translate-x-2">About</a>
                <div className="flex items-center space-x-3 pt-4 border-t border-stone-200 dark:border-gray-700">
                  <button className={`px-4 py-2 rounded-lg border transition-all duration-200 hover:scale-105 ${isDark ? 'border-gray-600 hover:bg-gray-700' : 'border-stone-300 hover:bg-stone-200'}`}>
                    Sign In
                  </button>
                  <button 
                    className="px-4 py-2 rounded-lg text-white font-medium transition-all duration-200 hover:opacity-90 hover:scale-105"
                    style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                  >
                    Sign Up
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-20 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-up">
              Empowering Citizens,
              <span 
                className="text-transparent bg-clip-text animate-gradient"
                style={{ backgroundImage: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
              >
                {' '}Building Better Communities
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-80 leading-relaxed animate-slide-up animation-delay-200">
              Report civic issues through photos and descriptions. We analyze your submissions 
              and ensure they reach the right government authorities for swift action.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up animation-delay-400">
              <button 
                className="text-white px-8 py-4 rounded-lg font-semibold text-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
              >
                Report an Issue
              </button>
              <button 
                className="border-2 px-8 py-4 rounded-lg font-semibold text-lg hover:text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:-translate-y-1"
                style={{ 
                  borderColor: primaryColor, 
                  color: primaryColor,
                  background: 'transparent'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Complaint ID Search Section */}
      <section id="track" className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`${cardClasses} p-8 rounded-xl border shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
            <h2 className="text-2xl font-bold text-center mb-6">Track Your Complaint</h2>
            <form onSubmit={handleComplaintSearch} className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  value={complaintId}
                  onChange={(e) => setComplaintId(e.target.value)}
                  placeholder="Enter your complaint ID (e.g., CIV-2025-001234)"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-all duration-300 focus:scale-[1.02] ${inputClasses}`}
                  style={{ focusRingColor: primaryColor }}
                  required
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3 rounded-lg text-white font-semibold transition-all duration-300 hover:opacity-90 hover:scale-105 hover:shadow-lg flex items-center justify-center space-x-2 group"
                style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
              >
                <Search className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                <span>Track Status</span>
              </button>
            </form>
            <p className="text-sm opacity-60 mt-4 text-center">
              Enter your complaint ID to check the current status and any updates from the relevant ministry.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            How CivicSense Works
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className={`${cardClasses} p-8 rounded-xl border shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 group`}>
              <div 
                className="w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300"
                style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
              >
                <Camera className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">1. Report Issues</h3>
              <p className="opacity-80 leading-relaxed">
                Upload photos of civic issues like potholes, broken streetlights, or illegal dumping along with detailed descriptions and location information.
              </p>
            </div>

            <div className={`${cardClasses} p-8 rounded-xl border shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 group animation-delay-200`}>
              <div 
                className="w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300"
                style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
              >
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">2. AI Analysis</h3>
              <p className="opacity-80 leading-relaxed">
                Our intelligent system analyzes your report, categorizes the issue, and automatically routes it to the appropriate government ministry or department.
              </p>
            </div>

            <div className={`${cardClasses} p-8 rounded-xl border shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 group animation-delay-400`}>
              <div 
                className="w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300"
                style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
              >
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">3. Track Progress</h3>
              <p className="opacity-80 leading-relaxed">
                Receive real-time updates on your report status and see what actions have been taken by the authorities to resolve the issue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section id="report" className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`${cardClasses} p-8 rounded-xl border shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1`}>
            <h2 className="text-3xl font-bold text-center mb-8">Report a Civic Issue</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* File Upload */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Upload Photo Evidence
                </label>
                <div className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 hover:scale-[1.02] hover:shadow-md ${isDark ? 'border-gray-600' : 'border-stone-300'} hover:border-opacity-60`}
                     style={{ '--hover-border-color': primaryColor } as React.CSSProperties}
                     onMouseEnter={(e) => {
                       e.currentTarget.style.borderColor = primaryColor;
                     }}
                     onMouseLeave={(e) => {
                       e.currentTarget.style.borderColor = isDark ? '#4b5563' : '#d6d3d1';
                     }}
                >
                  <Upload className="w-12 h-12 mx-auto mb-4 text-stone-400 animate-bounce" />
                  <p className="mb-4">
                    {selectedFile ? selectedFile.name : 'Click to upload or drag and drop'}
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="text-white px-6 py-2 rounded-lg cursor-pointer transition-all duration-300 hover:opacity-90 hover:scale-105 hover:shadow-lg"
                    style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                  >
                    Choose File
                  </label>
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  <MapPin className="w-4 h-4 inline mr-1 animate-pulse" />
                  Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter the location of the issue"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-all duration-300 focus:scale-[1.02] ${inputClasses}`}
                  style={{ '--focus-ring-color': primaryColor } as React.CSSProperties}
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Issue Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the civic issue in detail. Include any relevant information that would help authorities understand and address the problem."
                  rows={4}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-all duration-300 resize-none focus:scale-[1.02] ${inputClasses}`}
                  style={{ '--focus-ring-color': primaryColor } as React.CSSProperties}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full text-white py-4 rounded-lg font-semibold text-lg transform hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 group ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Report</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className={`${cardClasses} p-8 rounded-xl border shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:scale-105 group`}>
              <div className="text-4xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300" style={{ color: primaryColor }}>2,847</div>
              <div className="text-lg opacity-80">Issues Reported</div>
            </div>
            <div className={`${cardClasses} p-8 rounded-xl border shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:scale-105 group animation-delay-200`}>
              <div className="text-4xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300" style={{ color: primaryColor }}>1,923</div>
              <div className="text-lg opacity-80">Issues Resolved</div>
            </div>
            <div className={`${cardClasses} p-8 rounded-xl border shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:scale-105 group animation-delay-400`}>
              <div className="text-4xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300" style={{ color: primaryColor }}>67%</div>
              <div className="text-lg opacity-80">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t transition-colors duration-300 ${isDark ? 'border-gray-700' : 'border-stone-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4 group">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300"
                style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
              >
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold transition-colors duration-300 group-hover:opacity-80" style={{ color: primaryColor }}>CivicSense</span>
            </div>
            <p className="opacity-60 mb-4">
              Empowering citizens to build better communities through technology and civic engagement.
            </p>
            <p className="text-sm opacity-40">
              © 2025 CivicSense. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slide-up {
          from { 
            opacity: 0; 
            transform: translateY(30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
      `}</style>
    </div>
  );
}

export default App;