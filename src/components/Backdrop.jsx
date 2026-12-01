/* Calm black backdrop with one very faint green light at the top. */
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden>
      <div
        className="absolute left-1/2 top-[-40vh] h-[70vh] w-[70vw] -translate-x-1/2 rounded-full opacity-[0.07] blur-[120px]"
        style={{ background: '#22C55E' }}
      />
    </div>
  );
}
