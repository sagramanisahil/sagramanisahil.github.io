"use client";

import { isValidEmail } from '@/utils/check-email';
import { useState } from 'react';
import { TbMailForward } from "react-icons/tb";
import { toast } from 'react-toastify';

function ContactForm() {
  const [input, setInput] = useState({
    name: '',
    email: '',
    message: '',
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState({
    email: false,
    required: false,
  });

  const checkRequired = () => {
    if (input.email && input.message && input.name) {
      setError((prev) => ({ ...prev, required: false }));
    }
  };

  const handleSendMail = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!input.email || !input.message || !input.name) {
      setError((prev) => ({ ...prev, required: true }));
      return;
    } else if (error.email) {
      toast.error("Please provide a valid email.");
      return;
    }

    setIsLoading(true);
    setError((prev) => ({ ...prev, required: false }));

    // Do not make any chages here!
    const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Essential for Google Script redirection
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(input),
      });

      toast.success('Your message has been sent successfully!');
      setInput({ name: '', email: '', message: '' });
    } catch (err) {
      console.error("Submission Error:", err);
      toast.error("Failed to send. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="">
      <p className="font-medium mb-5 text-[#1ec8ff] text-xl uppercase">Contact with me</p>
      <div className="max-w-3xl text-white rounded-lg border border-[#464c6a] p-3 lg:p-5">
        <form onSubmit={handleSendMail} className="mt-6 flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-base">Your Name:</label>
            <input
              className="bg-[#10172d] w-full border rounded-md border-[#353a52] focus:border-[#16f2b3] outline-0 px-3 py-2"
              type="text"
              required
              onChange={(e) => setInput({ ...input, name: e.target.value })}
              onBlur={checkRequired}
              value={input.name}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-base">Your Email:</label>
            <input
              className="bg-[#10172d] w-full border rounded-md border-[#353a52] focus:border-[#16f2b3] outline-0 px-3 py-2"
              type="email"
              required
              value={input.email}
              onChange={(e) => setInput({ ...input, email: e.target.value })}
              onBlur={() => {
                checkRequired();
                setError((prev) => ({ ...prev, email: !isValidEmail(input.email) }));
              }}
            />
            {error.email && <p className="text-sm text-red-400">Please provide a valid email!</p>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-base">Your Message:</label>
            <textarea
              className="bg-[#10172d] w-full border rounded-md border-[#353a52] focus:border-[#16f2b3] outline-0 px-3 py-2"
              required
              name="message"
              onChange={(e) => setInput({ ...input, message: e.target.value })}
              onBlur={checkRequired}
              rows="4"
              value={input.message}
            />
          </div>

          <div className="flex flex-col items-center gap-2">
            {error.required && <p className="text-sm text-red-400">All fields are required!</p>}
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center gap-1 rounded-full bg-gradient-to-r from-[#1eb6ff] to-blue-600 px-12 py-3 text-white transition-all disabled:opacity-50"
            >
              <span>{isLoading ? 'Sending...' : 'Send Message'}</span>
              {!isLoading && <TbMailForward size={18} />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;