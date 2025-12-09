import React, { useEffect, useRef } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPhoneAlt } from "react-icons/fa";
import gsap from "gsap";

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    // Footer fade-in animation
    gsap.from(footerRef.current, {
      y: 50,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out"
    });
  }, []);

  return (
    <footer ref={footerRef} className="w-full bg-blue-800 text-white pt-16 pb-8">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
        
        {/* About Section */}
        <div>
          <h2 className="text-xl font-bold text-orange-500 mb-4">GVS Garage</h2>
          <p className="text-white-800">
            Providing reliable car service, maintenance, and cashless insurance support
            in your city.
          </p>
        </div>

        {/* Contact Section */}
        <div>
          <h2 className="text-xl font-bold text-orange-500 mb-4">Contact Us</h2>
          <p className="flex items-center gap-2 text-white-800">
            <FaPhoneAlt /> +91 9125683582
          </p>
          <p className="text-white-800  mt-2">Email: info@gvsgarage.com</p>
          <p className="text-white-800 mt-2">Address:Gomti Nagar Lucknow AND Barpur Mau Uttar Pradesh</p>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-xl font-bold text-orange-500 mb-4">Follow Us</h2>
          <div className="flex items-center gap-4 text-white-800">
            {["facebook", "instagram"].map((icon, i) => {
              let IconComponent;
              if(icon === "facebook") IconComponent = FaFacebookF;
              else if(icon === "instagram") IconComponent = FaInstagram;
          

              return (
                <a
                  key={i}
                  href="#"
                  className="hover:text-orange-500 transition-transform transform hover:scale-125"
                >
                  <IconComponent />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="text-center mt-8 text-gray-300 text-sm">
        © {new Date().getFullYear()} GVS Garage. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
