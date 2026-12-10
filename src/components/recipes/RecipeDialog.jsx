import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";
import RecipeShareActions from "./RecipeShareActions";

export default function RecipeDialog({ recipe, onClose }) {
  return (
    <Dialog open={!!recipe} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-3xl max-h-[85vh] overflow-y-auto bg-background p-0 rounded-lg [&>button]:!bg-background [&>button]:!text-foreground [&>button]:opacity-100 [&>button]:rounded-full [&>button]:p-2 [&>button]:shadow-md [&>button>svg]:h-5 [&>button>svg]:w-5">
        {recipe && (
          <div>
            <Image fittingType="fill" src={recipe.image} alt={recipe.title} className="w-full aspect-[16/9]" />
            <div className="p-8 md:p-12">
              <p className="text-xs text-muted-foreground">{recipe.category} · {recipe.time} · Serves {recipe.serves}</p>
              <DialogTitle className="font-heading font-normal text-3xl md:text-4xl mt-3">{recipe.title}</DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground leading-7 mt-4">{recipe.intro}</DialogDescription>
              <RecipeShareActions recipe={recipe} />
              <div className="grid md:grid-cols-5 gap-10 mt-10">
                <div className="md:col-span-2">
                  <h4 className="text-xl border-b border-border pb-2 mb-4">Ingredients</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {recipe.ingredients.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                </div>
                <div className="md:col-span-3">
                  <h4 className="text-xl border-b border-border pb-2 mb-4">Method</h4>
                  <ol className="space-y-5">
                    {recipe.steps.map((s, idx) => (
                      <li key={idx} className="flex gap-4 text-sm">
                        <span className="font-heading text-xl leading-none">{idx + 1}</span>
                        <span className="text-muted-foreground leading-7">{s}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}