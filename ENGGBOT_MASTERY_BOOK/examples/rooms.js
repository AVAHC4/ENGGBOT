function makeCounter(start) {
  let total = start;
  return () => {
    total++;
    return total;
  };
}
const next = makeCounter(0);
const other = makeCounter(10);
console.log(next(), next(), other());
class Room {
  constructor(name) {
    this.name = name;
  }
  label() {
    return "Room " + this.name;
  }
}
const a = new Room("A");
const b = new Room("B");
console.log(a.label(), b.label());
console.log(a.label === b.label);
console.log(Object.getPrototypeOf(a) === Room.prototype);
