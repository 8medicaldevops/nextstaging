// Santa cap resting on the "8" of the logo. Goes inside a relatively positioned box that is
// exactly the size of the logo; `aspect` is that logo's width / height. The "8" has the same
// proportions in every logo file, so all offsets are in units of the logo height.
export default function SantaHat({ aspect }) {
  return (
    <svg
      viewBox="0 0 64 52"
      aria-hidden="true"
      data-testid="santa-hat"
      className="pointer-events-none absolute max-w-none"
      style={{
        left: `${(0.03 / aspect) * 100}%`,
        top: "-41%",
        width: `${(0.7 / aspect) * 100}%`,
        transform: "rotate(-8deg)",
      }}
    >
      <path d="M9 40C11 20 23 5 38 5c12 0 19 8 20 21-5-5-10-6-14-4 4 6 6 12 7 18Z" fill="#E0182D" />
      <path d="M44 22c-4-4-9-6-14-5 6 3 12 12 13 23h8c-1-6-3-12-7-18Z" fill="#B50F21" />
      <rect x="4" y="36" width="52" height="13" rx="6.5" fill="#fff" stroke="#D5D3E0" strokeWidth="1.5" />
      <circle cx="57" cy="28" r="6" fill="#fff" stroke="#D5D3E0" strokeWidth="1.5" />
    </svg>
  );
}
