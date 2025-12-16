    import React from "react";
    import { motion } from "framer-motion";
    import { FiGithub, FiTwitter, FiLinkedin} from "react-icons/fi";
    import memoji from "../assets/mmen.svg"; 

        export default function Footer({ MediaLinks }) {
              return (
            <footer id="Contact" className="bg-slate-900 text-slate-200 py-20 flex flex-col items-center gap-8 relative overflow-hidden">

              {/* Memoji animé */}
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden shadow-2xl animate-bounce">
                <img src={memoji} alt="memoji avatar" className="w-full h-full object-cover" />
              </div>

              {/* Texte principal */}
              <h1 className="text-center text-2xl md:text-3xl font-semibold animate-fade-in">
                Together, let’s turn a hello into a
              </h1>

              <h1 className="text-center text-2xl md:text-3xl font-bold animate-fade-in delay-100">
                Great creative{" "}
                <a href={MediaLinks.Gmail} className="text-indigo-500 hover:text-indigo-400 transition-colors duration-300">
                  Adventure.
                </a>
              </h1>

              {/* Infos & réseaux */}
              <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-4xl mt-8 gap-6 text-center md:text-left">
                <div>
                  <h3 className="text-lg md:text-xl font-bold"><strong>Jean</strong> Raha</h3>
                  <span className="text-sm text-slate-400">© 2025. All Rights Reserved</span>
                </div>

                <div className="flex gap-6 text-2xl md:text-3xl">
                  <a href={MediaLinks.Github} target="_blank" rel="noreferrer" className="hover:text-indigo-500 transition-colors duration-300"><FiGithub /></a>
                  <a href={MediaLinks.Twitter} target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors duration-300"><FiTwitter /></a>
                  <a href={MediaLinks.Linkedin} target="_blank" rel="noreferrer" className="hover:text-indigo-600 transition-colors duration-300"><FiLinkedin /></a>
                </div>
              </div>

              {/* Email CTA */}
              <h2 className="mt-6 text-indigo-500 text-lg md:text-xl font-medium hover:underline transition-colors duration-300">
                <a href={MediaLinks.Gmail}>{MediaLinks.Gmail.replace("mailto:", "")}</a>
              </h2>

              {/* Ligne décorative */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-indigo-400 to-fuchsia-400 rounded-full animate-pulse opacity-70"></div>
            </footer>
          );
        }
