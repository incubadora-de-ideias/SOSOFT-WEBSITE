type ImageProtetorProps = {
  src: string;
  alt?: string;
  className?: string;
};

export default function ImageProtetor({ src, alt = "", className = "" }: ImageProtetorProps) {
  const block = (e: React.MouseEvent) => e.preventDefault();

  return (
    <div className="relative inline-block">
      <img
        src={src}
        alt={alt}
        draggable="false"
        onContextMenu={block}
        className={`select-none ${className}`}
      />
      <div
        className="absolute inset-0"
        onContextMenu={block}
      />
    </div>
  );
}