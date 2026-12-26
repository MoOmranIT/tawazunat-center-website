"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function SearchExpand({
  placeholder,
  onOpen,
  action = "/library",
  className,
}: {
  placeholder: string;
  onOpen?: () => void;
  action?: string;
  className?: string;
}) {
  const router = useRouter();
  const inputId = useId();
  const rootRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        if (!query.trim()) setOpen(false);
      }
    }
    window.addEventListener("pointerdown", onPointer);
    return () => window.removeEventListener("pointerdown", onPointer);
  }, [open, query]);

  function close(restoreFocus: boolean) {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const needle = query.trim();
    setOpen(false);
    router.push(needle ? `${action}?q=${encodeURIComponent(needle)}#catalog` : action);
  }

  return (
    <form
      ref={rootRef}
      className={cn("search-expand", open && "is-open", className)}
      action={action}
      role="search"
      onSubmit={onSubmit}
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node) && !query.trim()) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        className="search-expand-btn"
        type="button"
        aria-expanded={open}
        aria-controls={inputId}
        aria-label={placeholder}
        onClick={() => {
          if (!open) {
            onOpen?.();
            setOpen(true);
            return;
          }
          if (query.trim()) rootRef.current?.requestSubmit();
          else close(true);
        }}
      >
        <Search size={18} aria-hidden="true" />
      </button>
      <input
        ref={inputRef}
        id={inputId}
        tabIndex={open ? 0 : -1}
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
            close(true);
          }
        }}
      />
    </form>
  );
}

export function HeroSearch({ placeholder }: { placeholder: string }) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        input.current?.focus();
      }
    }
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  return (
    <form className="hero-search" role="search" action="/library#catalog">
      <button type="submit" aria-label="بحث"><Search size={16} /></button>
      <input ref={input} name="q" type="search" aria-label={placeholder} placeholder={placeholder} />
      <kbd dir="ltr">⌘ K</kbd>
    </form>
  );
}
