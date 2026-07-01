const arr = [1, 3, -1, -3, 5, 3, 6, 7, -3, 77];
const k = 3;
let output = [3, 3, 5, 5, 6, 7, 7, 77];
let L = 0;
let R = k - 1;
let max = [];
for (let i = k - 1; i < arr.length; i++) {
    let maximum = [];
    for (let j = L; j <= R; j++) {
        maximum.push(arr[j]);
    }
    max.push(Math.max(...maximum));
    L++;
    R++;
}
console.log(max);