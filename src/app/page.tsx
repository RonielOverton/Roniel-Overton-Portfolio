import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Intro } from "@/components/Intro";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <Intro />
      <Work />
      <About />
      <Contact />
    </>
  );
}
