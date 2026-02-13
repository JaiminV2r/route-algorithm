function drawGrid(matrix) {
  const container = document.getElementById("grid-container");
  const cols = matrix[0].length;

  // Set grid columns
  container.style.gridTemplateColumns = `repeat(${cols}, var(--tile-size))`;
  container.innerHTML = "";

  matrix.forEach((rowData) => {
    rowData.forEach((val) => {
      const tile = document.createElement("div");
      // Add tile class and the specific type class (0-5)
      tile.className = `tile type-${val}`;
      container.appendChild(tile);
    });
  });
}

// --- DYNAMIC DATA ---
// Change this matrix to 3x3, 6x6, or 9x9
const myMatrix = [
  // correct1
  // [0, 2, 1],
  // [5, 4, 2],
  // [0, 3, 2],
  // wrong
  // [0, 2, 1],
  // [5, 4, 5],
  // [0, 3, 4],
  // [2, 3, 2, 3, 2, 2],
  // [1, 1, 1, 1, 1, 5],
  // [1, 1, 1, 1, 1, 2],
  // [1, 1, 1, 1, 1, 5],
  // [1, 1, 1, 1, 1, 2],
  // [4, 5, 4, 5, 4, 0],
  // correct2
  // [0, 0, 2],
  // [5, 4, 1],
  // [0, 3, 4]
  // correct3
  // [2, 0, 2],
  // [1, 4, 1],
  // [4, 0, 0]
  // wrong1
  //   [0, 2, 1],
  //   [5, 1, 2],
  //   [0, 5, 4],
  // wrong2
  // [0, 0, 2],
  // [1, 0, 1],
  // [4, 0, 4],
  // correct 1.0 - zigzag left to right -  6x6
  // [0, 0, 0, 0, 0, 2],
  // [3, 0, 0, 0, 0, 5],
  // [4, 0, 0, 0, 0, 2],
  // [3, 0, 0, 0, 0, 5],
  // [4, 0, 0, 0, 0, 2],
  // [0, 3, 0, 3, 0, 4],
  // correct 1.1 - zigzag left to right -  6x6
  [0, 0, 0, 0, 0, 2],
  [3, 0, 0, 0, 0, 5],
  [4, 0, 0, 0, 0, 2],
  [3, 0, 0, 0, 0, 5],
  [1, 0, 0, 0, 0, 2],
  [4, 0, 0, 0, 0, 0],
  //correct 2.0 - zigzag top to bottom - 6x6
  // [2, 3, 2, 3, 2, 2],
  // [1, 1, 1, 1, 1, 5],
  // [1, 1, 1, 1, 1, 2],
  // [1, 1, 1, 1, 1, 5],
  // [1, 1, 1, 1, 1, 2],
  // [4, 5, 4, 5, 4, 0],
  // wrong 1.0 - round left to right -  6x6
  // [0, 0, 0, 0, 0, 2],
  // [3, 0, 0, 0, 2, 1],
  // [1, 3, 0, 2, 1, 1],
  // [1, 1, 0, 5, 1, 1],
  // [1, 4, 0, 0, 5, 1],
  // [4, 0, 0, 0, 0, 5],
  // correct 1.0 - zigzag left to right -  6x6
  // [0, 0, 0, 0, 0, 2],
  // [3, 0, 2, 3, 2, 1],
  // [4, 2, 1, 1, 1, 1],
  // [3, 5, 1, 1, 1, 1],
  // [4, 2, 4, 5, 4, 5],
  // [4, 4, 0, 0, 0, 0],
];

drawGrid(myMatrix);
