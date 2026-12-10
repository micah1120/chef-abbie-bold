import ReactMarkdown from "react-markdown";

const components = {
  h2: (p) => <h2 className="text-3xl mt-12 mb-4 leading-snug" {...p} />,
  h3: (p) => <h3 className="text-2xl mt-10 mb-3 leading-snug" {...p} />,
  p: (p) => <p className="my-5 leading-8" {...p} />,
  ul: (p) => <ul className="my-5 pl-6 list-disc space-y-2" {...p} />,
  ol: (p) => <ol className="my-5 pl-6 list-decimal space-y-2" {...p} />,
  a: (p) => <a className="underline underline-offset-4 hover:opacity-75" target="_blank" rel="noreferrer" {...p} />,
  blockquote: (p) => <blockquote className="my-8 border-l-2 border-primary pl-6 font-heading text-2xl italic" {...p} />,
  img: (p) => <img className="my-8 w-full" alt="" {...p} />,
};

export default function PostBody({ content }) {
  return (
    <div className="font-light text-base">
      <ReactMarkdown components={components}>{content}</ReactMarkdown>
    </div>
  );
}