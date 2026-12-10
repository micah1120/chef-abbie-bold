import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/images";

export default function FramedPhoto({ src, alt, className = "", imageClassName = "" }) {
  return (
    <div className={`relative w-full aspect-[4/5] ${className}`}>
      <Image fittingType="fill" photoGrade={false} src={src || IMAGES.framedPhoto} alt={alt} className={`w-full h-full ${imageClassName}`} />
      <div className="pointer-events-none absolute inset-3 border border-primary-foreground/90" />
    </div>);

}