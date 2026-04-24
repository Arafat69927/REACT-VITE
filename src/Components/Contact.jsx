
import React, { useState } from "react";
import Animation2 from "../assets/the earth.mp4";
import { motion } from "framer-motion";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
 const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Frontend Only Submit
 const handleSubmit = async (e) => {
  e.preventDefault();
setLoading(true);
  const response = await fetch(
    "https://script.google.com/macros/s/AKfycbyX7EnaDNcdQ83lE5cQzk8hZV48r1pmeyQnTFcVy5RwqlbMAdZ6lntDSiiMmYe_Ge4wOg/exec",
    {
      method: "POST",
      body: JSON.stringify(form),
    }
  );

  const data = await response.json();

  if (data.result === "success") {
    setStatus("✅ Message Submitted!");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  }

  setLoading(false);
};

  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden"
    >
      <video
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={Animation2} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/60"></div>

      <motion.form
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md 
        bg-white/10 backdrop-blur-md border border-white/20 
        rounded-2xl p-6 text-white shadow-2xl"
      >
        <h2 className="text-2xl font-bold text-center mb-6">
          Contact Me
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          className="w-full mb-4 p-3 rounded-lg bg-transparent border border-white/30"
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          className="w-full mb-4 p-3 rounded-lg bg-transparent border border-white/30"
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          rows="5"
          className="w-full mb-4 p-3 rounded-lg bg-transparent border border-white/30"
        />

        {status && (
          <p className="text-center text-sm mb-3 text-yellow-300">
            {status}
          </p>
        )}

        <button
  type="submit"
  disabled={loading}
  className="w-full p-3 rounded-lg font-semibold bg-blue-600 cursor-pointer hover:bg-blue-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
>
  {loading ? "Sending..." : "Send Message"}
</button>
      </motion.form>
    </section>
  );
};

export default Contact;