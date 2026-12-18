// Firma «JS» de Jeshua Salazar: base horizontal con punto de cierre («lo que empezamos, lo cerramos»).
// Misma identidad que el portal de clientes AI Partner (jeshuasalazar.com/portal).
export function Firma({
  height = 28,
  className = "",
}: {
  height?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="40 125 645 295"
      height={height}
      width={Math.round((height * 645) / 295)}
      fill="none"
      role="img"
      aria-label="Firma de Jeshua Salazar"
      className={`firma-js ${className}`}
    >
      <path
        d="M318 145C312 190 250 250 190 305C140 352 90 385 62 398C48 405 52 412 68 407C120 392 160 330 210 300C280 258 360 232 420 205C460 186 490 165 505 145C512 134 522 132 523 140C524 152 500 168 482 182C455 210 430 255 405 285C380 312 330 330 305 345C290 355 292 364 310 360C345 352 372 289 425 289L636 289"
        stroke="currentColor"
        strokeWidth={15}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
      />
      <circle cx="667" cy="289" r="17" fill="#d9b26f" />
    </svg>
  );
}
