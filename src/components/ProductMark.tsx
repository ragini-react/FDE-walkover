import Image from "next/image";
import type { Product } from "@/content/products";

/**
 * A product's official logo mark on a white tile. The tile stays white in dark
 * mode too, so every logo keeps its original colours. Brand colour appears only here.
 * Decorative by default (the product name sits next to it); pass `labelled` when it stands alone.
 */
export function ProductMark({ p, size = "md", labelled }: { p: Pick<Product, "name" | "mark">; size?: "sm" | "md" | "lg"; labelled?: boolean }) {
  const px = size === "lg" ? 40 : size === "sm" ? 20 : 28;
  return (
    <span className={`pmark pmark-${size}`} aria-hidden={labelled ? undefined : true}>
      <Image src={p.mark} alt={labelled ? `${p.name} logo` : ""} width={px} height={px} />
    </span>
  );
}
