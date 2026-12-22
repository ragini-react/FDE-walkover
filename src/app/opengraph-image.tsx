import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "MisterMake — forward deployed engineering: AI, automation and software, built and run for you";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ title: "Your operations, untangled.", kicker: "Forward Deployed Engineering" });
}
