import React from "react";
export default function Brands() {
  return (
    <section className="py-10 bg-[#041021]">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-5 opacity-80">
        {["LOGOIPSUM", "LOGOIPSUM", "LOGOIPSUM", "LOGOIPSUM"].map((logo, i) => (
          <p key={i} className="text-gray-400 text-lg font-semibold">
            {logo}
          </p>
        ))}
      </div>
    </section>
  );
}
