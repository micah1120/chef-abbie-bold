import { getPublishedPosts } from "@/lib/posts";
import PageHeader from "@/components/site/PageHeader";
import BlogCard from "@/components/blog/BlogCard";
import CtaBand from "@/components/home/CtaBand";

export default function Blog() {
  const posts = getPublishedPosts();

  return (
    <>
      <PageHeader title="Memories" subtitle="Stories, tips and seasonal inspiration from my kitchen to yours." />
      <section className="max-w-6xl mx-auto px-5 md:px-8 pb-24 md:pb-32">
        {posts.length === 0 && <p className="text-center text-muted-foreground">New stories are coming soon.</p>}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {posts.map((p, i) => <BlogCard key={p.id} post={p} index={i} />)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}