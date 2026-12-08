"use client";

import { useEffect, useId, useRef, useState, type AriaAttributes, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";
import "@/styles/dropdown.css";

export interface DropdownOption {
  value: string;
  label: string;
}

export interface DropdownProps {
  id: string;
  name: string;
  options: readonly DropdownOption[];
  placeholder: string;
  defaultValue?: string;
  value?: string;
  disabled?: boolean;
  "aria-invalid"?: AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  onValueChange?: (value: string) => void;
}

/** Form compatible listbox with a fully styled Mineral Glass popup. */
export default function Dropdown({ id, name, options, placeholder, defaultValue = "", value: controlledValue, disabled, onValueChange, ...aria }: DropdownProps) {
  const [localValue, setValue] = useState(defaultValue);
  const value = controlledValue ?? localValue;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [placement, setPlacement] = useState<"up" | "down">("down");
  const root = useRef<HTMLSpanElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const listId = useId();
  const selectedIndex = options.findIndex(option => option.value === value);

  useEffect(() => {
    const form = root.current?.closest("form");
    if (!form) return;
    const reset = () => { setValue(defaultValue); setOpen(false); };
    form.addEventListener("reset", reset);
    return () => form.removeEventListener("reset", reset);
  }, [defaultValue]);

  useEffect(() => {
    if (!open) return;
    list.current?.focus();
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [open]);

  useEffect(() => {
    if (open) list.current?.querySelectorAll<HTMLElement>("[role=option]")[active]?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  function show(initialIndex = selectedIndex >= 0 ? selectedIndex : 0) {
    if (disabled || options.length === 0) return;
    const box = trigger.current?.getBoundingClientRect();
    setPlacement(box && window.innerHeight - box.bottom < 280 && box.top > 280 ? "up" : "down");
    setActive(initialIndex);
    setOpen(true);
  }

  function choose(index: number) {
    const next = options[index];
    if (!next) return;
    setValue(next.value);
    onValueChange?.(next.value);
    setOpen(false);
    trigger.current?.focus();
  }

  function handleTriggerKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      show(event.key === "ArrowUp" ? options.length - 1 : selectedIndex >= 0 ? selectedIndex : 0);
    }
  }

  function handleListKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setActive(current => event.key === "Home" ? 0 : event.key === "End" ? options.length - 1 : (current + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(active);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      trigger.current?.focus();
    }
  }

  return (
    <span ref={root} className="flux-dropdown" data-open={open} data-placement={placement}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <input type="hidden" name={name} value={value} readOnly />
      <button ref={trigger} id={id} type="button" className="flux-dropdown__trigger" disabled={disabled}
        aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? listId : undefined} {...aria}
        onClick={() => open ? setOpen(false) : show()} onKeyDown={handleTriggerKey}>
        <span className={value ? "" : "flux-dropdown__placeholder"}>{options[selectedIndex]?.label ?? placeholder}</span>
        <ChevronDown size={18} aria-hidden="true" focusable="false" />
      </button>
      {open && <div ref={list} id={listId} className="flux-dropdown__list" role="listbox" tabIndex={-1}
        aria-label={placeholder} aria-activedescendant={`${listId}-option-${active}`} onKeyDown={handleListKey}>
        {options.map((option, index) => <button type="button" tabIndex={-1} id={`${listId}-option-${index}`} key={option.value} role="option"
          aria-selected={value === option.value} data-active={active === index} className="flux-dropdown__option"
          onMouseEnter={() => setActive(index)} onClick={() => choose(index)}>
          <span>{option.label}</span><Check size={16} aria-hidden="true" />
        </button>)}
      </div>}
    </span>
  );
}
