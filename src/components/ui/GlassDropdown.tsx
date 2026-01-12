import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
 
type Option = { value: string; label: string };
 
interface GlassDropdownProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  withOverlay?: boolean;
}
 
export function GlassDropdown({
  label,
  value,
  onChange,
  options,
  placeholder = 'Выберите…',
  disabled = false,
  error,
  withOverlay = true,
}: GlassDropdownProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number; width: number; openUp: boolean } | null>(null);
 
  const selected = useMemo(
    () => options.find((o) => o.value === value) ?? null,
    [options, value]
  );
 
  const computePosition = () => {
    const el = buttonRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
 
    // Rough height estimate to decide up/down placement
    const estimatedPanelHeight = Math.min(320, 12 + options.length * 44);
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUp = spaceBelow < estimatedPanelHeight && rect.top > spaceBelow;
 
    setPos({
      top: openUp ? Math.max(12, rect.top - estimatedPanelHeight - 8) : Math.min(window.innerHeight - 12, rect.bottom + 8),
      left: Math.min(window.innerWidth - 12, Math.max(12, rect.left)),
      width: rect.width,
      openUp,
    });
  };
 
  useEffect(() => {
    if (!open) return;
    computePosition();
 
    const onResizeOrScroll = () => computePosition();
    window.addEventListener('resize', onResizeOrScroll);
    window.addEventListener('scroll', onResizeOrScroll, true);
 
    return () => {
      window.removeEventListener('resize', onResizeOrScroll);
      window.removeEventListener('scroll', onResizeOrScroll, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, options.length]);
 
  useEffect(() => {
    if (!open) return;
 
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
 
    const onPointerDown = (e: MouseEvent | PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (buttonRef.current?.contains(target)) return;
      if (panelRef.current?.contains(target)) return;
      setOpen(false);
    };
 
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('pointerdown', onPointerDown);
 
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);
 
  const panel = open && pos
    ? createPortal(
        <AnimatePresence>
          {open && (
            <>
              {withOverlay && (
                <motion.div
                  className="fixed inset-0 z-[100] bg-black/35 backdrop-blur-[2px]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setOpen(false)}
                />
              )}
 
              <motion.div
                ref={panelRef}
                className="fixed z-[110] glass-strong rounded-xl border border-white/10 shadow-2xl overflow-hidden"
                style={{ top: pos.top, left: pos.left, width: pos.width, maxWidth: 'calc(100vw - 24px)' }}
                initial={{ opacity: 0, y: pos.openUp ? -8 : 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: pos.openUp ? -8 : 8, scale: 0.98 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
              >
                <div className="p-2">
                  {options.map((opt) => {
                    const isActive = opt.value === value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-center justify-between ${
                          isActive
                            ? 'bg-accent/20 text-white border border-accent/30'
                            : 'hover:bg-white/5 text-gray-200'
                        }`}
                        onClick={() => {
                          onChange(opt.value);
                          setOpen(false);
                          buttonRef.current?.focus();
                        }}
                      >
                        <span className="text-sm font-medium">{opt.label}</span>
                        {isActive && <span className="text-xs text-accent">Выбрано</span>}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body
      )
    : null;
 
  return (
    <div className="w-full">
      {label && <label className="block mb-2 text-sm font-medium text-gray-300">{label}</label>}
 
      <button
        ref={buttonRef}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          if (disabled) return;
          setOpen((v) => !v);
        }}
        onKeyDown={(e) => {
          if (disabled) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(true);
          }
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={`glass-input flex items-center justify-between gap-3 ${error ? 'border-red-500' : ''} ${
          disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
        }`}
      >
        <span className={`text-sm ${selected ? 'text-white' : 'text-gray-400'}`}>
          {selected?.label ?? placeholder}
        </span>
 
        <motion.svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="text-gray-300"
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.15 }}
        >
          <path
            d="M4 6L8 10L12 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </button>
 
      {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
      {panel}
    </div>
  );
}


