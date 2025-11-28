let persons = [
    { id: 1, firstname: "Dan", lastname: "Tiger", gender: "male" },
    { id: 2, firstname: "Fan", lastname: "Tiger", gender: "male" },
    { id: 3, firstname: "Frank", lastname: "Lion", gender: "male" },
    { id: 4, firstname: "Bilal", lastname: "Zakki", gender: "female" },
    { id: 10, firstname: "Omar", lastname: "Khaled", gender: "male" },
    { id: 11, firstname: "Maria", lastname: "Costa", gender: "female" },
    { id: 12, firstname: "Eren", lastname: "Demir", gender: "male" },
    { id: 13, firstname: "Nora", lastname: "Schmidt", gender: "female" },
    { id: 14, firstname: "Hakim", lastname: "Rahman", gender: "male" }
];

let numbers = [12, 45, 3, 88, 23, 9, 50];

function findById(arr, id) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].id === id) return arr[i];
    }
    return null;
}

function filterByGender(arr, gender) {
    let result = [];
    let j = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].gender === gender) {
            result[j] = arr[i];
            j++;
        }
    }
    return result;
}

function addFirst(arr, obj) {
    let newArr = [];
    newArr[0] = obj;
    for (let i = 0; i < arr.length; i++) newArr[i + 1] = arr[i];
    return newArr;
}

function addLast(arr, obj) {
    let newArr = [];
    for (let i = 0; i < arr.length; i++) newArr[i] = arr[i];
    newArr[arr.length] = obj;
    return newArr;
}

function simpleSplice(arr) {
    let newArr = [];
    for (let i = 0; i < 5; i++) newArr[i] = arr[i];
    newArr[5] = { id: 101, firstname: "A" };
    newArr[6] = { id: 102, firstname: "B" };
    newArr[7] = { id: 103, firstname: "C" };
    let k = 8;
    for (let i = 8; i < arr.length; i++) {
        newArr[k] = arr[i];
        k++;
    }
    return newArr;
}

function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) if (arr[i] > max) max = arr[i];
    return max;
}

function findMin(arr) {
    let min = arr[0];
    for (let i = 1; i < arr.length; i++) if (arr[i] < min) min = arr[i];
    return min;
}

function findIndex(arr, target) {
    for (let i = 0; i < arr.length; i++) if (arr[i] === target) return i;
    return -1;
}

function sumAll(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) sum = sum + arr[i];
    return sum;
}

function fibonacci(n) {
    let fib = [];
    let a = 0;
    let b = 1;
    for (let i = 0; i < n; i++) {
        fib[i] = a;
        let temp = a + b;
        a = b;
        b = temp;
    }
    return fib;
}

function isPalindrome(str) {
    let left = 0;
    let right = 0;
    while (str[right] !== undefined) right++;
    right--; // son indeks

    while (left < right) {
        if (str[left] !== str[right]) return false;
        left++;
        right--;
    }
    return true;
}

console.log("ID 3:", findById(persons, 3));
console.log("FEMALE:", filterByGender(persons, "female"));

persons = addFirst(persons, { id: 100, firstname: "New" });
persons = addLast(persons, { id: 200, firstname: "Last" });
console.log("Əvvəl və Son əlavə:", persons);

persons = simpleSplice(persons);
console.log("5-ci index splice:", persons);

console.log("MAX:", findMax(numbers));
console.log("INDEX of 88:", findIndex(numbers, 88));
console.log("MIN:", findMin(numbers));
console.log("SUM:", sumAll(numbers));
console.log("FIB(10):", fibonacci(10));
console.log("PALINDROME madam:", isPalindrome("madam"));
console.log("PALINDROME hello:", isPalindrome("hello"));
