import Fuse from "fuse.js";
import type { Provision, Source } from "./types";

export function buildProvisionIndex(items: Provision[]): Fuse<Provision> {
  return new Fuse(items, {
    threshold: 0.35,
    ignoreLocation: true,
    keys: [
      { name: "ibcSection", weight: 2 },
      { name: "ibcSectionShort", weight: 2 },
      { name: "amendmentActSection", weight: 1.5 },
      { name: "oneLine", weight: 1.5 },
      { name: "quickSummary", weight: 1 },
      { name: "prior", weight: 0.5 },
      { name: "amended", weight: 0.5 },
    ],
  });
}

export function buildSourceIndex(items: Source[]): Fuse<Source> {
  return new Fuse(items, {
    threshold: 0.35,
    ignoreLocation: true,
    keys: [
      { name: "publisher", weight: 2 },
      { name: "title", weight: 2 },
      { name: "value", weight: 1 },
    ],
  });
}
