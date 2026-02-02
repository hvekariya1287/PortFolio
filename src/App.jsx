import React, { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import NavBar from "./Components/NavBar";
import Hero from "./Components/Hero/Hero";
import About from "./Components/About/About";
import Skill from "./Components/Skills/skill";
import Project from "./Components/Project/Project";
import Journey from "./Components/Journey/Journey";
import Contact from "./Components/ContactMe/Contact";

function App() {
  // 🔹 section refs
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const skillRef = useRef(null);
  const projectsRef = useRef(null);
  const journeyRef = useRef(null);
  const contactRef = useRef(null);

  // 🔹 helper refs
  const isProgrammaticScroll = useRef(false);

  const location = useLocation();
  const navigate = useNavigate();

  // ================================
  // 1️⃣ NAVBAR CLICK → SCROLL
  // ================================
  useEffect(() => {
    const map = {
      "/": homeRef,
      "/about": aboutRef,
      "/skills": skillRef,
      "/projects": projectsRef,
      "/journey": journeyRef,
      "/contact": contactRef,
    };

    const ref = map[location.pathname];

    if (ref?.current) {
      isProgrammaticScroll.current = true;

      ref.current.scrollIntoView({ behavior: "smooth" });

      // scroll animation pachi manual scroll allow
      setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 700);
    }
  }, [location.pathname]);

  // ================================
  // 2️⃣ MANUAL SCROLL → URL UPDATE
  // ================================
  useEffect(() => {
    const handleScroll = () => {
      // navbar click thi aavela scroll ne ignore
      if (isProgrammaticScroll.current) return;

      const sections = [
        { path: "/", ref: homeRef },
        { path: "/about", ref: aboutRef },
        { path: "/skills", ref: skillRef },
        { path: "/projects", ref: projectsRef },
        { path: "/journey", ref: journeyRef },
        { path: "/contact", ref: contactRef },
      ];

      const middle = window.innerHeight / 2;

      for (let section of sections) {
        const el = section.ref.current;
        if (!el) continue;

        const rect = el.getBoundingClientRect();

        // section screen na middle ma hoy to
        if (rect.top <= middle && rect.bottom >= middle) {
          if (location.pathname !== section.path) {
            navigate(section.path, { replace: true });
          }
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  return (
    <div className="flex flex-col items-center justify-center text-white bg-gray-900 bg-linear-to-br from-black via-slate-950 to-black">
      <NavBar />
      <Hero ref={homeRef} />
      <About ref={aboutRef} />
      <Skill ref={skillRef} />
      <Project ref={projectsRef} />
      <Journey ref={journeyRef} />
      <Contact ref={contactRef} />
    </div>
  );
}

export default App;


// import React, { useEffect, useRef } from 'react'
// import NavBar from './Components/NavBar'
// import Hero from './Components/Hero/Hero'
// import About from './Components/About/About'
// import Project from './Components/Project/Project'
// import Skill from './Components/Skills/skill'
// import Journey from './Components/Journey/Journey'
// import Contact from './Components/ContactMe/Contact'
// import { useLocation, useNavigate } from 'react-router-dom'

// function App() {

//   const aboutRef = useRef(null);
//   const skillRef = useRef(null);
//   const journeyRef = useRef(null);
//   const projectsRef = useRef(null);
//   const contactRef = useRef(null);
//   const homeRef = useRef(null);

//   const location = useLocation();

//   const navigate = useNavigate();

//   const isProgrammaticScroll = useRef(false);


// useEffect(() => {
//   const handleScroll = () => {
//     const sections = [
//       { path: "/", ref: homeRef },
//       { path: "/about", ref: aboutRef },
//       { path: "/skills", ref: skillRef },
//       { path: "/projects", ref: projectsRef },
//       { path: "/journey", ref: journeyRef },
//       { path: "/contact", ref: contactRef },
//     ];

//     const middleOfScreen = window.innerHeight / 2;

//     for (let section of sections) {
//       const el = section.ref.current;
//       if (!el) continue;

//       const rect = el.getBoundingClientRect();

//       if (rect.top <= middleOfScreen && rect.bottom >= middleOfScreen) {
//         if (location.pathname !== section.path) {
//           navigate(section.path, { replace: true });
//         }
//         break;
//       }
//     }
//   };

//   window.addEventListener("scroll", handleScroll);
//   return () => window.removeEventListener("scroll", handleScroll);
// }, [location.pathname]);


//   // useEffect(() => {
//   //   const map = {
//   //     "/": homeRef,
//   //     "/about": aboutRef,
//   //     "/skills": skillRef,
//   //     "/projects": projectsRef,
//   //     "/journey": journeyRef,
//   //     "/contact": contactRef,
//   //   };

//   //   const ref = map[location.pathname];

//   //   ref?.current?.scrollIntoView({ behavior: "smooth" });
//   // }, [location.pathname]);

//   return (
//     <div className='flex flex-col items-center text-white bg-gray-900  bg-linear-to-br from-black via-slate-950 to-black'>
//       <NavBar />
//       <Hero ref={homeRef} />
//       <About ref={aboutRef} />
//       <Skill ref={skillRef} />
//       <Project ref={projectsRef} />
//       <Journey ref={journeyRef} />
//       <Contact ref={contactRef} />
//     </div>
//   )
// }

// export default App


// // const scrollToSkill = () => {
// //   skillRef.current.scrollIntoView({ behavior: "smooth" });
// // };

// // const scrollToHome = () => {
// //   homeRef.current.scrollIntoView({ behavior: "smooth" });
// // };
// // const scrollToJourney = () => {
// //   journeyRef.current.scrollIntoView({ behavior: "smooth" });
// // };
// // const scrollToAbout = () => {
// //   aboutRef.current.scrollIntoView({ behavior: "smooth" });
// // };

// // const scrollToProjects = () => {
// //   projectsRef.current.scrollIntoView({ behavior: "smooth" });
// // };

// // const scrollToContact = () => {
// //   contactRef.current.scrollIntoView({ behavior: "smooth" });
// // };

// // scrollToAbout={scrollToAbout}
// // scrollToProjects={scrollToProjects}
// // scrollToSkill={scrollToSkill}
// // scrollToJourney={scrollToJourney}
// // scrollToContact={scrollToContact}
// // scrollToHome={scrollToHome}

// // responsive...
// // dynamic
