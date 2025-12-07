const A_nested = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

// Outer loop for rows
for (let i = 0; i < A_nested.length; i++) {
    // Inner loop for elements in each row
    for (let j = 0; j < A_nested[i].length; j++) {
        document.write(A_nested[i][j] + "<br>");
    }
}
