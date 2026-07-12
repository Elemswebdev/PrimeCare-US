"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Heart,
  Users,
  House,
  ShieldCheck,
  Menu,
  X,
  Send,
} from "lucide-react";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#why-us", label: "Why Us" },
  { href: "#contact", label: "Contact" },
];

const VALUE_PROPS = [
  {
    icon: Heart,
    title: "Compassion first",
    body: "Every interaction starts with dignity and warmth — care that treats people like family, not cases.",
  },
  {
    icon: Users,
    title: "Family-centered",
    body: "We keep families informed and involved, because care works best as a partnership, not a hand-off.",
  },
  {
    icon: House,
    title: "Community-rooted",
    body: "Built into the fabric of the neighborhoods we serve, starting right here in Houston.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted approach",
    body: "Part of the wider Prime Care Group family, bringing an established standard of care to the US.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen" style={{ backgroundColor: "var(--pcg-cream)" }}>
      {/* Header / Nav */}
      <header
        className="sticky top-0 z-50 border-b backdrop-blur"
        style={{
          backgroundColor: "rgba(250, 248, 245, 0.9)",
          borderColor: "rgba(28, 61, 46, 0.1)",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2">
            <span
              className="text-xl font-bold tracking-tight"
              style={{ color: "var(--pcg-purple)" }}
            >
              Prime Care Group
            </span>
            <span
              className="hidden text-sm sm:inline"
              style={{ color: "var(--pcg-teal)" }}
            >
              — US
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors hover:opacity-70"
                style={{ color: "var(--pcg-ink)" }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+18328655454"
              className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white transition-transform hover:scale-105"
              style={{ backgroundColor: "var(--pcg-purple)" }}
            >
              <Phone size={16} />
              (832) 865-5454
            </a>
          </nav>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div
            className="flex flex-col gap-4 border-t px-6 py-4 md:hidden"
            style={{ borderColor: "rgba(28, 61, 46, 0.1)" }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium"
                style={{ color: "var(--pcg-ink)" }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+18328655454"
              className="flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white"
              style={{ backgroundColor: "var(--pcg-purple)" }}
            >
              <Phone size={16} />
              (832) 865-5454
            </a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1762955911431-4c44c7c3f408?auto=format&fit=crop&w=2000&q=80"
            alt="A caregiver spending warm, attentive time with an elderly couple"
            fill
            priority
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(28,20,46,0.75) 0%, rgba(28,20,46,0.55) 45%, rgba(28,20,46,0.85) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center sm:py-40">
          <p
            className="mb-4 text-2xl"
            style={{ fontFamily: "var(--font-script)", color: "var(--pcg-teal-light)" }}
          >
            Care, close to home
          </p>
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
            Prime Care Group is bringing
            <br className="hidden sm:block" /> compassionate care to Houston
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            The US home of Prime Care Group — a trusted name in nursing and
            residential care, now rooted in the Houston community and
            committed to treating every family like our own.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#contact"
              className="rounded-full px-8 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105"
              style={{ backgroundColor: "var(--pcg-purple)" }}
            >
              Get in touch
            </a>
            <a
              href="tel:+18328655454"
              className="flex items-center gap-2 rounded-full border-2 border-white/70 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Phone size={16} />
              Call (832) 865-5454
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-20" style={{ backgroundColor: "white" }}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <span
              className="text-sm font-semibold uppercase tracking-widest"
              style={{ color: "var(--pcg-teal)" }}
            >
              About us
            </span>
            <h2
              className="mt-3 text-3xl font-bold sm:text-4xl"
              style={{ color: "var(--pcg-dark-green)" }}
            >
              Part of the Prime Care Group family
            </h2>
            <p className="mt-6 leading-relaxed" style={{ color: "var(--pcg-ink)", opacity: 0.85 }}>
              Prime Care Group US brings the same values that define our
              wider organization — compassion, dignity, and quality care —
              to the Houston community. As we grow our presence here, our
              commitment stays the same: care that puts people first.
            </p>
            <p className="mt-4 leading-relaxed" style={{ color: "var(--pcg-ink)", opacity: 0.85 }}>
              We're proud to be building something rooted in this community,
              with the same standards our family has upheld for years.
            </p>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1543333995-a78aea2eee50?auto=format&fit=crop&w=1200&q=80"
              alt="A caregiver and the person she supports, sharing a warm moment"
              fill
              className="object-cover"
            />
            <div
              className="absolute inset-0 flex items-end p-8"
              style={{
                background:
                  "linear-gradient(180deg, rgba(28,20,46,0) 50%, rgba(28,20,46,0.65) 100%)",
              }}
            >
              <p
                className="text-2xl text-white"
                style={{ fontFamily: "var(--font-script)" }}
              >
                Compassion is our foundation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span
              className="text-sm font-semibold uppercase tracking-widest"
              style={{ color: "var(--pcg-teal)" }}
            >
              Why choose us
            </span>
            <h2
              className="mt-3 text-3xl font-bold sm:text-4xl"
              style={{ color: "var(--pcg-dark-green)" }}
            >
              Care you can trust
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_PROPS.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="rounded-2xl border p-6 transition-transform hover:-translate-y-1"
                style={{
                  borderColor: "rgba(28, 61, 46, 0.1)",
                  backgroundColor: "white",
                }}
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: "rgba(91, 42, 134, 0.1)" }}
                >
                  <Icon size={22} color="var(--pcg-purple)" />
                </div>
                <h3
                  className="mt-4 text-lg font-semibold"
                  style={{ color: "var(--pcg-dark-green)" }}
                >
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--pcg-ink)", opacity: 0.8 }}>
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="px-6 py-20"
        style={{ backgroundColor: "var(--pcg-dark-green)" }}
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span
              className="text-sm font-semibold uppercase tracking-widest"
              style={{ color: "var(--pcg-teal-light)" }}
            >
              Get in touch
            </span>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              We'd love to hear from you
            </h2>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {/* Contact details + map */}
            <div className="flex flex-col gap-6">
              <a
                href="tel:+18328655454"
                className="flex items-center gap-4 rounded-2xl p-5 transition-colors hover:bg-white/5"
                style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
              >
                <Phone size={20} color="var(--pcg-teal-light)" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/60">Phone</p>
                  <p className="font-semibold text-white">(832) 865-5454</p>
                </div>
              </a>
              <a
                href="mailto:info@primecaregroup.us"
                className="flex items-center gap-4 rounded-2xl p-5 transition-colors hover:bg-white/5"
                style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
              >
                <Mail size={20} color="var(--pcg-teal-light)" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/60">Email</p>
                  <p className="font-semibold text-white">info@primecaregroup.us</p>
                </div>
              </a>
              <div
                className="flex items-start gap-4 rounded-2xl p-5"
                style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
              >
                <MapPin size={20} color="var(--pcg-teal-light)" className="mt-1 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/60">Address</p>
                  <p className="font-semibold text-white">
                    9801 Westheimer Rd, Suite 532
                    <br />
                    Houston, TX 77042
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl">
                <iframe
                  title="Prime Care Group US location"
                  src="https://www.google.com/maps?q=9801+Westheimer+Rd+Suite+532+Houston+TX+77042&output=embed"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Contact form */}
            <div className="rounded-2xl p-8" style={{ backgroundColor: "white" }}>
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full"
                    style={{ backgroundColor: "rgba(15, 139, 141, 0.1)" }}
                  >
                    <Send size={20} color="var(--pcg-teal)" />
                  </div>
                  <p className="mt-4 font-semibold" style={{ color: "var(--pcg-dark-green)" }}>
                    Thanks — we've received your message.
                  </p>
                  <p className="mt-1 text-sm" style={{ color: "var(--pcg-ink)", opacity: 0.7 }}>
                    We'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="text-xs font-semibold uppercase tracking-widest"
                      style={{ color: "var(--pcg-dark-green)" }}
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="mt-2 w-full rounded-lg border px-4 py-3 text-sm outline-none focus:ring-2"
                      style={{ borderColor: "rgba(28,61,46,0.15)" }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="text-xs font-semibold uppercase tracking-widest"
                      style={{ color: "var(--pcg-dark-green)" }}
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="mt-2 w-full rounded-lg border px-4 py-3 text-sm outline-none focus:ring-2"
                      style={{ borderColor: "rgba(28,61,46,0.15)" }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="text-xs font-semibold uppercase tracking-widest"
                      style={{ color: "var(--pcg-dark-green)" }}
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="mt-2 w-full rounded-lg border px-4 py-3 text-sm outline-none focus:ring-2"
                      style={{ borderColor: "rgba(28,61,46,0.15)" }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-2 flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
                    style={{ backgroundColor: "var(--pcg-purple)" }}
                  >
                    <Send size={16} />
                    Send message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-10" style={{ backgroundColor: "var(--pcg-ink)" }}>
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-semibold text-white">Prime Care Group — US</p>
            <p className="mt-1 text-sm text-white/60">
              9801 Westheimer Rd, Suite 532, Houston, TX 77042
            </p>
          </div>
          <div className="flex flex-col items-center gap-1 sm:items-end">
            <div className="flex gap-4 text-sm text-white/80">
              <a href="tel:+18328655454" className="hover:text-white">
                (832) 865-5454
              </a>
              <a href="mailto:info@primecaregroup.us" className="hover:text-white">
                info@primecaregroup.us
              </a>
            </div>
            <p className="mt-1 text-xs text-white/40">
              © {new Date().getFullYear()} Prime Care Group. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
