import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./signup.css"
function Signup() {
    // setting navigation to prduct page /
      const navigate = useNavigate();
      

  // stores form data 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  //  handle change 
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

    // handle submit
    const[error , setError]=useState("")
  const handleSubmit = (e) => {
    e.preventDefault();
     
    // validation 
    if(!formData.name || !formData.email || !formData.password || !formData.confirmPassword){
     setError("All Fields are required!");
     return;
    }
    if(!formData.email.includes('@')){
        setError("Invalid email!");
        return;
    }
    if(formData.password.length<6 || formData.confirmPassword.length<6){
      setError("Password must contain atleast 6 charector!");
      return;
    }
    if(formData.password!==formData.confirmPassword)
    {
      setError("Passwords must be same!");
      return;
    }
    setError("");
    console.log("login successfull");

    // navigates to product page 
     navigate('/product')
  };

  return (
    <section className="flex items-center h-full w-full">
      {/* image part left  */}
    <div className="left_img w-full min-h-screen flex-1 flex flex-col justify-end hidden md:flex items-center">

      {/* text part  */}
    <div className="mb-40 text-center"> 
       <h1 className="text-[white] text-5xl font-semibold">LUXEMODE</h1>
      <p className="text-[white] mt-3 text-2xl">Join our exclusive fashion community</p></div>
    </div>
      <div className="flex flex-col flex-1 md:px-40 px-10 justify-center mt-40 md:mt-10">
        <div className="mb-10">
          <h1 className="text-3xl font-semibold">Create Account</h1>
          <p className="  text-[14px]">Join us and start shopping</p>
        </div>

        {/* error msg  */}
        {error && <p className="text-center text-red-700 mb-5 duration-300">{error}</p>}

        {/* form  */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5.5">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            className={`
  p-2 rounded-xl bg-[#f2f2f5] border
  ${error ? "border-red-500 ring-2 ring-red-400" : "border-gray-300"}
  focus:outline-none
  ${error ? "focus:ring-red-400" : "focus:ring-gray-300"}
  focus:ring-2
  transition duration-200
`}
          />
        

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className={`
  p-2 rounded-xl bg-[#f2f2f5] border
  ${error ? "border-red-500 ring-2 ring-red-400" : "border-gray-300"}
  focus:outline-none
  ${error ? "focus:ring-red-400" : "focus:ring-gray-300"}
  focus:ring-2
  transition duration-200
`}
            
            
          />

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className={`
  p-2 rounded-xl bg-[#f2f2f5] border
  ${error ? "border-red-500 ring-2 ring-red-400" : "border-gray-300"}
  focus:outline-none
  ${error ? "focus:ring-red-400" : "focus:ring-gray-300"}
  focus:ring-2
  transition duration-200
`}
          />

          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm Password"
            className={`
  p-2 rounded-xl bg-[#f2f2f5] border
  ${error ? "border-red-500 ring-2 ring-red-400" : "border-gray-300"}
  focus:outline-none
  ${error ? "focus:ring-red-400" : "focus:ring-gray-300"}
  focus:ring-2
  transition duration-200
`}
            
          />

          <button className="bg-[black] rounded-xl p-2 text-[white]" type="submit">Submit</button>
        </form>

        {/* login  */}
        <div className="mt-8">
          <p className="text-center">Already have an account? <span className="font-semibold cursor-pointer hover:underline duration-300">Login</span></p>

          {/* sign up  */}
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
      hover:bg-gray-50 transition duration-200">

      <i className="bi bi-google text-lg"></i>
      <span className="font-medium">Google</span>
    </button>

    {/* Facebook */}
    <button className="flex items-center justify-center gap-3 flex-1 
      border border-gray-300 rounded-full py-3 
      hover:bg-gray-50 transition duration-200">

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
  );
}

export default Signup;