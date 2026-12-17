"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CalendarClock,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  FacebookIcon,
  LinkedinIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/icons";

import ContactForm from "./ContactForm";
import HeadingAtom from "@/components/atoms/HeadingAtom";
import BadgeAtom from "@/components/atoms/BadgeAtom";

export interface ContactSectionProps {
  heading: string;
  subheading: string;
  address: string;
  availability: string;
  phone: string;
  email: string;
  lang?: "en" | "am";
}

const labels = {
  en: {
    badge: "Get in touch",
    connect: "Let's Connect",
    visit: "Visit Us",
    call: "Call Us",
    email: "Email Us",
    availability: "Availability",
    copy: "Copy",
    copied: "Copied!",
    quickTitle: "Prefer a quick chat?",
    whatsapp: "Chat on WhatsApp",
    telegram: "Message on Telegram",
    bookCall: "Book a strategy call",
    whatsappMessage: "Hi Aligoo, I would like to talk about a project.",
    follow: "Follow our journey",
    formTitle: "Send us a Message",
    formSubtitle: "Fill out the form below and we'll get back to you shortly.",
    responseTime: "We reply within 5–10 minutes",
    trust: [
      { title: "Free strategy call", text: "No cost to start the conversation." },
      { title: "Reply in minutes", text: "A real person answers, not a bot." },
      { title: "No pressure", text: "Clear advice, no long sales pitch." },
    ],
  },
  am: {
    badge: "ያግኙን",
    connect: "እንገናኝ",
    visit: "ይጎብኙን",
    call: "ይደውሉልን",
    email: "ኢሜይል ይላኩ",
    availability: "የስራ ሰዓት",
    copy: "ቅዳ",
    copied: "ተቀድቷል!",
    quickTitle: "ፈጣን ውይይት ይመርጣሉ?",
    whatsapp: "በዋትስአፕ ይነጋገሩ",
    telegram: "በቴሌግራም ይላኩ",
    bookCall: "የስትራቴጂ ጥሪ ይያዙ",
    whatsappMessage: "ሰላም አሊጎ፣ ስለ አንድ ፕሮጀክት ማውራት እፈልጋለሁ።",
    follow: "ጉዞአችንን ይከተሉ",
    formTitle: "መልእክት ይላኩልን",
    formSubtitle: "ከታች ያለውን ፎርም ይሙሉ፤ በቅርቡ እንመልስልዎታለን።",
    responseTime: "በ5–10 ደቂቃ ውስጥ እንመልሳለን",
    trust: [
      { title: "ነጻ የስትራቴጂ ጥሪ", text: "ውይይቱን ለመጀመር ክፍያ የለም።" },
      { title: "በደቂቃዎች ምላሽ", text: "እውነተኛ ሰው ይመልሳል፣ ቦት አይደለም።" },
      { title: "ጫና የለም", text: "ግልጽ ምክር፣ ረጅም ሽያጭ ንግግር የለም።" },
    ],
  },
};

const socialLinks = [
  {
    href: "https://www.facebook.com/aligoodigitalagency/",
    label: "Facebook",
    Icon: FacebookIcon,
  },
  {
    href: "https://x.com/HannibalTi24966",
    label: "X",
    Icon: XIcon,
  },
  {
    href: "https://et.linkedin.com/company/aligoo",
    label: "LinkedIn",
    Icon: LinkedinIcon,
  },
  {
    href: "https://www.youtube.com/@aligoodigital",
    label: "YouTube",
    Icon: YoutubeIcon,
  },
];

function ContactInfoCard({
  icon: Icon,
  title,
  content,
  href,
  external,
  copyValue,
  copyLabel,
  copiedLabel,
}: {
  icon: any;
  title: string;
  content: string;
  href?: string;
  external?: boolean;
  copyValue?: string;
  copyLabel?: string;
  copiedLabel?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!copyValue) return;

    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be blocked. Ignore.
    }
  };

  const contentNode = href ? (
    <a
      className="text-sm font-medium leading-relaxed text-muted-foreground transition-colors hover:text-brand-primary"
      href={href}
      rel={external ? "noopener noreferrer" : undefined}
      target={external ? "_blank" : undefined}
    >
      {content}
    </a>
  ) : (
    <p className="text-sm font-medium leading-relaxed text-muted-foreground">
      {content}
    </p>
  );

  return (
    <div className="group/info flex items-start gap-4 rounded-2xl border border-foreground/10 bg-gradient-to-b from-foreground/[0.04] to-transparent p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/40 hover:shadow-[0_16px_40px_-24px_rgba(255,89,94,0.45)]">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gradient-from/15 to-brand-gradient-to/15 text-brand-primary transition-transform duration-300 group-hover/info:scale-105">
        <Icon size={20} />
      </div>
      <div className="min-w-0 flex-1">
        <h5 className="mb-1 text-sm font-bold text-foreground">{title}</h5>
        {contentNode}
      </div>
      {copyValue && (
        <button
          aria-label={copyLabel}
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-foreground/10 px-2.5 py-1 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-brand-primary/40 hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          type="button"
          onClick={handleCopy}
        >
          {copied ? (
            <Check aria-hidden="true" className="size-3" />
          ) : (
            <Copy aria-hidden="true" className="size-3" />
          )}
          <span>{copied ? copiedLabel : copyLabel}</span>
        </button>
      )}
    </div>
  );
}

export default function ContactSection({
  heading,
  subheading,
  address,
  availability,
  phone,
  email,
  lang = "en",
}: ContactSectionProps) {
  const text = labels[lang] ?? labels.en;

  const telHref = `tel:${(phone || "").replace(/[^+\d]/g, "")}`;
  const mailHref = `mailto:${email}`;
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    address || "Addis Ababa, Ethiopia",
  )}`;
  const whatsappHref = `https://wa.me/251910584712?text=${encodeURIComponent(
    text.whatsappMessage,
  )}`;

  return (
    <section className="relative overflow-hidden bg-background-light py-12 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      {/* Background Decor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] translate-x-1/3 -translate-y-1/3 rounded-full bg-gradient-to-br from-brand-gradient-from/10 to-brand-gradient-to/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[500px] w-[500px] -translate-x-1/3 translate-y-1/3 rounded-full bg-gradient-to-tr from-brand-gradient-to/10 to-brand-gradient-from/10 blur-[120px]"
      />

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <BadgeAtom
            align="center"
            color="gradient"
            icon={<MessageCircle className="h-4 w-4" />}
            variant="filled"
          >
            {text.badge}
          </BadgeAtom>
          <HeadingAtom
            align="center"
            className="mt-3 uppercase tracking-widest"
            size="lg"
            title={heading}
          />
          <p className="mt-3 text-lg font-medium text-muted-foreground md:text-xl">
            {subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Info */}
          <div className="space-y-8 lg:sticky lg:top-24 lg:col-span-5">
            <div>
              <HeadingAtom
                as="h3"
                className="mb-5 flex items-center gap-2"
                size="sm"
                title={text.connect}
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <ContactInfoCard
                  content={address}
                  external
                  href={mapHref}
                  icon={MapPin}
                  title={text.visit}
                />
                <ContactInfoCard
                  content={phone}
                  href={telHref}
                  icon={Phone}
                  title={text.call}
                />
                <ContactInfoCard
                  content={email}
                  copyLabel={text.copy}
                  copyValue={email}
                  copiedLabel={text.copied}
                  href={mailHref}
                  icon={Mail}
                  title={text.email}
                />
                <ContactInfoCard
                  content={availability}
                  icon={Clock}
                  title={text.availability}
                />
              </div>
            </div>

            {/* Quick contact */}
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                {text.quickTitle}
              </p>
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-10px_rgba(255,89,94,0.65)] transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                  href={whatsappHref}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <MessageCircle aria-hidden="true" className="size-4" />
                  {text.whatsapp}
                </a>
                <a
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/15 px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand-primary/50 hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                  href="https://t.me/AligooClientBot?start=web"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Send aria-hidden="true" className="size-4" />
                  {text.telegram}
                </a>
                <Link
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/15 px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand-primary/50 hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                  href={`/${lang}/strategy-session`}
                >
                  <CalendarClock aria-hidden="true" className="size-4" />
                  {text.bookCall}
                </Link>
              </div>
            </div>

            {/* Socials */}
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                {text.follow}
              </p>
              <div className="flex gap-3">
                {socialLinks.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    aria-label={label}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-foreground/10 bg-foreground/[0.04] text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-gradient-to-br hover:from-brand-gradient-from hover:to-brand-gradient-to hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                    href={href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-foreground/10 bg-white/80 p-6 shadow-2xl shadow-brand-primary/5 backdrop-blur-xl dark:bg-white/5 sm:p-8 md:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
              />

              <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-2xl font-black tracking-tight text-foreground md:text-3xl">
                    {text.formTitle}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground md:text-base">
                    {text.formSubtitle}
                  </p>
                </div>
                <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-brand-primary/20 bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">
                  <Clock aria-hidden="true" className="size-3.5" />
                  {text.responseTime}
                </span>
              </div>

              <ContactForm lang={lang} />

              {/* Trust strip */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-foreground/10 pt-6 sm:grid-cols-3">
                {text.trust.map((item, index) => {
                  const TrustIcon = [PhoneCall, Clock, ShieldCheck][index];

                  return (
                    <div key={item.title} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-gradient-from/15 to-brand-gradient-to/15 text-brand-primary">
                        <TrustIcon aria-hidden="true" className="size-4" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-foreground">
                          {item.title}
                        </p>
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
