"use client";
import { useState } from "react";
import Image from "next/image";
import { StatusCard } from "./status-card";
import { AccessibilitySettings } from "./accessibility-settings";
import { ContactForm } from "./contact-form";
import { HomeMenu, type MenuId } from "./home-menu";
import { ProfileCard } from "./profile-card";
import { SocialsCard } from "./socials-card";
import { Modal } from "@/components/ui";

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
      <div className="order-2 flex flex-col gap-12 lg:order-1 lg:w-72 lg:self-center">
        <HomeMenu active={view} onSelect={select} />
        <StatusCard />
      </div>

      <div className="relative hidden h-112 lg:order-2 lg:block lg:h-full">
        <Image
          src="/img/home/home-bg-img.webp"
          alt="Gilang Andhika Buwana"
          fill
          priority
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-contain object-bottom mix-blend-multiply dark:mix-blend-normal"
        />
      </div>

      <div className="order-1 w-full min-w-0 lg:order-3 lg:self-center">
        {view === "profile" ? <ProfileCard /> : <SocialsCard />}
      </div>

      <Modal open={modal === "settings"} onClose={close} title="Accessibility">
        {modal === "settings" && <AccessibilitySettings />}
      </Modal>
      <Modal open={modal === "contact"} onClose={close} title="Contact me">
        <ContactForm />
      </Modal>
    </section>
  );
}
