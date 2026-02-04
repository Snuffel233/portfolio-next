export default function PostBody({ content }: { content: string }) {
  return (
    <div className="max-w-7xl  px-4 mx-auto">
      <div
        className="markdown"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
}
