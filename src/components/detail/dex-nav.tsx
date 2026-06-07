import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MAX_DEX } from "@/lib/constants";
import { formatDex } from "@/lib/utils";

export function DexNav({ id }: { id: number }) {
  const prev = id > 1 ? id - 1 : null;
  const next = id < MAX_DEX ? id + 1 : null;
  return (
    <div className="flex items-center gap-2">
      <NavLink id={prev} dir="prev" />
      <NavLink id={next} dir="next" />
    </div>
  );
}

function NavLink({ id, dir }: { id: number | null; dir: "prev" | "next" }) {
  if (!id) {
    return (
      <span className="grid h-10 w-10 place-items-center rounded-xl glass opacity-40">
        {dir === "prev" ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
      </span>
    );
  }
  return (
    <Link
      href={`/pokemon/${id}`}
      aria-label={`${dir === "prev" ? "Previous" : "Next"} Pokémon ${formatDex(id)}`}
      className="grid h-10 w-10 place-items-center rounded-xl glass transition-transform hover:scale-105"
    >
      {dir === "prev" ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
    </Link>
  );
}
