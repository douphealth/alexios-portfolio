import { thumb, type NetworkItem } from "@/data/network";
import { asProgram, signOf } from "@/lib/signs";
import { cn } from "@/lib/utils";

/**
 * The picture of a project: a screenshot of the live page, or, for a private program, its sign and
 * the question it answers. `sizes` lets the browser choose the small or the large file.
 */
export function ProjectPicture({
  item,
  sizes,
  className,
  eager = false,
  decorative = false,
}: {
  item: NetworkItem;
  sizes: string;
  className?: string;
  eager?: boolean;
  /** True where the name stands right beside the picture. */
  decorative?: boolean;
}) {
  const program = asProgram(item);
  if (program) {
    const Sign = signOf(program);
    return (
      <span className={cn("shot sign", className)} aria-hidden="true">
        <Sign strokeWidth={1.4} />
        <i>{program.subject}</i>
      </span>
    );
  }
  return (
    <span className={cn("shot", className)}>
      <img
        src={item.shot!.src}
        srcSet={`${thumb(item)} 320w, ${item.shot!.src} 800w`}
        sizes={sizes}
        alt={decorative ? "" : item.shot!.alt}
        width={800}
        height={450}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </span>
  );
}
