import { getAllPosts } from "@/lib/posts";
import { PostList } from "@/components/post-list";

export const revalidate = 60; // ISR - just in case we add real data later, valid for 60s

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <div className="space-y-12">
      <section className="text-center space-y-4 py-8 md:py-12">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-balance">
          Bem-vindo ao Leonardo&apos;s Blog
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
          Um espaço para compartilhar ideias sobre tecnologia, vida, humor e muito mais.
        </p>
      </section>

      <PostList initialPosts={posts} />
    </div>
  );
}
