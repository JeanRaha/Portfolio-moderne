import React from "react";
import { HiCode } from "react-icons/hi";
import { AiFillDatabase } from "react-icons/ai";
import { FaFigma } from "react-icons/fa";
import { SiWritedotas } from "react-icons/si";


export default function Intro({ MediaLinks }) {
  const services = [
    {
      title: "Front-End",
      desc: "Building responsive, accessible and performant interfaces.",
      icon: HiCode,
      color: "text-indigo-400",
    },
    {
      title: "Back-End",
      desc: "Designing APIs, databases, and scalable architectures.",
      icon: AiFillDatabase,
      color: "text-emerald-400",
    },
    {
      title: "Design",
      desc: "Crafting clean UI with strong UX principles.",
      icon: FaFigma,
      color: "text-fuchsia-400",
    },
    {
      title: "Blogger",
      desc: "Sharing knowledge and real-world development insights.",
      icon: SiWritedotas,
      color: "text-pink-400",
      link: MediaLinks.Blog,
    },
  ];

  return (
    <section
      id="Intro"
      className="relative py-24  text-slate-200 overflow-hidden"
    >
      {/* Content */}
      <div className="absolute top-0 left-0 w-full h-[50%] bg-gradient-to-b from-slate-950 to-transparent"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="max-w-3xl mb-20">
          <span className="inline-block mb-4 px-4 py-1 text-sm tracking-widest uppercase rounded-full border border-white/10 bg-white/5">
            About Me
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            Hey, I’m{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
              Jean
            </span>
          </h2>

          <p className="text-lg text-slate-400 leading-relaxed">
            Creative software developer with 1+ years of experience building
            modern web and mobile applications using technologies like
            <strong className="text-slate-300">
              {" "}
              Laravel, Django, Tailwind CSS, Flutter, React Js
            </strong>{" "}
            and working with databases such as{" "}
            <strong className="text-slate-300">
              MySQL & PostgreSQL
            </strong>
            .
          </p>
        </div>

        {/* Services */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="group relative p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur hover:bg-white/10 transition"
              >
                <Icon className={`text-3xl mb-4 ${s.color}`} />

                <h3 className="text-xl font-semibold mb-2">
                  {s.title}
                </h3>

                <p className="text-sm text-slate-400 mb-4">
                  {s.desc}
                </p>

                {s.link ? (
                  <a
                    href={s.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-indigo-400 hover:underline"
                  >
                    Read blog →
                  </a>
                ) : (
                  <a
                    href="#Works"
                    className="text-sm text-indigo-400 hover:underline"
                  >
                    View projects →
                  </a>
                )}

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition pointer-events-none bg-gradient-to-tr from-indigo-500/10 to-fuchsia-500/10" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom fade */}
      {/* <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-950 to-transparent" /> */}
    </section>
  );
}







