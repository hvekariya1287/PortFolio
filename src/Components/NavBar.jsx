// import React, { useEffect, useState } from "react";
// import { Link, NavLink, useLocation } from "react-router-dom";

// const NAV_WIDTH = 80; // w-20 = 80px
// const GAP = 12;      // gap-3 = 12px

// function NavBar() {
//   const location = useLocation();
//   const [index, setIndex] = useState(0);

//   const routes = [
//     { path: "/", label: "Home" },
//     { path: "/about", label: "About" },
//     { path: "/skills", label: "Skills" },
//     { path: "/projects", label: "Projects" },
//     { path: "/journey", label: "Journey" },
//     { path: "/contact", label: "Contact" },
//   ];

//   useEffect(() => {
//     const i = routes.findIndex(r => r.path === location.pathname);
//     setIndex(i === -1 ? 0 : i);
//   }, [location]);

//   return (
//     <nav className="fixed z-50 border bg-gray-800 border-gray-600 flex items-center justify-between w-[90%] p-3 rounded-full px-5 mt-7">
//       <div className="logo text-4xl font-semibold text-cyan-400 ml-2">HV</div>

//       <ul className="flex gap-3 relative">
//         {/* Slider */}
//         <span
//           className="absolute bg-cyan-400 h-10 rounded-xl transition-all duration-400 z-[-1]"
//           style={{
//             width: NAV_WIDTH,
//             transform: `translateX(${index * (NAV_WIDTH + GAP)}px)`,
//           }}
//         ></span>

//         {routes.map((item, i) => (
//           <NavLink key={item.path} to={item.path}
//             className={({ isActive }) => `w-20 py-2 text-center font-semibold transition-all duration-400 ${isActive ? "text-black" : "text-gray-400"}`}
//           >{item.label} </NavLink>
//         ))}
//       </ul>

//       <Link to='/contact'>
//         <button className="rounded-full border-2 text-white font-semibold px-5 py-2 border-cyan-400"> Get In Touch</button>
//       </Link>
//     </nav>
//   );
// }

// export default NavBar




import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { div } from "framer-motion/client";

const NAV_WIDTH = 80; // w-20 = 80px
const GAP = 12; // gap-3 = 12px

function NavBar() {
  const location = useLocation();
  const [index, setIndex] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const routes = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/skills", label: "Skills" },
    { path: "/projects", label: "Projects" },
    { path: "/journey", label: "Journey" },
    { path: "/contact", label: "Contact" },
  ];

  useEffect(() => {
    const i = routes.findIndex((r) => r.path === location.pathname);
    setIndex(i === -1 ? 0 : i);
    setMobileOpen(false); // close mobile menu on route change
  }, [location]);

  return (
    <div>
      <nav className="fixed z-50 top-5  transform -translate-x-1/2 w-[80%] max-w-7xl px-4 sm:px-6 py-1 sm:py-2 md:py-3 bg-gray-900/55 backdrop-blur-md border-gray-600 border rounded-full flex items-center justify-between">
      {/* Logo */}
      <div className="text-3xl sm:text-4xl font-bold text-cyan-400">HV</div>

      {/* Desktop Menu */}
      <ul className="hidden lg:flex gap-3 relative items-center">
        {/* Slider */}
        <span
          className="absolute bg-cyan-400 h-10 rounded-xl transition-all duration-400 z-[-1]"
          style={{
            width: NAV_WIDTH,
            transform: `translateX(${index * (NAV_WIDTH + GAP)}px)`,
          }}
        ></span>

        {routes.map((item, i) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `w-20 py-2 text-center font-semibold transition-all duration-400 ${
                isActive ? "text-black" : "text-gray-400"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </ul>

      {/* Mobile Menu Button */}
      <div className="lg:hidden">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-white text-2xl focus:outline-none"
        >
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Desktop Button */}
      <div className="hidden lg:block">
        <Link to="/contact">
          <button className="rounded-full border-2 text-white font-semibold px-5 py-2 border-cyan-400 hover:bg-cyan-400 hover:text-black transition">
            Get In Touch
          </button>
        </Link>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 w-11/12 bg-gray-800 border border-gray-600 rounded-2xl py-4 flex flex-col items-center gap-4 shadow-lg">
          {routes.map((item, i) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `w-full text-center py-2 font-semibold rounded-lg transition-all duration-300 ${
                  isActive ? "bg-cyan-400 text-black" : "text-gray-400 hover:bg-cyan-400 hover:text-black"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/contact">
            <button className="w-full rounded-full border-2 text-white font-semibold px-5 border-cyan-400 hover:bg-cyan-400 transition">
              Get In Touch
            </button>
          </Link>
        </div>
      )}
    </nav>
    </div>
  );
}

export default NavBar;
