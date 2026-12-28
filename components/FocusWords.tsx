/** Simpli-style headline: each word comes into focus in turn (CSS only, so it renders on the server). */
export default function FocusWords({ text, start = 0, step = 0.12, mark }: { text: string; start?: number; step?: number; mark?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => {
        const bare = w.replace(/[.,!?]+$/, "");
        const tail = w.slice(bare.length);
        const marked = mark && bare === mark;
        return (
          <span key={i}>
            <span className="word" style={{ animationDelay: `${start + i * step}s` }}>
              {marked ? <><span className="marker">{bare}</span>{tail}</> : w}
            </span>{" "}
          </span>
        );
      })}
    </>
  );
}
