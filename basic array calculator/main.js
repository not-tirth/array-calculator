/************************************************
  BASIC CALCULATIONS ON ARRAY USING INBUILT FUNCTIONS
************************************************/

const numbers = [10, 20, 30, 40, 50];

console.log("Original Array:", numbers);

/************************************************
  1️⃣ SUM OF ARRAY (reduce)
************************************************/
const sum = numbers.reduce((total, num) => total + num, 0);
console.log("Sum =", sum);

/************************************************
  2️⃣ AVERAGE OF ARRAY
************************************************/
const average = sum / numbers.length;
console.log("Average =", average);

/************************************************
  3️⃣ MAX VALUE (Math.max + spread)
************************************************/
const max = Math.max(...numbers);
console.log("Maximum =", max);

/************************************************
  4️⃣ MIN VALUE (Math.min + spread)
************************************************/
const min = Math.min(...numbers);
console.log("Minimum =", min);

/************************************************
  5️⃣ MULTIPLICATION OF ALL ELEMENTS
************************************************/
const product = numbers.reduce((total, num) => total * num, 1);
console.log("Product =", product);

/************************************************
  6️⃣ EVEN NUMBERS (filter)
************************************************/
const evenNumbers = numbers.filter((num) => num % 2 === 0);
console.log("Even Numbers =", evenNumbers);

/************************************************
  7️⃣ ODD NUMBERS (filter)
************************************************/
const oddNumbers = numbers.filter((num) => num % 2 !== 0);
console.log("Odd Numbers =", oddNumbers);

/************************************************
  8️⃣ SQUARE OF EACH ELEMENT (map)
************************************************/
const squares = numbers.map((num) => num * num);
console.log("Squares =", squares);

/************************************************
  9️⃣ SORT ARRAY (ascending)
************************************************/
const sortedAsc = [...numbers].sort((a, b) => a - b);
console.log("Sorted Ascending =", sortedAsc);

/************************************************
  🔟 SORT ARRAY (descending)
************************************************/
const sortedDesc = [...numbers].sort((a, b) => b - a);
console.log("Sorted Descending =", sortedDesc);

/************************************************
  PROGRAM END
************************************************/
