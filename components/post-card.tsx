import Link from "next/link";
import { Post, formatDate } from "@/lib/posts";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, UserIcon } from "lucide-react";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <Card className="h-full hover:shadow-md transition-shadow cursor-pointer flex flex-col border-none shadow-sm bg-card/50 hover:bg-card">
        <CardHeader>
          <div className="flex gap-2 mb-2 flex-wrap">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs font-normal">
                {tag}
              </Badge>
            ))}
          </div>
          <CardTitle className="text-xl md:text-2xl leading-tight mb-2 group-hover:text-primary">
            {post.title}
          </CardTitle>
          <CardDescription className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1">
              <CalendarIcon className="w-3 h-3" />
              {formatDate(post.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <UserIcon className="w-3 h-3" />
              {post.publicoAlvo}
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-muted-foreground line-clamp-3 text-sm md:text-base">
            {/* Simple strip markdown for preview - primitive but works for simple cases */}
            {post.description.replace(/[#*_>\[\]]/g, '').substring(0, 150)}...
          </p>
        </CardContent>
        <CardFooter>
           <span className="text-sm font-medium text-primary hover:underline">Ler mais &rarr;</span>
        </CardFooter>
      </Card>
    </Link>
  );
}
