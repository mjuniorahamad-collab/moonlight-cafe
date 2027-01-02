export default function BrandMark({ className = "" }) {
  return (
    <span className={"brand-mark " + className} aria-hidden="true">
      <svg viewBox="0 0 40 40" role="presentation">
        <path
          d="M28.8 4.8a15.2 15.2 0 1 0 6.4 25.7A13.2 13.2 0 0 1 28.8 4.8Z"
          fill="currentColor"
        />
        <path d="M30 7v7M26.5 10.5h7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </span>
  );
}
