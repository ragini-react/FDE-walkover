import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Forward deployed engineering: a buyer's guide";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ title: "Forward deployed engineering: a buyer\u2019s guide", kicker: "Guide" });
}
