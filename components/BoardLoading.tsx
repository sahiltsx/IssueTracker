import { Skeleton } from "./ui/skeleton";

 export default function BoardLoading() {
  return (
    <div className="space-y-6 py-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Skeleton className="h-8 w-64 bg-zinc-800/80" />
          <Skeleton className="h-8 w-12 bg-zinc-800/80" />
          <Skeleton className="h-8 w-24 bg-zinc-800/80" />
        </div>
        <Skeleton className="h-4 w-28 bg-zinc-800/80" />
      </div>

      <div className="flex flex-col gap-4 md:grid md:grid-cols-3 md:gap-6">
        {[0, 1, 2].map((col) => (
          <div
            key={col}
            className="flex min-h-65 flex-col rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-4"
          >
            <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
              <Skeleton className="h-4 w-24 bg-zinc-800" />
              <Skeleton className="h-5 w-6 rounded-full bg-zinc-800" />
            </div>

            <div className="space-y-3">
              {[0, 1].map((card) => (
                <div
                  key={card}
                  className="space-y-3 rounded-lg border border-zinc-800 bg-zinc-900 p-4"
                >
                  <div className="flex justify-between">
                    <Skeleton className="h-3 w-16 bg-zinc-800" />
                    <Skeleton className="h-3 w-12 bg-zinc-800" />
                  </div>
                  <Skeleton className="h-4 w-full bg-zinc-800" />
                  <Skeleton className="h-4 w-3/4 bg-zinc-800" />
                  <div className="flex justify-between pt-2">
                    <Skeleton className="h-5 w-20 bg-zinc-800" />
                    <Skeleton className="h-3 w-16 bg-zinc-800" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}