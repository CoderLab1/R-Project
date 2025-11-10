import React from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import imageSrc from "../assets/Robot.png";

const Register = () => {
  return (
    <div className="min-h-screen w-full gap-30 flex flex-col lg:flex-row items-center justify-center overflow-hidden bg-gradient-to-br from-[#03111c] via-[#052031] to-[#0a2542] px-6 lg:px-20 py-10 lg:py-0">
      
      {/* --- Left Section (Robot + Info) --- */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="hidden lg:flex flex-col justify-center items-center text-center max-w-md space-y-6"
      >
        <img
          src={imageSrc}
          alt="AI Robot"
          className="w-64 drop-shadow-[0_0_40px_rgba(0,255,255,0.4)] animate-float"
        />
        <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent leading-snug">
          Create. Connect. Grow.
        </h2>
        <p className="text-gray-400 text-base leading-relaxed max-w-sm tracking-wide">
          Join our AI-powered real estate network. Register today to explore
          smarter property listings, personalized experiences, and seamless booking.
        </p>
      </motion.div>

      {/* --- Right Section (Signup Card) --- */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full max-w-md bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl 
        border border-cyan-400/30 rounded-3xl shadow-[0_0_40px_rgba(0,255,255,0.15)] 
        p-8 sm:p-5 text-white z-10 flex flex-col justify-center"
      >
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Create Account
          </h1>
          <p className="text-gray-400 mt-3 text-sm">
            Join us and start your journey today
          </p>
        </div>

        {/* Form */}
        <form className="space-y-5">
          {/* Full Name */}
          <div>
            <label className="text-sm font-semibold text-cyan-300">Full Name</label>
            <div className="relative mt-2">
              <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400 text-sm" />
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full p-3 pl-10 rounded-2xl bg-white/10 border border-cyan-500/30 
                placeholder-gray-400 text-white focus:outline-none focus:ring-2 
                focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-semibold text-cyan-300">Email Address</label>
            <div className="relative mt-2">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400 text-sm" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-3 pl-10 rounded-2xl bg-white/10 border border-cyan-500/30 
                placeholder-gray-400 text-white focus:outline-none focus:ring-2 
                focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-semibold text-cyan-300">Password</label>
            <div className="relative mt-2">
              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400 text-sm" />
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full p-3 pl-10 rounded-2xl bg-white/10 border border-cyan-500/30 
                placeholder-gray-400 text-white focus:outline-none focus:ring-2 
                focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-sm font-semibold text-cyan-300">Confirm Password</label>
            <div className="relative mt-2">
              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400 text-sm" />
              <input
                type="password"
                placeholder="Re-enter your password"
                className="w-full p-3 pl-10 rounded-2xl bg-white/10 border border-cyan-500/30 
                placeholder-gray-400 text-white focus:outline-none focus:ring-2 
                focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300"
              />
            </div>
          </div>

          {/* Signup Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            className="w-full cursor-pointer p-3 mt-2 bg-gradient-to-r from-cyan-500 to-blue-500 
            text-white font-bold rounded-2xl hover:from-cyan-600 hover:to-blue-600 
            transform transition-all duration-300 shadow-lg shadow-cyan-500/25"
          >
            Sign Up
          </motion.button>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-grow h-px bg-cyan-500/20"></div>
            <span className="px-3 text-xs text-gray-400 uppercase tracking-widest">or</span>
            <div className="flex-grow h-px bg-cyan-500/20"></div>
          </div>

          {/* Google Signup (UI only) */}
          <button
            type="button"
            className="w-full cursor-pointer flex items-center justify-center gap-3 p-3 rounded-2xl 
            bg-white/10 border border-cyan-400/30 text-cyan-300 hover:bg-white/20 
            transition-all duration-300"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/4/4f/Google_2015_logo.svg"
              alt="Google"
              className="w-5 h-5"
            />
            Continue with Google
          </button>

          {/* Login Link */}
          <p className="text-center text-gray-400 text-sm mt-8">
            Already have an account?{" "}
            <span className="text-cyan-400 font-semibold hover:text-cyan-300 transition-colors cursor-pointer">
              Log In
            </span>
          </p>
        </form>

        {/* Glow Effects */}
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-cyan-500/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl"></div>
      </motion.div>

      {/* Floating Animation */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Register;
