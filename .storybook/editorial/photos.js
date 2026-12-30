// Real photos for the docs pages (2026-12-17: "where there's images ... use some random unsplash images. We have
// some in the plugin already"): the neutral subjects from the plugin's PHOTO_SOURCES (code.js), Unsplash License, each
// checked by eye there. Landscapes, rooms and objects only, so they fit any brand: today one, tomorrow another.
const u = (id, w = 1200) => 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&q=75&w=' + w;
export const PHOTOS = {
  clouds: '1530975155254-0faede6a2473',      // aerial view of a sea of clouds, Jason Leung
  harbour: '1514565131-fce0801e5785',        // a building beside water at night, Jonathan Roger
  city: '1606130503037-6a8ef67c9d2d',        // aerial view of city buildings, Einar H. Reynis
  bridge: '1629984557780-4dde2292e245',      // a concrete bridge over a river, Bruno Thethe
  room: '1757742690834-aa581b9f53b2',        // an empty room with a large window, Christian Lue
  plant: '1579621970588-a35d0e7ab9b6',       // a green plant in a glass, micheile henderson
  shelf: '1769690176773-1c6e73bfb26a',       // wooden blocks and bowls on a shelf, T (@tanyabarrow)
  bowl: '1609054691436-fc8d64bf9a62',        // a black ceramic bowl on a table, Beth Macdonald
  ceramics: '1762922425155-d03e6997e33e',    // stacks of ceramic bowls on a shelf, Jessie Maxwell
  whiteroom: '1648775507324-b48dd3791fa5',   // a white room with a tree, rawkkim
};
export const photo = (key, w) => u(PHOTOS[key] || PHOTOS.clouds, w);
// the photo as a layer's picture: cover, centred
export const putPhoto = (el, key, w) => { if (!el) return el; el.style.backgroundImage = 'url("' + photo(key, w) + '")'; el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center'; return el; };
