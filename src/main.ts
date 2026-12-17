import "./styles/main.css";
import * as THREE from "three";
import { fillDeep, fillYears, years } from "./config";

// legacy.js (ported 1:1 from the prototype) still expects these globals.
// It gets split into typed modules step by step; these shims go away at the end.
const w = window as unknown as Record<string, unknown>;
w.THREE = THREE;
w.WR = { y: years(), fill: (s: string) => fillYears(s), fillDeep };

import("./legacy.js");
