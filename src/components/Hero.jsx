import React from "react";
import { motion } from "framer-motion";
import me from "../assets/me.png";
import resume from "../Documents/jean-raha.pdf";
import FloatingIcons from "./FloatingIcons.jsx";


export default function Hero() {
  return (
    <section id="Hero"  className="relative  text-slate-200 overflow-hidden">
      
      {/* Content */}
       <div className="absolute top-0 left-0 w-full h-[50%] bg-gradient-to-b from-slate-950 to-transparent"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 flex flex-col md:flex-row items-center gap-16">
      {/* Floating icons animés */}
      <FloatingIcons />
        {/* LEFT */}
        <motion.div
          className="md:w-1/2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block mb-4 px-4 py-1 text-sm tracking-widest uppercase rounded-full border border-white/10 bg-white/5">
            Full-Stack Developer
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Words are just wind. <br />
            <span className="bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
              Code is the real thing
            </span>
          </h1>

          <p className="text-lg text-slate-400 max-w-xl mb-8">
            I design and build clean, scalable interfaces with a strong focus on
            performance, user experience, and modern web standards.
          </p>

          <div className="flex gap-4">
            <a
              href={resume}
              download
              className="px-6 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 transition font-medium"
            >
              Get Resume
            </a>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          className="md:w-1/2 flex justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-indigo-500/30 to-fuchsia-500/30 blur-2xl"></div>
            <img
              src={me}
              alt="Jean Raha"
              className="relative rounded-2xl w-80 md:w-[420px] shadow-2xl"
            />
          </div>
        </motion.div>

      </div>

      {/* Bottom fade */}
      {/* <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-950 to-transparent"></div> */}
    </section>
  );
}










