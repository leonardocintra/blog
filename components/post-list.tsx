"use client";

import { useState, useMemo } from "react";
import { Post } from "@/lib/posts";
import { PostCard } from "@/components/post-card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PostListProps {
  initialPosts: Post[];
}

export function PostList({ initialPosts }: PostListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  // Additional filters could be added here (tags, etc), but Requirement says "Campo de busca por palavras-chave"
  // and "Filtrar posts por: Título, Conteúdo, Tags"

  const filteredPosts = useMemo(() => {
    if (!searchQuery) return initialPosts;
    
    const lowerQuery = searchQuery.toLowerCase();
    
    return initialPosts.filter((post) => {
      const matchTitle = post.title.toLowerCase().includes(lowerQuery);
      const matchDesc = post.description.toLowerCase().includes(lowerQuery);
      const matchTags = post.tags.some(tag => tag.toLowerCase().includes(lowerQuery));
      
      return matchTitle || matchDesc || matchTags;
    });
  }, [initialPosts, searchQuery]);

  return (
    <div className="space-y-8">
      <div className="relative max-w-xl mx-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Buscar posts por título, conteúdo ou tags..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 h-12 text-base shadow-sm border-muted-foreground/20 focus-visible:ring-primary"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-muted-foreground">
            <p>Nenhum post encontrado para "{searchQuery}".</p>
            <Button variant="link" onClick={() => setSearchQuery("")}>Limpar busca</Button>
          </div>
        )}
      </div>
    </div>
  );
}
