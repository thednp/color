/**
 * Checks whether an object contains every key in a reference color shape.
 *
 * @param obj - Candidate input value.
 * @param inst - Reference object whose keys define a color family.
 * @returns Whether `obj` contains all reference keys.
 */
const isColorType = <T extends Record<string, number | string>>(
  // RGBALike | HSLALike | HSVALike | HWBALike
  obj: unknown,
  inst: T,
): obj is T => {
  return obj !== null && typeof obj === "object" && Object.keys(inst).every((c) => c in obj);
};

export default isColorType;
