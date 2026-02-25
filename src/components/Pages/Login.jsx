import axios from 'axios';
import React from 'react'
import { useState } from 'react'
import { data } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
   

function Login() {
    // navigation setting
    const navigate=useNavigate();

    // navigate to product page 
    

    // to sign up page navigation 
     const tosignup = ()=>{
        navigate('/signup')
     }
    //  google or fb navigation (not done )
    const google_fb =()=>{
        alert("currently not available")
    }

    //forgot pswd (not done)
    const forgotpswd=()=>{
        alert("Not available")
    }

    // store login data 
    const [loginData, setLoginData] =useState({
        email:'',
        password:''
    });

    //handle change
    
        const handlechange=(e)=>{
            setLoginData({
                ...loginData,
                [e.target.name]: e.target.value
            })

        };
        // handle submit
     const [errorLogin , setErrorLogin]=useState("");
     const handlesubmit= async(e)=>{
        e.preventDefault();
        
          //validation
            if(!loginData.email || !loginData.password){
                setErrorLogin("All Fields are required!");
                return;
            }
   try{
    const res=await axios.get(
      `https://luxemode-api.onrender.com/signup_users?email=${loginData.email}&password=${loginData.password}`
    );
    if(res.data.length>0){
      alert("login succssful!")

                // store user data in locally no pswd
localStorage.setItem("user", JSON.stringify({
  id: res.data[0].id,
  name: res.data[0].name,
  email: res.data[0].email
}));
      // naviagete to product page 
          navigate('/product')
    }
    else{
      // passwor or email went wrong
      setErrorLogin('Invalid password or email')
    }
  }
  // catches error 
  catch(error){
    console.error(error);
    setErrorLogin('something went wrong')
  }

     }

  return (
   <section className='flex items-center h-full w-full'>
    {/* image part left  */}
    <div className="left_img w-full min-h-screen flex-1 flex flex-col justify-end hidden md:flex items-center relative">

        {/* black overlay */}
  <div className='bg-[#0000005f] absolute h-full w-full flex-1 flex flex-col justify-end hidden md:flex items-center'>
         {/* text part left */}
             <div className="mb-40 text-center"> 
       <h1 className="text-[white] text-5xl font-semibold">LUXEMODE</h1>
      <p className="text-[white] mt-3 text-2xl">Welcome back to premium fashion</p>
      </div>
  </div>
       
    </div>


    {/* form part / right part */}
     <div className='flex flex-col flex-1 md:px-10 px-10 justify-center mt-20 md:mt-10 pb-20 md:pb-3'>

                {/* from head  */}
                  <div className="mb-10">
          <h1 className="text-3xl font-semibold mb-4">Welcome Back</h1>
          <p className="  text-[15px] ">Login to your account</p>
        </div>


          {/* error msg (login error msg if pswd or name wrong)*/}
         {errorLogin && <p className='text-center text-red-700 duration-300'>{errorLogin}</p>}

               {/* form  */}
         <form onSubmit={handlesubmit} className="flex flex-col gap-5.5">

                <label className="block text-sm font-medium">Email</label>

            <input type="email"
            name='email'
            placeholder='Enter email'
            value={loginData.email}
            onChange={handlechange}
            className={`p-2 rounded-xl bg-[#f2f2f5]   focus:ring-2 transition duration-200
              ${errorLogin ? "border-red-500 ring-2 ring-red-400" : "border-gray-300"}`}
            />

                 <label className="block text-sm font-medium">Password</label>

            <input type="password"
            name='password'
            placeholder='Enter password'
            value={loginData.password}
            onChange={handlechange}
         className={`p-2 rounded-xl bg-[#f2f2f5]   focus:ring-2 transition duration-200
              ${errorLogin ? "border-red-500 ring-2 ring-red-400" : "border-gray-300"}`}
            />

            {/* Remember me and forgot pswd  */}
          <div className='flex justify-between'>
            {/* check box (Remember me) */}
           <label className='flex gap-2 items-center text-[13px'>
             <input type="checkbox" className='accent-black h-4 w-4 ]'/>
             Remember me
           </label>
     
                    {/* Forgot pswd  */}
             <p className='cursor-pointer hover:underline duration-300 text-[13px]' onClick={forgotpswd}>Forgot Password?</p>

          </div>

                    {/* submit button (login btn ) */}

          <button className="bg-[black] rounded-xl p-2 text-[white]" type="submit">Login</button>
        </form>

         {/* sign up  */}
        <div className="mt-8">
          <p className="text-center">Don't have an account? <span className="font-semibold cursor-pointer hover:underline duration-300" onClick={tosignup}>Sign Up</span></p>

          {/* sign up with  */}
    <div className="flex items-center my-6">
  <div className="flex-1 h-px bg-gray-300 w-"></div>
  <span className="px-4 text-gray-500 text-sm">
    Or sign up with
  </span>
  <div className="flex-1 h-px bg-gray-300"></div>
</div>
        </div>

        {/* google / fb  */}
           <div className="flex flex-col items-center gap-6 mt-6">

  {/* Social Buttons */}
  <div className="flex gap-6 w-full">

    {/* Google */}
    <button className="flex items-center justify-center gap-3 flex-1 
      border border-gray-300 rounded-full py-3 
      hover:bg-gray-50 transition duration-200" onClick={google_fb}>

      <i className="bi bi-google text-lg"></i>
      <span className="font-medium">Google</span>
    </button>

    {/* Facebook */}
    <button className="flex items-center justify-center gap-3 flex-1 
      border border-gray-300 rounded-full py-3 
      hover:bg-gray-50 transition duration-200" onClick={google_fb}>

      <i className="bi bi-facebook text-lg"></i>
      <span className="font-medium">Facebook</span>
    </button>

  </div>

  {/* Terms Text */}
  <p className="text-center text-sm text-gray-500 max-w-md">
    By creating an account, you agree to our{" "}
    <span className="text-black font-medium cursor-pointer hover:underline">
      Terms of Service
    </span>{" "}
    and{" "}
    <span className="text-black font-medium cursor-pointer hover:underline">
      Privacy Policy
    </span>
  </p>

</div>


    </div>
   </section>
  )
}

export default Login