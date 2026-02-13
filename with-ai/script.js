const ROAD_PORTS = {
  0: ["left", "right"],
  1: ["top", "bottom"],
  2: ["left", "bottom"],
  3: ["right", "bottom"],
  4: ["top", "right"],
  5: ["top", "left"],
};

// Initialize grid on load
window.onload = initGrid;

function initGrid() {
  const size = parseInt(document.getElementById("gridSize").value);
  const container = document.getElementById("grid-container");

  container.style.gridTemplateColumns = `repeat(${size}, var(--tile-size))`;
  container.innerHTML = "";

  for (let i = 0; i < size * size; i++) {
    const tile = document.createElement("div");
    tile.className = "tile";

    const input = document.createElement("input");
    input.type = "number";
    input.min = 0;
    input.max = 5;

    // Update visual on change
    input.oninput = (e) => {
      const val = e.target.value;
      tile.className = "tile"; // Reset
      if (val !== "" && val >= 0 && val <= 5) {
        tile.classList.add(`type-${val}`);
      }
    };

    tile.appendChild(input);
    container.appendChild(tile);
  }
}

function handleTest() {
  const size = parseInt(document.getElementById("gridSize").value);
  const inputs = document.querySelectorAll(".tile input");
  const matrix = [];

  // Build Matrix from DOM
  let tempRow = [];
  inputs.forEach((input, index) => {
    tempRow.push(input.value === "" ? -1 : parseInt(input.value));
    if ((index + 1) % size === 0) {
      matrix.push(tempRow);
      tempRow = [];
    }
  });

  const result = trafficMap(matrix);
  const resBox = document.getElementById("resultBox");

  if (result) {
    resBox.innerText = "SUCCESS! A valid path exists to the exit.";
    resBox.className = "result-box valid";
  } else {
    resBox.innerText =
      "FAILED: No continuous path from Top-Left to Bottom-Right.";
    resBox.className = "result-box invalid";
  }
}

function trafficMap(directions) {
  const rows = directions.length;
  const cols = directions[0].length;
  let currR = 0,
    currC = 0,
    entrySide = "left";
  const visited = new Set();

  while (currR >= 0 && currR < rows && currC >= 0 && currC < cols) {
    const key = `${currR},${currC}`;
    if (visited.has(key)) return false;
    visited.add(key);

    const tileType = directions[currR][currC];
    if (tileType === -1) return false;

    const ports = ROAD_PORTS[tileType];
    if (!ports.includes(entrySide)) return false;

    const exitSide = ports.find((p) => p !== entrySide) || entrySide;

    if (currR === rows - 1 && currC === cols - 1) {
      return exitSide === "right";
    }

    if (exitSide === "right") {
      currC++;
      entrySide = "left";
    } else if (exitSide === "left") {
      currC--;
      entrySide = "right";
    } else if (exitSide === "top") {
      currR--;
      entrySide = "bottom";
    } else if (exitSide === "bottom") {
      currR++;
      entrySide = "top";
    } else return false;
  }
  return false;
}
