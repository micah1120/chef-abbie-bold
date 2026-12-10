import { Link, useParams } from "react-router-dom";
import { format } from "date-fns";
import { ArrowLeft } from "lucide-react";
import { getPostBySlug } from "@/lib/posts";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import PostBody from "@/components/blog/PostBody";
import CtaBand from "@/components/home/CtaBand";

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <div className="max-w-xl mx-auto px-6 py-32 text-center">
        <h1 className="text-4xl">Story not found</h1>
        <Link to="/blog" className="mt-6 inline-block underline underline-offset-4">Back to the blog</Link>
      </div>
    );
  }

  return (
    <>
      <article className="max-w-3xl mx-auto px-5 md:px-8 pt-12 md:pt-20 pb-24">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" /> All memories
        </Link>
        <Reveal className="mt-8 text-center">
          <p className="text-[11px] tracking-[0.25em] uppercase text-muted-foreground">
            {[post.category, post.published_date && format(new Date(post.published_date + "T00:00:00"), "MMMM d, yyyy")].filter(Boolean).join(" · ")}
          </p>
          <h1 className="mt-4 text-4xl md:text-6xl leading-tight">{post.title}</h1>
          {post.excerpt && <p className="mt-5 text-muted-foreground leading-7 max-w-xl mx-auto">{post.excerpt}</p>}
        </Reveal>
        {post.cover_image && <Image src={post.cover_image} alt={post.title} className="mt-12 w-full aspect-[16/10]" />}
        <div className="mt-10"><PostBody content={post.content} /></div>
      </article>
      <CtaBand />
    </>
  );
}