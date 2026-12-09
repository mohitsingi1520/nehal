// This page always opens the supplied portrait; there are no editing controls.
window.PORTRAIT_SRC = "assets/portrait.jpg?v=detail-1";
window.PORTRAIT_TITLE = "Nehal ❤️";
window.PORTRAIT_MESSAGE = "May your day be filled with the love you give, the joy you inspire, and a little magic just for you.";
window.PORTRAIT_SETTINGS = {
  // These words form the portrait itself, repeating across its character rows.
  words: [
    "love", "care", "admire", "adore", "cherish", "affection", "tenderness",
    "devotion", "trust", "respect", "warmth", "forever", "beloved", "together"
  ],
  // Coordinates are relative to the closer eye crop (original photo x=235..660).
  eyes: [
    { x: 0.219, y: 0.606, w: 0.379, h: 0.255 },
    { x: 0.791, y: 0.590, w: 0.320, h: 0.240 }
  ],
  brightness: 1.24
};
