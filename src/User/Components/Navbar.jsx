import React, { useState } from "react";
// import girl from "../../Image/girl.png"
import {
  ShoppingCart,
  Search,
  X,ArrowRight,  Menu

} from "lucide-react";
export default function Navbar() {
    const [openMenu, setOpenMenu] = useState(false);
const categories = [
  "Decoration",
  "Headphones",
  "Speakers",
  "Watch",
  "Earbuds",
  "Mouse",
  "Keyboard",
  "Gaming",
  "Laptop",
  "Smart TV",
  "Camera",
  "Bluetooth",
  "Microphone",
 
];


  return (
   <div>

      {/* Top Offer Bar */}

      <div>

      {/* Top Offer Bar */}

      <div className="hidden md:block bg-gradient-to-r from-purple-600 to-orange-400 text-white h-11">

        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">

          <h1 className="text-sm md:text-sm font-semibold">
            Get 20% OFF on Your First Order!
          </h1>

          <div className="flex items-center gap-4">

            <button className="bg-white -mt-2 text-black px-3 py-1 rounded-full text-sm md:text-base font-medium hover:scale-105 duration-300">

              Claim Offer

            </button>

            <X className="cursor-pointer" size={24} />

          </div>

        </div>

      </div>

      {/* Navbar */}

    <nav className="sticky top-0 z-50 bg-white border-b border-gray-300 shadow-sm">

        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-1">

          {/* Logo */}

          <div className="flex items-center">

            <h1 className="text-3xl md:text-4xl font-bold">

              <span className="text-green-600">
                go
              </span>

              <span className="text-[#243B64]">
                cart
              </span>

              <span className="text-green-600">
                .
              </span>

            </h1>

            <span className="bg-green-500 text-white text-[10px] md:text-xs px-2 py-1 rounded-full ml-1 font-semibold">

              plus

            </span>

          </div>

          {/* Desktop Menu */}

          <ul className="hidden lg:flex items-center gap-10 text-[#243B64] font-medium text-lg">

            <li className="hover:text-purple-600 cursor-pointer duration-300">
              Home
            </li>

            <li className="hover:text-purple-600 cursor-pointer duration-300">
              Shop
            </li>

            <li className="hover:text-purple-600 cursor-pointer duration-300">
              About
            </li>

            <li className="hover:text-purple-600 cursor-pointer duration-300">
              Contact
            </li>

          </ul>

          {/* Right Side */}

          <div className="flex items-center gap-3 md:gap-4">

            {/* Search */}

            <div className="hidden md:flex items-center bg-gray-100 px-4 py-3 rounded-full w-[280px] lg:w-[320px]">

              <Search
                className="text-gray-500"
                size={20}
              />

              <input
                type="text"
                placeholder="Search products"
                className="bg-transparent outline-none ml-3 w-full text-gray-700"
              />

            </div>

            {/* Mobile Search Icon */}

            <Search
              className="text-[#243B64] md:hidden"
              size={24}
            />

            {/* Cart */}

            <div className="relative flex items-center gap-2 cursor-pointer">

              <ShoppingCart
                className="text-[#243B64]"
                size={28}
              />

              <span className="absolute -top-2 left-4 bg-[#243B64] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">

                0

              </span>

              <p className="hidden md:block text-[#243B64] text-lg lg:text-xl">
                Cart
              </p>

            </div>

            {/* Login Button */}

            <button className="hidden md:block bg-[#5B57F5] hover:bg-[#4c48e8] text-white px-6 lg:px-8 py-3 rounded-full text-base lg:text-lg font-semibold duration-300">

              Login

            </button>

            {/* Mobile Toggle */}

            <button
              onClick={() => setOpenMenu(!openMenu)}
              className="lg:hidden"
            >

              {
                openMenu ? (
                  <X
                    size={30}
                    className="text-[#243B64]"
                  />
                ) : (
                  <Menu
                    size={30}
                    className="text-[#243B64]"
                  />
                )
              }

            </button>

          </div>

        </div>

        {/* Mobile Menu */}

        {
          openMenu && (

            <div className="lg:hidden bg-white border-t border-gray-200 px-6 py-5 space-y-5 shadow-md">

              <ul className="flex flex-col gap-5 text-[#243B64] text-lg font-medium">

                <li className="hover:text-purple-600 cursor-pointer">
                  Home
                </li>

                <li className="hover:text-purple-600 cursor-pointer">
                  Shop
                </li>

                <li className="hover:text-purple-600 cursor-pointer">
                  About
                </li>

                <li className="hover:text-purple-600 cursor-pointer">
                  Contact
                </li>

              </ul>

              {/* Mobile Search */}

              <div className="flex items-center bg-gray-100 px-4 py-3 rounded-full">

                <Search
                  className="text-gray-500"
                  size={20}
                />

                <input
                  type="text"
                  placeholder="Search products"
                  className="bg-transparent outline-none ml-3 w-full text-gray-700"
                />

              </div>

              {/* Mobile Login */}

              <button className="w-full bg-[#5B57F5] hover:bg-[#4c48e8] text-white py-3 rounded-full text-lg font-semibold duration-300">

                Login

              </button>

            </div>
          )
        }

      </nav>

    </div>

      {/* banner */}
     <section className="bg-[#ffffff] py-6 md:py-10 px-3 md:px-4">

  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-5">

    {/* Left Main Banner */}

    <div className="lg:col-span-2 bg-[#b8efc7] rounded-[20px] md:rounded-[30px] p-5 md:p-10 flex flex-col lg:flex-row items-center justify-between overflow-hidden">

      {/* Left Content */}

      <div className="max-w-md w-full">

        {/* Top Badge */}

        <div className="flex items-center gap-2 bg-[#6be39a] w-fit px-3 py-2 rounded-full mb-6 flex-wrap">

          <span className="bg-[#00b050] text-white text-xs md:text-sm px-3 py-1 rounded-full font-semibold">
            NEWS
          </span>

          <p className="text-[#008a44] text-xs md:text-base">
            Free Shipping on Orders Above $50!
          </p>

          <ArrowRight
            size={18}
            className="text-[#008a44]"
          />

        </div>

        {/* Heading */}

      <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight text-[#425466]">

  Gadgets you'll love.
  <br />

  <span className="bg-gradient-to-r from-[#74c76a] to-[#00d26a] bg-clip-text text-transparent">
    Prices you'll trust.
  </span>

</h1>

        {/* Price */}

        <div className="mt-6 md:mt-10">

          <p className="text-lg md:text-2xl text-[#1f2937] font-medium">
            Starts from
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-[#0f172a] mt-2">
            $4.90
          </h2>

        </div>

        {/* Button */}

        <button className="mt-6 md:mt-10 bg-[#162544] hover:bg-[#0f1d38] text-white px-6 md:px-10 py-3 md:py-5 rounded-xl text-base md:text-xl font-semibold duration-300 w-full sm:w-fit">

          LEARN MORE

        </button>

      </div>

      {/* Right Image */}

     <div className="mt-8 lg:mt-0 flex justify-center">

  <img
    src="/Image/girl.png"
    alt="girl"
    className="
      w-[240px] 
      sm:w-[320px] 
      md:w-[450px] 
      object-contain
      drop-shadow-2xl
      hover:scale-105
      hover:rotate-1
      duration-500
      cursor-pointer
    "
  />

</div>

    </div>

    {/* Right Side Cards */}

    <div className="flex flex-col gap-5">

      {/* Top Card */}

      <div className="bg-[#f6d1a0] rounded-[20px] md:rounded-[30px] p-5 md:p-10 flex items-center justify-between min-h-[220px] md:h-[295px]">

        <div>

         <h1 className="text-3xl md:text-5xl font-bold leading-tight">

  <span className="bg-gradient-to-r from-[#243B64] to-[#5B57F5] bg-clip-text text-transparent">
    Best
    <br />
    products
  </span>

</h1>

          <button className="flex items-center gap-2 mt-5 md:mt-8 text-[#243B64] text-lg md:text-2xl">

            View more

            <ArrowRight size={22} />

          </button>

        </div>

        <img
          src="/Image/airpod.png"
          alt="airpods"
          className="w-[120px] md:w-[180px] object-contain
      drop-shadow-2xl
      hover:scale-105
      hover:rotate-1
      duration-500
      cursor-pointer"
        />

      </div>

      {/* Bottom Card */}

      <div className="bg-[#bfd4f4] rounded-[20px] md:rounded-[30px] p-5 md:p-10 flex items-center justify-between min-h-[220px] md:h-[295px]">

        <div>

         <h1 className="text-3xl md:text-5xl font-bold leading-tight">

  <span className="bg-gradient-to-r from-[#243B64] to-[#4f8dfd] bg-clip-text text-transparent">
    20%
    <br />
    discounts
  </span>

</h1>

          <button className="flex items-center gap-2 mt-5 md:mt-8 text-[#243B64] text-lg md:text-2xl">

            View more

            <ArrowRight size={22} />

          </button>

        </div>

        <img
          src="/Image/watch.png"
          alt="watch"
          className="w-[110px] md:w-[170px] object-contain
      drop-shadow-2xl
      hover:scale-105
      hover:rotate-1
      duration-500
      cursor-pointer"
        />

      </div>

    </div>

  </div>

</section>


{/* slider */}
<section >
<div className="bg-white py-6 overflow-hidden relative">

  {/* Left Fade */}

  <div className="absolute left-0 top-0 w-40 h-full bg-gradient-to-r from-white via-white/90 to-transparent z-10"></div>

  {/* Right Fade */}

  <div className="absolute right-0 top-0 w-40 h-full bg-gradient-to-l from-white via-white/90 to-transparent z-10"></div>

  {/* Slider */}

  <div className="flex gap-3 animate-marquee whitespace-nowrap w-max">

    {
      [
        ...categories,
        ...categories,
        ...categories,
      ].map((item, index) => (

        <div
          key={index}
          className="
            bg-[#f5f7fb]
            text-[#64748b]
            px-5
            py-2
            rounded-lg
            text-[14px]
            font-medium
            min-w-fit
            transition-all
            duration-300
            hover:bg-[#64748b]
            hover:text-white
            cursor-pointer
          "
        >
          {item}
        </div>

      ))
    }

  </div>

  {/* Animation */}

  <style>
    {`
      @keyframes marquee {
        0% {
          transform: translateX(0);
        }

        100% {
          transform: translateX(-50%);
        }
      }

      .animate-marquee {
        animation: marquee 18s linear infinite;
      }

      .animate-marquee:hover {
        animation-play-state: paused;
      }
    `}
  </style>

</div>
</section>
    </div>
    
  )
}
