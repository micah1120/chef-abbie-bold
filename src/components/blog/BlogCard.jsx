import { Link } from "react-router-dom";
import { format } from "date-fns";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";

export default function BlogCard({ post, index }) {
  const to = `/blog/${post.slug}`;
  return (
    <Reveal delay={(index % 3) * 0.1}>
      <article className="group">
        <Link to={to} className="block overflow-hidden bg-sky" aria-label={post.title}>
          {post.cover_image && (
            <Image src={post.cover_image} alt={post.title} className="w-full aspect-[4/3] transition-transform duration-700 group-hover:scale-105" />
          )}
        </Link>
        <div className="mt-5 flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
          {post.category && <span>{post.category}</span>}
          {post.category && post.published_date && <span>·</span>}
          {post.published_date && <span>{format(new Date(post.published_date + "T00:00:00"), "MMM d, yyyy")}</span>}
        </div>
        <h2 className="mt-3 text-2xl md:text-3xl leading-snug">
          <Link to={to} className="hover:opacity-75 transition-opacity">{post.title}</Link>
        </h2>
        {post.excerpt && <p className="mt-3 text-sm text-muted-foreground leading-7">{post.excerpt}</p>}
        <Link to={to} className="mt-5 inline-block text-sm font-medium border-b border-foreground/60 pb-0.5 hover:border-foreground">
          Read more
        </Link>
      </article>
    </Reveal>
  );
}