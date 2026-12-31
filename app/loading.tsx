import { Skeleton } from "@/components/ui/skeleton";
export default function Loading() {
  return (
    <div role="status" className="article">
      <Skeleton />
      Loading…
    </div>
  );
}
