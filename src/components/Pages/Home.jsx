import React, { useEffect, useState } from 'react'
import "./Home.css"
import axios from 'axios';
import Footer from '../Footer';
import { useNavigate } from 'react-router-dom';
import Signup from './Signup';

function Home() {
    //  Signup navigatio 
        const navigate = useNavigate();
        const gotosignup =()=>{
          navigate("/signup")
        }

    // offerproduct   fething
    const [offerproduct , setOfferproduct]=useState([{}]);
    useEffect(()=>{
        axios
        .get("https://luxemode-backend-346f.onrender.com/Offer_product").then((res)=>{
            setOfferproduct(res.data);
        })
        .catch((error)=>{
            console.error("Error fetcing data (Offer_product):",error);
        });
    },[]);

    // categories product banner fething
     const [categories , setCategories]=useState([{}]);
    useEffect(()=>{
        axios
        .get("https://luxemode-backend-346f.onrender.com/categories").then((res)=>{
            setCategories(res.data);
        })
        .catch((error)=>{
            console.error("Error fetcing data (categories):",error);
        });
    },[]);
  return (
  <>
  {/* banner  */}
  <div className='flex w-full min-h-screen pb-[5%] pt-37.5 px-[10%] bg-linear-to-br from-white via-slate-50 to-slate-200 gap-20 flex-wrap'>
        <div className="left_banner flex-1 min-w-62.5 flex flex-col self-center overflow-hidden">
            <p className='py-1.75 px-2 bg-[#dedfe3] rounded-2xl w-40 text-center'>Limited Time Offer</p>
            <h4 className='text-[55px] overflow-hidden font-semibold leading-15'>Summer Collection <br /> 50% OFF</h4>
            <p className=''>Discover the latest trends in fashion. Elevate your style <br />with our premium collection of clothing and accessories.</p>
            <div className="flex gap-5">
                <button className='py-2 px-5 rounded-xl mt-3.75 bg-[black] border  text-[white] hover:bg-[#ffffff00] hover:text-[black] cursor-pointer text-[12px] duration-300' onClick={gotosignup}>Shop Now</button>
                <button className='py-2 px-5 rounded-xl mt-3.75 bg-[#a19b9b00] border text-[#000000] hover:bg-[#000000] hover:text-[white] cursor-pointer text-[12px] duration-300' onClick={gotosignup}>Explore Collection</button>
            </div>
        </div>
        <div className='right_banner flex-1 min-w-62.5 rounded-2xl'></div>
    </div>



    {/* Offer section (below banner section/div ) */}
    <section className='flex flex-col justify-center py-15 px-[10%] gap-15'>
        {/* text part (headding etc) */}
        <div className="flex flex-col justify-center items-center gap-6">
            <h2 className='text-4xl font-semibold'>Today's Best Deals</h2>
            <p className='text-[#686565]'>Don't miss out on these incredible offers. Limited time only!</p>
        </div>
        {/* Offer product grid  */}
       <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6 py-5">

  {offerproduct.map((off_prducts) => (

    <div
      key={off_prducts.id}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg transition duration-300 hover:shadow-2xl hover:-translate-y-2"
    >

      {/* Image Section */}
      <div className="relative overflow-hidden">

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-300 z-10"></div>

        {/* Image */}
        <img
          src={off_prducts.image}
          alt={off_prducts.name}
          className="w-full h-64 object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Wishlist Icon */}
        <div className="absolute top-3 right-3 bg-white rounded-full w-10 p-2 shadow-md cursor-pointer  group-hover:opacity-100 opacity-0 transition duration-300 flex items-center justify-center">
          <i className="bi bi-heart-fill"></i>
        </div>

        {/* Discount Badge */}
        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-3 py-1 rounded-full z-20">
          {off_prducts.discount}
        </span>

        {/* Add To Cart Button */}
        <button
          className="absolute bottom-5 left-1/2 -translate-x-1/2
                        cursor-pointer
                     bg-black text-white px-6 py-2 rounded-xl text-sm
                     opacity-0 translate-y-5
                     transition duration-300 z-20
                     group-hover:opacity-100 group-hover:translate-y-0"
                     onClick={gotosignup}
        >
          Add to Cart
        </button>

      </div>

      {/* Content Section */}
      <div className="p-5 space-y-3">

        {/* Product Name */}
        <h6 className="font-semibold text-gray-800 line-clamp-2">
          {off_prducts.name}
        </h6>

        {/* Price Section */}
        <div className="flex items-center gap-3">
          <h5 className="font-bold text-lg text-black">
            ${off_prducts.offer_price}
          </h5>
          <p className="line-through text-gray-400 text-sm">
            ${off_prducts.price}
          </p>
        </div>

      </div>

    </div>

  ))}

</div>
    </section>



    {/* shop by caegory section */}
        <section className='flex flex-col justify-center py-15 px-[10%] gap-15 bg-linear-to-br from-white via-slate-50 to-slate-200' id='category'>
            {/* text part (headding etc) */}
        <div className="flex flex-col justify-center items-center gap-6">
            <h2 className='text-4xl font-semibold'>Shop by Category</h2>
            <p className='text-[#686565]'>Explore our diverse collection tailored to your style</p>
        </div>

         {/* categories grid  */}
       <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6 py-5">
        {categories.map((category_data)=>(
            <div
  key={category_data.id}
  className="group relative bg-white rounded-2xl overflow-hidden shadow-lg transition duration-300 hover:shadow-2xl hover:-translate-y-2"
>
  {/* Image Wrapper */}
  <div className="relative overflow-hidden cursor-pointer">

    {/* Image */}
    <img
      src={category_data.image}
      alt={category_data.name}
      className="w-full h-64 object-cover transition duration-500 group-hover:scale-110"
    />

    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition duration-300"></div>

    {/* Content Overlay */}
    <div className="absolute inset-0 flex flex-col justify-end p-6 text-white z-10">

      <h4 className="text-2xl font-semibold translate-y-4 group-hover:translate-y-0 transition duration-300">
        {category_data.name}
      </h4>

      <p className="text-sm opacity-80 mb-3 translate-y-4 group-hover:translate-y-0 transition duration-300 delay-75">
        {category_data.items} Items
      </p>

      <button className="flex items-center gap-2 text-sm font-medium translate-y-4 group-hover:translate-y-0 transition duration-300 delay-150 cursor-pointer"
      onClick={gotosignup}>
        Shop Now
        <i className="bi bi-arrow-right transition-transform duration-300 group-hover:translate-x-1"></i>
      </button>

    </div>
  </div>
</div>
        ))}
       </div>
       {/* features section  */}
       <section className="py-[1%]">
  <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-8">

    {/* Card 1 */}
    <div className="bg-white rounded-2xl p-10 text-center shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2">
      <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-gray-200 text-2xl">
        <i className="bi bi-headphones"></i>
      </div>
      <h3 className="text-lg font-semibold mb-2">24/7 Customer Support</h3>
      <p className="text-gray-500 text-sm">
        We're here to help you anytime, anywhere
      </p>
    </div>

    {/* Card 2 */}
    <div className="bg-white rounded-2xl p-10 text-center shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2">
      <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-gray-200 text-2xl">
        <i className="bi bi-truck"></i>
      </div>
      <h3 className="text-lg font-semibold mb-2">Fast Delivery</h3>
      <p className="text-gray-500 text-sm">
        Free shipping on orders over $50
      </p>
    </div>

    {/* Card 3 */}
    <div className="bg-white rounded-2xl p-10 text-center shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2">
      <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-gray-200 text-2xl">
        <i className="bi bi-arrow-repeat"></i>
      </div>
      <h3 className="text-lg font-semibold mb-2">Easy Returns</h3>
      <p className="text-gray-500 text-sm">
        30-day hassle-free return policy
      </p>
    </div>

    {/* Card 4 */}
    <div className="bg-white rounded-2xl p-10 text-center shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2">
      <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-gray-200 text-2xl">
        <i className="bi bi-shield-check"></i>
      </div>
      <h3 className="text-lg font-semibold mb-2">Secure Payment</h3>
      <p className="text-gray-500 text-sm">
        Your payment information is safe
      </p>
    </div>

  </div>
</section>
       
        </section>
        <Footer/>
  </>
    
  )
}

export default Home