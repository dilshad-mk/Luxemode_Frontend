import React from 'react'
import "./About.css"
import Footer from '../Footer'
function About() {
  return (
    <>
      {/* About Section */}
      <div className='w-full min-h-[70vh] flex items-center justify-center bg-linear-to-br from-white via-slate-50 to-slate-200 text-center pt-24 px-4'>
        <div className='flex flex-col gap-3 max-w-3xl'>
          <h1 className='text-4xl md:text-[50px] font-semibold'>
            About LUXEMODE
          </h1>
          <p className='text-[#3c3c3c] text-lg md:text-[20px] font-medium tracking-wide'>
            Redefining fashion with timeless elegance and modern sophistication.
            We're on a mission to bring premium quality clothing and accessories
            to fashion enthusiasts worldwide.
          </p>
        </div>
      </div>

      {/* Banner Section */}
      <div className="w-full bg-black text-white flex flex-col md:flex-row items-center justify-around py-10 gap-8 text-center">
        <div>
          <h1 className="text-3xl font-bold">10K+</h1>
          <p>Happy Customers</p>
        </div>

        <div>
          <h1 className="text-3xl font-bold">500+</h1>
          <p>Products</p>
        </div>

        <div>
          <h1 className="text-3xl font-bold">50+</h1>
          <p>Brand Partners</p>
        </div>

        <div>
          <h1 className="text-3xl font-bold">15+</h1>
          <p>Years Experience</p>
        </div>
      </div>
      {/* story part  */}
      <div className=' flex md:flex-row flex-col items-center justify-between gap-8 w100 flex-wrap py-[6%] px-[10%]'>
        <div className='flex-1 flex flex-col gap-5'>
            <h1 className='text-4xl font-semibold'>Our Story</h1>
            <p className='font-light text-[#5d5a5a]'>Founded in 2009, LUXEMODE began as a small boutique with a big vision: to make premium fashion accessible to everyone. What started as a passion project has grown into a beloved brand trusted by thousands of fashion enthusiasts worldwide.</p>
            <p className='font-light text-[#5d5a5a]'>We believe that great style shouldn't come with compromise. That's why we meticulously source materials, partner with ethical manufacturers, and design pieces that stand the test of time—both in quality and style.</p>
            <p className='font-light text-[#5d5a5a]'>Today, LUXEMODE is more than just a fashion brand. We're a community of individuals who appreciate craftsmanship, sustainability, and the transformative power of dressing well.</p>
        </div>
        <div className="story_banner w-full min-h-100 flex-1 rounded-2xl"></div>
      </div>
      {/* our values section  */}
        <section className="py-[6%] px-[5%] text-center flex flex-col gap-17.5 bg-linear-to-br from-white via-slate-50 to-slate-200">
           <div>
             <h1 className='font-normal text-[30px]'>Our Values</h1>
            <p className='font-[350] text-[#7d7d7d] text-[20px]'>These core principles guide everything we do—from product selection to customer service</p>
           </div>
  <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-8">

    {/* Card 1 */}
    <div className="bg-white rounded-2xl p-10 text-center shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2">
      <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-gray-200 text-2xl">
    
        <i class="bi bi-heart"></i>
      </div>
      <h3 className="text-lg font-semibold mb-2">Passion for Fashion</h3>
      <p className="text-gray-500 text-sm">
       We believe fashion is more than clothing—it's a form of self-expression and confidence.
      </p>
    </div>

    {/* Card 2 */}
    <div className="bg-white rounded-2xl p-10 text-center shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2">
      <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-gray-200 text-2xl">
        <i class="bi bi-1-circle"></i>
      </div>
      <h3 className="text-lg font-semibold mb-2">Quality First</h3>
      <p className="text-gray-500 text-sm">
       Every product is carefully curated to ensure br premium quality and  timeless style.
      </p>
    </div>

    {/* Card 3 */}
    <div className="bg-white rounded-2xl p-10 text-center shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2">
      <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-gray-200 text-2xl">
      <i class="bi bi-people-fill"></i>
      </div>
      <h3 className="text-lg font-semibold mb-2">Customer Focused</h3>
      <p className="text-gray-500 text-sm">
        Your satisfaction is our priority. We're here to make your shopping experience exceptional.


      </p>
    </div>

    {/* Card 4 */}
    <div className="bg-white rounded-2xl p-10 text-center shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2">
      <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-gray-200 text-2xl">
          <i class="bi bi-globe-asia-australia"></i>
      </div>
      <h3 className="text-lg font-semibold mb-2">Innovation</h3>
      <p className="text-gray-500 text-sm">
        We stay ahead of trends while maintaining the classic elegance our customers love.
      </p>
    </div>

  </div>
</section>

{/* mission and vision  */}
<section className='flex py-[6%] px-[6%] gap-10  md:flex-row flex-col'>
    <div className=" bg-[black] text-[white] py-12.5 px-12.5 rounded-4xl flex flex-col gap-7.5">
        <h1 className='font-medium text-[30px]'>
            Our Mission
        </h1>
        <p className='text-[18px]'>
            To empower individuals through fashion by providing high-quality, sustainable, and stylish clothing that makes them feel confident and authentic. We strive to create a seamless shopping experience that celebrates diversity and personal expression.
        </p>
    </div>
    <div className=" bg-[#232c3d] text-[white] py-12.5 px-12.5 rounded-4xl flex flex-col gap-7.5">
        <h1 className='font-medium text-[30px]'>
            Our Vision
        </h1>
        <p className='text-[18px]'>
            To become the world's most trusted fashion destination, known for our commitment to quality, sustainability, and innovation. We envision a future where fashion is both beautiful and responsible, inspiring positive change in the industry.
        </p>
    </div>
</section>
{/* shop visit */}
<section className='flex justify-center items-center h-full w-full px-[8%] py-[6%]'>
    <div className='shop_banner w-full min-h-100 flex-1 rounded-2xl flex flex-col justify-end'>
    <div className='mb-7.5 ml-7.5 text-[white]'>
            <h1 className='text-3xl font-medium'>Visit Our Flagship Store</h1>
        <p className='text-[18px]'>Experience LUXEMODE in person at our flagship location in the heart of the city. Personalized styling sessions available.</p>
    </div>
    </div>
</section>
<Footer/>
    </>
  )
}

export default About