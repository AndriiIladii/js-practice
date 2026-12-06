let a = 4;
console.log(typeof a);
a = "abc";
console.log(typeof a);

const user = { name: "Ann" };
user.name = "Bob";
console.log(user.name);

// user = {} Because it's an assignment to a constant variable

function parsePrice(price) {
  const priceToNumber = Number(price);

  if (Number.isNaN(priceToNumber)) {
    console.log("Введите число");
    return null;
  }

  return priceToNumber;
}

console.log(parsePrice("42"));
console.log(parsePrice("Hello"));
