const list = ["milk", "eggs"];
list.push("cocoa", "bacon");
const removed = list.shift();
console.log("Removed: " + removed); // Removed milk
list[list.length - 1] = "banana";
console.log(list); // 'eggs', 'cocoa' ,'banana'

for (let item of list) {
  console.log(item); // 'eggs', 'cocoa', ,'banana'
}

const copy = list;
copy.push("apples");
console.log(list); // 'eggs', 'cocoa','banana', 'apples' it changes because copy has only link to a list array
