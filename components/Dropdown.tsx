"use client";

import { useEffect, useId, useRef, useState } from "react";

type DropdownProps = {
  label: string;
  value: string;
  min: number;
  max: number;
  error?: string;
  onChange: (value: string) => void;
};

export default function Dropdown({ label, value, min, max, error, onChange }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputId = useId();

  const options = Array.from({ length: max - min + 1 }, (_, i) => min + i);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col gap-1" ref={rootRef}>
      <div className="relative">
        <button
          id={inputId}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className={`peer flex h-14 w-full items-center rounded-xl border bg-white px-3.5 pt-4 text-left text-sm text-[#121E15] outline-none transition ${
            error
              ? "border-[#C0392B] focus:border-[#C0392B]"
              : "border-[#E1EAE3] focus:border-[#19733A]"
          }`}
        >
          {value || "\u00A0"}
        </button>
        <label
          htmlFor={inputId}
          className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm transition-all ${
            value ? "top-4 -translate-y-1/2 text-xs" : ""
          } ${error ? "text-[#C0392B]" : "text-[#97A39B] peer-focus:text-[#19733A]"}`}
        >
          {label}
        </label>
        <svg
          className={`pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#586A5E] transition-transform ${
            open ? "" : "rotate-180"
          }`}
          viewBox="0 0 14 8"
          fill="none"
        >         
<path d="M13.5675 7.31768C13.5095 7.37579 13.4406 7.42189 13.3647 7.45334C13.2888 7.48479 13.2075 7.50098 13.1253 7.50098C13.0432 7.50098 12.9619 7.48479 12.886 7.45334C12.8101 7.42189 12.7412 7.37579 12.6832 7.31768L6.87535 1.50909L1.06753 7.31768C0.95026 7.43496 0.7912 7.50084 0.625347 7.50084C0.459495 7.50084 0.300435 7.43496 0.18316 7.31768C0.0658846 7.2004 3.26935e-09 7.04134 0 6.87549C-3.26935e-09 6.70964 0.0658846 6.55058 0.18316 6.4333L6.43316 0.183304C6.49121 0.125194 6.56014 0.0790947 6.63601 0.047642C6.71188 0.0161893 6.79321 0 6.87535 0C6.95748 0 7.03881 0.0161893 7.11469 0.047642C7.19056 0.0790947 7.25949 0.125194 7.31754 0.183304L13.5675 6.4333C13.6256 6.49135 13.6717 6.56028 13.7032 6.63615C13.7347 6.71203 13.7508 6.79336 13.7508 6.87549C13.7508 6.95763 13.7347 7.03896 13.7032 7.11483C13.6717 7.1907 13.6256 7.25963 13.5675 7.31768Z"
 fill="#97A39B"/>
        </svg>

        {open && (
          <ul
            role="listbox"
            className="absolute top-[calc(100%+4px)] right-0 z-10 max-h-56 w-22 overflow-y-auto rounded-xl border border-[#E1EAE3] bg-white p-1 shadow-[0px_4px_12px_rgba(0,0,0,0.08)]"
          >
            {options.map((option) => (
              <li key={option}>
                <button
                  type="button"
                  role="option"
                  aria-selected={String(option) === value}
                  onClick={() => {
                    onChange(String(option));
                    setOpen(false);
                  }}
                  className={`flex w-full items-center rounded-lg px-3 py-2 text-left text-sm transition ${
                    String(option) === value
                      ? "bg-[#F4F7F4] font-semibold text-[#19733A]"
                      : "text-[#121E15] hover:bg-[#F4F7F4]"
                  }`}
                >
                  {option}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {error && <p className="px-1 text-xs text-[#C0392B]">{error}</p>}
    </div>
  );
}
