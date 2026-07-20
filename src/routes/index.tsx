import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { OpeningExperience } from "@/components/wedding/OpeningExperience";
import { WelcomeScreen } from "@/components/wedding/WelcomeScreen";
import { SaveTheDate } from "@/components/wedding/SaveTheDate";
import { Hero } from "@/components/wedding/Hero";
import { LoveStory } from "@/components/wedding/LoveStory";
import { Events } from "@/components/wedding/Events";
import { Families } from "@/components/wedding/Families";
import { Gallery } from "@/components/wedding/Gallery";
import { Countdown } from "@/components/wedding/Countdown";
import { RSVP } from "@/components/wedding/RSVP";
import { Blessings } from "@/components/wedding/Blessings";
import { Contact } from "@/components/wedding/Contact";
import { Footer } from "@/components/wedding/Footer";
import { ClosingExperience } from "@/components/wedding/ClosingExperience";
import { Nav } from "@/components/wedding/Nav";
import { useLenis } from "@/hooks/useLenis";

export const Route = createFileRoute("/")({ component: Index });

function Index() {
  useLenis();
  const [opened, setOpened] = useState(false);
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <main className="relative bg-ivory">
      <OpeningExperience onEnter={() => {}} />
      {!opened ? (
        <WelcomeScreen onEnter={() => { setOpened(true); setTimeout(() => scrollTo("hero"), 100); }} />
      ) : (
        <>
          <Nav />
          <Hero onCTA={() => scrollTo("events")} />
          <SaveTheDate />
          <LoveStory />
          <Events />
          <Families />
          <Gallery />
          <Countdown />
          <RSVP />
          <Blessings />
          <Contact />
          <Footer />
          <ClosingExperience />
        </>
      )}
    </main>
  );
}
