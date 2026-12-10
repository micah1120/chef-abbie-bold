import { Share2, Download, Printer, Link2, Mail, MessageCircle, Facebook, Twitter, Smartphone } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/use-toast";
import { normalizeExportRecipe, recipeUrl, downloadRecipePdf, printRecipe } from "@/lib/recipeExport";

const BTN = "inline-flex items-center gap-2 rounded-full border border-foreground/70 px-4 py-2 text-xs font-medium transition-colors hover:bg-foreground hover:text-background";

export default function RecipeShareActions({ recipe, urlPath = "/recipes", className = "" }) {
  const { toast } = useToast();
  const r = normalizeExportRecipe(recipe);
  const url = recipeUrl(r, { path: urlPath });
  const text = `${r.title} from Chef Abbie`;
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(text);
  const open = (href) => window.open(href, "_blank", "noopener,noreferrer");

  const options = [
    navigator.share && { label: "Share via device", icon: Smartphone, run: () => navigator.share({ title: r.title, text, url }) },
    { label: "Copy link", icon: Link2, run: () => navigator.clipboard.writeText(url).then(() => toast({ title: "Link copied" })) },
    { label: "Email", icon: Mail, run: () => (window.location.href = `mailto:?subject=${t}&body=${t}%0A%0A${u}`) },
    { label: "Text message", icon: MessageCircle, run: () => (window.location.href = `sms:?&body=${t}%20${u}`) },
    { label: "WhatsApp", icon: MessageCircle, run: () => open(`https://wa.me/?text=${t}%20${u}`) },
    { label: "Facebook", icon: Facebook, run: () => open(`https://www.facebook.com/sharer/sharer.php?u=${u}`) },
    { label: "X (Twitter)", icon: Twitter, run: () => open(`https://twitter.com/intent/tweet?text=${t}&url=${u}`) },
    { label: "Pinterest", icon: Share2, run: () => open(`https://pinterest.com/pin/create/button/?url=${u}&media=${encodeURIComponent(r.image)}&description=${t}`) },
  ].filter(Boolean);

  return (
    <div className={`flex flex-wrap gap-3 mt-6 ${className}`.trim()}>
      <DropdownMenu>
        <DropdownMenuTrigger className={BTN}><Share2 className="w-3.5 h-3.5" /> Share</DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48">
          {options.map(({ label, icon: Icon, run }) => (
            <DropdownMenuItem key={label} onSelect={run} className="gap-2 cursor-pointer"><Icon className="w-4 h-4" /> {label}</DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <button type="button" className={BTN} onClick={() => downloadRecipePdf(recipe, { path: urlPath })}><Download className="w-3.5 h-3.5" /> Download PDF</button>
      <button type="button" className={BTN} onClick={() => printRecipe(recipe, { path: urlPath })}><Printer className="w-3.5 h-3.5" /> Print</button>
    </div>
  );
}