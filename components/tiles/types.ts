import { FC } from "react";

export type TileDef = {
  id: string;
  kicker: string;
  accent: string; // resolved css color
  span: string; // grid-area span utility classes
  Face: FC;
  Detail: FC;
};
