import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Merender teks Markdown menjadi HTML dengan dukungan tabel (GFM).
// Gaya elemennya diatur di globals.css lewat class `.markdown`.
export default function Markdown({ content }: { content: string }) {
  return (
    <div className="markdown">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  );
}
