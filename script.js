let persons = [
    {
        id: 1,
        firstname: "Dan",
        lastname: "Tiger",
        gender: "male"
    },
    {
        id: 2,
        firstname: "Fan",
        lastname: "Tiger",
        gender: "male"
    },
    {
        id: 3,
        firstname: "Frank",
        lastname: "Lion",
        gender: "male"
    },
    {
        id: 4,
        firstname: "Bilal",
        lastname: "Zakki",
        gender: "female"
    },
    {
        id: 10,
        firstname: "Omar",
        lastname: "Khaled",
        gender: "male"
    },
    {
        id: 11,
        firstname: "Maria",
        lastname: "Costa",
        gender: "female"
    },
    {
        id: 12,
        firstname: "Eren",
        lastname: "Demir",
        gender: "male"
    },
    {
        id: 13,
        firstname: "Nora",
        lastname: "Schmidt",
        gender: "female"
    },
    {
        id: 14,
        firstname: "Hakim",
        lastname: "Rahman",
        gender: "male"
    }
];


function findById(arr, id) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].id === id) {
            return arr[i];
        }
    }
}

function filterByGender(arr, gender) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i].gender === gender) {
            result[result.length] = arr[i];
        }
    }

    return result;
}

function addFirst(arr, obj) {
    let newArr = [];
    newArr[0] = obj;

    for (let i = 0; i < arr.length; i++) {
        newArr[i + 1] = arr[i];
    }

    return newArr;
}

function addLast(arr, obj) {
    let newArr = [];
    for (let i = 0; i < arr.length; i++) {
        newArr[i] = arr[i];
    }
    newArr[arr.length] = obj;

    return newArr;
}

function simpleSplice(arr) {
    let newArr = [];

    for (let i = 0; i < 5; i++) {
        newArr[newArr.length] = arr[i];
    }

    newArr[newArr.length] = { id: 101, firstname: "A" };
    newArr[newArr.length] = { id: 102, firstname: "B" };
    newArr[newArr.length] = { id: 103, firstname: "C" };

    for (let i = 8; i < arr.length; i++) {
        newArr[newArr.length] = arr[i];
    }

    return newArr;
}


const numbers = [3, 1, 9, 5, 8];

function maxNum(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) max = arr[i];
    }
    return max;
}

function findIndexNum(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
}

function minNum(arr) {
    let min = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) min = arr[i];
    }
    return min;
}

function sum(arr) {
    let total = 0;
    for (let i = 0; i < arr.length; i++) {
        total += arr[i];
    }
    return total;
}

function fib(n) {
    let arr = [0, 1];
    for (let i = 2; i < n; i++) {
        arr[i] = arr[i - 1] + arr[i - 2];
    }
    return arr;
}

function palindrome(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return str === reversed;
}



console.log("----- TASK 1 -----");

console.log("ID 3:", findById(persons, 3));
console.log("FEMALE:", filterByGender(persons, "female"));

persons = addFirst(persons, { id: 100, firstname: "New" });
persons = addLast(persons, { id: 200, firstname: "Last" });

console.log("Əvvəl və Son əlavə:", persons);

persons = simpleSplice(persons);
console.log("5-ci index splice:", persons);


console.log("----- TASK 2 -----");

console.log("MAX:", maxNum(numbers));
console.log("INDEX of 9:", findIndexNum(numbers, 9));
console.log("MIN:", minNum(numbers));
console.log("SUM:", sum(numbers));
console.log("FIB(7):", fib(7));
console.log("PALINDROME madam:", palindrome("madam"));
