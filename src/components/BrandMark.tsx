export default function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#1f4e9a" />
      <path d="M7 33Q24 5 41 33" fill="none" stroke="#f7efe1" strokeWidth="4" strokeLinecap="round" />
      <rect x="6" y="33" width="36" height="4" rx="2" fill="#f7efe1" />
      <circle cx="24" cy="11" r="3.5" fill="#c8102e" />
    </svg>
  );
}
