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
  // added 2026-12-30 (the same few photos on every page), each checked by eye; no landmarks, no faces
  office: '1497366216548-37526070297c',      // a long open-plan office, grey and wood
  loft: '1497366811353-6870744d04b2',        // a loft office with a long table and tall windows
  peaks: '1506905925346-21bda4d32df4',       // snowy peaks over a sea of clouds at dusk
  lake: '1501785888041-af3ef285b470',        // a turquoise mountain lake with a rowing boat
  hills: '1470071459604-3b5ec3a7fe05',       // green hills and cliffs under a sunrise
  forest: '1441974231531-c6227db76b6e',      // a path through a sunlit forest
  mountainlake: '1493246507139-91e8fad9978e',// red peaks reflected in a still lake
  towers: '1486406146926-c627a92ad1ab',      // glass towers seen from below
  lounge: '1524758631624-e2822e304c36',      // a bright lounge with white chairs and a lamp
  bedroom: '1505693416388-ac5ce068fe85',     // a quiet bedroom in soft daylight
  desk: '1497215728101-856f4ea42174',        // a desk by a window, a laptop and a palm
  notes: '1484480974693-6ca0a78fb36b',       // a hand ticking a checklist in a notebook
  restaurant: '1517248135467-4c7edcad34c4',  // an empty restaurant, dark wood and brass
  beach: '1507525428034-b723cf961d3e',       // a calm beach at sunset
  valley: '1469474968028-56623f02e42e',      // a misty valley in golden light
  desert: '1500530855697-b586d89ba3ee',      // a road through red rocks
  cafe: '1519710164239-da123dc03ef4',        // a white café table with plants
  studio: '1497366754035-f200968a6e72',      // an office corridor behind glass walls
};
export const photo = (key, w) => u(PHOTOS[key] || PHOTOS.clouds, w);
// the photo as a layer's picture: cover, centred
export const putPhoto = (el, key, w) => { if (!el) return el; el.style.backgroundImage = 'url("' + photo(key, w) + '")'; el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center'; return el; };
