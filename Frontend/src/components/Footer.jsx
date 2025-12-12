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
  <p className="text-white-300 mb-2">
    GVS Garage provides reliable car servicing and maintenance, ensuring your vehicle stays safe and smooth.
  </p>
  <p className="text-white-300 mb-2">
    Our expert mechanics offer high-quality repairs, wheel alignment, engine checkups, and denting & painting services etc.
  </p>

</div>


        {/* Contact Section */}
        <div>
          <h2 className="text-xl font-bold text-orange-500 mb-4">Contact Us</h2>
          <p className="flex items-center gap-2 text-white-800">
            <FaPhoneAlt /> +91 9125683582
          </p>
          <p className="text-white-800  mt-2">Email:gvsgarage54@gmail.com</p>
          <p className="text-white-800 mt-2">Address:Gomti Nagar Lucknow AND Barpur Mau Uttar Pradesh</p>
        </div>

        {/* Social Media */}
       <div>
  <h2 className="text-xl font-bold text-orange-500 mb-4">Follow Us</h2>

  <div className="flex items-center gap-4 text-white">
    {[
      {
        name: "facebook",
        icon: FaFacebookF,
        link: "https://www.facebook.com/share/p/1HiUBaGkHG/"
      },
      {
        name: "instagram",
        icon: FaInstagram,
        link: "https://www.instagram.com/gvsgarage?igsh=MWRsNDJwYXpkeWQ1bg=="
      }
    ].map((item, i) => {
      const IconComponent = item.icon;

      return (
        <a
          key={i}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-orange-500 transition-transform transform hover:scale-125 text-2xl"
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
         <p>
          Powered by <span className="font-semibold underline hover:text-orange-500">Cyvanta TechQuantum</span>
        </p>
        <p>Email: <a href="mailto:cyvanta@techquantum.in" className="underline hover:text-orange-500">cyvanta@techquantum.in</a></p>
      </div>
    </footer>
  );
};

export default Footer;
