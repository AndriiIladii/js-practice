function highAndLow(numbers) {
  let arr = numbers.split(" ");
  let high = Math.max(...arr);
  let low = Math.min(...arr);

  return `${high} ${low}`;
}

highAndLow("8 3 -5 42 -1 0 0 -9 4 7 4 -4");
