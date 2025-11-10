import React from "react";
import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import imageSrc from "../assets/Robot.png";
import { useState, useEffect } from "react";
import CompanyMap from "./CompanyMap";

const About = () => {
  const contactDetails = [
    {
      icon: <FaMapMarkerAlt className="text-cyan-400 text-lg" />,
      title: "Full Address",
      desc: "123 Innovation Drive, Tech Valley\nSan Francisco, CA 94105",
      link: "https://www.google.com/maps?q=123+Innovation+Drive,+San+Francisco,+CA+94105",
    },
    {
      icon: <FaWhatsapp className="text-green-400 text-lg" />,
      title: "WhatsApp",
      desc: "+1 555 123 4567",
      link: "https://wa.me/15551234567",
    },
    {
      icon: <FaEnvelope className="text-yellow-400 text-lg" />,
      title: "Email Address",
      desc: "hello@ai-company.com\nsupport@ai-company.com",
      link: "mailto:hello@ai-company.com",
    },
    {
      icon: <FaPhoneAlt className="text-blue-400 text-lg" />,
      title: "Office Number",
      desc: "(555) 123-4567\nToll-Free: 1-800-123-4567",
      link: "tel:15551234567",
    },
  ];

  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    if (showChat) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [showChat]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#03111c] via-[#052031] to-[#0a2542] text-white px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent tracking-tight">
            About Our Company
          </h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            We are at the forefront of AI innovation, dedicated to providing exceptional service
            and cutting-edge solutions that empower businesses and individuals to achieve more
            through automation, intelligence, and seamless digital experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/20 shadow-xl shadow-cyan-500/10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-cyan-400 tracking-wide">
                  Contact Information
                </h2>
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {contactDetails.map((item, index) => (
                  <div
                    key={index}
                    className="group bg-[#052031]/60 border border-cyan-500/10 hover:border-cyan-400/40 
                               rounded-2xl p-4 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,255,0.25)]"
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      {item.icon}
                      <h3 className="font-semibold text-white text-base">{item.title}</h3>
                    </div>

                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-300 text-sm leading-relaxed whitespace-pre-line hover:text-cyan-400 transition-colors duration-200 flex items-center gap-2"
                      >
                        {item.desc}
                      </a>
                    ) : (
                      <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">
                        {item.desc}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="relative">
                {/* ✅ Button */}
                <button
                  onClick={() => setShowChat(true)}
                  className="relative mt-8 w-full flex items-center justify-between p-4 rounded-2xl 
             bg-gradient-to-r from-cyan-500/30 to-blue-500/30 border border-cyan-400/50 
             backdrop-blur-md text-white transition-all duration-300
             cursor-pointer hover:from-cyan-500/50 hover:to-blue-500/50"
                >
                  {/* Glowing pulse dot */}
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 bg-green-400 rounded-full animate-ping opacity-80"></div>
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 bg-green-500 rounded-full"></div>

                  {/* Left Section */}
                  <div className="flex items-center gap-3 pl-6">
                    {/* <div className="p-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 shadow-[0_0_10px_rgba(0,255,255,0.4)] group-hover:scale-110 transition-transform">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="white"
        className="w-5 h-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 20h9M12 4h9M4 12h16M4 6h16M4 18h16"
        />
      </svg>
    </div> */}

                    <div className="text-left">
                      <span className="block font-semibold text-cyan-300 text-sm md:text-base">
                        AI Support • 24/7 Active
                      </span>
                      <span className="text-xs text-gray-300 hidden sm:block">
                        Get instant help anytime
                      </span>
                    </div>
                  </div>

                  {/* Right Arrow */}
                  <div className="text-cyan-300 group-hover:text-white transition-all duration-300 pr-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>

              </div>
            </div>

            <div className="relative w-full h-80 rounded-2xl overflow-hidden border border-cyan-500/30 shadow-lg">
              <CompanyMap />
            </div>

            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/20 shadow-2xl shadow-cyan-500/10">
              <div className="flex items-center mb-8">
                <div className="w-2 h-8 bg-cyan-400 rounded-full mr-4"></div>
                <h2 className="text-3xl font-bold text-cyan-400">Get In Touch</h2>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-cyan-300">Full Name</label>
                    <input
                      type="text"
                      placeholder="Enter your name"
                      className="w-full p-4 rounded-2xl bg-white/10 border border-cyan-500/30 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-cyan-300">Email Address</label>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full p-4 rounded-2xl bg-white/10 border border-cyan-500/30 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-cyan-300">Department</label>
                  <select className="w-full p-4 rounded-2xl bg-white/10 border border-cyan-500/30 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300">
                    <option value="" className="bg-[#052031]">Select Department</option>
                    <option value="sales" className="bg-[#052031]">Sales & Business</option>
                    <option value="support" className="bg-[#052031]">Technical Support</option>
                    <option value="partnership" className="bg-[#052031]">Partnership</option>
                    <option value="careers" className="bg-[#052031]">Careers</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-cyan-300">Your Message</label>
                  <textarea
                    placeholder="Tell us about your project or inquiry..."
                    rows="5"
                    className="w-full p-4 rounded-2xl bg-white/10 border border-cyan-500/30 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 resize-none transition-all duration-300"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full p-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-2xl hover:from-cyan-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-cyan-500/25"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* --- Right Section --- */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/20 shadow-2xl shadow-cyan-500/10 text-center">
              <h3 className="text-2xl font-bold text-cyan-400 mb-2">Meet Our AI Assistant</h3>
              <p className="text-gray-300 text-sm mb-6">
                Powered by advanced machine learning algorithms
              </p>
              <img
                src={imageSrc}
                alt="AI Robot"
                className="w-64 mx-auto drop-shadow-[0_0_30px_rgba(0,255,255,0.4)] animate-float"
              />
              <div className="mt-6 p-4 bg-cyan-500/10 rounded-2xl border border-cyan-400/30">
                <p className="text-cyan-300 font-semibold">Always Learning • Always Improving</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

      {showChat && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="relative webkit bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 w-full max-w-md max-h-[85vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="absolute inset-0 bg-green-400 rounded-full animate-ping"></div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-cyan-400">AI Assistant</h3>
                  <p className="text-xs text-gray-400">Online • Ready to help</p>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setShowChat(false)}
                className="cursor-pointer p-2 hover:bg-white/10 rounded-xl transition-all duration-200 group"
              >
                <div className="w-6 h-6 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-4 h-0.5 bg-gray-400 group-hover:bg-white rotate-45 rounded-full"></div>
                    <div className="w-4 h-0.5 bg-gray-400 group-hover:bg-white -rotate-45 rounded-full absolute"></div>
                  </div>
                </div>
              </button>
            </div>

            {/* Chat Messages */}
            <div className="no-scrollbar space-y-4 mb-4 max-h-96 overflow-y-auto pr-2">
              {/* Welcome Message */}
              <div className="flex justify-start">
                <div className="flex space-x-3 max-w-xs">
                  <div className="w-8 h-8 p-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-xs font-bold">
                    AI
                  </div>
                  <div className="bg-gray-700/50 rounded-2xl rounded-tl-none p-4">
                    <p className="text-white text-sm">
                      Hello! I'm your AI assistant. I can help you with information about our services, pricing, support, and more. How can I assist you today?
                    </p>
                    <span className="text-xs text-gray-400 mt-2 block">Just now</span>
                  </div>
                </div>
              </div>

              {/* User Message */}
              <div className="flex justify-end">
                <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl rounded-tr-none p-4 max-w-xs">
                  <p className="text-white text-sm">Tell me about your services</p>
                  <span className="text-xs text-cyan-100 mt-2 block">Just now</span>
                </div>
              </div>

              {/* Quick Suggestions */}
              <div className="flex justify-start">
                <div className="flex space-x-3 max-w-xs">
                  <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-xs font-bold">
                    AI
                  </div>
                  <div className="bg-gray-700/50 rounded-2xl rounded-tl-none p-4">
                    <p className="text-white text-sm mb-3">Here are some things I can help with:</p>
                    <div className="space-y-2">
                      {["Pricing plans", "Feature details", "Technical support", "Schedule demo"].map((suggestion, index) => (
                        <button
                          key={index}
                          className="block w-full text-left p-2 text-xs bg-gray-600/50 rounded-lg hover:bg-gray-600 transition-colors duration-200 text-cyan-300 hover:text-cyan-200"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Typing Indicator */}
            <div className="flex items-center space-x-2 mb-4 text-gray-400">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
              <span className="text-xs">AI is thinking...</span>
            </div>

            {/* Input Area */}
            <div className="relative mt-4">
              <input
                type="text"
                placeholder="Type your message here..."
                className="w-full p-4 pr-12 rounded-2xl bg-gray-700/50 border border-gray-600 placeholder-gray-400 
                     focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 
                     transition-all duration-300 text-white"
              />
              <button
                className="absolute cursor-pointer right-2 top-1/2 -translate-y-1/2 p-2 rounded-xl 
                     bg-gradient-to-r from-cyan-500 to-blue-500 text-white 
                     hover:from-cyan-600 hover:to-blue-600 transform hover:scale-110
                     transition-all duration-300 shadow-lg shadow-cyan-500/25"
              >
                <svg className="w-5 h-5  transform rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
      <style jsx>{`
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  -ms-overflow-style: none;  
  scrollbar-width: none;
}
      `}</style>
    </div>
  );
};

export default About;