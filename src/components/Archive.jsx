import React from "react";
import { motion } from "framer-motion";
import { FiFolder } from "react-icons/fi";
import { RiGithubLine } from "react-icons/ri";
import { GoLinkExternal } from "react-icons/go";

export default function Archive({ MediaLinks }) {
  const archives = [
    {
      title: "Devfind",
      description: "Shop management API app.",
      tech: ["Laravel", "API REST", "Github API"],
      link: MediaLinks.Devfind,
      github: MediaLinks.Devfind,
      year: "2024",
    },
    {
      title: "House Rental Application",
      description: "Search and view houses for rent.",
      tech: ["Laravel", "Tailwind", "MySQL"],
      link: "/",
      github: MediaLinks.DevfindGithub,
      year: "2024",
    },
    {
      title: "Folio",
      description: "Personal portfolio showcasing projects.",
      tech: ["React", "Tailwind", "GitHub"],
      link: MediaLinks.Github,
      github: MediaLinks.Github,
      year: "2024",
    },
  ];

  return (
    <section id="Archive" className="relative max-w-7xl mx-auto px-6 py-24 overflow-hidden rounded-t-lg">
      {/* Background Overlay */}
      <div className="absolute top-0 left-0 w-full h-screen bg-gradient-to-b from-slate-950 to-transparent"></div>
      <div className="absolute inset-0 
        bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),
             linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]
        bg-[size:100px_100px] -z-10" />

      {/* HEADER */}
      <div className="relative mb-16 max-w-3xl text-center mx-auto">
        <span className="text-sm uppercase tracking-[0.3em] text-blue-400">
          Archive
        </span>
        <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-white">
          Other Noteworthy Projects
        </h2>
        <p className="mt-6 text-gray-400 text-base sm:text-lg">
          A curated selection of projects I’ve worked on over the years,
          exploring different technologies and challenges.
        </p>
      </div>

      {/* TABLE for lg and 2xl */}
      <div className="hidden lg:block relative overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="text-sm text-gray-500 border-b border-white/10">
              <th className="py-4">Year</th>
              <th className="py-4">Project</th>
              <th className="py-4">Built with</th>
              <th className="py-4 text-right">Links</th>
            </tr>
          </thead>

          <tbody>
            {archives.map((p, idx) => (
              <motion.tr
                key={idx}
                className="group border-b border-white/5 hover:bg-white/5 transition cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
              >
                <td className="py-6 text-gray-400">{p.year}</td>

                <td className="py-6">
                  <div className="flex items-start gap-4">
                    <FiFolder className="text-indigo-400 mt-1 text-xl" />
                    <div>
                      <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition">
                        {p.title}
                      </h3>
                      <p className="text-sm text-gray-400 mt-1">
                        {p.description}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="py-6">
                  <ul className="flex flex-wrap gap-2 text-xs text-gray-400">
                    {p.tech.map((t, i) => (
                      <li key={i} className="px-3 py-1 rounded-full bg-white/5">
                        {t}
                      </li>
                    ))}
                  </ul>
                </td>

                <td className="py-6">
                  <div className="flex justify-end gap-4 text-xl text-gray-400">
                    <a href={p.github} target="_blank" rel="noreferrer">
                      <RiGithubLine className="hover:text-white transition" />
                    </a>
                    <a href={p.link} target="_blank" rel="noreferrer">
                      <GoLinkExternal className="hover:text-white transition" />
                    </a>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CARDS for sm and md */}
      <div className="lg:hidden grid gap-6 sm:grid-cols-1 md:grid-cols-2">
        {archives.map((p, idx) => (
          <motion.div
            key={idx}
            className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-lg hover:shadow-xl hover:scale-105 transition-transform cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: idx * 0.3 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <FiFolder className="text-indigo-400 text-2xl" />
              <h3 className="text-lg font-semibold text-white">{p.title}</h3>
            </div>
            <p className="text-gray-400 text-sm mb-3">{p.description}</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {p.tech.map((t, i) => (
                <span key={i} className="px-3 py-1 rounded-full bg-white/10 text-xs text-gray-300">{t}</span>
              ))}
            </div>
            <div className="flex gap-4 text-xl text-gray-400 justify-end">
              <a href={p.github} target="_blank" rel="noreferrer">
                <RiGithubLine className="hover:text-white transition" />
              </a>
              <a href={p.link} target="_blank" rel="noreferrer">
                <GoLinkExternal className="hover:text-white transition" />
              </a>
            </div>
            <span className="text-gray-500 text-xs mt-2 block">{p.year}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
