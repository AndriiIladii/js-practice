module.exports = function toReadable(number) {
    const numbers = [
        "zero",
        "one",
        "two",
        "three",
        "four",
        "five",
        "six",
        "seven",
        "eight",
        "nine",
        "ten",
        "eleven",
        "twelve",
        "thirteen",
        "fourteen",
        "fifteen",
        "sixteen",
        "seventeen",
        "eighteen",
        "nineteen",
    ];

    const tens = [
        "twenty",
        "thirty",
        "forty",
        "fifty",
        "sixty",
        "seventy",
        "eighty",
        "ninety",
    ];

    if (number >= 20 && number <= 99) {
        if (number % 10 === 0) {
            return tens[Math.floor(number / 10) - 2];
        } else {
            return `${tens[Math.floor(number / 10) - 2]} ${numbers[number % 10]}`;
        }
    } else if (number >= 100 && number <= 999) {
        if (number % 100 === 0) {
            return `${numbers[Math.floor(number / 100)]} hundred`;
        } else {
            return `${numbers[Math.floor(number / 100)]} hundred ${toReadable(number % 100)}`;
        }
    } else {
        return numbers[number];
    }
};
