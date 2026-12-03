import Breadcrumbs from "@/components/Breadcrumbs";
import type legalContent from "@/lib/legal-content.json";

type LegalDocument = (typeof legalContent)[keyof typeof legalContent];

const legalLink = /(https?:\/\/[^\s<>]*[\w/]|[\w.+-]+@[\w.-]+\.[a-z]{2,})/gi;

function renderText(text: string) {
  return text.split(legalLink).map((part, index) => {
    if (index % 2 === 0) return part;

    return (
      <a key={index} href={part.startsWith("http") ? part : `mailto:${part}`}>
        {part}
      </a>
    );
  });
}

export default function LegalPage({ document }: { document: LegalDocument }) {
  const { title, blocks } = document;

  return (
    <article lang="de-CH" className="mx-auto max-w-(--element-wide) px-4 pt-4 pb-8 md:px-6 md:pt-14 md:pb-14">
      <Breadcrumbs items={[{ href: "/", label: "Startseite" }, { label: title }]} />
      <h1 className="font-lora mb-6 text-3xl font-bold wrap-anywhere text-foreground md:text-4xl">
        {title}
      </h1>
      <div className="max-w-[75ch] space-y-4 leading-relaxed wrap-anywhere text-foreground [&_a]:text-(--green) [&_a]:underline [&_h2]:mt-8 [&_h2]:font-lora [&_h2]:text-xl [&_h2]:font-bold [&_h3]:font-semibold [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
        {blocks.map((block, index) => {
          if ("items" in block && block.items) {
            return (
              <ul key={index}>
                {block.items.map((item) => <li key={item}>{renderText(item)}</li>)}
              </ul>
            );
          }

          if (typeof block.text !== "string") return null;

          const text = renderText(block.text);
          switch (block.type) {
            case "heading":
              return <h2 key={index}>{text}</h2>;
            case "subheading":
              return <h3 key={index}>{text}</h3>;
            case "address":
              return <address key={index} className="whitespace-pre-line not-italic">{text}</address>;
            default:
              return <p key={index} className="whitespace-pre-line">{text}</p>;
          }
        })}
      </div>
    </article>
  );
}