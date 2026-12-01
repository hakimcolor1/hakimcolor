/* Fixed aurora behind the whole site: soft colour blobs + a fading grid */
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden>
      <div className="gridlines" />
      <div className="blob" style={{ width: '42vw', height: '42vw', left: '-8vw', top: '-12vw', background: '#3dd68c' }} />
      <div
        className="blob"
        style={{ width: '38vw', height: '38vw', right: '-10vw', top: '10vh', background: '#6366f1', animationDelay: '-8s' }}
      />
      <div
        className="blob"
        style={{ width: '34vw', height: '34vw', left: '30vw', bottom: '-14vw', background: '#22d3ee', animationDelay: '-16s', opacity: 0.14 }}
      />
    </div>
  );
}
