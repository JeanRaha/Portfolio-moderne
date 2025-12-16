import React from "react";
import BackgroundDecor from "./components/BackgroudDecor";
import Seo from "./components/Medias/Seo";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Featured from "./components/Featured";
import Archive from "./components/Archive";
import Footer from "./components/Footer";

function App() {
  const MediaLinks = {
    Blog: "https://medium.com",
    Github: "https://github.com/JeanRaha",
    Linkedin: "https://linkedin.com",
    Twitter: "https://twitter.com",
    Gmail: "mailto:jeanraha27@gmail.com",
    Fongolab: "https://fongolab.com",

    Devfind: "https://github.com/JeanRaha/API-laravel.git",
    DevfindGithub: "https://github.com/JeanRaha/house.git",
    FolioV1: "",
    FolioV1Github: "#",
  };

  return (
    <div className="App min-h-screen flex flex-col bg-[#010c26] overflow-y-hidden">
      <Seo />
      <Navbar />

      <main className="flex-grow ">
        {/* Background */}
        <BackgroundDecor />
        <Hero />
        <Intro MediaLinks={MediaLinks} />
        <Featured MediaLinks={MediaLinks} />
        <Archive MediaLinks={MediaLinks} />
      </main>

      <Footer MediaLinks={MediaLinks} />
    </div>
  );
}

export default App;
