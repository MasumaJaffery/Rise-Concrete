import React, { useState } from 'react';
import img from '../assets/cement.png';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const response = await fetch('https://formspree.io/f/manlvgob', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      setStatus('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } else {
      setStatus('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="max-w-full bg-gray-200">
        <div className='mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-2 gap-2'>
      {/* Left side: Image */}
      <div className="flex justify-center items-center">
        <img
          src={img} // Replace with the correct image path
          alt="Contact"
          className="object-cover" // Adjusted image size to be smaller
        />
      </div>

      {/* Right side: Form */}
      <div className="bg-white p-8 rounded-lg shadow-lg border-2 border-gray-100">
        <h2 className="text-3xl font-semibold text-black mb-6">Contact Us</h2>
        <form onSubmit={handleSubmit} method="POST">
          <div className="mb-4">
            <label htmlFor="name" className="block text-black text-sm font-semibold mb-2">Your Name</label> 
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-gray-100 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          {/* Email Field */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-black text-sm font-semibold mb-2">Your Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-gray-100 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          {/* Message Field */}
          <div className="mb-6">
            <label htmlFor="message" className="block text-black text-sm font-semibold mb-2">Your Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-gray-100 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            ></textarea>
          </div>

          {/* Status Message */}
          {status && <p className="text-center text-sm text-yellow-500">{status}</p>}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-yellow-500 text-white py-3 rounded-md hover:bg-black transition-all"
          >
            Send Message
          </button>
        </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
