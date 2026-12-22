import Link from "next/link";
import { CtaPair } from "@/components/Cta";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="intro" style={{ minHeight: "70svh" }}>
      <div className="container">
        <p className="label" style={{ marginBottom: "2rem" }}>404</p>
        <h1>This page doesn't exist.</h1>
        <p className="lead">It may have moved. Go to the <Link className="inline-link" href="/">homepage</Link>, or talk to us directly.</p>
        <div style={{ marginTop: "2.5rem" }}><CtaPair location="404" /></div>
      </div>
    </section>
  );
}
