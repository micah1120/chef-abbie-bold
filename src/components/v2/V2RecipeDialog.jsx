import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";
import RecipeShareActions from "@/components/recipes/RecipeShareActions";

const LABEL = "border-b border-border pb-2 mb-4 font-body text-[11px] font-bold uppercase tracking-[0.25em]";

export default function V2RecipeDialog({ plate, onClose }) {
  return (
    <Dialog open={!!plate} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="flex h-[min(85dvh,900px)] w-[calc(100%-2rem)] max-h-[85dvh] flex-col gap-0 overflow-hidden rounded-2xl bg-background p-0 sm:max-w-lg lg:max-w-5xl [&>button]:!bg-background [&>button]:!text-foreground [&>button]:z-10 [&>button]:opacity-100 [&>button]:rounded-full [&>button]:p-2 [&>button]:shadow-md [&>button>svg]:h-5 [&>button>svg]:w-5">
        {plate && (
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
            <div className="flex shrink-0 items-center justify-center bg-muted/35 p-4 lg:h-full lg:w-[min(46%,26rem)] lg:overflow-hidden lg:p-6">
              <Image
                fittingType="fit"
                src={plate.image}
                alt={plate.title}
                className={`mx-auto max-h-[min(42dvh,22rem)] w-full object-contain lg:max-h-full lg:max-w-full ${plate.imageClassName ?? ""}`}
              />
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto border-t border-border p-6 lg:border-l lg:border-t-0 lg:p-8 xl:p-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                {plate.recipe.time} · Serves {plate.recipe.serves}
              </p>
              <DialogTitle className="font-hand mt-3 text-3xl font-semibold lg:text-4xl">{plate.title}</DialogTitle>
              <DialogDescription className="mt-3 text-sm leading-7 text-muted-foreground">
                {plate.recipe.intro}
              </DialogDescription>
              <RecipeShareActions recipe={plate} urlPath="/food" className="mt-5" />
              <div className="mt-8 grid gap-8 lg:grid-cols-5">
                <div className="lg:col-span-2">
                  <h4 className={LABEL}>Ingredients</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {plate.recipe.ingredients.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-3">
                  <h4 className={LABEL}>Method</h4>
                  <ol className="space-y-4">
                    {plate.recipe.steps.map((s, idx) => (
                      <li key={idx} className="flex gap-4 text-sm">
                        <span className="font-heading text-xl leading-none">{idx + 1}</span>
                        <span className="leading-7 text-muted-foreground">{s}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              {plate.recipe.notes && (
                <div className="mt-8">
                  <h4 className={LABEL}>Chef's Notes</h4>
                  <p className="text-sm leading-7 text-muted-foreground">{plate.recipe.notes}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}