import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaKey } from "react-icons/fa";
import imageSrc from "../assets/Robot.png";

const Login = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (phone.length !== 10) {
      alert("Phone number must be exactly 10 digits!");
      return;
    }

    console.log("Sending OTP to:", phone);
    setOtpSent(true);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp.length !== 6) {
      alert("Please enter a valid 6-digit OTP!");
      return;
    }

    console.log("Verifying OTP:", otp);
  };

  return (
    <div className="min-h-screen w-full gap-24 flex flex-col lg:flex-row items-center justify-center overflow-hidden bg-gradient-to-br from-[#03111c] via-[#052031] to-[#0a2542] px-6 lg:px-20">

      {/* Left Section */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="hidden lg:flex flex-col justify-center items-center text-center max-w-md space-y-6"
      >
        <img
          src={imageSrc}
          alt="AI Robot"
          className="w-56 drop-shadow-[0_0_40px_rgba(0,255,255,0.4)] animate-float"
        />
        <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent leading-snug">
          Smarter. Faster. Safer.
        </h2>
        <p className="text-gray-400 text-base leading-relaxed max-w-sm tracking-wide">
          Step into the future of AI-powered real estate management. Discover
          intelligent tools for bookings, recommendations, and property insights — 
          all powered by advanced artificial intelligence.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full max-w-md bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl 
        border border-cyan-400/30 rounded-3xl shadow-[0_0_40px_rgba(0,255,255,0.15)] 
        p-8 sm:p-6 text-white z-10 flex flex-col justify-center"
      >
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Welcome Back 👋
          </h1>
          <p className="text-gray-400 mt-3 text-sm">
            Login securely with your phone number
          </p>
        </div>

        <form className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-cyan-300">
              Phone Number
            </label>
            <div className="relative mt-2">
              <FaPhoneAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400 text-sm" />
              <input
                type="text"
                inputMode="numeric"
                maxLength={10}
                value={phone}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) setPhone(value);
                }}
                placeholder="Enter your phone number"
                className="w-full p-4 pl-10 rounded-2xl bg-white/10 border border-cyan-500/30 
                placeholder-gray-400 text-white focus:outline-none focus:ring-2 
                focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300"
              />
            </div>
          </div>

          {!otpSent && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSendOtp}
              className="w-full cursor-pointer p-4 mt-3 bg-gradient-to-r from-cyan-500 to-blue-500 
              text-white font-bold rounded-2xl hover:from-cyan-600 hover:to-blue-600 
              transform transition-all duration-300 shadow-lg shadow-cyan-500/25"
            >
              Send OTP
            </motion.button>
          )}

          {otpSent && (
            <>
              <div>
                <label className="text-sm font-semibold text-cyan-300">
                  Enter OTP
                </label>
                <div className="relative mt-2">
                  <FaKey className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400 text-sm" />
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (/^\d*$/.test(value)) setOtp(value);
                    }}
                    placeholder="Enter 6-digit OTP"
                    className="w-full p-4 pl-10 rounded-2xl bg-white/10 border border-cyan-500/30 
                    placeholder-gray-400 text-white focus:outline-none focus:ring-2 
                    focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300"
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleVerifyOtp}
                className="w-full cursor-pointer p-4 mt-3 bg-gradient-to-r from-cyan-500 to-blue-500 
                text-white font-bold rounded-2xl hover:from-cyan-600 hover:to-blue-600 
                transform transition-all duration-300 shadow-lg shadow-cyan-500/25"
              >
                Verify OTP
              </motion.button>
            </>
          )}

          <div className="flex items-center my-6">
            <div className="flex-grow h-px bg-cyan-500/20"></div>
            <span className="px-3 text-xs text-gray-400 uppercase tracking-widest">
              or
            </span>
            <div className="flex-grow h-px bg-cyan-500/20"></div>
          </div>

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

          <p className="text-center text-gray-400 text-sm mt-8">
            Don’t have an account?{" "}
            <span className="text-cyan-400 font-semibold hover:text-cyan-300 transition-colors cursor-pointer">
              Sign Up
            </span>
          </p>
        </form>

        <div className="absolute -top-10 -right-10 w-48 h-48 bg-cyan-500/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl"></div>
      </motion.div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Login;
