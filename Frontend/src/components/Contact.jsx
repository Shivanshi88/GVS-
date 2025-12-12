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
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      console.log("Server Response:", result);
      setSuccess(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to send message. Try again!");
    }
  };

  return (
    <div id="contact" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6 sm:px-12 md:px-24 lg:px-40">
        <div className="text-center mb-12">
          <h1 className="text-orange-600 text-2xl font-bold">
            About Us & Contact
          </h1>
          <p className="text-gray-700 mt-2">
            Trusted car service & repair solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-orange-600 mb-4">
              About GVS Garage
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
             🚗 GVS Garage – Trusted Care for Your Vehicle

At GVS Garage, we provide reliable, affordable, and high-quality vehicle repair and maintenance services. From routine servicing to advanced diagnostics and complete repairs, our expert technicians ensure your vehicle stays in perfect condition on every drive.

Your vehicle, our responsibility.
📍 Visit GVS Garage for trusted automotive care.With 8 years of trusted expertise, our garage delivers top-quality car care, expert diagnostics, reliable repairs, and complete maintenance services. We combine skilled technicians with modern tools to keep your vehicle safe, smooth, and road-ready.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Our trained mechanics ensure your car stays safe, smooth, and
              reliable on every journey.
            </p>
          </div>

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
