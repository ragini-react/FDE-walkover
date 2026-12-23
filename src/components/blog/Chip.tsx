import type { ReactNode } from "react";

export type ChipStatus = "ok" | "warn" | "err" | "off";
/** Small status label with a coloured dot, used in the diagrams. */
export const Chip = ({ s, children, ...rest }: { s: ChipStatus; children: ReactNode }) => <span className="dg-chip" data-s={s} {...rest}>{children}</span>;
