import React from "react";
import feature from "../assets/feature.jpg"; // ton image
export default function Featured({ MediaLinks }) {
  return (
    <section id="Works"  className="relative max-w-7xl mx-auto  px-6 py-24 overflow-hidden rounded-t-lg">
<div className="absolute top-0 left-0 w-full h-[50%] bg-gradient-to-b from-slate-950 to-transparent"></div>
      {/* GRID BACKGROUND */}
      <div className="absolute inset-0 
        bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),
             linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]
        bg-[size:90px_90px]" />

      {/* BLOBS */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[140px]" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[140px]" />

      {/* HEADER */}
      <div className="relative max-w-3xl mb-8">
        <span className="text-sm tracking-[0.3em] uppercase text-blue-400">
          My Journey
        </span>
        <p className="mt-6 text-lg text-gray-400 leading-relaxed">
          Trained at the <strong className="text-white">Fongolab Club</strong>, I am also a member
          and trainer at the <strong className="text-white">Programming Club</strong>, sharing my
          knowledge and participating in real projects.
        </p>
      </div>

      {/* CONTENT */}
      <div className="relative grid md:grid-cols-2 gap-20 items-center">

        {/* IMAGE BLOCK */}
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r 
                          from-blue-500/20 to-purple-500/20 blur-xl" />
          <img
            src={feature}
            alt="Fongolab & Programming Club"
            className="relative rounded-lg shadow-2xl"
          />
        </div>

        {/* TEXT BLOCK */}
        <div className="relative">
          <span className="text-sm uppercase tracking-widest text-blue-400">
            Projects & Achievements
          </span>

          <h2 className="mt-4 text-4xl font-extrabold text-white leading-tight">
            Development & Experience
          </h2>

          <div className="mt-8 space-y-6 text-gray-400 leading-relaxed">
            <p>
              Within the <strong className="text-white">Fongolab Club</strong> and the
              <strong className="text-white"> Programming Club</strong>, I contributed to
              collaborative projects and strengthened my skills in
              <strong className="text-white">
                {" "}JavaScript, Sass, PHP, Laravel and Django
              </strong>.
            </p>

            <p>
              As a trainer, I guide and mentor new members, helping them grow
              through real-world projects and hands-on experience.
            </p>
          </div>

          <a
            href={MediaLinks?.Fongolab}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center mt-4 px-6 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 transition text-white font-semibold">
            Visit Fongolab
          </a>
        </div>
      </div>
    </section>
  );
}




