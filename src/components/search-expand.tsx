"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function SearchExpand({
  placeholder,
  action = "/library",
  className,
}: {
  placeholder: string;
  action?: string;
  className?: string;
}) {
  const router = useRouter();
  const inputId = useId();
  const rootRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function closeIfEmpty() {
    if (!query.trim()) setOpen(false);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const needle = query.trim();
    router.push(needle ? `${action}?q=${encodeURIComponent(needle)}` : action);
  }

  return (
    <form
      ref={rootRef}
      className={cn("search-expand", open && "is-open", className)}
      action={action}
      onSubmit={onSubmit}
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node)) closeIfEmpty();
      }}
    >
      <button
        className="search-expand-btn"
        type="button"
        aria-expanded={open}
        aria-controls={inputId}
        aria-label={placeholder}
        onClick={() => {
          if (!open) {
            setOpen(true);
            return;
          }
          if (query.trim()) rootRef.current?.requestSubmit();
        }}
      >
        <Search size={18} aria-hidden="true" />
      </button>
      <input
        ref={inputRef}
        id={inputId}
        name="q"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        autoComplete="off"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            setQuery("");
            setOpen(false);
            inputRef.current?.blur();
          }
        }}
      />
    </form>
  );
}
