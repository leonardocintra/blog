import Link from "next/link";


export function Header() {
  return (
    <header className="border-b bg-background sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center max-w-4xl">
        <Link href="/" className="text-2xl font-bold tracking-tight hover:text-primary transition-colors">
          Leonardo's Blog
        </Link>
        <nav className="flex gap-4 items-center">
          <Link href="/" className="text-sm font-medium hover:underline">
            Home
          </Link>
          <Link href="#" className="text-sm font-medium hover:underline text-muted-foreground">
            Sobre
          </Link>
          <Link href="/contato" className="text-sm font-medium hover:underline text-muted-foreground">
            Contato
          </Link>
          
        </nav>
      </div>
    </header>
  );
}
