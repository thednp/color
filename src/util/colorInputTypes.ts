import { HSLALike } from "../interface/hslaLike.ts";
import { HSVALike } from "../interface/hsvaLike.ts";
import { HWBALike } from "../interface/hwbaLike.ts";
import { RGBALike } from "../interface/rgbaLike.ts";
import { OKLabALike } from "../interface/oklabALike.ts";
import { OKLCHALike } from "../interface/oklchALike.ts";
import { LabALike } from "../interface/labALike.ts";
import { LCHALike } from "../interface/lchALike.ts";

/** All CSS string and object forms accepted by the `Color` constructor. */
type ColorInputTypes =
  | string
  | Partial<
      RGBALike | HSVALike | HSLALike | HWBALike | LabALike | LCHALike | OKLabALike | OKLCHALike
    >;

export default ColorInputTypes;
