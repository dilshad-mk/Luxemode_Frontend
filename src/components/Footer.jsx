import React from 'react'

function Footer() {
  return (
    <div>
        <footer className="bg-[#0b1c2d] text-gray-300 pt-16 pb-8 px-[10%]">

  {/* Grid Section */}
  <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-12">

    {/* Column 1 */}
    <div>
      <h2 className="text-white text-2xl font-semibold mb-4">
        LUXE<span className="text-gray-400">MODE</span>
      </h2>
      <p className="text-gray-400 leading-7 mb-6">
        Your destination for premium fashion and timeless style.
        Elevate your wardrobe with our curated collections.
      </p>

      <div className="flex gap-4">
        <div className="w-10 h-10 rounded-full bg-[#13273d] flex items-center justify-center hover:bg-[#1f3a5c] transition cursor-pointer">
          <i className="bi bi-facebook"></i>
        </div>
        <div className="w-10 h-10 rounded-full bg-[#13273d] flex items-center justify-center hover:bg-[#1f3a5c] transition cursor-pointer">
          <i className="bi bi-twitter"></i>
        </div>
        <div className="w-10 h-10 rounded-full bg-[#13273d] flex items-center justify-center hover:bg-[#1f3a5c] transition cursor-pointer">
          <i className="bi bi-instagram"></i>
        </div>
      </div>
    </div>

    {/* Column 2 */}
    <div>
      <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
      <ul className="space-y-3">
        <li className="hover:text-white transition cursor-pointer">About Us</li>
        <li className="hover:text-white transition cursor-pointer">Shop All</li>
        <li className="hover:text-white transition cursor-pointer">New Arrivals</li>
        <li className="hover:text-white transition cursor-pointer">Sale</li>
        <li className="hover:text-white transition cursor-pointer">Blog</li>
      </ul>
    </div>

    {/* Column 3 */}
    <div>
      <h3 className="text-white text-lg font-semibold mb-4">Customer Support</h3>
      <ul className="space-y-3">
        <li className="hover:text-white transition cursor-pointer">Contact Us</li>
        <li className="hover:text-white transition cursor-pointer">Shipping Information</li>
        <li className="hover:text-white transition cursor-pointer">Returns & Exchange</li>
        <li className="hover:text-white transition cursor-pointer">FAQs</li>
        <li className="hover:text-white transition cursor-pointer">Size Guide</li>
      </ul>
    </div>

    {/* Column 4 */}
    <div>
      <h3 className="text-white text-lg font-semibold mb-4">Newsletter</h3>
      <p className="text-gray-400 mb-5">
        Subscribe to get special offers, free giveaways, and updates.
      </p>

      <div className="flex items-center bg-[#13273d] rounded-full overflow-hidden">
        <input
          type="email"
          placeholder="Your email"
          className="bg-transparent px-5 py-3 w-full outline-none text-sm placeholder-gray-400"
        />
      <i className="bi bi-envelope mr-5"></i>
      </div>
    </div>

  </div>

  {/* Divider */}
  <div className="border-t border-[#1f3a5c] mt-12 pt-6 text-center text-gray-400 text-sm">
    © 2026 LUXEMODE. All rights reserved.
  </div>

</footer>
    </div>
  )
}

export default Footer