function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

getFirstElement<number>([1, 2, 3]); // 1
getFirstElement<string>(["a", "b", "c"]); // "a"
getFirstElement<boolean>([true, false, true]); // true

console.log(typeof getFirstElement<number>([1, 2, 3])); // "number"
console.log(typeof getFirstElement<string>(["a", "b", "c"])); // "string"
console.log(typeof getFirstElement<boolean>([true, false, true])); // "boolean"
