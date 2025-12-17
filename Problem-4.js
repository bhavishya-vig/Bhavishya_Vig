// Counting Multiples (1 to 9)

const numbers = [1, 2, 8, 9, 12, 46, 15, 20, 30];

let result = {};

for (let i = 1; i <= 9; i++) {
  let count = 0;

  for (let num of numbers) {
    if (num % i === 0) {
      count++;
    }
  }

  result[i] = count;
}

console.log(result);


// output: { 1: 9, 2: 6,  3: 4,  4: 3,  5: 3,  6: 2,  7: 0,  8: 1,  9: 1}

