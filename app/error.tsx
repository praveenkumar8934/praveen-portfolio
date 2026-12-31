"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="article">
      <h1>Something went wrong</h1>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
