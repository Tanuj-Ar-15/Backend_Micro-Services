/**
 * Create an object composed of the picked object properties
 * @param object - The source object
 * @param keys - The property keys to pick
 * @returns The new object with picked properties
 */
const pick = (object: Record<string, any>, keys: string[]): Record<string, any> => {
  return keys.reduce((obj: Record<string, any>, key: string) => {
    if (object && Object.prototype.hasOwnProperty.call(object, key)) {
      obj[key] = object[key];
    }
    return obj;
  }, {});
};

export default pick;
