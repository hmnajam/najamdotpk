"use client";

import { useEffect, useId, useRef, useState } from "react";

export type DropdownOption = {
  value: string;
  label: string;
  meta?: string;
};

type CustomDropdownProps = {
  id?: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  options: (string | DropdownOption)[];
  placeholder?: string;
  required?: boolean;
  variant?: "light" | "dark";
  className?: string;
};

export default function CustomDropdown({
  id,
  name,
  value,
  onChange,
  options,
  placeholder = "Please Select",
  required = false,
  variant = "light",
  className = "",
}: CustomDropdownProps) {
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const listboxId = `${triggerId}-listbox`;

  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const normalizedOptions: DropdownOption[] = options.map((opt) =>
    typeof opt === "string" ? { value: opt, label: opt } : opt
  );

  const selectedOption = normalizedOptions.find((opt) => opt.value === value);
  const isDark = variant === "dark";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const openMenu = () => {
    const currentIdx = normalizedOptions.findIndex(
      (opt) => opt.value === value
    );
    setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);
    setIsOpen(true);
  };

  const selectOption = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  const handleTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!isOpen) {
        openMenu();
      } else {
        setHighlightedIndex((prev) => (prev + 1) % normalizedOptions.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        openMenu();
      } else {
        setHighlightedIndex(
          (prev) =>
            (prev - 1 + normalizedOptions.length) % normalizedOptions.length
        );
      }
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!isOpen) {
        openMenu();
      } else if (
        highlightedIndex >= 0 &&
        highlightedIndex < normalizedOptions.length
      ) {
        selectOption(normalizedOptions[highlightedIndex].value);
      }
    } else if (event.key === "Tab") {
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {/* Hidden native input so standard HTML form `required` validation works seamlessly */}
      {required && (
        <input
          type="text"
          name={name}
          value={value}
          required
          readOnly
          tabIndex={-1}
          aria-hidden="true"
          onInvalid={(e) => {
            e.preventDefault();
            openMenu();
          }}
          className="pointer-events-none absolute bottom-0 left-1/2 h-0 w-0 opacity-0"
        />
      )}

      {/* Trigger Button */}
      <button
        id={triggerId}
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        onClick={() => (isOpen ? setIsOpen(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className={`flex w-full cursor-pointer items-center justify-between rounded-[6px] border px-3.5 py-2.5 text-left text-[13.5px] outline-none transition-all duration-200 ${
          isDark
            ? isOpen
              ? "border-[#a78bfa] bg-[#14111d] text-white ring-2 ring-[#a78bfa]/20"
              : "border-white/20 bg-[#14111d] text-white hover:border-white/35"
            : isOpen
              ? "border-[#9b4dca] bg-white text-[#111111] ring-2 ring-[#9b4dca]/15"
              : "border-[#6b7280]/70 bg-white text-[#111111] hover:border-[#4b5563]"
        }`}
      >
        <span
          className={`truncate ${
            selectedOption
              ? isDark
                ? "text-white"
                : "text-[#111111]"
              : isDark
                ? "text-white/45"
                : "text-[#9ca3af]"
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`ml-2 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen ? "rotate-180" : "rotate-0"
          } ${isDark ? "text-white/70" : "text-[#4b5563]"}`}
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>

      {/* Animated Options Popover */}
      <div
        id={listboxId}
        role="listbox"
        aria-hidden={!isOpen}
        className={`absolute left-0 right-0 top-full z-40 mt-1.5 max-h-60 overflow-y-auto rounded-[8px] border p-1.5 shadow-[0_18px_40px_rgba(15,23,42,0.16)] transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isDark
            ? "border-white/15 bg-[#161320]"
            : "border-black/10 bg-white"
        } ${
          isOpen
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-1.5 scale-[0.98] opacity-0"
        }`}
      >
        {normalizedOptions.map((option, index) => {
          const isSelected = option.value === value;
          const isHighlighted = index === highlightedIndex;

          return (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={isSelected}
              tabIndex={isOpen ? 0 : -1}
              onMouseEnter={() => setHighlightedIndex(index)}
              onClick={() => selectOption(option.value)}
              className={`flex w-full cursor-pointer items-center justify-between rounded-[6px] px-3 py-2 text-left text-[13.5px] transition-colors duration-150 ${
                isDark
                  ? isSelected
                    ? "bg-[#7c63ff]/20 font-medium text-[#d8b4fe]"
                    : isHighlighted
                      ? "bg-white/[0.08] text-white"
                      : "text-white/80"
                  : isSelected
                    ? "bg-[#faf5fc] font-medium text-[#7b2fb3]"
                    : isHighlighted
                      ? "bg-[#f5f6f8] text-[#111111]"
                      : "text-[#374151]"
              }`}
            >
              <span className="truncate">{option.label}</span>

              <span className="ml-3 flex shrink-0 items-center gap-2">
                {option.meta && (
                  <span
                    className={`text-[11px] ${
                      isDark ? "text-white/45" : "text-[#9ca3af]"
                    }`}
                  >
                    {option.meta}
                  </span>
                )}
                {isSelected && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3.5 8.5L6.5 11.5L12.5 5" />
                  </svg>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
