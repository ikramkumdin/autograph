import type { BookLook } from "@/lib/bookLook";

// A closed book, drawn like the real object: cloth, leather, linen or kraft
// cover, a stamped title, the page block showing at the fore-edge.
export function ClosedBook({ look, title }: { look: BookLook; title: string }) {
  return (
    <span className={`rb rb-${look.material}`} aria-hidden="true">
      <span className="rb-block" />
      <span className="rb-cover" style={{ background: look.cover }}>
        <span className="rb-grain" />
        <span className="rb-hinge" />
        <span className="rb-frame" style={{ borderColor: look.foil }} />
        <span
          className={`rb-title rb-${look.titleFont}`}
          style={{ color: look.foil }}
        >
          {title}
        </span>
      </span>
      <span className="rb-ribbon" style={{ background: look.ribbon }} />
    </span>
  );
}

// A photo, or a plain labelled frame until a real one is added.
export function Photo({
  src,
  label,
  className = "",
}: {
  src: string | null;
  label: string;
  className?: string;
}) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`lx-photo ${className}`} src={src} alt={label} />;
  }
  return (
    <span className={`lx-photo lx-photo-empty ${className}`} role="img" aria-label={label}>
      <span>{label}</span>
    </span>
  );
}

export type OpenBookText = {
  belongs: string;
  owner: string;
  aboutTitle: string;
  about: string;
  caption: string;
  friendName: string;
  rows: { q: string; a: string }[];
  wish: string;
  ownerPhoto: string;
  friendPhoto: string;
};

// The book lying open: the owner's page on the left, a friend's on the right.
export function OpenBook({
  look,
  text,
  ownerPhoto,
  friendPhoto,
}: {
  look: BookLook;
  text: OpenBookText;
  ownerPhoto: string | null;
  friendPhoto: string | null;
}) {
  const ink = { color: look.ink };
  return (
    <div className="ob" style={{ "--page": look.page } as React.CSSProperties}>
      <div className="ob-cover" style={{ background: look.cover }}>
        <span className="rb-grain" />
      </div>
      <div className="ob-ribbon" style={{ background: look.ribbon }} />
      <div className="ob-spread">
        <section className="ob-page ob-left" aria-label={text.owner}>
          <span className="ob-grain" />
          <p className="ob-hand ob-small" style={ink}>{text.belongs}</p>
          <p className="ob-hand ob-name" style={ink}>{text.owner}</p>
          <figure className="ob-polaroid">
            <span className="ob-tape" />
            <Photo src={ownerPhoto} label={text.ownerPhoto} />
            <figcaption className="ob-hand" style={ink}>{text.caption}</figcaption>
          </figure>
          <p className="ob-hand ob-label" style={ink}>{text.aboutTitle}</p>
          <p className="ob-hand ob-body" style={ink}>{text.about}</p>
        </section>
        <section className="ob-page ob-right" aria-label={text.friendName}>
          <span className="ob-grain" />
          <figure className="ob-snap">
            <span className="ob-tape ob-tape-r" />
            <Photo src={friendPhoto} label={text.friendPhoto} />
          </figure>
          <p className="ob-hand ob-name ob-friend" style={ink}>{text.friendName}</p>
          <dl className="ob-rows">
            {text.rows.map((r) => (
              <div key={r.q}>
                <dt>{r.q}</dt>
                <dd className="ob-hand" style={ink}>{r.a}</dd>
              </div>
            ))}
          </dl>
          <p className="ob-hand ob-wish" style={ink}>{text.wish}</p>
          <svg className="ob-sign" viewBox="0 0 160 50" aria-hidden="true">
            <path
              d="M6 34c10-22 18-26 20-14s-6 22-2 20 14-26 22-24-4 22 2 20 12-16 18-14 2 12 8 10 10-12 16-10 4 8 10 6 20-8 34-12"
              fill="none"
              stroke={look.ink}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </section>
      </div>
    </div>
  );
}
