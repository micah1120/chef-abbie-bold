import { useCallback, useState } from "react";
import { UtensilsCrossed } from "lucide-react";
import V2PageTitle from "@/components/v2/V2PageTitle";
import V2Cta from "@/components/v2/V2Cta";
import V2FoodFilters from "@/components/v2/V2FoodFilters";
import V2PlateCard from "@/components/v2/V2PlateCard";
import V2RecipeDialog from "@/components/v2/V2RecipeDialog";
import Reveal from "@/components/site/Reveal";
import { FOOD_CATEGORIES, FOOD_PLATES } from "@/lib/foodPlates";

function plateFromSearch() {
  const slug = new URLSearchParams(window.location.search).get("recipe");
  return slug ? FOOD_PLATES.find((p) => p.slug === slug) ?? null : null;
}

export default function V2Food() {
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState(plateFromSearch);

  const openPlate = useCallback((plate) => {
    setActive(plate);
    const url = new URL(window.location.href);
    url.searchParams.set("recipe", plate.slug);
    window.history.replaceState({}, "", url);
  }, []);

  const closePlate = useCallback(() => {
    setActive(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("recipe");
    window.history.replaceState({}, "", url);
  }, []);

  const plates =
    category === "All" ? FOOD_PLATES : FOOD_PLATES.filter((p) => p.categories.includes(category));

  return (
    <>
      <V2PageTitle kicker="Food" title="In the Kitchen">
        <UtensilsCrossed className="h-9 w-9 lg:h-12 lg:w-12" strokeWidth={1.75} />
      </V2PageTitle>
      <section className="px-5 py-6 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <V2FoodFilters categories={FOOD_CATEGORIES} active={category} onChange={setCategory} />
          </Reveal>
          <div className="mt-5 grid auto-rows-fr grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {plates.map((plate, i) => (
              <V2PlateCard key={plate.slug} plate={plate} index={i} onOpen={() => openPlate(plate)} />
            ))}
          </div>
        </div>
      </section>
      <V2Cta />
      <V2RecipeDialog plate={active} onClose={closePlate} />
    </>
  );
}