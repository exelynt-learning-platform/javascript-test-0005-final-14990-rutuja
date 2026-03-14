let rows = 5;
let num = 1; // Starting number
let pattern = "";

for (let i = 1; i <= rows; i++) {
    for (let j = 1; j <= i; j++) {
        pattern += num + " ";
        num++;
    }
    // Add a newline character after each row
    pattern += "\n";
}

console.log(pattern);