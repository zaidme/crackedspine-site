"use client";
import { useState } from "react";
import Link from "next/link";
import Buddy from "./Buddy";
import { site } from "@/lib/site";

export default function PricingPlans() {
  const [yearly, setYearly] = useState(false);
  return (
    <>
      <div className="toggle" role="group" aria-label="Billing period">
        <button aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</button>
        <button aria-pressed={yearly} onClick={() => setYearly(true)}>Yearly · save 33%</button>
      </div>
      <div className="plans">
        <div className="plan">
          <Buddy species="cat" mood="reading" className="perch" />
          <h3>Free</h3>
          <div className="price"><b>$0</b><span>forever</span></div>
          <p className="note">{site.price.freeHours} hours of Cracked Spine voices a month</p>
          <p>Everything you need to read, track and read along.</p>
          <ul>
            <li>EPUB, PDF and text files you own</li>
            <li>{site.price.freeHours} hours a month of lifelike voices, generated on your iPhone</li>
            <li>Unlimited Apple voices, including your own Personal Voice</li>
            <li>Highlights, bookmarks, streaks and stats</li>
            <li>Friends and the leaderboard</li>
            <li>A reading buddy: fox, cat or owl</li>
          </ul>
          <Link href="/#get" className="btn btn-outline">Get the app</Link>
        </div>
        <div className="plan featured">
          <span className="tag">For big readers</span>
          <Buddy species="fox" mood="cheering" className="perch" />
          <h3>Plus</h3>
          <div className="price">
            <b>{yearly ? site.price.yearly : site.price.monthly}</b>
            <span>{yearly ? "a year" : "a month"}</span>
          </div>
          <p className="note">{yearly ? "About $3.33 a month, billed yearly" : "Cancel any time"}</p>
          <p>For people who listen to whole books.</p>
          <ul>
            <li>Everything in Free</li>
            <li>Unlimited Cracked Spine voices</li>
            <li>Every new storyteller voice as it arrives</li>
            <li>Supports independent development</li>
          </ul>
          <Link href="/#get" className="btn btn-primary">Get Plus in the app</Link>
        </div>
        <div className="plan soon-plan">
          <Buddy species="owl" mood="sleeping" className="perch" />
          <h3>Coming soon</h3>
          <div className="price"><b style={{ fontSize: 40 }}>Later</b></div>
          <p className="note">We're working on it</p>
          <p>What we're building next. Not for sale yet, and not part of Plus today.</p>
          <ul>
            <li className="soon">Premium studio voices</li>
            <li className="soon">Make a voice of your own</li>
            <li className="soon">More accents and languages</li>
          </ul>
          <a href={`mailto:${site.email}?subject=Tell%20me%20when%20it's%20ready`} className="btn btn-outline">Tell me when it's ready</a>
        </div>
      </div>
      <p className="fineprint">
        Plus is bought in the app through your Apple Account and renews automatically until you cancel, at least 24 hours before
        the period ends, in Settings › Apple Account › Subscriptions. Prices are in US dollars; the App Store shows your local price.
        Free voice hours reset on the 1st of each month. When they run out, reading carries on with Apple voices.
      </p>
    </>
  );
}
