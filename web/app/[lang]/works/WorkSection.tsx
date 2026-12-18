// components/WorkSection.tsx

"use client";
import React, { useState, useRef, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import CardMolecule from "@/components/molecules/CardMolecule";

import { AccentText, SectionHeading } from "@/components/ui/typography";

// Build the page list for HeroUI v3 style pagination with ellipsis.
function getPageNumbers(page: number, totalPages: number): (number | "ellipsis")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: (number | "ellipsis")[] = [1];

  if (page > 3) pages.push("ellipsis");

  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);

  for (let i = start; i <= end; i++) pages.push(i);

  if (page < totalPages - 2) pages.push("ellipsis");

  pages.push(totalPages);

  return pages;
}

// Define the CaseStudy type (ensure it matches your backend definition)
type CaseStudy = {
  _id: string;
  title: string;
  imageUrl: string;
  service: string;
  slug: string;
  excerpt?: string;
  stats?: any;
};

interface WorkSectionProps {
  caseStudies: CaseStudy[];
  postsPerPage: number;
  lang?: "en" | "am";
}

export default function WorkSection({
  caseStudies,
  postsPerPage,
  lang = "en",
}: WorkSectionProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedFilter, setSelectedFilter] = useState("All Services");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Build the service filter list from every case study, not only one page.
  const filterOptions = useMemo(() => {
    const services = Array.from(
      new Set(caseStudies.map((study) => study.service).filter(Boolean)),
    ).sort((a, b) => a.localeCompare(b));

    return ["All Services", ...services];
  }, [caseStudies]);

  const filteredCaseStudies = useMemo(() => {
    return selectedFilter === "All Services"
      ? caseStudies
      : caseStudies.filter((study) => study.service === selectedFilter);
  }, [caseStudies, selectedFilter]);

  const totalPages = Math.ceil(filteredCaseStudies.length / postsPerPage);

  const paginatedCaseStudies = filteredCaseStudies.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage,
  );

  const toggleDropdown = useCallback(() => {
    setIsDropdownOpen((prev) => !prev);
  }, []);

  const handleFilterSelect = useCallback((filter: string) => {
    setSelectedFilter(filter);
    setIsDropdownOpen(false);
    setCurrentPage(1); // Reset to first page when filter changes
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const textVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: "easeInOut" },
    },
  };

  return (
    <section className="px-4 py-12 text-center sm:px-8 bg-background-light dark:bg-background-dark">
      {/* Section Header */}
      <motion.div
        className="space-y-1 sm:space-y-2 mb-5 xs:mb-6 sm:mb-8"
        initial="hidden"
        viewport={{ once: true }}
        whileInView="visible"
      >
        <motion.div variants={textVariants}>
          <SectionHeading className="text-heading font-bold tracking-tight uppercase">
            BEFORE VS AFTER
          </SectionHeading>
        </motion.div>
        <motion.div variants={textVariants}>
          <AccentText className="normal-case">
            From “Meh” to Memorable — Our Makeover Magic
          </AccentText>
        </motion.div>
      </motion.div>

      {/* Filter Section */}
      <div className="container mx-auto mb-8 flex flex-row sm:flex-row items-center justify-between gap-4 px-0 sm:px-4">
        <h3 className="text-subheading font-semibold text-text-light dark:text-text-dark text-left w-full sm:w-auto">
          Explore Transformations
        </h3>
        <div ref={dropdownRef} className="relative text-right w-full sm:w-auto">
          {/* HeroUI v3 style Dropdown trigger (secondary button) */}
          <button
            aria-expanded={isDropdownOpen}
            aria-haspopup="menu"
            className="inline-flex h-10 w-full items-center justify-between gap-2 rounded-3xl bg-foreground/10 px-4 text-sm font-medium text-foreground transition-colors hover:bg-foreground/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] md:h-9 sm:w-auto"
            type="button"
            onClick={toggleDropdown}
          >
            <span className="truncate">{selectedFilter}</span>
            <ChevronDown
              aria-hidden="true"
              className={`size-4 shrink-0 text-muted-foreground transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
            />
          </button>
          {isDropdownOpen && (
            <div className="absolute right-0 z-20 mt-2 w-full min-w-56 origin-top-right rounded-[22px] border border-black/10 bg-white p-1 text-left text-sm text-foreground shadow-[0_10px_30px_rgba(0,0,0,0.25)] dark:border-white/10 dark:bg-neutral-900 sm:w-56">
              <div
                aria-labelledby="options-menu-button"
                className="flex flex-col gap-1"
                role="menu"
              >
                {filterOptions.map((option) => {
                  const isSelected = selectedFilter === option;

                  return (
                    <button
                      key={option}
                      aria-checked={isSelected}
                      className="relative flex min-h-9 w-full items-center gap-3 rounded-2xl py-1.5 pl-7 pr-2 text-left text-sm text-foreground transition-colors hover:bg-foreground/10 focus-visible:bg-foreground/10 focus-visible:outline-none active:scale-[0.98]"
                      role="menuitemradio"
                      type="button"
                      onClick={() => handleFilterSelect(option)}
                    >
                      <span className="absolute left-2 top-1/2 flex size-4 -translate-y-1/2 items-center justify-center text-muted-foreground">
                        <Check
                          aria-hidden="true"
                          className={`size-3.5 transition-opacity duration-150 ${isSelected ? "opacity-100" : "opacity-0"}`}
                        />
                      </span>
                      <span className="min-w-0 truncate">{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Case Study Cards Grid */}
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        {paginatedCaseStudies.length > 0 ? (
          paginatedCaseStudies.map((study) => (
            <Link
              key={study._id}
              className="block h-full"
              href={`/${lang}/case-study/${study.slug}`}
            >
              <CardMolecule
                animate={false}
                className="relative h-[420px] w-full group p-0 overflow-hidden border-0"
                padding="none"
                variant="spotlight"
              >
                {/* Background Image */}
                <Image
                  fill
                  alt={study.title}
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  src={
                    study.imageUrl ||
                    "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  }
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  {/* Top Badge */}
                  <div className="self-start opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-100">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider border border-white/10">
                      {study.service || "Case Study"}
                    </span>
                  </div>

                  {/* Bottom Text */}
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                      {study.title}
                    </h3>

                    {/* Slide-up Details */}
                    <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out">
                      <div className="overflow-hidden">
                        <p className="text-gray-300 text-sm line-clamp-3 pt-2 border-t border-white/20 mt-2">
                          {study.excerpt ||
                            "Discover how we helped this client achieve their goals through innovative digital solutions."}
                        </p>
                        <div className="mt-4 flex items-center gap-2 text-brand-primary font-medium text-sm">
                          Read Case Study{" "}
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardMolecule>
            </Link>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No case studies found for this filter.
          </p>
        )}
      </div>

      {/* HeroUI v3 style Pagination */}
      {totalPages > 1 && (
        <div className="container mx-auto mt-12 px-4">
          <nav
            aria-label="Pagination"
            className="flex w-full flex-col items-center justify-between gap-4 sm:flex-row"
          >
            <p className="flex items-center gap-2 self-start text-sm text-muted-foreground sm:self-center">
              Showing {(currentPage - 1) * postsPerPage + 1}-
              {Math.min(currentPage * postsPerPage, filteredCaseStudies.length)}{" "}
              of {filteredCaseStudies.length} results
            </p>
            <div className="flex max-w-full items-center gap-1.5 self-start overflow-x-auto px-1 sm:self-center">
              <button
                aria-label="Go to previous page"
                className="relative isolate inline-flex h-9 w-auto shrink-0 items-center justify-center gap-1.5 rounded-3xl px-3.5 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 md:h-8"
                disabled={currentPage === 1}
                type="button"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              >
                <ChevronLeft aria-hidden="true" className="size-4" />
                <span>Previous</span>
              </button>
              {getPageNumbers(currentPage, totalPages).map((item, index) =>
                item === "ellipsis" ? (
                  <span
                    key={`ellipsis-${index}`}
                    aria-hidden="true"
                    className="inline-flex size-9 items-center justify-center text-sm text-muted-foreground select-none md:size-8"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={item}
                    aria-current={item === currentPage ? "page" : undefined}
                    aria-label={`Go to page ${item}`}
                    className={`relative isolate inline-flex size-9 shrink-0 items-center justify-center rounded-3xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] md:size-8 ${
                      item === currentPage
                        ? "bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_4px_14px_rgba(255,89,94,0.35)]"
                        : "text-muted-foreground hover:bg-foreground/10 hover:text-foreground"
                    }`}
                    type="button"
                    onClick={() => setCurrentPage(item)}
                  >
                    {item}
                  </button>
                ),
              )}
              <button
                aria-label="Go to next page"
                className="relative isolate inline-flex h-9 w-auto shrink-0 items-center justify-center gap-1.5 rounded-3xl px-3.5 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 md:h-8"
                disabled={currentPage === totalPages}
                type="button"
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
              >
                <span>Next</span>
                <ChevronRight aria-hidden="true" className="size-4" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </section>
  );
}
