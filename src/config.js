const place = 'Madu River Reach, Balapitiya, Sri Lanka';

export const WEDDING = {
  groom: 'Dulaj',
  bride: 'Sevini',
  dateDisplay: '21 · Jan · 2027',
  time: '9:00 AM onwards',
  venueName: 'Madu River Reach',
  venueLocation: 'Balapitiya, Sri Lanka',
  // 9:00 AM Sri Lanka time (UTC+05:30)
  targetISO: '2027-01-21T09:00:00+05:30',
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}`,
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(place)}&z=15&output=embed`,
};

export const RSVP_MAX_GUESTS = 6;

/* ─────────────── PHOTO GALLERY ───────────────
   1. Copy your photos into /public/gallery/ (e.g. 01.jpg, 02.jpg)
   2. Add one line per photo below. While this list is empty,
      elegant placeholders are shown instead.
   { src: '/gallery/01.jpg', alt: 'Dulaj and Sevini at the river' },
*/
export const GALLERY_PHOTOS = [];
export const GALLERY_PLACEHOLDER_COUNT = 6;
