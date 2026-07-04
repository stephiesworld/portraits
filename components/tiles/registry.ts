import { TileDef } from "./types";
import { ISSFace, ISSDetail } from "./iss";
import { QuakesFace, QuakesDetail } from "./quakes";
import { BornFace, BornDetail } from "./born";
import { AsteroidsFace, AsteroidsDetail } from "./asteroids";
import { MoonFace, MoonDetail } from "./moon";
import { CrewFace, CrewDetail } from "./crew";
import { SolarWindFace, SolarWindDetail } from "./solarwind";
import { LightFace, LightDetail } from "./light";

// Order + grid spans tuned for a balanced bento on a 4-col grid.
export const TILES: TileDef[] = [
  {
    id: "iss",
    kicker: "The Station",
    accent: "#5fe6ff",
    span: "col-span-2 md:col-span-2 md:row-span-2",
    Face: ISSFace,
    Detail: ISSDetail,
  },
  {
    id: "quakes",
    kicker: "The Ground",
    accent: "#ff6b5f",
    span: "col-span-2 md:col-span-2",
    Face: QuakesFace,
    Detail: QuakesDetail,
  },
  {
    id: "born",
    kicker: "Since You Arrived",
    accent: "#ffcf87",
    span: "col-span-1",
    Face: BornFace,
    Detail: BornDetail,
  },
  {
    id: "asteroids",
    kicker: "Close Passes",
    accent: "#ffb24d",
    span: "col-span-1",
    Face: AsteroidsFace,
    Detail: AsteroidsDetail,
  },
  {
    id: "moon",
    kicker: "Overhead",
    accent: "#cfd8ff",
    span: "col-span-2 md:col-span-2 md:row-span-2",
    Face: MoonFace,
    Detail: MoonDetail,
  },
  {
    id: "crew",
    kicker: "Off The Planet",
    accent: "#b79bff",
    span: "col-span-1",
    Face: CrewFace,
    Detail: CrewDetail,
  },
  {
    id: "solarwind",
    kicker: "The Sun's Breath",
    accent: "#ffd76b",
    span: "col-span-1",
    Face: SolarWindFace,
    Detail: SolarWindDetail,
  },
  {
    id: "light",
    kicker: "Ancient Light",
    accent: "#7fffd4",
    span: "col-span-2 md:col-span-2",
    Face: LightFace,
    Detail: LightDetail,
  },
];
