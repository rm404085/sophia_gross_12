
import user from "../../../assets/icons/user.svg"
import shoppingCart from "../../../assets/icons/shopping-cart.svg"
import search from "../../../assets/icons/search-normal.svg"

export default function Navigation() {
  return (
    <nav className="w-full border-b bg-white">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* LEFT — Property logo/text */}
        <div className="text-xl font-bold cursor-pointer">
          Property
        </div>

        {/* CENTER — Features */}
        <div className="hidden md:flex gap-8 text-gray-700 font-medium">
          <a href="#" className="hover:text-black">Home</a>
          <a href="#" className="hover:text-black">Explore</a>
          <a href="#" className="hover:text-black">About Us</a>
          <a href="#" className="hover:text-black">Contact</a>
        </div>

        {/* RIGHT — Icons */}
        <div className="flex items-center gap-5">
          <img src={search} alt="" className="w-8 h-8"  />
          <img src={shoppingCart} alt="" className="w-8 h-8"  />
          <img src={user} alt="" className="w-8 h-8"  />
        </div>
      </div>
    </nav>
  );
}
