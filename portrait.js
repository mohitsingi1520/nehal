// This page always opens the supplied portrait; there are no editing controls.
window.PORTRAIT_SRC = "assets/portrait.jpg?v=birthday-1";
window.PORTRAIT_TITLE = "Dr.Nehal Sarda";
window.PORTRAIT_MESSAGE = "May your day be filled with the love you give, the joy you inspire, and a little magic just for you.";
window.PORTRAIT_SETTINGS = {
  // These words form the portrait itself, repeating across its character rows.
  words: [
    "love", "care", "admire", "adore", "cherish", "affection", "tenderness",
    "devotion", "trust", "respect", "warmth", "forever", "beloved", "together"
  ],
  // Coordinates are relative to the closer eye crop (original photo x=220..670).
  eyes: [
    { x: 0.240, y: 0.606, w: 0.358, h: 0.255 },
    { x: 0.780, y: 0.590, w: 0.302, h: 0.240 }
  ],
  face: { x: 0.51, y: 0.60, w: 0.45, h: 1.2 },
  photoOpacity: 0.58,
  brightness: 1.16,
  breathing: false,
  wind: { x: 1, y: -0.15 },
  body: [],
  hand: [],
  fingers: []
};
