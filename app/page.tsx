import Navbar from "@/components/layout/Navbar";
import HeroPoster from "@/components/sections/HeroPoster";
import SelectedProjects from "@/components/sections/SelectedProjects";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Certificates from "@/components/sections/Certificates";
import Resume from "@/components/sections/Resume";
import Contact from "@/components/layout/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroPoster />
      <SelectedProjects />
      <Skills />
      <Experience />
      <Certificates />
      <Resume />
      <Contact />
    </>
  );
}
