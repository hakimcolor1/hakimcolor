/* Black backdrop: a faint green grid at the top and two soft green glows. */
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden>
      <div className="gridlines" />
      <div
        className="absolute left-1/2 top-[-30vh] h-[70vh] w-[80vw] -translate-x-1/2 rounded-full opacity-[0.16] blur-[120px]"
        style={{ background: '#22C55E' }}
      />
      <div
        className="blob"
        style={{ width: '30vw', height: '30vw', right: '-10vw', bottom: '-10vw', background: '#22C55E', opacity: 0.08 }}
      />
    </div>
  );
}
