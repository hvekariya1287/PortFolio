import React, { forwardRef, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import FOG from "vanta/dist/vanta.fog.min";
import * as THREE from "three";
import { motion } from "framer-motion";
import SocialIcons from "./SocialIcons";
import Buttons from "./Buttons";
import Intro from "./Intro";
import Badge from "./Badge";


// Variants for staggered container
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

function Hero(props, ref) {
  const vantaRef = useRef(null);
  const vantaEffect = useRef(null);

  useEffect(() => {
    if (!vantaEffect.current) {

      vantaEffect.current = FOG({
        el: vantaRef.current,
        THREE,

        mouseControls: true,
        touchControls: true,
        gyroControls: false,

        minHeight: 200.0,
        minWidth: 200.0,

        highlightColor: 0x1fb6d9, // slightly muted cyan
        midtoneColor: 0x0b8ecf,   // deeper cyan-blue
        lowlightColor: 0x020617,  // slate-950
        baseColor: 0x020617,


        blurFactor: window.innerWidth < 768 ? 0.4 : 0.8,
        zoom: window.innerWidth < 768 ? 1.01 : 1.03,
        speed: window.innerWidth < 768 ? 1.5 : 3,

        // blurFactor: 0.8,   // softer fog
        // zoom: 1.03,        // less aggressive
        // speed: 3,        // calmer motion
      });

    }

    return () => {
      if (vantaEffect.current) {
        vantaEffect.current.destroy();
        vantaEffect.current = null;
      }
    };
  }, []);

  // const OnMouseMoveFunction = (e) => {
  //   const spotlight = document.getElementById("spotlight");
  //   if (!spotlight) return;
  //   const rect = spotlight.parentElement.getBoundingClientRect();
  //   const x = e.clientX - rect.left;
  //   const y = e.clientY - rect.top;
  //   spotlight.style.left = `${x}px`;
  //   spotlight.style.top = `${y}px`;
  // }
  const setRefs = (el) => {
    vantaRef.current = el;
    if (ref) ref.current = el;
  };


  return (
    <section
      // ref={ref}
      ref={setRefs}
      className="relative h-screen w-full flex items-center justify-center bg-[#05080f] overflow-hidden px-4 sm:px-6 md:px-10"
    // ref={vantaRef}
    // onMouseMove={OnMouseMoveFunction}
    >
      {/* Spotlight Effect */}
      {/* <div
        id="spotlight"
        className="pointer-events-none absolute w-87.5 h-87.5 rounded-full bg-cyan-400/30 blur-[180px] opacity-80"
        style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
      /> */}

      {/* Background Glow */}
      {/* <div className="absolute inset-0">
        <div className="absolute -top-40 -left-40 w-125 h-125 bg-cyan-400/20 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 right-0 w-125 h-125 bg-purple-500/20 rounded-full blur-[160px]" />
      </div> */}

      {/* Content */}
      <motion.div
        className="relative z-10 text-center max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-4xl px-2 sm:px-4"
        variants={containerVariants}
        initial="hidden"
        viewport={{ once: false , amount: 0.3}}
        whileInView="visible">

        {/* badge */}
        <Badge />

        {/* intro */}
        <Intro />

        {/* Buttons */}
        <div className="flex flex-col items-center gap-5 sm:gap-6">
          <Buttons />
          <SocialIcons />
        </div>


      </motion.div>
    </section>
  );
}

export default forwardRef(Hero);
