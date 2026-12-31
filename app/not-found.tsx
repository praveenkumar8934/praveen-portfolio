import Link from "next/link";
export default function Missing() {
  return (
    <div className="article">
      <small>404</small>
      <h1>Page not found</h1>
      <Link href="/">Return home ↗</Link>
    </div>
  );
}
