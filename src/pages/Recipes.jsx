import { useState } from "react";
import PageHeader from "@/components/site/PageHeader";
import RecipeCard from "@/components/recipes/RecipeCard";
import RecipeDialog from "@/components/recipes/RecipeDialog";
import CtaBand from "@/components/home/CtaBand";
import { RECIPES } from "@/lib/recipes";

export default function Recipes() {
  const [active, setActive] = useState(() => {
    const slug = new URLSearchParams(window.location.search).get("recipe");
    return RECIPES.find((r) => r.slug === slug) || null;
  });
  return (
    <>
      <PageHeader title="Recipes From My Kitchen" subtitle="Classics I cook for clients and favorites I cook for my family. Bon appétit!" />
      <section className="max-w-6xl mx-auto px-5 md:px-8 pb-24 md:pb-32 grid sm:grid-cols-2 gap-x-8 gap-y-16">
        {RECIPES.map((r, i) => <RecipeCard key={r.slug} recipe={r} index={i} onOpen={() => setActive(r)} />)}
      </section>
      <CtaBand />
      <RecipeDialog recipe={active} onClose={() => setActive(null)} />
    </>
  );
}