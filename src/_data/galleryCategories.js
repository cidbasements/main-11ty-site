// Photo lists live in galleryCategoryImages.json, keyed by category slug.
const imagesBySlug = require("./galleryCategoryImages.json");

const CATEGORIES = [
  { id: 2,  slug: "basement-architectural-details",    name: "Basement Architectural Details" },
  { id: 3,  slug: "basement-bars",                     name: "Basement Bars" },
  { id: 4,  slug: "basement-bathrooms",                name: "Basement Bathrooms" },
  { id: 5,  slug: "basement-media-rooms",              name: "Basement Media Rooms" },
  { id: 10, slug: "basement-offices",                  name: "Basement Offices" },
  { id: 7,  slug: "basement-stairs",                   name: "Basement Stairs" },
  { id: 8,  slug: "basement-wine-cellars-and-cabinets",name: "Basement Wine Cellars and Cabinets" },
  { id: 11, slug: "bathroom-remodels",                 name: "Bathroom Remodels" },
  { id: 12, slug: "kitchen-remodels",                  name: "Kitchen Remodels" },
  { id: 13, slug: "remodels",                          name: "Remodels" },
  { id: 6,  slug: "other",                             name: "Other" },
];

module.exports = function () {
  return CATEGORIES.map((cat) => {
    const images = imagesBySlug[cat.slug];
    if (!images || images.length === 0) {
      throw new Error(`No photos for gallery category "${cat.slug}" in galleryCategoryImages.json`);
    }
    return { ...cat, images };
  });
};
