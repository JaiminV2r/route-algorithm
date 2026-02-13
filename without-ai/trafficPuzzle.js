function traffic(directions) {
  const startingDirections = [0, 2];
  const endingDirections = [0, 4];

  const directionMap = {
    right: {
      directionPointTo: [0, 3, 4],
      directions: ["right", "bottom", "top"],
      table: { row: 0, col: 1 },
      acceptDirectionsPoints: [0, 2, 5],
    },
    left: {
      directionPointTo: [0, 2, 5],
      directions: ["left", "bottom", "top"],
      table: { row: 0, col: -1 },
      acceptDirectionsPoints: [0, 3, 4],
    },
    top: {
      directionPointTo: [1, 4, 5],
      directions: ["top", "left", "right"],
      table: { row: -1, col: 0 },
      acceptDirectionsPoints: [1, 2, 3],
    },
    bottom: {
      directionPointTo: [1, 2, 3],
      directions: ["bottom", "left", "right"],
      table: { row: 1, col: 0 },
      acceptDirectionsPoints: [1, 4, 5],
    },
  };

  let isStartingPoint = false;
  let isEndingPoint = false;

  const startingPoints = [0, 0];
  const endingPoints = [
    directions.length - 1,
    directions[directions.length - 1].length - 1,
  ];

  const previousPoints = [0, -1];
  const currentPoints = [0, 0];

  let next = null;

  function aaa(i = 0, j = 0) {
    isStartingPoint = i === startingPoints[0] && j == startingPoints[1];
    isEndingPoint = i === endingPoints[0] && j == endingPoints[1];

    previousPoints[0] = isStartingPoint ? previousPoints[0] : currentPoints[0];
    previousPoints[1] = isStartingPoint ? previousPoints[1] : currentPoints[1];

    currentPoints[0] = i;
    currentPoints[1] = j;

    const d00 = directions[0][0];
    const dEnd = directions[endingPoints[0]][endingPoints[1]];

    if (!startingDirections.includes(d00) || !endingDirections.includes(dEnd)) {
      // isValidRoute = false;
      return false;
    }

    const current = next || {
      point: [i, j],
      value: directions[i][j],
    };

    if (isStartingPoint && 2 === current.value) {
      current.startDirection = "bottom";
    } else if (isStartingPoint && 0 === current.value) {
      current.startDirection = "right";
    }

    let nextDirection = directionMap[current.startDirection];

    // calculate next point
    i = current.point[0] + nextDirection.table.row;
    j = current.point[1] + nextDirection.table.col;

    next = {
      point: [i, j],
    };

    next.value = directions?.[next.point?.[0]]?.[next.point?.[1]];
    next.startDirection = nextDirection.directions.find((d) =>
      directionMap[d].directionPointTo.includes(next.value),
    );

    let checkValue = directionMap[
      current.startDirection
    ].acceptDirectionsPoints.includes(next.value);

    if (!isEndingPoint && !checkValue) {
      // isValidRoute = false;
      return false;
    } else if (isEndingPoint) {
      // return isValidRoute;
      return true;
    }

    return aaa(i, j);
  }

  return aaa();
}

const directionPoints = [
  // [0, 2, 1],
  // [5, 4, 2],
  // [0, 3, 4],
  // ----
  // [0, 2, 2],
  // [5, 1, 1],
  // [0, 4, 0],
  // ----
  // [0, 2, 1],
  // [5, 4, 6],
  // [0, 3, 1],
  // ----
  // [2, 3, 2, 3, 2, 2],
  // [1, 1, 1, 1, 1, 5],
  // [1, 1, 1, 1, 1, 2],
  // [1, 1, 1, 1, 1, 5],
  // [1, 1, 1, 1, 1, 2],
  // [4, 5, 4, 5, 4, 0],
  // ----
  // [0, 0, 0, 0, 0, 2],
  // [3, 0, 0, 0, 0, 5],
  // [4, 0, 0, 0, 0, 2],
  // [3, 0, 0, 0, 0, 5],
  // [1, 0, 0, 0, 0, 2],
  // [4, 0, 0, 0, 0, 0],
  // ----
  // [0, 0, 0, 0, 0, 2],
  // [3, 0, 0, 0, 0, 5],
  // [4, 0, 0, 0, 0, 2],
  // [3, 0, 0, 0, 0, 5],
  // [4, 0, 0, 0, 0, 2],
  // [0, 3, 0, 3, 0, 4],
  // ----
  [2, 3, 2, 3, 2, 2],
  [1, 1, 1, 1, 1, 5],
  [1, 2, 1, 1, 1, 2],
  [1, 1, 1, 1, 1, 5],
  [1, 1, 1, 1, 1, 2],
  [4, 5, 4, 5, 4, 0],
];

const isValidDirection = traffic(directionPoints);
console.log("----", isValidDirection);

export { traffic, directionPoints };
