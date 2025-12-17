// Odd Number Series (Even / Odd)


const a = 6; // input value

const limit = a % 2 === 0 ? a - 1 : a;
let result = [];

for (let i = 1; i <= limit; i += 2) {
  result.push(i);
}

console.log(result.join(", "));


// output:
// Input: 4 → Output: 1, 3, 5
// Input: 5 → Output: 1, 3, 5, 7, 9
