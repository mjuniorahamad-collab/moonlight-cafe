"use client";

export default function OpenBookBtn({ children, className }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event("open-book"))}
    >
      {children}
    </button>
  );
}
