"use client";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Buddy from "./Buddy";
import { site } from "@/lib/site";

type Step = { id: string; num: string; label: string; title: string; claims: ReactNode[]; more?: ReactNode; mock: ReactNode };

// Every claim here is checked against the app's source (see the PR notes); keep it that way.
const steps: Step[] = [
  {
    id: "read",
    num: "01",
    label: "Read",
    title: "Open the books you own",
    claims: [
      "EPUB, PDF and plain text files, from Files or your Instapaper account.",
      "Books locked with DRM won't open. This is a reader for files that are yours.",
      "Highlight in five colours. Set the page in Literata, Newsreader, Atkinson Hyperlegible or OpenDyslexic.",
    ],
    mock: (
      <div className="page-card how-mock">
        <Buddy species="cat" mood="reading" className="buddy-perch" />
        <p className="eyebrow" style={{ margin: 0 }}>Chapter 3</p>
        <p className="book">The house was quiet in the way only <span className="marker">old houses</span> are, as if it were listening for footsteps that had stopped coming years ago.</p>
        <div className="swatches"><i style={{ background: "#cfcfcf" }} /><i className="on" style={{ background: "#f3d34a" }} /><i style={{ background: "#ffb547" }} /><i style={{ background: "#ff8fb1" }} /><i style={{ background: "#8fc1ff" }} /></div>
        <div className="reader-foot"><span>Page 42 of 310</span><span>12m 08s</span></div>
      </div>
    ),
  },
  {
    id: "listen",
    num: "02",
    label: "Listen",
    title: "Press play and it reads to you",
    claims: [
      "Seven storyteller voices, American and British, generated on your iPhone.",
      "After a one-time download of about 340 MB they work offline, and nothing you read leaves your phone.",
      "Each word lights up as it's spoken, with Cracked Spine voices or Apple's.",
    ],
    more: <>{site.price.freeHours} free hours of Cracked Spine voices a month. When they run out, Apple voices carry on reading.</>,
    mock: (
      <div className="page-card how-mock">
        <p className="book"><span className="sentence">It was the kind of evening that asked for <span className="now">one</span> more chapter.</span> The lamp hummed, the tea went cold, and nobody minded.</p>
        <div className="playbar">
          <span className="play"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1.5"/><rect x="14" y="4" width="5" height="16" rx="1.5"/></svg></span>
          <div><b>Fable</b> · British storyteller<br /><span className="muted">Generated on this iPhone</span></div>
        </div>
      </div>
    ),
  },
  {
    id: "count",
    num: "03",
    label: "Keep count",
    title: "The clock runs while the book is open",
    claims: [
      "Open a book and the timer starts. Switch apps and it stops.",
      "Quick peeks under 15 seconds aren't counted.",
      "Your streak holds until the day is over, so it never looks broken before you've had a chance to read.",
    ],
    more: <>Reading on paper or a Kobo? Log the session yourself, with an optional camera timelapse.</>,
    mock: (
      <div className="page-card how-mock">
        <div className="stat-row">
          <div className="tile" style={{ position: "relative" }}>
            <Buddy species="owl" mood="cheering" size={54} />
            <b>12</b><span>day streak</span>
          </div>
          <div className="tile"><b>9h</b><span>this month</span></div>
          <div className="tile"><b>4</b><span>finished</span></div>
        </div>
        <p className="mock-caption">Last 14 days</p>
        <div className="bars">{[30, 55, 20, 70, 45, 80, 60, 35, 90, 50, 65, 75, 40, 85].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
      </div>
    ),
  },
  {
    id: "share",
    num: "04",
    label: "Share",
    title: "Race your friends",
    claims: [
      "Add a friend with their 8-character code. There's no search, so nobody finds you without it.",
      "Four boards: this week (from Monday), all time, streak and books finished.",
      "Friends see your totals, never what you're reading.",
    ],
    more: <a href="#friends">More on reading with friends ↓</a>,
    mock: (
      <div className="page-card how-mock">
        <Buddy species="fox" mood="cheering" className="buddy-perch" />
        <div className="seg"><span className="on">This week</span><span>All time</span><span>Streak</span><span>Books</span></div>
        <div className="leader">
          <div><span className="rank">1</span><span className="face">☺</span>Maya<span className="mins">6h 40m</span></div>
          <div className="me"><span className="rank">2</span><span className="face">◡</span>You<span className="mins">6h 12m</span></div>
          <div><span className="rank">3</span><span className="face">˘</span>Theo<span className="mins">3h 05m</span></div>
        </div>
      </div>
    ),
  },
];

/** Numbered steps; the tabs swap a drawn mock-up. Without JS every step shows (noscript style in layout). */
export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const last = steps.length - 1;
    const next = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const i = next < 0 ? last : next > last ? 0 : next;
    setActive(i);
    tabs.current[i]?.focus();
  };

  return (
    <div className="how">
      <div className="how-tabs" role="tablist" aria-label="How it works" onKeyDown={onKey}>
        {steps.map((s, i) => (
          <button key={s.id} ref={(el) => { tabs.current[i] = el; }} role="tab" id={`how-tab-${s.id}`}
            aria-selected={i === active} aria-controls={`how-panel-${s.id}`} tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}>
            <span className="how-num">{s.num}</span>{s.label}
          </button>
        ))}
      </div>
      {steps.map((s, i) => (
        <div key={s.id} className="how-panel" role="tabpanel" id={`how-panel-${s.id}`} aria-labelledby={`how-tab-${s.id}`}
          hidden={i !== active}>
          <div className="how-copy">
            <p className="how-step"><span>{s.num}</span> {s.label}</p>
            <h3 className="display">{s.title}</h3>
            <ul>{s.claims.map((c, j) => <li key={j}>{c}</li>)}</ul>
            {s.more && <p className="how-more">{s.more}</p>}
          </div>
          <div className="how-art" aria-hidden>{s.mock}</div>
        </div>
      ))}
    </div>
  );
}
