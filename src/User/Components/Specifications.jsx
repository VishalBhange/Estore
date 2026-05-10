import React from "react";
import {
  Send,
  RotateCcw,
  Headphones,
} from "lucide-react";

export default function Specifications() {

  const data = [
    {
      icon: <Send size={28} />,
      title: "Free Shipping",
      desc: "Enjoy fast, free delivery on every order no conditions, just reliable doorstep.",
      bg: "bg-[#edf7f1]",
      border: "border-[#b8efc7]",
      iconBg: "bg-[#00d26a]",
    },

    {
      icon: <RotateCcw size={28} />,
      title: "7 Days easy Return",
      desc: "Change your mind? No worries. Return any item within 7 days.",
      bg: "bg-[#fbf5ed]",
      border: "border-[#f4d1a1]",
      iconBg: "bg-[#ff9800]",
    },

    {
      icon: <Headphones size={28} />,
      title: "24/7 Customer Support",
      desc: "We're here for you. Get expert help with our customer support.",
      bg: "bg-[#f4f1fb]",
      border: "border-[#d9c7ff]",
      iconBg: "bg-[#9b72f2]",
    },
  ];

  return (

    <section className="bg-[#ffffff] py-16 px-4">

      {/* Heading */}

      <div className="text-center max-w-2xl mx-auto">

        <h1 className="text-3xl md:text-5xl font-bold text-[#1f2f46]">
          Our Specifications
        </h1>

        <p className="text-[#4b5d74] text-sm sm:text-base md:text-xl mt-5 leading-8">
          We offer top-tier service and convenience to ensure your shopping
          experience is smooth, secure and completely hassle-free.
        </p>

      </div>

      {/* Cards */}

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">

        {
          data.map((item, index) => (

            <div
              key={index}
              className={`
                relative
                ${item.bg}
                ${item.border}
                border
                rounded-[24px]
                px-6
                py-14
                text-center
                hover:-translate-y-2
                duration-300
                shadow-sm
                hover:shadow-xl
              `}
            >

              {/* Icon */}

              <div
                className={`
                  absolute
                  -top-6
                  left-1/2
                  -translate-x-1/2
                  ${item.iconBg}
                  w-14
                  h-14
                  rounded-xl
                  flex
                  items-center
                  justify-center
                  text-white
                  shadow-lg
                `}
              >
                {item.icon}
              </div>

              {/* Title */}

              <h2 className="text-2xl font-bold text-[#1f2f46] mt-4">
                {item.title}
              </h2>

              {/* Description */}

              <p className="text-[#4b5d74] text-base leading-8 mt-5">
                {item.desc}
              </p>

            </div>

          ))
        }

      </div>

    </section>
  );
}