import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Data:", formData);

    setSuccess(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <div id="contact" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6 sm:px-12 md:px-24 lg:px-40">

        {/* ✅ Page Heading */}
        <div className="text-center mb-12">
          <h1 className="text-orange-600 text-2xl font-bold">
            About Us & Contact
          </h1>
          <p className="text-gray-700 mt-2">
            Trusted car service & repair solutions
          </p>
        </div>

        {/* ✅ About + Contact Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

         {/* ✅ ABOUT US SECTION */}
<div>
  <h2 className="text-3xl font-extrabold text-orange-600 mb-4">
    About GVS Garage
  </h2>

  <p className="text-gray-700 text-lg leading-relaxed mb-4">
    GVS Garage is a trusted car repair and service center providing
    high-quality maintenance, diagnostics, washing, and accident
    repair services. We focus on customer satisfaction, affordability,
    and fast servicing.
  </p>

  <p className="text-gray-700 text-lg leading-relaxed">
    Our trained mechanics ensure your car stays safe, smooth, and
    reliable on every journey.
  </p>
</div>


          {/* ✅ CONTACT FORM (SMALL SIZE) */}
          <div className="bg-white p-6 rounded-xl shadow-lg max-w-md mx-auto w-full">

            {success && (
              <div className="mb-4 text-green-600 font-semibold text-center">
                ✅ Message Sent Successfully!
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border p-2 rounded-md outline-none"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border p-2 rounded-md outline-none"
              />

              <input
                type="number"
                name="phone"
                placeholder="Your Phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full border p-2 rounded-md outline-none"
              />

              <textarea
                name="message"
                rows="4"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full border p-2 rounded-md outline-none"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-orange-600 text-white py-2 rounded-md font-semibold hover:bg-orange-700 transition"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
