"use client";

import HeroContact from "./components/HeroContact";
import ContactForm from "./components/ContactForm";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";

export default function ContactPage() {
  return (
    <main>
      <HeroContact />
      <ContactForm />
      <Testimonials />
      <FAQ />
    </main>
  );
}
