import { getPostBySlug, getAllPosts, formatDate } from "@/lib/posts";
import { notFound } from "next/navigation";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CalendarIcon, UserIcon, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post não encontrado",
    };
  }

  return {
    title: `${post.title} | Blog Pessoal`,
    description: post.description.slice(0, 160),
  };
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-6 text-center max-w-2xl mx-auto">
         <Link href="/">
          <Button variant="ghost" size="sm" className="mb-4">
             <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
          </Button>
        </Link>
        
        <div className="flex justify-center gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-balance">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-4 text-muted-foreground text-sm">
          <div className="flex items-center gap-1">
            <CalendarIcon className="h-4 w-4" />
            <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
          </div>
          <Separator orientation="vertical" className="h-4" />
          <div className="flex items-center gap-1">
            <UserIcon className="h-4 w-4" />
            <span>{post.publicoAlvo}</span>
          </div>
        </div>
      </div>

      <Separator className="my-8" />

      <div className="mx-auto max-w-3xl">
        <MarkdownRenderer content={post.description} />
      </div>
    </article>
  );
}
