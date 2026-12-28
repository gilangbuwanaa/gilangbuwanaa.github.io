"use client";
import { useState } from "react";
import Image from "next/image";
import { ContactForm } from "@/components/screens/contact-form";
import { AccessibilitySettings, SocialsCard } from "@/components/screens";
import { AdWin, Modal, ProfileWin } from "@/components/ui";
import { HomeMenu, type MenuId } from "@/components/ui/homemenu";

export function HomeView() {
  const [view, setView] = useState<"profile" | "socials">("profile");
  const [modal, setModal] = useState<"settings" | "contact" | null>(null);
  const close = () => setModal(null);

  function select(id: MenuId) {
    if (id === "profile" || id === "socials") setView(id);
    else setModal(id);
  }

  return (
    <section className="mx-auto grid w-full max-w-7xl gap-8 lg:h-[calc(100dvh-9rem)] lg:min-h-120 lg:grid-cols-[auto_minmax(0,1fr)_21rem]">
      <div className="flex flex-col gap-12 lg:w-72 lg:self-center">
        <HomeMenu active={view} onSelect={select} />
        <AdWin />
      </div>

      <div className="relative h-112 lg:h-full">
        <Image
          src="/img/home-bg-img.webp"
          alt="Gilang Andhika Buwana"
          fill
          priority
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-contain object-bottom mix-blend-multiply"
        />
      </div>

      <div className="lg:self-center">{view === "profile" ? <ProfileWin /> : <SocialsCard />}</div>

      <Modal open={modal === "settings"} onClose={close} title="Accessibility">
        {modal === "settings" && <AccessibilitySettings />}
      </Modal>
      <Modal open={modal === "contact"} onClose={close} title="Contact me">
        <ContactForm />
      </Modal>
    </section>
  );
}
