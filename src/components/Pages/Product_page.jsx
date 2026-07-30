import axios from "axios";
import { useEffect, useState , useRef} from "react";
import { useNavigate } from "react-router-dom";


function Product_page() {
  const navigate = useNavigate();


      //  search focus
      const searchinpt = useRef(null);
         
            //  handleFocuse 
           useEffect(()=>{
            searchinpt.current.focus()
           })

  // profile
  const [profileClick, setProfileClick] = useState(false);
     const profileitems=()=>{
      setProfileClick(!profileClick)
      alert("this Feature currently not avialable")
     }

  const [hamburgerClick, setHamburgerClick] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    setProfileClick(!profileClick)
    navigate("/");
  };

  //PRODUCTS 
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("all");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const men = await axios.get(
          "https://luxemode-backend-346f.onrender.com/products_category_men"
        );
        const women = await axios.get(
          "https://luxemode-backend-346f.onrender.com/products_category_women"
        );
        const shoes = await axios.get(
          "https://luxemode-backend-346f.onrender.com/products_category_shoe"
        );
        const accessories = await axios.get(
          "https://luxemode-backend-346f.onrender.com/products_category_accessories"
        );

        // Add category field manually
        const allProducts = [
          ...men.data.map((item) => ({ ...item, category: "men" })),
          ...women.data.map((item) => ({ ...item, category: "women" })),
          ...shoes.data.map((item) => ({ ...item, category: "shoes" })),
          ...accessories.data.map((item) => ({
            ...item,
            category: "accessories",
          })),
        ];

        setProducts(allProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  //  FILTER LOGIC 
  const filteredProducts =
    category === "all"
      ? products
      : products.filter((product) => product.category === category);


      // cart count 
      const [cartCount ,setCartCount ]=useState(0);
      const cart_counter=()=>{
        setCartCount(cartCount+1);
      };
 

      //  wish list add effect  and count
      const[wishCount , setWishCount]=useState(0);

      const [likedProducts, setLikedProducts] = useState([]);
   

      // wish list add effect
      const toggleLike = (id) => {
  setLikedProducts((prev) =>
    prev.includes(id)
      ? prev.filter((productId) => productId !== id)
      : [...prev, id]
  );
  
// wishlist count 
setWishCount(wishCount+1);

};
      

      

  return (
    <div>
      {/*  NAVBAR  */}
      <nav className="bg-white py-3 px-10 shadow-2xl flex justify-between items-center fixed top-0 left-0 w-full z-50">
        {/* Profile */}
        <div className="flex gap-5 relative">
          <i
            className="bi bi-person-circle text-4xl text-gray-400 cursor-pointer hover:text-black duration-300"
            onClick={() => setProfileClick(!profileClick)}
          ></i>

          <i
            className="bi bi-list text-4xl text-gray-400 cursor-pointer hover:text-black duration-300 md:hidden"
            onClick={() => setHamburgerClick(!hamburgerClick)}
          ></i>
          {profileClick && (
            <div className="absolute top-20 bg-white px-3 py-2 rounded-xl border w-100">
              <ul className="flex flex-col gap-5">
                <li className="text-[16px] font-semibold border-b-2 capitalize">
                  {user?.name}
                </li>
                <li onClick={profileitems} className="cursor-pointer">
                  Custommer support <i className="bi bi-headset ml-3"></i>
                </li>
                <li onClick={profileitems} className="cursor-pointer">
                  Return <i className="bi bi-truck ml-3"></i>
                </li>
                <li onClick={profileitems} className="cursor-pointer">
                  View Oreders <i className="bi bi-truck ml-3"></i>
                </li>
                <button
                  className="text-[14px] bg-black text-white px-2 py-3 rounded-xl border hover:bg-[white] hover:text-[black] duration-300 cursor-pointer "
                  onClick={logout}
                >
                  LogOut/SignOut
                </button>
              </ul>
            </div>
          )}
        </div>

        {/* Desktop Categories */}
        <div className="hidden mobile:flex">
          <ul className="flex gap-10 font-semibold text-sm">
            <li
              onClick={() => setCategory("all")}
              className={`cursor-pointer px-4 py-1 rounded-2xl ${
                category === "all" && "bg-black text-white"
              }`}
            >
              All
            </li>
            <li
              onClick={() => setCategory("men")}
              className={`cursor-pointer px-4 py-1 rounded-2xl ${
                category === "men" && "bg-black text-white"
              }`}
            >
              Men
            </li>
            <li
              onClick={() => setCategory("women")}
              className={`cursor-pointer px-4 py-1 rounded-2xl ${
                category === "women" && "bg-black text-white"
              }`}
            >
              Women
            </li>
            <li
              onClick={() => setCategory("shoes")}
              className={`cursor-pointer px-4 py-1 rounded-2xl ${
                category === "shoes" && "bg-black text-white"
              }`}
            >
              Shoes
            </li>
            <li
              onClick={() => setCategory("accessories")}
              className={`cursor-pointer px-4 py-1 rounded-2xl ${
                category === "accessories" && "bg-black text-white"
              }`}
            >
              Accessories
            </li>
          </ul>
        </div>

        {/* Cart & Wishlist */}
        <div className="flex gap-8 justify-center items-center">
       <div className=" hidden mobile:flex">
           <i className="bi bi-cart text-xl cursor-pointer relative">
          {cartCount >0 && (
             <div className="absolute bg-[black] w-3 h-3 text-[white] text-center rounded-full flex items-center justify-center top-1 right-[-3px]"><p className=" text-[10px] font-semibold">{cartCount}</p>
           </div>
          )}
          </i>
       </div>
         
           <div className=" hidden mobile:flex">
             <i className="bi bi-heart text-xl cursor-pointer relative">
           {wishCount > 0 && (
            <div className="absolute bg-[black] w-3 h-3 text-[white] text-center rounded-full flex items-center justify-center top-0 right-[-3px]"><p className=" text-[10px] font-semibold">{wishCount}</p></div>
           )}
            </i>

           </div>
       {/* product search  */}
        <input  type="search" placeholder="Search" ref={searchinpt}  className="border rounded-2xl border-[#aba3a3b7] p-1 px-2 text-[12px] " />
            
        </div>
      </nav>

      {/* Mobile Menu */}
      {hamburgerClick && (
        <div className="fixed top-16 left-0 w-full bg-white shadow-md md:hidden z-40">
          <ul className="flex flex-col items-center gap-6 py-6 font-semibold text-sm">
            <li onClick={() => setCategory("men")}>Men</li>
            <li onClick={() => setCategory("women")}>Women</li>
            <li onClick={() => setCategory("shoes")}>Shoes</li>
            <li onClick={() => setCategory("accessories")}>
              Accessories
            </li>
          </ul>
          {/* cart  */}
      <div className="flex flex-col gap-8 items-center">
             <div className="">
           <i className="bi bi-cart text-xl cursor-pointer relative"></i>
          {cartCount >0 && (
             <div className="absolute bg-[black] w-3 h-3 text-[white] text-center rounded-full flex items-center justify-center top-5 right-22"><p className=" text-[10px] font-semibold">{cartCount}</p>
           </div>
          )}
       </div>
          
            <div className="">
             <i className="bi bi-heart text-xl cursor-pointer relative"></i>
           {wishCount > 0 && (
            <div className="absolute bg-[black] w-3 h-3 text-[white] text-center rounded-full flex items-center justify-center top-5 right-9"><p className=" text-[10px] font-semibold">{wishCount}</p></div>
           )}

           </div>
      </div>

        </div>
      )}

      {/*  PRODUCTS  */}
      <section className="min-h-screen bg-gray-100 py-10 px-6 pt-32">
        <div className="max-w-6xl mx-auto space-y-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white p-6 grid grid-cols-1 md:grid-cols-4 gap-6 rounded-lg shadow-sm"
            >
              <div className="flex justify-center items-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-48 object-contain"
                />
              </div>

              <div className="md:col-span-3 flex flex-col gap-3">
                <h2 className="text-lg font-medium">
                  {product.name} <i
  onClick={() => toggleLike(product.id)}
  className={`ml-3 cursor-pointer text-xl duration-300 ${
    likedProducts.includes(product.id)
      ? "bi bi-heart-fill text-red-500"
      : "bi bi-heart text-gray-500"
  }`}
></i>
                </h2>

                <p className="text-sm text-gray-600">
                  {product.description}
                </p>

                <span className="bg-red-600 text-white text-xs px-2 py-1 w-fit rounded">
                  Limited time deal
                </span>

                <div className="flex items-center gap-3">
                  <span className="text-2xl font-semibold">
                    ${product.offer_price?.toLocaleString()}
                  </span>
                  <span className="line-through text-gray-500 text-sm">
                    ${product.price?.toLocaleString()}
                  </span>
                </div>

                <button className="bg-yellow-300 hover:bg-yellow-500 w-fit px-5 py-2 rounded-full text-sm font-medium duration-300 cursor-pointer" onClick={cart_counter}>
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    
    </div>
  );
}

export default Product_page;