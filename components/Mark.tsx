/** Signo personal: una A cuyo travesaño es la aprobación. */
export default function Mark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M4 28 16 4l12 24" stroke="currentColor" strokeWidth="3.4" />
      <path d="M12.2 20.5h7.6" stroke="#FFC53D" strokeWidth="3.4" />
    </svg>
  );
}
