function rotate(arr) {
  if (arr.length === 0) {
    return arr;
  }
  const item = arr.shift();
  arr.push(item);

  return arr;
}
//  [ 2, 3, 4, 5, 1 ]
console.log(rotate([1, 2, 3, 4, 5]));
// []
console.log(rotate([]));

const numbers = [1, 2, 3, 4, 5];
console.log("До вызова:", numbers);
rotate(numbers);
console.log("После вызова:", numbers);
// В JavaScript массивы передаются в функцию по ссылке (by reference), а методы shift() и push() мутируют исходный объект в памяти.
