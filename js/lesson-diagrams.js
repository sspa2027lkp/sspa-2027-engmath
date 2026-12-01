/** One worked diagram for each data-handling lesson. Numbers match that unit's example. */

export const LESSON_DIAGRAMS = {
  "P2-14": {
    diagramId: "drawPictogram",
    params: {
      key: "Each picture stands for 1 vote.",
      rows: [{ name: "Apple", count: 5 }, { name: "Pear", count: 3 }],
    },
  },
  "P3-12": {
    diagramId: "drawBarChart",
    params: {
      title: "棒形圖（一）",
      scale: 2,
      unit: "books",
      bars: [{ name: "Books", exact: 8, display: 8 }],
    },
  },
  "P4-12": {
    diagramId: "drawBarChart",
    params: {
      title: "棒形圖（二）",
      scale: 10,
      unit: "children, rounded",
      exact: true,
      bars: [
        { name: "76", exact: 76, display: 80 },
        { name: "91", exact: 91, display: 90 },
      ],
    },
  },
  "P5-13": {
    diagramId: "drawCompoundBars",
    params: {
      scale: 10,
      unit: "pupils",
      series: ["Boys", "Girls"],
      groups: [{ name: "Class", values: [40, 30] }],
    },
  },
  "P6-11": {
    diagramId: "drawTable",
    params: {
      title: "Marks",
      headers: ["Paper", "Mark"],
      rows: [["1", "4"], ["2", "8"], ["3", "6"], ["4", "10"], ["5", "7"], ["6", "7"]],
    },
  },
  "P6-12": {
    diagramId: "drawTravelGraph",
    params: {
      x0: [8, 0], x1: [12, 0], y0: 0, y1: 18, xStep: 60, yStep: 2,
      points: [["8:00", 2], ["11:00", 14], ["12:00", 14]],
    },
  },
  "P6-13": {
    diagramId: "drawPie",
    params: {
      caption: "80 pupils. The angle is already marked.",
      sectors: [
        { label: "90°", angle: 90 },
        { label: "270°", angle: 270 },
      ],
    },
  },
  "P6-14": {
    diagramId: "drawAxisBars",
    params: {
      title: "Club counts",
      yMin: 80,
      yMax: 100,
      unit: "people",
      bars: [{ name: "Start", value: 90 }, { name: "Later", value: 100 }],
    },
  },
};

export function lessonDiagram(unitId) {
  return LESSON_DIAGRAMS[unitId] || null;
}
