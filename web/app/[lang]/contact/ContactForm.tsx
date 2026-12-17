"use client";
import { Controller, useWatch } from "react-hook-form";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Send,
} from "lucide-react";

import { useContactForm } from "./useContactForm";

import InputAtom from "@/components/atoms/InputAtom";
import SelectAtom from "@/components/atoms/SelectAtom";
import TextareaAtom from "@/components/atoms/TextareaAtom";
import ButtonAtom from "@/components/atoms/ButtonAtom";

const countriesData = [
  { code: "+251", name: "Ethiopia", flag: "🇪🇹" },
  { code: "+1", name: "USA", flag: "🇺🇸" },
  { code: "+44", name: "UK", flag: "🇬🇧" },
  { code: "+1", name: "Canada", flag: "🇨🇦" },
  { code: "+61", name: "Australia", flag: "🇦🇺" },
  { code: "+49", name: "Germany", flag: "🇩🇪" },
  { code: "+33", name: "France", flag: "🇫🇷" },
  { code: "+81", name: "Japan", flag: "🇯🇵" },
].map((country, index) => ({
  value: `${country.code}-${index}`,
  label: (
    <span className="flex items-center gap-2 text-base">
      <span>{country.flag}</span> <span>{country.name}</span>{" "}
      <span className="text-muted-foreground text-xs dark:text-white/50">
        ({country.code})
      </span>
    </span>
  ),
  displayLabel: country.code,
  code: country.code,
}));

const labels = {
  en: {
    fullName: "Full Name *",
    fullNamePlaceholder: "Your full name",
    countryCode: "Country *",
    phone: "Phone Number *",
    phonePlaceholder: "912 345 678",
    company: "Company Name (optional)",
    companyPlaceholder: "Your business name",
    service: "Service *",
    servicePlaceholder: "Select a service",
    communication: "Preferred Communication *",
    communicationPlaceholder: "How should we reach you?",
    message: "Message *",
    messagePlaceholder: "Tell us about your project, goals, and timeline...",
    send: "Send Message",
    sending: "Sending...",
    successTitle: "Message sent successfully!",
    successText:
      "Thank you for reaching out. Our team will contact you within 5–10 minutes.",
    sendAnother: "Send another message",
    seeNext: "See what happens next",
    errorFallback: "Something went wrong. Please try again.",
    services: [
      { value: "facebook-ad", label: "Facebook & Instagram Ads" },
      { value: "web-design", label: "Web Design" },
      { value: "tiktok-ad", label: "TikTok Ads" },
      { value: "seo", label: "Search Engine Optimization (SEO)" },
      { value: "digital-marketing", label: "Digital Marketing (all-in-one)" },
      { value: "graphic-design", label: "Graphic Design" },
      { value: "funnel-mapping", label: "Funnel Mapping" },
      { value: "content-marketing", label: "Content Marketing" },
      { value: "other", label: "Other" },
    ],
    communicationOptions: [
      { value: "whatsapp", label: "WhatsApp" },
      { value: "telegram", label: "Telegram" },
      { value: "email", label: "Email" },
      { value: "phone", label: "Direct Phone Call" },
    ],
  },
  am: {
    fullName: "ሙሉ ስም *",
    fullNamePlaceholder: "ሙሉ ስምዎ",
    countryCode: "አገር *",
    phone: "የስልክ ቁጥር *",
    phonePlaceholder: "912 345 678",
    company: "የኩባንያ ስም (አማራጭ)",
    companyPlaceholder: "የንግድዎ ስም",
    service: "አገልግሎት *",
    servicePlaceholder: "አገልግሎት ይምረጡ",
    communication: "የመገናኛ ዘዴ *",
    communicationPlaceholder: "እንዴት እንድናገኝዎት?",
    message: "መልእክት *",
    messagePlaceholder: "ስለ ፕሮጀክትዎ፣ ግቦችዎና ጊዜዎ ይንገሩን...",
    send: "መልእክት ይላኩ",
    sending: "በመላክ ላይ...",
    successTitle: "መልእክት በተሳካ ሁኔታ ተልኳል!",
    successText: "ስላገኙን እናመሰግናለን። ቡድናችን በ5–10 ደቂቃ ውስጥ ያገኝዎታል።",
    sendAnother: "ሌላ መልእክት ይላኩ",
    seeNext: "ቀጣይ ምን ይሆናል ይመልከቱ",
    errorFallback: "የተሳሳተ ነገር ተከስቷል። እንደገና ይሞክሩ።",
    services: [
      { value: "facebook-ad", label: "ፌስቡክ እና ኢንስታግራም ማስታወቂያዎች" },
      { value: "web-design", label: "ዌብ ዲዛይን" },
      { value: "tiktok-ad", label: "ቲክቶክ ማስታወቂያዎች" },
      { value: "seo", label: "ኤስኢኦ (SEO)" },
      { value: "digital-marketing", label: "ዲጂታል ማርኬቲንግ (ሁሉም በአንድ)" },
      { value: "graphic-design", label: "ግራፊክ ዲዛይን" },
      { value: "funnel-mapping", label: "ፈንል ማፒንግ" },
      { value: "content-marketing", label: "ኮንቴንት ማርኬቲንግ" },
      { value: "other", label: "ሌላ" },
    ],
    communicationOptions: [
      { value: "whatsapp", label: "ዋትስአፕ" },
      { value: "telegram", label: "ቴሌግራም" },
      { value: "email", label: "ኢሜይል" },
      { value: "phone", label: "ቀጥተኛ የስልክ ጥሪ" },
    ],
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function ContactForm({ lang = "en" }: { lang?: "en" | "am" }) {
  const text = labels[lang] ?? labels.en;
  const {
    control,
    handleSubmit,
    errors,
    isSubmitting,
    register,
    onSubmit,
    submissionStatus,
    errorMessage,
    resetStatus,
  } = useContactForm(lang);

  const messageValue = useWatch({ control, name: "message" }) || "";

  const getSelectedCountryCode = (displayKey: string | undefined) => {
    const found = countriesData.find((item) => item.value === displayKey);

    return found?.code || "";
  };

  if (submissionStatus === "success") {
    return (
      <motion.div
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center rounded-2xl border border-brand-primary/20 bg-gradient-to-b from-brand-gradient-from/[0.08] to-brand-gradient-to/[0.08] px-6 py-10 text-center"
        initial={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <span className="mb-5 inline-flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_12px_30px_-10px_rgba(255,89,94,0.65)]">
          <CheckCircle2 aria-hidden="true" className="size-8" />
        </span>
        <h4 className="text-2xl font-black tracking-tight text-foreground">
          {text.successTitle}
        </h4>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          {text.successText}
        </p>
        <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
          <ButtonAtom
            icon={<RotateCcw className="size-4" />}
            size="md"
            variant="primary"
            onClick={resetStatus}
          >
            {text.sendAnother}
          </ButtonAtom>
          <a
            className="inline-flex items-center gap-1.5 rounded-full border border-foreground/15 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-brand-primary/50 hover:bg-foreground/5"
            href="#what-happens-next"
          >
            {text.seeNext}
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.form
      className="space-y-4 md:space-y-5"
      initial="hidden"
      noValidate
      variants={containerVariants}
      viewport={{ once: true }}
      whileInView="visible"
      onSubmit={handleSubmit((data) => {
        const countryCode = getSelectedCountryCode(data.countryCode);

        onSubmit({ ...data, countryCode });
      })}
    >
      {submissionStatus === "error" && (
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
          initial={{ opacity: 0, y: -6 }}
          role="alert"
        >
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{errorMessage || text.errorFallback}</span>
        </motion.div>
      )}

      <motion.div variants={itemVariants}>
        <InputAtom
          {...register("fullName")}
          error={errors.fullName?.message}
          label={text.fullName}
          placeholder={text.fullNamePlaceholder}
          size="lg"
        />
      </motion.div>

      <motion.div className="flex gap-3" variants={itemVariants}>
        <div className="w-28 sm:w-36 flex-shrink-0">
          <Controller
            control={control}
            name="countryCode"
            render={({ field }) => (
              <SelectAtom
                error={errors.countryCode?.message}
                label={text.countryCode}
                options={countriesData}
                placeholder="+000"
                value={field.value}
                onChange={field.onChange}
                size="lg"
              />
            )}
          />
        </div>
        <div className="grow">
          <InputAtom
            {...register("phoneNumber")}
            error={errors.phoneNumber?.message}
            label={text.phone}
            placeholder={text.phonePlaceholder}
            size="lg"
            type="tel"
          />
        </div>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
        variants={itemVariants}
      >
        <InputAtom
          {...register("companyName")}
          error={errors.companyName?.message}
          label={text.company}
          placeholder={text.companyPlaceholder}
          size="lg"
        />
        <Controller
          control={control}
          name="serviceEnquiry"
          render={({ field }) => (
            <SelectAtom
              error={errors.serviceEnquiry?.message}
              label={text.service}
              options={text.services}
              placeholder={text.servicePlaceholder}
              size="lg"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </motion.div>

      <motion.div variants={itemVariants}>
        <Controller
          control={control}
          name="preferredCommunication"
          render={({ field }) => (
            <SelectAtom
              error={errors.preferredCommunication?.message}
              label={text.communication}
              options={text.communicationOptions}
              placeholder={text.communicationPlaceholder}
              size="lg"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </motion.div>

      <motion.div variants={itemVariants}>
        <TextareaAtom
          {...register("message")}
          error={errors.message?.message}
          label={text.message}
          placeholder={text.messagePlaceholder}
          rows={5}
          size="lg"
        />
        <div
          className={`mt-1 text-right text-xs ${
            messageValue.length > 500
              ? "text-red-500 dark:text-red-400"
              : "text-muted-foreground"
          }`}
        >
          {messageValue.length}/500
        </div>
      </motion.div>

      <motion.div className="pt-2" variants={itemVariants}>
        <ButtonAtom
          fullWidth
          shimmer
          icon={<Send size={20} />}
          isLoading={isSubmitting}
          size="xl"
          type="submit"
          variant="primary"
        >
          {isSubmitting ? text.sending : text.send}
        </ButtonAtom>
      </motion.div>
    </motion.form>
  );
}
