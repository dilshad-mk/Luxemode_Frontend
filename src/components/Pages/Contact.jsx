import React from 'react'
import "./Contact.css"
import Footer from '../Footer'
function Contact() {
  return (
   <>
   {/* top (hedding section ) */}
<section class="flex items-center justify-center min-h-100 w-full px-6 py-24 bg-linear-to-br from-white via-slate-50 to-slate-200">
  <div class="max-w-3xl mx-auto text-center">
    
    <h2 class="text-4xl md:text-5xl font-semibold text-slate-900 mb-6 tracking-tight">
      Get In Touch
    </h2>
    
    <p class="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
      Have a question or need assistance? Our team is here to help. Reach out to us and we'll respond as soon as possible.
    </p>

  </div>
</section>

{/* cards section  */}

<section class="w-full max-w-7xl mx-auto px-4 py-12">
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    
    <div class="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300">
      <div class="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mb-5">
        <svg class="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
        </svg>
      </div>
      <h3 class="text-lg font-semibold text-gray-900 mb-3">Visit Us</h3>
      <div class="text-[15px] text-slate-600 space-y-1.5">
        <p>123 Fashion Avenue</p>
        <p>New York, NY 10001</p>
        <p>United States</p>
      </div>
    </div>

    <div class="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300">
      <div class="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mb-5">
        <svg class="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
        </svg>
      </div>
      <h3 class="text-lg font-semibold text-gray-900 mb-3">Call Us</h3>
      <div class="text-[15px] text-slate-600 space-y-1.5">
        <p>+1 (555) 123-4567</p>
        <p>+1 (555) 987-6543</p>
        <p>Mon-Fri 9AM-6PM EST</p>
      </div>
    </div>

    <div class="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300">
      <div class="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mb-5">
        <svg class="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
        </svg>
      </div>
      <h3 class="text-lg font-semibold text-gray-900 mb-3">Email Us</h3>
      <div class="text-[15px] text-slate-600 space-y-1.5">
        <p>support@luxemode.com</p>
        <p>sales@luxemode.com</p>
        <p>info@luxemode.com</p>
      </div>
    </div>

    <div class="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300">
      <div class="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mb-5">
        <svg class="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      </div>
      <h3 class="text-lg font-semibold text-gray-900 mb-3">Business Hours</h3>
      <div class="text-[15px] text-slate-600 space-y-1.5">
        <p>Monday - Friday: 9AM - 8PM</p>
        <p>Saturday: 10AM - 6PM</p>
        <p>Sunday: 11AM - 5PM</p>
      </div>
    </div>

  </div>
</section>

{/* contact section  */}
<section className="min-h-screen bg-gray-100 py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10">

        {/* LEFT SIDE - FORM */}
        <div className="flex-1 bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100">

          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
            Send Us a Message
          </h2>

          <p className="text-gray-500 mb-8 text-[15px]">
            Fill out the form below and our team will get back to you within 24 hours.
          </p>

          <form className="space-y-6">

            <div>
              <label className="block text-sm font-medium mb-2">
                Full Name *
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full bg-gray-100 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Email Address *
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full bg-gray-100 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Subject *
              </label>
              <input
                type="text"
                placeholder="How can we help you?"
                className="w-full bg-gray-100 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Message *
              </label>
              <textarea
                rows="5"
                placeholder="Tell us more about your inquiry..."
                className="w-full bg-gray-100 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-black resize-none"
              ></textarea>
            </div>

            <button className="w-full bg-black text-white py-4 rounded-full font-medium hover:opacity-90 transition duration-300">
              Send Message
            </button>

          </form>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-105 flex flex-col gap-8">

          {/* IMAGE CARD */}
          <div
            className="relative rounded-3xl overflow-hidden h-70 flex items-end p-6 text-white"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=60')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="bg-black/50 absolute inset-0"></div>

            <div className="relative z-10">
              <h3 className="text-2xl font-semibold mb-2">
                We're Here to Help
              </h3>
              <p className="text-sm text-gray-200">
                Our dedicated support team is ready to assist you with any
                questions or concerns.
              </p>
            </div>
          </div>

          {/* BLACK CARD */}
          <div className="bg-black rounded-3xl p-8 text-white shadow-xl">
            <h3 className="text-xl font-semibold mb-3">
              Need Immediate Help?
            </h3>

            <p className="text-gray-300 text-sm mb-6">
              Chat with our support team for instant assistance.
              <br />
              Available Monday to Friday, 9AM – 6PM EST.
            </p>

            <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition">
              Start Chat
            </button>
          </div>

          {/* SOCIAL CARD */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <h3 className="text-xl font-semibold mb-3">
              Connect With Us
            </h3>

            <p className="text-gray-500 text-sm mb-6">
              Follow us on social media for the latest updates, promotions, and fashion inspiration.
            </p>

            <div className="flex gap-4">
              <div className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition cursor-pointer">
                <i class="bi bi-facebook"></i>
              </div>
              <div className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition cursor-pointer">
                <i class="bi bi-instagram"></i>
              </div>
              <div className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition cursor-pointer">
                <i class="bi bi-twitter-x"></i>
              </div>
             
            </div>
          </div>

        </div>
      </div>
    </section>

    {/* questions section */}
        <section className="bg-gray-100 py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
          Frequently Asked Questions
        </h2>

        <p className="text-gray-600 text-lg mb-14">
          Quick answers to common questions. Can't find what you're looking for? Contact us directly.
        </p>

        {/* FAQ Items */}
        <div className="space-y-6 text-left">

          <div className="bg-gray-200 rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              How long does shipping take?
            </h3>
            <p className="text-gray-600 text-base">
              Standard shipping takes 5–7 business days. Express shipping is 2–3 business days.
            </p>
          </div>

          <div className="bg-gray-200 rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              What is your return policy?
            </h3>
            <p className="text-gray-600 text-base">
              We offer a 30-day return policy on all items in original condition with tags attached.
            </p>
          </div>

          <div className="bg-gray-200 rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Do you ship internationally?
            </h3>
            <p className="text-gray-600 text-base">
              Yes! We ship to over 50 countries worldwide. Shipping costs vary by location.
            </p>
          </div>

        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <p className="text-gray-700 text-lg mb-6">
            Still have questions?
          </p>

          <button className="px-8 py-3 border border-gray-400 rounded-full text-gray-900 hover:bg-black hover:text-white transition duration-300">
            Contact Support
          </button>
        </div>

      </div>
    </section>
   
            <Footer/>

       </>
  )
}

export default Contact