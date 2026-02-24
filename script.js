// 1
const numbers1 = [1, 2, 3, 4, 5];
numbers1.forEach(function(num) {
  console.log(num);
});

// 2
const names = ['ნინო', 'ანა', 'გიორგი'];
const multipliedNames = names.map(function(name) {
  return name.repeat(name.length);
});
console.log(multipliedNames);

// 3
const numbers3 = [10, 20, 30, 40];
const greaterThan25 = numbers3.filter(function(num) {
  return num > 25;
});
console.log(greaterThan25);

// 4
const numbers4 = [5, 2, 9, 1, 7];
const sum = numbers4.reduce(function(total, num) {
  return total + num;
}, 0);
console.log(sum);

// 5
const numbers5 = [2, 4, 6, 8];
const squares = numbers5.map(function(num) {
  return num * num;
});
console.log(squares);

// 6
const letters = ['a', 'b', 'c', 'd'];
letters.forEach(function(letter) {
  console.log("Letter: " + letter);
});

// 7
const numbers7 = [12, 7, 9, 20, 15];
const evenNumbers = numbers7.filter(function(num) {
  return num % 2 === 0;
});
console.log(evenNumbers);

// 8
const numbers8 = [1, 2, 3, 4, 5];
const stringNumbers = numbers8.map(function(num) {
  return String(num);
});
console.log(stringNumbers);

// 9
const numbers9 = [100, 200, 300, 400];
const maxNumber = numbers9.reduce(function(max, num) {
  return num > max ? num : max;
});
console.log(maxNumber);

// 10
const numbers10 = [3, 6, 9, 12];
numbers10.forEach(function(num) {
  console.log("Value: " + num);
});