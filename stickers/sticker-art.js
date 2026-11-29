/* Sticker art for the story chapters: window.STICKER_ART[chapter id] = image URL (512 x 512).
   Renders by Élvio Camacho (Blender 5.3, original models): github.com/elviocamacho/madeira-trail-tales-app, stickers/.
   The share card (community.js) clips the art to a circle. Chapters with no matching art yet are left out
   and keep working without a badge: larano-h2, larano-h3, larano-h5 and ps-q1.
   Larano and Porto Santo art was drawn for an earlier version of those stories, so it is mapped to the chapter
   it fits now and its number badge was redrawn to the chapter number (see README, "Stickers"). */
window.STICKER_ART = Object.assign(window.STICKER_ART || {}, {
  'pr-22-h1': 'img/stickers/pr-22-h1.png',
  'pr-22-h2': 'img/stickers/pr-22-h2.png',
  'pr-22-h3': 'img/stickers/pr-22-h3.png',
  'pr-22-h4': 'img/stickers/pr-22-h4.png',
  'pr-22-h5': 'img/stickers/pr-22-h5.png',
  'pr-15-h1': 'img/stickers/pr-15-h1.png',
  'pr-15-h2': 'img/stickers/pr-15-h2.png',
  'larano-h1': 'img/stickers/larano-h1.png',   // The mouth of risk: the cliff
  'larano-h4': 'img/stickers/larano-h4.png',   // What drips from the still: the steam cane mill (Élvio's larano-h3)
  'ps-pr-2-q2': 'img/stickers/ps-pr-2-q2.png', // The Hidden Refuge: the fort (Élvio's ps-h1)
  'ps-pr-3-q3': 'img/stickers/ps-pr-3-q3.png', // The Living Island: the planted pines (Élvio's ps-h2)
  'ps-pr-1-q4': 'img/stickers/ps-pr-1-q4.png', // The Secret of Stone: basalt prisms (Élvio's ps-h3)
  'ps-q5': 'img/stickers/ps-q5.png'            // The Golden Treasure: bolo do caco (Élvio's ps-h4)
});
