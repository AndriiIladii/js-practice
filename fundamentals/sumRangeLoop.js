function sumRange(from, to) {
  if (from > to) {
    return 0;
  }

  let sum = 0;

  for (let i = from; i <= to; i++) {
    sum += i;
  }

  return sum;
}

sumRange(5, 10);
sumRange(10, 5);
sumRange(3, 3);
