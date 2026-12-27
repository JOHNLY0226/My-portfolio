import Navbar from "@/components/Navbar";
import HeroPoster from "@/components/HeroPoster";
import SelectedProjects from "@/components/SelectedProjects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Certificates from "@/components/Certificates";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";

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
