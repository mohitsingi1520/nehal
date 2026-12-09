// This page always opens the supplied portrait; there are no editing controls.
window.PORTRAIT_SRC = "assets/portrait.jpg";
window.PORTRAIT_TITLE = "Dr.Nehal Sarda";
window.PORTRAIT_MESSAGE = "";
window.PORTRAIT_SETTINGS = {
  // These words form the portrait itself, repeating across its character rows.
  words: [
    "love", "care", "admire", "adore", "cherish", "affection", "tenderness",
    "devotion", "trust", "respect", "warmth", "forever", "beloved", "together"
  ],
  // Coordinates are relative to the prepared eye close-up (cropped at x=144).
  eyes: [
    { x: 0.322, y: 0.606, w: 0.282, h: 0.255 },
    { x: 0.748, y: 0.590, w: 0.238, h: 0.240 }
  ],
  face: { x: 0.54, y: 0.60, w: 0.39, h: 1.2 },
  breathing: false,
  wind: { x: 1, y: -0.15 },
  body: [],
  hand: [],
  fingers: []
};
