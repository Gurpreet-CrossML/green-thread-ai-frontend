import Image from "next/image";
import {
  IconArrowUpRight,
  IconDisc,
  IconGauge,
  IconRefresh,
  IconRulerMeasure,
  IconWeight,
} from "@tabler/icons-react";
import type {
  CombinationTyre,
  TyreCombination,
} from "@/redux/api-slice/thread-slice";
import { cn } from "@/lib/utils";
import { WetGripIcon } from "./WetGripIcon";
import { RollingNoiseIcon } from "./RollingNoiseIcon";

const CHIP =
  "inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-[11px] [&_svg]:size-3";

function Tyre({ tyre }: { tyre: CombinationTyre }) {
  const image = tyre.image_url || tyre.image;
  const label = tyre.eu_label;
  const soldOut = tyre.availability === false;

  return (
    <div className="flex gap-2">
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
        {tyre.size && (
          <span className="flex items-center gap-1 text-xs font-semibold">
            <IconRulerMeasure className="size-3.5" />
            {tyre.size}
          </span>
        )}

        <div className="flex flex-wrap gap-1">
          {tyre.load_index != null && (
            <span className={CHIP} title="Load index">
              <IconWeight />
              {tyre.load_index}
            </span>
          )}
          {tyre.speed_rating && (
            <span className={CHIP} title="Speed rating">
              <IconGauge />
              {tyre.speed_rating}
            </span>
          )}
          {label?.wet_grip != null && (
            <span className={CHIP} title="Wet grip">
              <WetGripIcon aria-hidden />
              {label.wet_grip}
            </span>
          )}
          {label?.rolling_resistance != null && (
            <span className={CHIP} title="Rolling resistance">
              <IconRefresh />
              {label.rolling_resistance}
            </span>
          )}
          {label?.noise_db != null && (
            <span className={CHIP} title="Rolling noise">
              <RollingNoiseIcon aria-hidden />
              {label.noise_db} dB
            </span>
          )}
        </div>

        {tyre.price != null && (
          <span className="text-sm font-semibold text-primary">
            {tyre.price} {tyre.currency ?? "EUR"}
          </span>
        )}

        {(soldOut || tyre.in_stock != null) && (
          <span
            className={cn(
              "text-[11px]",
              soldOut ? "text-destructive" : "text-muted-foreground",
            )}
          >
            {soldOut ? "Out of stock" : `${tyre.in_stock} in stock`}
          </span>
        )}

        {tyre.buy_link && (
          <a
            href={tyre.buy_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            View tyre
            <IconArrowUpRight className="size-3" />
          </a>
        )}
      </div>

      {image && (
        <Image
          src={image}
          alt={tyre.model || tyre.name || "Tyre"}
          width={64}
          height={64}
          unoptimized
          className="size-16 shrink-0 rounded-md bg-white object-contain"
        />
      )}
    </div>
  );
}

function Axle({ title, tyres }: { title: string; tyres: CombinationTyre[] }) {
  if (!tyres.length) return null;
  return (
    <section className="space-y-2 border-t border-border p-3">
      <h4 className="border-l-2 border-primary pl-2 text-xs font-semibold">
        {title}
      </h4>
      {tyres.map((tyre, index) => (
        <Tyre key={tyre.tyre_id ?? index} tyre={tyre} />
      ))}
    </section>
  );
}

function CombinationCard({ combination }: { combination: TyreCombination }) {
  const front = combination.front_tyres ?? [];
  const rear = combination.rear_tyres ?? [];
  const first = front[0] ?? rear[0];
  const brand = first?.brand || combination.brand;
  const model = first?.model || first?.name || combination.model;
  const premium =
    combination.is_premium || [...front, ...rear].some((t) => t.is_premium);

  return (
    <article className="w-72 max-w-full shrink-0 snap-start overflow-hidden rounded-md border border-border bg-background text-left text-foreground">
      <header className="flex items-center gap-2 p-3">
        <IconDisc className="size-5 shrink-0 text-primary" />
        <div className="min-w-0 flex-1">
          {brand && <p className="text-xs text-muted-foreground">{brand}</p>}
          {model && <h3 className="truncate text-sm font-semibold">{model}</h3>}
        </div>
        {premium && (
          <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
            Premium
          </span>
        )}
      </header>
      <Axle title="Front axle" tyres={front} />
      <Axle title="Rear axle" tyres={rear} />
    </article>
  );
}

/** Side by side with horizontal scroll, so many combinations stay short. */
export function CombinationCards({
  combinations,
  alignEnd = false,
}: {
  combinations: TyreCombination[];
  alignEnd?: boolean;
}) {
  return (
    <div className="mt-2 flex w-full min-w-0 snap-x items-start gap-2 overflow-x-auto pb-2">
      {combinations.map((combination, index) => (
        <div
          key={index}
          className={cn("shrink-0", alignEnd && "first:ml-auto")}
        >
          <CombinationCard combination={combination} />
        </div>
      ))}
    </div>
  );
}
