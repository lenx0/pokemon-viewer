import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 md:px-6">
      <div className="mb-6 flex items-center justify-between">
        <Skeleton className="h-10 w-28 rounded-xl" />
        <Skeleton className="h-10 w-24 rounded-xl" />
      </div>
      <Skeleton className="mb-6 h-14 w-80 rounded-2xl" />
      <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <Skeleton className="h-[58vh] min-h-[420px] rounded-3xl" />
        <Skeleton className="h-[420px] rounded-3xl" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Skeleton className="h-72 rounded-3xl" />
        <Skeleton className="h-72 rounded-3xl" />
      </div>
    </div>
  );
}
