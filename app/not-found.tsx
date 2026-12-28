import Link from "next/link";
import Buddy from "@/components/Buddy";

export default function NotFound() {
  return (
    <div className="legal" style={{ textAlign: "center" }}>
      <Buddy species="owl" mood="sulking" size={140} className="" />
      <h1 className="display">Page not found</h1>
      <p className="muted">This page has gone missing, like a bookmark in a library book.</p>
      <p><Link className="btn btn-primary" href="/">Back home</Link></p>
    </div>
  );
}
