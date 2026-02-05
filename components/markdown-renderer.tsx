import ReactMarkdown from "react-markdown";

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <article className="prose prose-neutral dark:prose-invert max-w-none prose-img:rounded-xl prose-headings:font-bold prose-a:text-primary hover:prose-a:underline">
      <ReactMarkdown
        components={{
          img: ({ node, ...props }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              {...props}
              alt={props.alt || "Post image"}
              className="rounded-lg shadow-md max-h-[500px] w-auto mx-auto object-cover"
            />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
