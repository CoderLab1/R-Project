import React, { useEffect, useState } from "react";

const CompanyMap = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const darkMode = window.matchMedia("(prefers-color-scheme: dark)");
    setTheme(darkMode.matches ? "dark" : "light");
    darkMode.addEventListener("change", (e) => {
      setTheme(e.matches ? "dark" : "light");
    });
  }, []);

  const companyAddress =
    "Main+Bus+Stand,+NH-8,+Power+Supply+Colony,+Manesar,+Gurugram,+Haryana,+122050";
  const companyLocation =
    "https://www.google.com/maps/place/Main+Bus+Stand,+NH-8,+Power+Supply+Colony,+Manesar,+Gurugram,+Haryana,+122050";
  const companyLat = 28.3541;
  const companyLng = 76.9399;

  const handleMapClick = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLat = position.coords.latitude;
          const userLng = position.coords.longitude;

          window.open(
            `https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${companyAddress}&travelmode=driving`,
            "_blank"
          );
        },
        () => {
          window.open(companyLocation, "_blank");
        }
      );
    } else {
      window.open(companyLocation, "_blank");
    }
  };

  return (
    <div
      className="relative w-full h-80 rounded-2xl overflow-hidden border border-cyan-500/30 shadow-lg cursor-pointer group"
      onClick={handleMapClick}
    >
      {theme === "dark" ? (
        <iframe
          title="Company Location Dark"
          src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.476731143242!2d${companyLng}!3d${companyLat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d3e7a4b7fa6ed%3A0x98a7f4a99902ac8!2sMain%20Bus%20Stand%2C%20NH-8%2C%20Power%20Supply%20Colony%2C%20Manesar%2C%20Gurugram%2C%20Haryana%20122050!5e1!3m2!1sen!2sin!4v1692300000000!5m2!1sen!2sin`}
          width="100%"
          height="100%"
          loading="lazy"
          allowFullScreen
          className="border-none filter brightness-[0.8] contrast-[1.15]"
        ></iframe>
      ) : (
        <iframe
          title="Company Location Light"
          src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.476731143242!2d${companyLng}!3d${companyLat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d3e7a4b7fa6ed%3A0x98a7f4a99902ac8!2sMain%20Bus%20Stand%2C%20NH-8%2C%20Power%20Supply%20Colony%2C%20Manesar%2C%20Gurugram%2C%20Haryana%20122050!5e0!3m2!1sen!2sin!4v1692300000000!5m2!1sen!2sin`}
          width="100%"
          height="100%"
          loading="lazy"
          allowFullScreen
          className="border-none"
        ></iframe>
      )}

      <div className="absolute inset-0 flex items-end justify-between p-3 bg-gradient-to-t from-black/40 via-transparent to-transparent">
        <p className="text-sm text-white/90 bg-black/40 px-3 py-1 rounded-xl backdrop-blur-sm">
          Click to get directions 🚗
        </p>
        <span className="text-xs text-cyan-300 opacity-80 group-hover:opacity-100 transition-all duration-300">
          Opens Google Maps ↗️
        </span>
      </div>
    </div>
  );
};

export default CompanyMap;
