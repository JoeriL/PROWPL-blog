"use client";

import React from "react";

interface RedactedValueProps {
  value: string | null;
  widthClass?: string;
  hrefPrefix?: "mailto:" | "tel:";
  className?: string;
}

export function RedactedValue({
  value,
  widthClass = "w-32",
  hrefPrefix,
  className = "",
}: RedactedValueProps) {
  if (!value) {
    return (
      <span
        role="img"
        aria-label="Geanonimiseerd"
        title="Geanonimiseerd"
        className={`cv-print-exact inline-block h-[11px] rounded-[2px] align-middle bg-neutral-900 dark:bg-slate-200 print:bg-neutral-900 ${widthClass} ${className}`}
      />
    );
  }

  if (hrefPrefix) {
    const href =
      hrefPrefix === "tel:"
        ? `tel:${value.replace(/\s+/g, "")}`
        : `mailto:${value}`;
    return (
      <a
        href={href}
        className={`hover:underline decoration-sky-500/60 underline-offset-2 ${className}`}
      >
        {value}
      </a>
    );
  }

  return <span className={className}>{value}</span>;
}
