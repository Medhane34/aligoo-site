// components/contact/useContactForm.ts
"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useMemo } from "react";

import {
  createContactFormSchema,
  ContactFormInputs,
} from "./contactFormSchema";
import { useToast } from "@/components/providers/ToastProvider";
import { trackEvent } from "@/lib/analytics";

const copy = {
  en: {
    successTitle: "Message Sent!",
    successMessage:
      "Sit tight — one of our team members will reach out within 5–10 minutes.",
    errorTitle: "Submission Failed",
    errorMessage:
      "Looks like the form didn’t go through. Please try again or email us directly.",
    invalidResponse: "Server returned an invalid response.",
    genericError: "Something went wrong. Please try again.",
  },
  am: {
    successTitle: "መልእክት ተልኳል!",
    successMessage: "ቆይ — ከቡድናችን አንድ አባል በ5–10 ደቂቃ ውስጥ ያገኝዎታል።",
    errorTitle: "መላክ አልተሳካም",
    errorMessage:
      "መልእክቱ አልተላከም። እንደገና ይሞክሩ ወይም በኢሜይል ያገኙን።",
    invalidResponse: "አገልጋዩ ትክክል ያልሆነ ምላሽ ሰጥቷል።",
    genericError: "የተሳሳተ ነገር ተከስቷል። እንደገና ይሞክሩ።",
  },
};

export function useContactForm(lang: "en" | "am" = "en") {
  const { addToast } = useToast();
  const text = copy[lang] ?? copy.en;

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    register,
  } = useForm<ContactFormInputs>({
    resolver: zodResolver(createContactFormSchema(lang)),
    defaultValues: {
      countryCode: "+251-0",
      companyName: "",
      serviceEnquiry: "",
      preferredCommunication: "telegram",
    },
  });

  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  // Watchers for selects
  const currentCountryCodeValue = useWatch({
    control,
    name: "countryCode",
    defaultValue: "+251-0",
  });
  const currentServiceEnquiryValue = useWatch({
    control,
    name: "serviceEnquiry",
    defaultValue: "",
  });
  const currentPreferredCommunicationValue = useWatch({
    control,
    name: "preferredCommunication",
    defaultValue: "telegram",
  });

  // Memoized select keys
  const selectedPreferredCommunicationKey = useMemo(() => {
    return currentPreferredCommunicationValue;
  }, [currentPreferredCommunicationValue]);

  const selectedCountryDisplayKey = useMemo(() => {
    return currentCountryCodeValue;
  }, [currentCountryCodeValue]);

  const selectedServiceEnquiryKey = useMemo(() => {
    return currentServiceEnquiryValue;
  }, [currentServiceEnquiryValue]);

  const resetStatus = () => {
    setSubmissionStatus("idle");
    setErrorMessage("");
  };

  // ==================== FORM SUBMISSION WITH ANALYTICS ====================
  const onSubmit = async (data: ContactFormInputs) => {
    setSubmissionStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      let errorData = null;

      try {
        const responseBody = await response.text();
        errorData = responseBody ? JSON.parse(responseBody) : null;
      } catch (jsonError) {
        setErrorMessage(text.invalidResponse);
        setSubmissionStatus("error");
        return;
      }

      if (response.ok) {
        // SUCCESS - Track the event
        trackEvent("contact_form_submit", {
          event_category: "lead_generation",
          event_label: "contact_form",
          form_name: "main_contact_form",
          status: "success",
          service_enquiry: data.serviceEnquiry,
          preferred_communication: data.preferredCommunication,
        });

        setSubmissionStatus("success");
        reset();
        addToast({
          type: "success",
          title: text.successTitle,
          message: text.successMessage,
        });
      } else {
        // ERROR - Track the failed submission
        trackEvent("contact_form_submit", {
          event_category: "lead_generation",
          event_label: "contact_form",
          form_name: "main_contact_form",
          status: "error",
          error_message: errorData?.message || "Server error",
        });

        setErrorMessage(errorData?.message || text.genericError);
        setSubmissionStatus("error");
      }
    } catch (error) {
      // Network / Unexpected error
      trackEvent("contact_form_submit", {
        event_category: "lead_generation",
        event_label: "contact_form",
        form_name: "main_contact_form",
        status: "error",
        error_message: error instanceof Error ? error.message : "Network error",
      });

      addToast({
        type: "error",
        title: text.errorTitle,
        message: text.errorMessage,
      });
      setErrorMessage(text.errorMessage);
      setSubmissionStatus("error");
    }
  };

  return {
    control,
    handleSubmit,
    errors,
    isSubmitting,
    reset,
    setValue,
    register,
    submissionStatus,
    errorMessage,
    onSubmit,
    resetStatus,
    selectedCountryDisplayKey,
    selectedServiceEnquiryKey,
    selectedPreferredCommunicationKey,
  };
}
