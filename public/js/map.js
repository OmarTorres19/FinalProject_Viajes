// Ejemplo en js/map.js
const res = await fetch(
  `https://nominatim.openstreetmap.org/search?` +
  `q=restaurante&lat=19.43&lon=-99.13&format=json`
);
const lugares = await res.json();