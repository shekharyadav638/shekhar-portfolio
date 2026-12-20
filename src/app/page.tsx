import { ViewTransition } from "react";
import { Hero } from "@/components/sections/hero/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Work } from "@/components/sections/Work";
import { Stack } from "@/components/sections/Stack";
import { Record } from "@/components/sections/Record";
import { Contact } from "@/components/sections/Contact";

const slide = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };

export default function Home() {
  return (
    <ViewTransition enter={slide} exit={slide} default="none">
      <div>
        <Hero />
        <About />
        <Experience />
        <Work />
        <Stack />
        <Record />
        <Contact />
      </div>
    </ViewTransition>
  );
}
