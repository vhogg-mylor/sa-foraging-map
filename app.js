'use strict';
const $=id=>document.getElementById(id);
const CFG=window.FORAGE_CONFIG||{};
const CATEGORIES={
 fruit:{label:'Fruit',color:'#ac4542',art:'<path d="M16 8c-7-5-12 1-11 8 1 7 5 10 11 7 6 3 10 0 11-7 1-7-4-13-11-8Z"/><path d="M16 9v-5m0 2c2-4 5-4 7-3-1 3-3 4-7 3Z" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round"/>'},
 nuts:{label:'Nuts',color:'#855634',art:'<path d="M9 13h14v4c0 5-3 9-7 11-4-2-7-6-7-11Z"/><path d="M6 12c0-5 5-8 10-8s10 3 10 8Z"/><path d="m16 4 2-3M10 14h12" fill="none" stroke="white" stroke-width="1.8"/>'},
 herbs:{label:'Herbs',color:'#39704c',art:'<path d="M8 26 24 8" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/><path d="M13 19c-7 0-9-6-7-10 6 0 9 4 7 10Zm4-4c-1-7 4-11 10-10 1 6-4 10-10 10Zm-2 6c5-5 10-4 13-1-4 6-9 6-13 1Z"/>'},
 vegetables:{label:'Vegetables',color:'#b56527',art:'<path d="M22 11c3 3 2 7-1 9L5 27l7-16c2-3 7-3 10 0Z"/><path d="m22 10 5-7m-5 7 8-2m-8 2-1-8" fill="none" stroke="white" stroke-width="2.1" stroke-linecap="round"/>'},
 seeds:{label:'Seeds',color:'#82702f',art:'<ellipse cx="11" cy="10" rx="4" ry="7" transform="rotate(-30 11 10)"/><ellipse cx="22" cy="14" rx="4" ry="7" transform="rotate(35 22 14)"/><ellipse cx="13" cy="24" rx="4" ry="6" transform="rotate(35 13 24)"/>'},
 flowers:{label:'Flowers',color:'#a74e84',art:'<g><circle cx="16" cy="7" r="5"/><circle cx="24.5" cy="12" r="5"/><circle cx="21.5" cy="22" r="5"/><circle cx="10.5" cy="22" r="5"/><circle cx="7.5" cy="12" r="5"/></g><circle cx="16" cy="15" r="4" fill="#f1c765"/>'},
 fungi:{label:'Fungi',color:'#805b63',art:'<path d="M3 16C3 7 10 4 16 4s13 3 13 12Z"/><path d="M12 18h8l2 9H10Z"/><circle cx="10" cy="11" r="1.5" fill="#bd989b"/><circle cx="21" cy="9" r="1.7" fill="#bd989b"/>'},
 food:{label:'Other food',color:'#5e793c',art:'<path d="M5 14h22l-3 12H8Z"/><path d="m9 14 4-8m10 8-4-8M12 17v6m8-6v6" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/>'},
 fibre:{label:'Fibre',color:'#927149',art:'<g fill="none" stroke="white" stroke-width="2.4" stroke-linecap="round"><path d="M6 5v22M13 5v22M20 5v22M26 5v22M4 9h24M4 16h24M4 23h24"/></g>'},
 dye:{label:'Dye',color:'#5860a1',art:'<path d="M16 3C12 10 6 16 6 21a10 10 0 0 0 20 0c0-5-6-11-10-18Z"/><path d="M10 21c0 3 2 5 6 6" fill="none" stroke="#d6def9" stroke-width="2" stroke-linecap="round"/>'},
 medicinal:{label:'Medicinal',color:'#765495',art:'<path d="M12 4h8v8h8v8h-8v8h-8v-8H4v-8h8Z"/>'}
};
const markerCache=new Map();
const symbolArt=(c,resting)=>resting?c.art.replace(/#(?:f1c765|bd989b|d6def9)/g,'#b6bab7'):c.art;
function iconURL(type,resting=false){
 const c=CATEGORIES[type]||CATEGORIES.food,key=type+'-'+resting;
 if(markerCache.has(key))return markerCache.get(key);
 const base=resting?'<path d="M24 44C18 39 2 27 2 15 2 3 16 -1 24 10 32 -1 46 3 46 15 46 27 30 39 24 44Z" fill="#bd8395" fill-opacity=".78" stroke="white" stroke-width="2.5"/>':'<circle cx="24" cy="24" r="22" fill="'+c.color+'" stroke="white" stroke-width="2.8"/>';
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">'+base+'<g transform="translate(10 10) scale(.875)" fill="white">'+symbolArt(c,resting)+'</g></svg>';
 const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 markerCache.set(key,url);return url;
}
function categoryIcon(type,resting=false,cls='category-icon'){
 const img=document.createElement('img');img.src=iconURL(type,resting);img.alt='';img.className=cls;img.setAttribute('aria-hidden','true');return img;
}

// Source-linked public reference; not an identification or consumption guide.
const VERIFIED_LIBRARY=[
 {
  "name": "Quandong",
  "scientific": "Santalum acuminatum",
  "categories": [
   "fruit"
  ],
  "terms": "native peach desert peach wild peach urti",
  "origin": "native-sa",
  "detail": "Documented native fruit; cultural and food reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/638"
   ],
   [
    "Warndu • Indigenous-owned First Nations food guide",
    "https://warndu.com/blogs/first-nations-food-guide/quandong-urti-from-the-flinders-ranges-in-south-australia"
   ]
  ]
 },
 {
  "name": "Muntries",
  "scientific": "Kunzea pomifera",
  "categories": [
   "fruit"
  ],
  "terms": "muntrie muntaberry emu apple native cranberry",
  "origin": "native-sa",
  "detail": "Documented native fruit with First Nations food history.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/3147"
   ],
   [
    "Warndu • Indigenous-owned First Nations food guide",
    "https://warndu.com/blogs/first-nations-food-guide/the-antioxidant-kings-muntries"
   ],
   [
    "Landscape SA • Bush Food Plants of the South East",
    "https://cdn.environment.sa.gov.au/landscape/docs/lc/BushFoods-Poster-v2.pdf"
   ],
   [
    "Leanne Williams (Buandig) • Bush Tucker Foods for Adelaide Area, published by Sustainable Communities SA",
    "https://www.sustainablecommunitiessa.org.au/wp-content/uploads/2021/12/Appendices-GGGYO-2021.pdf#page=3"
   ]
  ]
 },
 {
  "name": "Wild orange",
  "scientific": "Capparis mitchellii",
  "categories": [
   "fruit"
  ],
  "terms": "native orange",
  "origin": "native-sa",
  "detail": "Native fruit documented by the State Herbarium.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17978"
   ]
  ]
 },
 {
  "name": "Sweet apple-berry",
  "scientific": "Billardiera cymosa",
  "categories": [
   "fruit"
  ],
  "terms": "apple berry appleberry",
  "origin": "native-sa",
  "detail": "Traditional native fruit recorded in South East SA.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/2806"
   ],
   [
    "Landscape SA • Bush Food Plants of the South East",
    "https://cdn.environment.sa.gov.au/landscape/docs/lc/BushFoods-Poster-v2.pdf"
   ],
   [
    "Leanne Williams (Buandig) • Bush Tucker Foods for Adelaide Area, published by Sustainable Communities SA",
    "https://www.sustainablecommunitiessa.org.au/wp-content/uploads/2021/12/Appendices-GGGYO-2021.pdf#page=3"
   ]
  ]
 },
 {
  "name": "Karkalla",
  "scientific": "Carpobrotus rossii",
  "categories": [
   "fruit",
   "vegetables",
   "medicinal"
  ],
  "terms": "native pigface coastal pigface",
  "origin": "native-sa",
  "detail": "Documented traditional food and medicinal history; not treatment advice.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/61"
   ],
   [
    "SA Department for Environment and Water • Native groundcovers",
    "https://www.environment.sa.gov.au/goodliving/posts/2025/10/south-australian-native-groundcovers"
   ],
   [
    "Leanne Williams (Buandig) • Bush Tucker Foods for Adelaide Area, published by Sustainable Communities SA",
    "https://www.sustainablecommunitiessa.org.au/wp-content/uploads/2021/12/Appendices-GGGYO-2021.pdf#page=3"
   ]
  ]
 },
 {
  "name": "Inland pigface",
  "scientific": "Carpobrotus modestus",
  "categories": [
   "fruit",
   "vegetables",
   "medicinal"
  ],
  "terms": "karkalla pigface",
  "origin": "native-sa",
  "detail": "Documented traditional food and medicinal history; not treatment advice.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/730"
   ],
   [
    "Leanne Williams (Buandig) • Bush Tucker Foods for Adelaide Area, published by Sustainable Communities SA",
    "https://www.sustainablecommunitiessa.org.au/wp-content/uploads/2021/12/Appendices-GGGYO-2021.pdf#page=3"
   ],
   [
    "Barossa Bushgardens • Traditional Uses Trail",
    "https://www.barossa.sa.gov.au/assets/downloads/brochures/barossa-bushgardens-traditional-uses-trail-brochure.pdf"
   ]
  ]
 },
 {
  "name": "Native cherry",
  "scientific": "Exocarpos cupressiformis",
  "categories": [
   "fruit",
   "medicinal"
  ],
  "terms": "native cherry cherry ballart",
  "origin": "native-sa",
  "detail": "Documented native fruit and traditional medicinal history. Do not infer other parts are edible.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/828"
   ],
   [
    "Leanne Williams (Buandig) • Bush Tucker Foods for Adelaide Area, published by Sustainable Communities SA",
    "https://www.sustainablecommunitiessa.org.au/wp-content/uploads/2021/12/Appendices-GGGYO-2021.pdf#page=3"
   ]
  ]
 },
 {
  "name": "Ruby saltbush",
  "scientific": "Enchylaena tomentosa",
  "categories": [
   "fruit"
  ],
  "terms": "ruby salt bush berry",
  "origin": "native-sa",
  "detail": "Native fruit documented in the botanical reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/2786"
   ]
  ]
 },
 {
  "name": "Fleshy saltbush",
  "scientific": "Rhagodia crassifolia",
  "categories": [
   "fruit"
  ],
  "terms": "salt bush berries",
  "origin": "native-sa",
  "detail": "Botanical reference records traditional fruit use.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/635"
   ]
  ]
 },
 {
  "name": "Seaberry saltbush",
  "scientific": "Rhagodia candolleana subsp. candolleana",
  "categories": [
   "fruit"
  ],
  "terms": "salt bush berries",
  "origin": "native-sa",
  "detail": "Botanical reference records traditional fruit use.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/3640"
   ]
  ]
 },
 {
  "name": "Coast beard-heath",
  "scientific": "Leucopogon parviflorus",
  "categories": [
   "fruit"
  ],
  "terms": "coastal beard heath berries",
  "origin": "native-sa",
  "detail": "Traditional fruit recorded in the South East SA guide.",
  "sources": [
   [
    "Landscape SA • Bush Food Plants of the South East",
    "https://cdn.environment.sa.gov.au/landscape/docs/lc/BushFoods-Poster-v2.pdf"
   ]
  ]
 },
 {
  "name": "Bower spinach",
  "scientific": "Tetragonia implexicoma",
  "categories": [
   "vegetables"
  ],
  "terms": "native spinach greens",
  "origin": "native-sa",
  "detail": "Local native leafy vegetable; source distinguishes leaves from bird-food berries.",
  "sources": [
   [
    "SA Department for Environment and Water • Native groundcovers",
    "https://www.environment.sa.gov.au/goodliving/posts/2025/10/south-australian-native-groundcovers"
   ]
  ]
 },
 {
  "name": "Warrigal greens",
  "scientific": "Tetragonia tetragonioides",
  "categories": [
   "vegetables"
  ],
  "terms": "native spinach new zealand spinach greens",
  "origin": "native-sa",
  "detail": "Documented native vegetable. Contains oxalates; not a raw-foraging or preparation guide.",
  "sources": [
   [
    "Green Adelaide • Edible native plants",
    "https://www.greenadelaide.sa.gov.au/news/2022-edible-native-plants"
   ],
   [
    "Warndu • Indigenous-owned First Nations food guide",
    "https://warndu.com/blogs/first-nations-food-guide/get-your-warrigal-greens"
   ]
  ]
 },
 {
  "name": "River mint",
  "scientific": "Mentha australis",
  "categories": [
   "herbs",
   "medicinal"
  ],
  "terms": "native mint wild mint",
  "origin": "native-sa",
  "detail": "Traditional culinary and medicinal herb; historical use does not establish clinical safety.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/2895"
   ],
   [
    "Murraylands and Riverland Landscape Board • River mint",
    "https://cdn.environment.sa.gov.au/landscape/docs/mr/Native-food-fact-sheet_river-mint.pdf"
   ],
   [
    "Warndu • Indigenous-owned First Nations food guide",
    "https://warndu.com/blogs/first-nations-food-guide/aussie-wild-mint"
   ]
  ]
 },
 {
  "name": "Native lemongrass",
  "scientific": "Cymbopogon ambiguus",
  "categories": [
   "herbs"
  ],
  "terms": "scent grass lemon grass",
  "origin": "native-sa",
  "detail": "Culinary herb documented by Green Adelaide; native range confirmed by the State Herbarium.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/2785"
   ],
   [
    "Green Adelaide • Edible native plants",
    "https://www.greenadelaide.sa.gov.au/news/2022-edible-native-plants"
   ]
  ]
 },
 {
  "name": "Golden wattle",
  "scientific": "Acacia pycnantha",
  "categories": [
   "seeds",
   "medicinal",
   "fibre"
  ],
  "terms": "wattleseed wattle seed",
  "origin": "native-sa",
  "detail": "Documented traditional food, fibre and medicine; do not assume other wattle species are edible.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/2715"
   ],
   [
    "Leanne Williams (Buandig) • Bush Tucker Foods for Adelaide Area, published by Sustainable Communities SA",
    "https://www.sustainablecommunitiessa.org.au/wp-content/uploads/2021/12/Appendices-GGGYO-2021.pdf#page=3"
   ],
   [
    "Barossa Bushgardens • Traditional Uses Trail",
    "https://www.barossa.sa.gov.au/assets/downloads/brochures/barossa-bushgardens-traditional-uses-trail-brochure.pdf"
   ]
  ]
 },
 {
  "name": "Black wattle",
  "scientific": "Acacia mearnsii",
  "categories": [
   "food"
  ],
  "terms": "wattle gum",
  "origin": "native-sa",
  "detail": "Traditional food use documented for this species; not other wattles.",
  "sources": [
   [
    "Landscape SA • Bush Food Plants of the South East",
    "https://cdn.environment.sa.gov.au/landscape/docs/lc/BushFoods-Poster-v2.pdf"
   ]
  ]
 },
 {
  "name": "Common reed",
  "scientific": "Phragmites australis",
  "categories": [
   "food",
   "fibre"
  ],
  "terms": "reed shoots",
  "origin": "native-sa",
  "detail": "Traditional food and material uses documented in the South East guide.",
  "sources": [
   [
    "Landscape SA • Bush Food Plants of the South East",
    "https://cdn.environment.sa.gov.au/landscape/docs/lc/BushFoods-Poster-v2.pdf"
   ]
  ]
 },
 {
  "name": "Chocolate lily",
  "scientific": "Arthropodium strictum",
  "categories": [
   "food"
  ],
  "terms": "common vanilla lily tuber",
  "origin": "native-sa",
  "detail": "Traditional food history; do not dig up wild plants without permission and expert guidance.",
  "sources": [
   [
    "Landscape SA • Bush Food Plants of the South East",
    "https://cdn.environment.sa.gov.au/landscape/docs/lc/BushFoods-Poster-v2.pdf"
   ],
   [
    "Leanne Williams (Buandig) • Bush Tucker Foods for Adelaide Area, published by Sustainable Communities SA",
    "https://www.sustainablecommunitiessa.org.au/wp-content/uploads/2021/12/Appendices-GGGYO-2021.pdf#page=3"
   ]
  ]
 },
 {
  "name": "Milkmaids",
  "scientific": "Burchardia umbellata",
  "categories": [
   "food"
  ],
  "terms": "milk maid tuber",
  "origin": "native-sa",
  "detail": "Traditional food history; not wild-harvest advice.",
  "sources": [
   [
    "Landscape SA • Bush Food Plants of the South East",
    "https://cdn.environment.sa.gov.au/landscape/docs/lc/BushFoods-Poster-v2.pdf"
   ]
  ]
 },
 {
  "name": "Narrow-leaf bulrush",
  "scientific": "Typha domingensis",
  "categories": [
   "food",
   "fibre"
  ],
  "terms": "bulrush reed cumbungi",
  "origin": "native-sa",
  "detail": "Traditional food and fibre history, documented in the South East SA guide.",
  "sources": [
   [
    "Landscape SA • Bush Food Plants of the South East",
    "https://cdn.environment.sa.gov.au/landscape/docs/lc/BushFoods-Poster-v2.pdf"
   ]
  ]
 },
 {
  "name": "Silver banksia",
  "scientific": "Banksia marginata",
  "categories": [
   "food"
  ],
  "terms": "banksia nectar",
  "origin": "native-sa",
  "detail": "Traditional nectar use documented in South East SA.",
  "sources": [
   [
    "Landscape SA • Bush Food Plants of the South East",
    "https://cdn.environment.sa.gov.au/landscape/docs/lc/BushFoods-Poster-v2.pdf"
   ],
   [
    "Barossa Bushgardens • Traditional Uses Trail",
    "https://www.barossa.sa.gov.au/assets/downloads/brochures/barossa-bushgardens-traditional-uses-trail-brochure.pdf"
   ]
  ]
 },
 {
  "name": "Kangaroo grass",
  "scientific": "Themeda triandra",
  "categories": [
   "seeds",
   "fibre"
  ],
  "terms": "native grass grain",
  "origin": "native-sa",
  "detail": "Traditional grain and fibre use documented in the Adelaide-area guide.",
  "sources": [
   [
    "Leanne Williams (Buandig) • Bush Tucker Foods for Adelaide Area, published by Sustainable Communities SA",
    "https://www.sustainablecommunitiessa.org.au/wp-content/uploads/2021/12/Appendices-GGGYO-2021.pdf#page=3"
   ],
   [
    "Barossa Bushgardens • Traditional Uses Trail",
    "https://www.barossa.sa.gov.au/assets/downloads/brochures/barossa-bushgardens-traditional-uses-trail-brochure.pdf"
   ]
  ]
 },
 {
  "name": "Small-leaved clematis",
  "scientific": "Clematis microphylla",
  "categories": [
   "medicinal",
   "fibre"
  ],
  "terms": "old man beard clematis",
  "origin": "native-sa",
  "detail": "Historical medicinal and fibre use. Not an edible-foraging recommendation; do not self-administer.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/2811"
   ],
   [
    "Barossa Bushgardens • Traditional Uses Trail",
    "https://www.barossa.sa.gov.au/assets/downloads/brochures/barossa-bushgardens-traditional-uses-trail-brochure.pdf"
   ]
  ]
 },
 {
  "name": "Crane’s bill",
  "scientific": "Geranium retrorsum",
  "categories": [
   "medicinal"
  ],
  "terms": "cranesbill native geranium",
  "origin": "native-sa",
  "detail": "Historical medicinal use documented by the State Herbarium; not treatment advice.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/137"
   ]
  ]
 },
 {
  "name": "Drooping sheoak",
  "scientific": "Allocasuarina verticillata",
  "categories": [
   "medicinal"
  ],
  "terms": "she oak sheoak",
  "origin": "native-sa",
  "detail": "Historical medicinal use documented by the State Herbarium; no treatment instructions.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/2669"
   ]
  ]
 },
 {
  "name": "Slaty sheoak",
  "scientific": "Allocasuarina muelleriana subsp. muelleriana",
  "categories": [
   "medicinal"
  ],
  "terms": "she oak sheoak",
  "origin": "native-sa",
  "detail": "Historical medicinal use documented by the State Herbarium; no treatment instructions.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/674"
   ]
  ]
 },
 {
  "name": "Small bull oak",
  "scientific": "Allocasuarina striata",
  "categories": [
   "medicinal"
  ],
  "terms": "sheoak bull oak",
  "origin": "native-sa",
  "detail": "Historical medicinal use documented by the State Herbarium; no treatment instructions.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/3320"
   ]
  ]
 },
 {
  "name": "Pale flax-lily",
  "scientific": "Dianella longifolia",
  "categories": [
   "medicinal",
   "fibre"
  ],
  "terms": "flax lily",
  "origin": "native-sa",
  "detail": "Historical medicinal use only. Botanical source warns this plant is harmful if eaten.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/6917"
   ]
  ]
 },
 {
  "name": "Spreading flax-lily",
  "scientific": "Dianella revoluta",
  "categories": [
   "medicinal",
   "fibre"
  ],
  "terms": "black anther flax lily",
  "origin": "native-sa",
  "detail": "Historical medicinal and weaving use. Some flax-lily species are poisonous; not an edible entry.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/2782"
   ],
   [
    "Barossa Bushgardens • Traditional Uses Trail",
    "https://www.barossa.sa.gov.au/assets/downloads/brochures/barossa-bushgardens-traditional-uses-trail-brochure.pdf"
   ]
  ]
 },
 {
  "name": "Sticky hopbush",
  "scientific": "Dodonaea viscosa",
  "categories": [
   "medicinal"
  ],
  "terms": "hop bush hopbush",
  "origin": "native-sa",
  "detail": "Historical medicinal use in the Adelaide-area and Barossa references; no treatment advice.",
  "sources": [
   [
    "Leanne Williams (Buandig) • Bush Tucker Foods for Adelaide Area, published by Sustainable Communities SA",
    "https://www.sustainablecommunitiessa.org.au/wp-content/uploads/2021/12/Appendices-GGGYO-2021.pdf#page=3"
   ],
   [
    "Barossa Bushgardens • Traditional Uses Trail",
    "https://www.barossa.sa.gov.au/assets/downloads/brochures/barossa-bushgardens-traditional-uses-trail-brochure.pdf"
   ]
  ]
 },
 {
  "name": "Apple",
  "scientific": "Malus domestica",
  "categories": [
   "fruit"
  ],
  "terms": "apple apples orchard",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17899"
   ]
  ]
 },
 {
  "name": "Royal Gala apple",
  "scientific": "Malus domestica 'Royal Gala'",
  "categories": [
   "fruit"
  ],
  "terms": "apple apples orchard",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17899"
   ]
  ]
 },
 {
  "name": "Golden Delicious apple",
  "scientific": "Malus domestica 'Golden Delicious'",
  "categories": [
   "fruit"
  ],
  "terms": "apple apples orchard",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17899"
   ]
  ]
 },
 {
  "name": "Cox’s Orange Pippin apple",
  "scientific": "Malus domestica 'Cox’s Orange Pippin'",
  "categories": [
   "fruit"
  ],
  "terms": "apple apples orchard",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17899"
   ]
  ]
 },
 {
  "name": "Red Fuji apple",
  "scientific": "Malus domestica 'Red Fuji'",
  "categories": [
   "fruit"
  ],
  "terms": "apple apples orchard",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17899"
   ]
  ]
 },
 {
  "name": "Granny Smith apple",
  "scientific": "Malus domestica 'Granny Smith'",
  "categories": [
   "fruit"
  ],
  "terms": "apple apples orchard",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17899"
   ]
  ]
 },
 {
  "name": "Pink Lady apple",
  "scientific": "Malus domestica 'Pink Lady'",
  "categories": [
   "fruit"
  ],
  "terms": "apple apples orchard",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17899"
   ]
  ]
 },
 {
  "name": "Pear",
  "scientific": "Pyrus communis",
  "categories": [
   "fruit"
  ],
  "terms": "pear pears orchard",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17932"
   ]
  ]
 },
 {
  "name": "Beurre Bosc pear",
  "scientific": "Pyrus communis 'Beurre Bosc'",
  "categories": [
   "fruit"
  ],
  "terms": "pear pears orchard",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17932"
   ]
  ]
 },
 {
  "name": "Corella pear",
  "scientific": "Pyrus communis 'Corella'",
  "categories": [
   "fruit"
  ],
  "terms": "pear pears orchard",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17932"
   ]
  ]
 },
 {
  "name": "Josephine pear",
  "scientific": "Pyrus communis 'Josephine'",
  "categories": [
   "fruit"
  ],
  "terms": "pear pears orchard",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17932"
   ]
  ]
 },
 {
  "name": "Packham’s Triumph pear",
  "scientific": "Pyrus communis 'Packham’s Triumph'",
  "categories": [
   "fruit"
  ],
  "terms": "pear pears orchard",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17932"
   ]
  ]
 },
 {
  "name": "Apricot",
  "scientific": "Prunus armeniaca",
  "categories": [
   "fruit"
  ],
  "terms": "apricot stone fruit",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17920"
   ]
  ]
 },
 {
  "name": "Divinity apricot",
  "scientific": "Prunus armeniaca 'Divinity'",
  "categories": [
   "fruit"
  ],
  "terms": "apricot stone fruit",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17920"
   ]
  ]
 },
 {
  "name": "Moorpark apricot",
  "scientific": "Prunus armeniaca 'Moorpark'",
  "categories": [
   "fruit"
  ],
  "terms": "apricot stone fruit",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17920"
   ]
  ]
 },
 {
  "name": "Story apricot",
  "scientific": "Prunus armeniaca 'Story'",
  "categories": [
   "fruit"
  ],
  "terms": "apricot stone fruit",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17920"
   ]
  ]
 },
 {
  "name": "Trevatt apricot",
  "scientific": "Prunus armeniaca 'Trevatt'",
  "categories": [
   "fruit"
  ],
  "terms": "apricot stone fruit",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17920"
   ]
  ]
 },
 {
  "name": "Glengarry apricot",
  "scientific": "Prunus armeniaca 'Glengarry'",
  "categories": [
   "fruit"
  ],
  "terms": "apricot stone fruit",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17920"
   ]
  ]
 },
 {
  "name": "Tilton apricot",
  "scientific": "Prunus armeniaca 'Tilton'",
  "categories": [
   "fruit"
  ],
  "terms": "apricot stone fruit",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17920"
   ]
  ]
 },
 {
  "name": "Hunter apricot",
  "scientific": "Prunus armeniaca 'Hunter'",
  "categories": [
   "fruit"
  ],
  "terms": "apricot stone fruit",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17920"
   ]
  ]
 },
 {
  "name": "Peach",
  "scientific": "Prunus persica",
  "categories": [
   "fruit"
  ],
  "terms": "peach stone fruit",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17926"
   ]
  ]
 },
 {
  "name": "Anzac peach",
  "scientific": "Prunus persica 'Anzac'",
  "categories": [
   "fruit"
  ],
  "terms": "peach stone fruit",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17926"
   ]
  ]
 },
 {
  "name": "Daisy peach",
  "scientific": "Prunus persica 'Daisy'",
  "categories": [
   "fruit"
  ],
  "terms": "peach stone fruit",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17926"
   ]
  ]
 },
 {
  "name": "Elberta peach",
  "scientific": "Prunus persica 'Elberta'",
  "categories": [
   "fruit"
  ],
  "terms": "peach stone fruit",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17926"
   ]
  ]
 },
 {
  "name": "Sweet cherry",
  "scientific": "Prunus avium",
  "categories": [
   "fruit"
  ],
  "terms": "cherry cherries stone fruit",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17921"
   ]
  ]
 },
 {
  "name": "Lapins sweet cherry",
  "scientific": "Prunus avium 'Lapins'",
  "categories": [
   "fruit"
  ],
  "terms": "cherry cherries stone fruit",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17921"
   ]
  ]
 },
 {
  "name": "Sunburst sweet cherry",
  "scientific": "Prunus avium 'Sunburst'",
  "categories": [
   "fruit"
  ],
  "terms": "cherry cherries stone fruit",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17921"
   ]
  ]
 },
 {
  "name": "Stella sweet cherry",
  "scientific": "Prunus avium 'Stella'",
  "categories": [
   "fruit"
  ],
  "terms": "cherry cherries stone fruit",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17921"
   ]
  ]
 },
 {
  "name": "Mandarin",
  "scientific": "Citrus reticulata",
  "categories": [
   "fruit"
  ],
  "terms": "mandarin citrus",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17823"
   ]
  ]
 },
 {
  "name": "Imperial mandarin",
  "scientific": "Citrus reticulata 'Imperial'",
  "categories": [
   "fruit"
  ],
  "terms": "mandarin citrus",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17823"
   ]
  ]
 },
 {
  "name": "Emperor mandarin",
  "scientific": "Citrus reticulata 'Emperor'",
  "categories": [
   "fruit"
  ],
  "terms": "mandarin citrus",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17823"
   ]
  ]
 },
 {
  "name": "Clementine mandarin",
  "scientific": "Citrus reticulata 'Clementine'",
  "categories": [
   "fruit"
  ],
  "terms": "mandarin citrus",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17823"
   ]
  ]
 },
 {
  "name": "Ellendale mandarin",
  "scientific": "Citrus reticulata 'Ellendale'",
  "categories": [
   "fruit"
  ],
  "terms": "mandarin citrus",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17823"
   ]
  ]
 },
 {
  "name": "Fig",
  "scientific": "Ficus carica",
  "categories": [
   "fruit"
  ],
  "terms": "fig figs",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17875"
   ]
  ]
 },
 {
  "name": "Black Genoa fig",
  "scientific": "Ficus carica 'Black Genoa'",
  "categories": [
   "fruit"
  ],
  "terms": "fig figs",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17875"
   ]
  ]
 },
 {
  "name": "White Genoa fig",
  "scientific": "Ficus carica 'White Genoa'",
  "categories": [
   "fruit"
  ],
  "terms": "fig figs",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17875"
   ]
  ]
 },
 {
  "name": "Brown Turkey fig",
  "scientific": "Ficus carica 'Brown Turkey'",
  "categories": [
   "fruit"
  ],
  "terms": "fig figs",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17875"
   ]
  ]
 },
 {
  "name": "Pomegranate",
  "scientific": "Punica granatum",
  "categories": [
   "fruit"
  ],
  "terms": "pomegranate",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/3639"
   ]
  ]
 },
 {
  "name": "Ben Hur pomegranate",
  "scientific": "Punica granatum 'Ben Hur'",
  "categories": [
   "fruit"
  ],
  "terms": "pomegranate",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/3639"
   ]
  ]
 },
 {
  "name": "Wonderful pomegranate",
  "scientific": "Punica granatum 'Wonderful'",
  "categories": [
   "fruit"
  ],
  "terms": "pomegranate",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/3639"
   ]
  ]
 },
 {
  "name": "Elche pomegranate",
  "scientific": "Punica granatum 'Elche'",
  "categories": [
   "fruit"
  ],
  "terms": "pomegranate",
  "origin": "cultivated",
  "detail": "Named fruit cultivar listed in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/3639"
   ]
  ]
 },
 {
  "name": "Quince",
  "scientific": "Cydonia oblonga",
  "categories": [
   "fruit"
  ],
  "terms": "quince",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17841"
   ]
  ]
 },
 {
  "name": "Chinese quince",
  "scientific": "Cydonia sinensis",
  "categories": [
   "fruit"
  ],
  "terms": "quince",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/18193"
   ]
  ]
 },
 {
  "name": "Japanese persimmon",
  "scientific": "Diospyros kaki",
  "categories": [
   "fruit"
  ],
  "terms": "persimmon",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17842"
   ]
  ]
 },
 {
  "name": "Medlar",
  "scientific": "Mespilus germanica",
  "categories": [
   "fruit"
  ],
  "terms": "medlar",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17989"
   ]
  ]
 },
 {
  "name": "Feijoa",
  "scientific": "Acca sellowiana",
  "categories": [
   "fruit"
  ],
  "terms": "pineapple guava feijoa",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17779"
   ]
  ]
 },
 {
  "name": "Black mulberry",
  "scientific": "Morus nigra",
  "categories": [
   "fruit"
  ],
  "terms": "mulberry",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17901"
   ]
  ]
 },
 {
  "name": "White mulberry",
  "scientific": "Morus alba",
  "categories": [
   "fruit"
  ],
  "terms": "mulberry",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17900"
   ]
  ]
 },
 {
  "name": "Shahtoot mulberry",
  "scientific": "Morus 'Shahtoot'",
  "categories": [
   "fruit"
  ],
  "terms": "mulberry",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17902"
   ]
  ]
 },
 {
  "name": "Eureka lemon",
  "scientific": "Citrus limon 'Eureka'",
  "categories": [
   "fruit"
  ],
  "terms": "lemon citrus",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17819"
   ]
  ]
 },
 {
  "name": "Lisbon lemon",
  "scientific": "Citrus limon 'Lisbon'",
  "categories": [
   "fruit"
  ],
  "terms": "lemon citrus",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17820"
   ]
  ]
 },
 {
  "name": "Meyer lemon",
  "scientific": "Citrus limon x sinensis 'Meyer'",
  "categories": [
   "fruit"
  ],
  "terms": "lemon citrus",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17821"
   ]
  ]
 },
 {
  "name": "Tahiti lime",
  "scientific": "Citrus latifolia",
  "categories": [
   "fruit"
  ],
  "terms": "persian lime citrus",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17818"
   ]
  ]
 },
 {
  "name": "Key lime",
  "scientific": "Citrus aurantifolia",
  "categories": [
   "fruit"
  ],
  "terms": "lime citrus",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17816"
   ]
  ]
 },
 {
  "name": "Valencia orange",
  "scientific": "Citrus x sinensis 'Valencia'",
  "categories": [
   "fruit"
  ],
  "terms": "orange citrus",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17828"
   ]
  ]
 },
 {
  "name": "Washington Navel orange",
  "scientific": "Citrus x sinensis 'Washington Navel'",
  "categories": [
   "fruit"
  ],
  "terms": "orange citrus",
  "origin": "cultivated",
  "detail": "Documented cultivated fruit crop in the SA horticultural reference.",
  "sources": [
   [
    "Botanic Gardens and State Herbarium of SA • Plant Selector+",
    "https://plantselector.botanicgardens.sa.gov.au/Plants/Details/17827"
   ]
  ]
 }
];
const CATALOGUE=VERIFIED_LIBRARY.flatMap(r=>r.categories.map(category=>({...r,category,source:r.sources[0][0]})));
// A deliberately non-exhaustive, locally cached catalogue of common names,
// SA-relevant garden/orchard varieties and native or introduced taxa.
// Names are not verified sightings, identifications or consumption advice.
const LEGACY_CATEGORY_HINTS=[];
function catalogueGroup(category,scientific,terms,entries){
 for(const name of entries.split('|'))LEGACY_CATEGORY_HINTS.push({name,scientific,category,terms,source:'Local name guide'});
}
// Orchard varieties: names include the crop, so searching "apple" finds them.
catalogueGroup('fruit','Malus domestica','apple apples orchard pomme','Apple (variety unknown)|Pink Lady apple (Cripps Pink)|Granny Smith apple|Royal Gala apple|Gala apple|Fuji apple|Golden Delicious apple|Red Delicious apple|Sundowner apple (Cripps Red)|Jonathan apple|Akane apple|Jazz apple (Scifresh)|Kanzi apple (Nicoter)|Mi Apple|Missile apple|Braeburn apple|Cox’s Orange Pippin apple|Gravenstein apple|Jonagold apple|Lady Williams apple');
catalogueGroup('fruit','Malus spp.','apple crabapple','Crabapple (species unknown)');
catalogueGroup('fruit','Pyrus communis','pear pears orchard','Pear (variety unknown)|Packham’s Triumph pear|Williams pear (Bartlett)|Beurré Bosc pear|Josephine de Malines pear|Corella pear|Winter Nelis pear|Doyenné du Comice pear');
catalogueGroup('fruit','Pyrus pyrifolia','pear nashi asian pear','Nashi pear|Hosui nashi pear|Kosui nashi pear');
catalogueGroup('fruit','Prunus persica','peach peaches stone fruit','Peach (variety unknown)|White peach|Yellow peach|Anzac peach|Golden Queen peach|Elberta peach|Redhaven peach|Nectarine (variety unknown)|White nectarine|Yellow nectarine');
catalogueGroup('fruit','Prunus armeniaca','apricot apricots stone fruit','Apricot (variety unknown)|Moorpark apricot|Trevatt apricot|Tilton apricot|Blenheim apricot');
catalogueGroup('fruit','Prunus domestica','plum plums stone fruit','European plum|Damson plum|Greengage plum|President plum|Prune plum');
catalogueGroup('fruit','Prunus salicina','plum plums stone fruit','Japanese plum|Satsuma plum|Santa Rosa plum|Mariposa plum|Blood plum');
catalogueGroup('fruit','Prunus avium','cherry cherries stone fruit','Sweet cherry (variety unknown)|Bing cherry|Lapins cherry|Stella cherry|Sweetheart cherry|Van cherry');
catalogueGroup('fruit','Prunus cerasus','cherry cherries','Sour cherry|Morello cherry');
catalogueGroup('fruit','Citrus × sinensis','orange citrus','Sweet orange (variety unknown)|Navel orange|Valencia orange|Blood orange|Cara Cara orange');
catalogueGroup('fruit','Citrus × limon','lemon citrus','Lemon (variety unknown)|Eureka lemon|Lisbon lemon');
catalogueGroup('fruit','Citrus × meyeri','lemon citrus','Meyer lemon');
catalogueGroup('fruit','Citrus reticulata','mandarin citrus','Mandarin (variety unknown)|Imperial mandarin|Ellendale mandarin|Satsuma mandarin');
catalogueGroup('fruit','Citrus × paradisi','grapefruit citrus','Grapefruit|Ruby grapefruit|Marsh grapefruit');
catalogueGroup('fruit','Citrus × aurantiifolia','lime citrus','Key lime');
catalogueGroup('fruit','Citrus × latifolia','lime citrus','Tahiti lime');
catalogueGroup('fruit','Ficus carica','fig figs','Fig (variety unknown)|Black Genoa fig|Brown Turkey fig|White Adriatic fig|Black Mission fig');
catalogueGroup('fruit','Vitis vinifera','grape grapes vine','Grape (variety unknown)|Shiraz grape|Grenache grape|Cabernet Sauvignon grape|Chardonnay grape|Riesling grape|Muscat grape|Sultana grape|Flame seedless grape|Crimson seedless grape');
catalogueGroup('fruit','Olea europaea','olive olives','Olive (variety unknown)|Kalamata olive|Manzanillo olive|Frantoio olive|Arbequina olive|Koroneiki olive');
catalogueGroup('fruit','Fragaria × ananassa','strawberry berries','Strawberry (variety unknown)|Albion strawberry|Camarosa strawberry|San Andreas strawberry');
catalogueGroup('fruit','Rubus idaeus','raspberry berries','Raspberry|Heritage raspberry|Autumn Bliss raspberry');
catalogueGroup('fruit','Rubus fruticosus agg.','blackberry bramble berries weed','Blackberry (aggregate)');
catalogueGroup('fruit','Morus alba','mulberry berries','White mulberry');
catalogueGroup('fruit','Morus nigra','mulberry berries','Black mulberry');
catalogueGroup('fruit','Vaccinium corymbosum','blueberry berries','Highbush blueberry|Blueberry (variety unknown)');
catalogueGroup('fruit','Ribes rubrum','currant berries','Redcurrant|Whitecurrant');
catalogueGroup('fruit','Ribes nigrum','currant berries','Blackcurrant');
catalogueGroup('fruit','Ribes uva-crispa','gooseberry berries','Gooseberry');
catalogueGroup('fruit','Punica granatum','pomegranate','Pomegranate (variety unknown)|Wonderful pomegranate');
catalogueGroup('fruit','Cydonia oblonga','quince','Quince (variety unknown)|Smyrna quince|Pineapple quince');
catalogueGroup('fruit','Diospyros kaki','persimmon','Persimmon (variety unknown)|Fuyu persimmon|Hachiya persimmon');
catalogueGroup('fruit','Eriobotrya japonica','loquat','Loquat');
catalogueGroup('fruit','Acca sellowiana','feijoa pineapple guava','Feijoa');
catalogueGroup('fruit','Actinidia deliciosa','kiwi kiwifruit','Green kiwifruit|Hayward kiwifruit');
catalogueGroup('fruit','Persea americana','avocado','Avocado (variety unknown)|Hass avocado|Bacon avocado|Fuerte avocado');
catalogueGroup('fruit','Santalum acuminatum','quandong native peach desert','Quandong (native peach)');
catalogueGroup('fruit','Kunzea pomifera','muntries emu apple native berries','Muntries');
catalogueGroup('fruit','Billardiera cymosa','appleberry apple berry native','Sweet appleberry');
catalogueGroup('fruit','Billardiera scandens','appleberry apple berry native','Common appleberry');
catalogueGroup('fruit','Carpobrotus rossii','pigface karkalla native succulent','Native pigface (karkalla)');
catalogueGroup('fruit','Austromyrtus dulcis','midyim berries garden','Midyim berry (cultivated)');
catalogueGroup('fruit','Citrus australasica','finger lime native garden','Finger lime (cultivated)');
catalogueGroup('fruit','Syzygium australe','lilly pilly garden','Brush cherry (cultivated lilly pilly)');
catalogueGroup('fruit','Opuntia ficus-indica','prickly pear cactus invasive','Prickly pear cactus');
catalogueGroup('nuts','Prunus dulcis','almond nuts','Almond (variety unknown)|Nonpareil almond|Carmel almond|Price almond|Monterey almond');
catalogueGroup('nuts','Juglans regia','walnut nuts','English walnut|Chandler walnut|Franquette walnut');
catalogueGroup('nuts','Corylus avellana','hazelnut filbert nuts','Hazelnut|Barcelona hazelnut|Tonda di Giffoni hazelnut');
catalogueGroup('nuts','Castanea sativa','chestnut nuts','Sweet chestnut');
catalogueGroup('nuts','Pistacia vera','pistachio nuts','Pistachio');
catalogueGroup('nuts','Carya illinoinensis','pecan nuts','Pecan|Wichita pecan|Western Schley pecan');
catalogueGroup('nuts','Macadamia integrifolia','macadamia nuts cultivated','Macadamia (cultivated)');
catalogueGroup('nuts','Pinus pinea','pine nut pine nuts','Stone pine');
catalogueGroup('herbs','Salvia rosmarinus','rosemary herbs','Rosemary|Creeping rosemary');
catalogueGroup('herbs','Mentha spicata','mint herbs','Spearmint');
catalogueGroup('herbs','Mentha × piperita','mint herbs','Peppermint');
catalogueGroup('herbs','Mentha australis','mint herbs native','River mint');
catalogueGroup('herbs','Mentha satureioides','mint herbs native','Native pennyroyal');
catalogueGroup('herbs','Thymus vulgaris','thyme herbs','Common thyme');
catalogueGroup('herbs','Thymus × citriodorus','thyme herbs','Lemon thyme');
catalogueGroup('herbs','Origanum vulgare','oregano herbs','Oregano');
catalogueGroup('herbs','Origanum majorana','marjoram herbs','Sweet marjoram');
catalogueGroup('herbs','Salvia officinalis','sage herbs','Common sage|Purple sage');
catalogueGroup('herbs','Ocimum basilicum','basil herbs','Sweet basil|Thai basil|Purple basil');
catalogueGroup('herbs','Petroselinum crispum','parsley herbs','Flat-leaf parsley|Curly parsley');
catalogueGroup('herbs','Coriandrum sativum','coriander cilantro herbs','Coriander');
catalogueGroup('herbs','Foeniculum vulgare','fennel herbs','Wild fennel|Bronze fennel|Florence fennel');
catalogueGroup('herbs','Anethum graveolens','dill herbs','Dill');
catalogueGroup('herbs','Allium schoenoprasum','chives herbs','Chives');
catalogueGroup('herbs','Allium tuberosum','garlic chives herbs','Garlic chives');
catalogueGroup('herbs','Laurus nobilis','bay leaf herbs','Bay laurel');
catalogueGroup('herbs','Aloysia citrodora','lemon verbena herbs','Lemon verbena');
catalogueGroup('herbs','Melissa officinalis','lemon balm herbs','Lemon balm');
catalogueGroup('herbs','Artemisia dracunculus','tarragon herbs','Tarragon');
catalogueGroup('herbs','Prostanthera rotundifolia','native mint bush herbs','Round-leaf mint bush');
catalogueGroup('herbs','Atriplex nummularia','saltbush native herbs','Old man saltbush');
catalogueGroup('herbs','Atriplex semibaccata','saltbush native herbs','Berry saltbush');
catalogueGroup('herbs','Rhagodia candolleana','saltbush native','Seaberry saltbush');
catalogueGroup('vegetables','Tetragonia tetragonioides','warrigal greens spinach native','Warrigal greens');
catalogueGroup('vegetables','Portulaca oleracea','purslane pigweed','Common purslane');
catalogueGroup('vegetables','Sonchus oleraceus','sow thistle greens','Common sowthistle');
catalogueGroup('vegetables','Taraxacum officinale agg.','dandelion greens','Dandelion (aggregate)');
catalogueGroup('vegetables','Beta vulgaris','beet chard silverbeet greens','Silverbeet|Rainbow chard|Beetroot');
catalogueGroup('vegetables','Brassica oleracea','cabbage kale broccoli cauliflower','Kale|Cabbage|Broccoli|Cauliflower|Collard greens');
catalogueGroup('vegetables','Brassica rapa','turnip greens','Turnip|Bok choy|Tatsoi');
catalogueGroup('vegetables','Raphanus sativus','radish','Radish');
catalogueGroup('vegetables','Daucus carota','carrot','Cultivated carrot');
catalogueGroup('vegetables','Asparagus officinalis','asparagus','Asparagus');
catalogueGroup('vegetables','Cynara cardunculus','artichoke cardoon','Globe artichoke|Cardoon');
catalogueGroup('vegetables','Cichorium intybus','chicory greens','Chicory');
catalogueGroup('vegetables','Salicornia quinqueflora','samphire saltmarsh native greens','Beaded samphire (observe only in protected habitats)');
catalogueGroup('seeds','Acacia victoriae','wattle wattleseed native seeds','Elegant wattle');
catalogueGroup('seeds','Acacia retinodes','wattle wattleseed native seeds','Wirilda wattle');
catalogueGroup('seeds','Acacia pycnantha','wattle seeds native','Golden wattle');
catalogueGroup('seeds','Acacia ligulata','wattle seeds native','Umbrella bush');
catalogueGroup('seeds','Helianthus annuus','sunflower seeds','Sunflower');
catalogueGroup('seeds','Cucurbita pepo','pumpkin squash seeds','Pumpkin / squash (C. pepo)');
catalogueGroup('seeds','Linum usitatissimum','flax linseed seeds fibre','Flax (linseed)');
catalogueGroup('seeds','Nigella sativa','nigella black seed','Nigella');
catalogueGroup('seeds','Sesamum indicum','sesame seeds cultivated','Sesame');
catalogueGroup('flowers','Calendula officinalis','calendula marigold flower dye','Calendula');
catalogueGroup('flowers','Tropaeolum majus','nasturtium flower','Nasturtium');
catalogueGroup('flowers','Viola odorata','violet flower','Sweet violet');
catalogueGroup('flowers','Viola × wittrockiana','pansy viola flower','Garden pansy');
catalogueGroup('flowers','Rosa spp.','rose rosehip flower','Rose (species unknown)');
catalogueGroup('flowers','Lavandula angustifolia','lavender flower herbs','English lavender');
catalogueGroup('flowers','Lavandula stoechas','lavender flower herbs','Spanish lavender');
catalogueGroup('flowers','Sambucus nigra','elder elderflower berries','Elder (elderflower)');
catalogueGroup('fibre','Lomandra longifolia','lomandra mat rush weaving fibre native','Spiny-headed mat-rush');
catalogueGroup('fibre','Lomandra multiflora','lomandra mat rush weaving fibre native','Many-flowered mat-rush');
catalogueGroup('fibre','Dianella revoluta','flax lily dianella weaving fibre','Black-anther flax-lily');
catalogueGroup('fibre','Dianella longifolia','flax lily dianella weaving fibre','Pale flax-lily');
catalogueGroup('fibre','Juncus kraussii','rush weaving fibre native','Sea rush');
catalogueGroup('fibre','Juncus pallidus','rush weaving fibre native','Pale rush');
catalogueGroup('fibre','Typha domingensis','bulrush cumbungi reed weaving fibre','Narrow-leaved cumbungi');
catalogueGroup('fibre','Phragmites australis','reed weaving fibre','Common reed');
catalogueGroup('fibre','Cyperus vaginatus','sedge weaving fibre native','Stiff flat-sedge');
catalogueGroup('fibre','Ficinia nodosa','sedge weaving fibre native','Knobby club-rush');
catalogueGroup('fibre','Carex appressa','sedge weaving fibre native','Tall sedge');
catalogueGroup('fibre','Gahnia trifida','sedge weaving fibre native','Cutting grass');
catalogueGroup('fibre','Poa labillardierei','grass weaving fibre native','Common tussock-grass');
catalogueGroup('fibre','Themeda triandra','kangaroo grass weaving fibre','Kangaroo grass');
catalogueGroup('fibre','Salix spp.','willow weaving basket fibre','Willow (species unknown)');
catalogueGroup('fibre','Phormium tenax','flax weaving fibre cultivated','New Zealand flax (cultivated)');
catalogueGroup('dye','Eucalyptus camaldulensis','gum eucalyptus leaves bark natural dye','River red gum');
catalogueGroup('dye','Eucalyptus leucoxylon','gum eucalyptus leaves bark natural dye','SA blue gum');
catalogueGroup('dye','Eucalyptus cladocalyx','gum eucalyptus leaves bark natural dye','Sugar gum');
catalogueGroup('dye','Eucalyptus obliqua','gum eucalyptus leaves bark natural dye','Messmate stringybark');
catalogueGroup('dye','Eucalyptus fasciculosa','gum eucalyptus leaves bark natural dye','Pink gum');
catalogueGroup('dye','Eucalyptus viminalis','gum eucalyptus leaves bark natural dye','Manna gum');
catalogueGroup('dye','Acacia melanoxylon','wattle tannin bark dye','Blackwood');
catalogueGroup('dye','Acacia mearnsii','wattle tannin bark dye','Black wattle');
catalogueGroup('dye','Rubia tinctorum','madder root dye','Madder (cultivated)');
catalogueGroup('dye','Isatis tinctoria','woad dye','Woad');
catalogueGroup('dye','Allium cepa','onion skin dye','Onion');
catalogueGroup('dye','Tagetes erecta','marigold flower dye','African marigold');
catalogueGroup('dye','Juglans regia','walnut hull dye','Walnut hull (English walnut)');
catalogueGroup('dye','Oxalis pes-caprae','soursob flower dye weed','Soursob');
catalogueGroup('medicinal','Matricaria chamomilla','chamomile camomile medicinal historical','German chamomile');
catalogueGroup('medicinal','Chamaemelum nobile','chamomile camomile medicinal historical','Roman chamomile');
catalogueGroup('medicinal','Plantago lanceolata','plantain medicinal historical','Ribwort plantain');
catalogueGroup('medicinal','Plantago major','plantain medicinal historical','Broadleaf plantain');
catalogueGroup('medicinal','Achillea millefolium','yarrow medicinal historical','Yarrow');
catalogueGroup('medicinal','Hypericum perforatum','st johns wort medicinal historical','St John’s wort');
catalogueGroup('medicinal','Aloe vera','aloe medicinal historical','Aloe vera (cultivated)');
catalogueGroup('medicinal','Urtica dioica','nettle medicinal historical','Stinging nettle');
catalogueGroup('medicinal','Malva sylvestris','mallow medicinal historical','Common mallow');
catalogueGroup('medicinal','Althaea officinalis','marshmallow medicinal historical','Marshmallow (cultivated)');
catalogueGroup('medicinal','Verbascum thapsus','mullein medicinal historical','Great mullein');
catalogueGroup('medicinal','Melaleuca alternifolia','tea tree medicinal historical','Tea tree (cultivated)');
catalogueGroup('fungi','Agaricus campestris','mushroom fungi','Field mushroom (unverified)');
catalogueGroup('fungi','Agaricus bisporus','mushroom fungi','Cultivated button mushroom');
catalogueGroup('fungi','Lactarius deliciosus','mushroom fungi','Saffron milk cap (unverified)');
catalogueGroup('fungi','Pleurotus ostreatus','mushroom fungi','Oyster mushroom (unverified)');
catalogueGroup('fungi','Morchella spp.','morel mushroom fungi','Morel (genus unknown; unverified)');
function normName(s){return String(s||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();}
function catalogueMatches(query,filter='all'){
 const q=normName(query),words=q.split(' ').filter(Boolean);
 if(q.length<2)return [];
 return CATALOGUE.filter(r=>(filter==='all'||filter===r.category)&&words.every(w=>normName([r.name,r.scientific,r.terms,CATEGORIES[r.category]?.label].join(' ')).includes(w)))
 .sort((a,b)=>scoreName(b,q)-scoreName(a,q)).slice(0,24);
}
function scoreName(r,q){const name=normName(r.name);return(name===q?100:0)+(name.startsWith(q)?25:0)+(normName(r.terms).split(' ').includes(q)?15:0)+(name.includes(q)?8:0);}
// Alphabetical library, reusing the existing local reference catalogue.
const LIBRARY_ROWS=[...VERIFIED_LIBRARY].sort((a,b)=>a.name.localeCompare(b.name,'en-AU',{sensitivity:'base'}));
function filterLibrary(query,category='all',letter='all',origin='all'){
 const words=normName(query).split(' ').filter(Boolean);
 return LIBRARY_ROWS.filter(r=>{
  const name=normName(r.name);
  const hay=normName([r.name,r.scientific,r.terms,r.detail,r.origin==='native-sa'?'native South Australia':'cultivated tree orchard',...r.categories.map(c=>CATEGORIES[c]?.label||c)].join(' '));
  return (category==='all'||r.categories.includes(category))&&(origin==='all'||r.origin===origin)&&(letter==='all'||name.startsWith(letter.toLowerCase()))&&words.every(w=>hay.includes(w));
 });
}
function libraryMapQuery(name){return name.replace(/\s*\((?:variety unknown|species unknown|genus unknown; unverified|unverified|cultivated)\)\s*$/i,'').trim();}
function showLibrary(){
 hideSearchSuggestions?.();
 document.querySelector('.sidebar').classList.remove('open');
 renderLibrary();
 showDialog('libraryDialog');
 $('librarySearch').focus();
}
function renderLibrary(){
 const q=$('librarySearch').value,rows=filterLibrary(q,$('libraryCategory').value,$('libraryLetter').value,$('libraryOrigin').value);
 const root=$('libraryEntries');root.replaceChildren();root.scrollTop=0;
 $('libraryCount').textContent=rows.length+' '+(rows.length===1?'entry':'entries')+' · '+LIBRARY_ROWS.length+' in catalogue';
 if(!rows.length){root.append(make('p','No matching sourced entries. Try another name, category, origin or letter.','library-empty'));return;}
 let current='',group;
 for(const r of rows){
  const first=normName(r.name).charAt(0).toUpperCase()||'#';
  if(first!==current){
   current=first;group=make('section',undefined,'library-group');const h=make('h3',first,'library-letter');group.append(h);root.append(group);
  }
  const row=make('article',undefined,'library-entry');
  const name=make('div',undefined,'library-name');name.append(make('h4',r.name),make('p',r.scientific,'library-botanical'));
  const tags=make('div',undefined,'library-tags');
  for(const category of r.categories){const tag=make('span',undefined,'tag library-tag');tag.append(categoryIcon(category),document.createTextNode(category==='medicinal'?'Traditional medicinal history':CATEGORIES[category]?.label||category));tags.append(tag);}
  tags.append(make('span',r.origin==='native-sa'?'Native to South Australia':'Cultivated fruit reference','tag library-origin'));
  name.append(tags,make('p',r.detail,'library-description'));
  const sources=make('div',undefined,'library-sources');
  for(const [label,url] of r.sources){
   const ref=make('a',label+' ↗','library-source');ref.href=url;ref.target='_blank';ref.rel='noopener noreferrer';sources.append(ref);
  }
  name.append(sources);
  const actions=make('div',undefined,'library-actions');
  const find=make('button','Find on map','btn subtle library-find');find.type='button';find.onclick=()=>{
   closeDialog('libraryDialog');category='all';renderFilters();$('search').value=libraryMapQuery(r.name);selected=null;render();focusPlantMatches();
  };
  actions.append(find);row.append(name,actions);group.append(row);
 }
}
function wireLibrary(){
 const category=$('libraryCategory');
 for(const [key,value] of Object.entries(CATEGORIES)){
  const count=LIBRARY_ROWS.filter(r=>r.categories.includes(key)).length;
  if(!count)continue;
  const o=make('option',key==='medicinal'?'Traditional medicinal history':value.label);o.value=key;category.append(o);
 }
 const index=$('libraryLetter');
 for(const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'){if(LIBRARY_ROWS.some(r=>normName(r.name).startsWith(letter.toLowerCase()))){const o=make('option',letter);o.value=letter;index.append(o);}}
 $('libraryBtn').onclick=showLibrary;$('mobileLibrary').onclick=showLibrary;
 $('librarySearch').addEventListener('input',renderLibrary);category.onchange=renderLibrary;index.onchange=renderLibrary;$('libraryOrigin').onchange=renderLibrary;
}
const taxonomyCache=new Map();
async function taxonomyNames(query,signal){
 const q=normName(query);
 if(q.length<3)return [];
 if(taxonomyCache.has(q))return taxonomyCache.get(q);
 const u=new URL('https://api.ala.org.au/namematching/api/autocomplete');
 u.searchParams.set('q',query.slice(0,80));u.searchParams.set('limit','35');
 const r=await fetch(u,{signal,credentials:'omit'});
 if(!r.ok)throw new Error('Name service unavailable');
 const data=await r.json(),seen=new Set(),result=[];
 for(const row of Array.isArray(data)?data:[]){
  if(!['Plantae','Fungi'].includes(row.cl?.kingdom)||!row.name||seen.has(row.name)||![6000,7000,8000,9000].includes(row.rankId))continue;
  seen.add(row.name);result.push({name:String(row.commonname||row.name).slice(0,100),scientific:String(row.name).slice(0,150),category:null,source:'Atlas of Living Australia · occurrence and use unverified'});
  if(result.length>=10)break;
 }
 taxonomyCache.set(q,result);if(taxonomyCache.size>100)taxonomyCache.delete(taxonomyCache.keys().next().value);
 return result;
}
function setupNameSuggestions(inputId,boxId,mode){
 const input=$(inputId),box=$(boxId);
 let timer,controller,serial=0,skip=false;
 function hide(){clearTimeout(timer);controller?.abort();serial++;box.hidden=true;box.replaceChildren();input.setAttribute('aria-expanded','false');}
 function addGroup(title,choices){if(!choices.length)return;box.append(make('p',title,'group-label'));for(const r of choices){const b=make('button',undefined,'name-choice');b.type='button';if(r.category)b.append(categoryIcon(r.category));const span=make('span',r.name);if(r.scientific&&r.scientific!==r.name)span.append(make('small',r.scientific));b.append(span);b.onclick=()=>{
  skip=true;input.value=r.name;
  if(mode==='pin'){
   $('pinScientific').value=r.scientific||'';
   if(r.category&&!selectedPinCategories.length)setPinCategories([r.category]);
   $('pinConfidence').value='Unverified';
  }else{category='all';renderFilters();render();focusPlantMatches();}
  hide();input.focus();skip=false;
 };box.append(b);}}
 function show(){
  if(skip)return;
  clearTimeout(timer);controller?.abort();const current=++serial,q=input.value.trim();
  if(q.length<2){hide();return;}
  const local=catalogueMatches(q);
  const records=mode==='search'?pins.filter(p=>normName(p.name+' '+p.scientific_name).includes(normName(q))).map(p=>({name:p.name,scientific:p.scientific_name,category:effectiveCategory(p)})):[],seen=new Set();
  const unique=records.filter(r=>{const k=normName(r.name);if(seen.has(k))return false;seen.add(k);return true;}).slice(0,8);
  box.replaceChildren();
  addGroup('Recorded on your visible map',unique);
  addGroup('Source-linked plant & variety names',local.filter((r,i)=>!seen.has(normName(r.name))&&local.findIndex(x=>x.name===r.name&&x.scientific===r.scientific)===i));
  if(!box.childElementCount)box.append(make('p','No local suggestion yet. Keep typing or enter any name.','suggestion-note'));
  box.hidden=false;input.setAttribute('aria-expanded','true');
  if(mode==='pin'&&q.length>=3){
   const ctrl=new AbortController();controller=ctrl;
   timer=setTimeout(async()=>{try{
    const remote=await taxonomyNames(q,ctrl.signal);
    if(current!==serial||box.hidden)return;
    const existing=new Set(local.map(r=>normName(r.name)+'|'+normName(r.scientific)));
    addGroup('Australian taxonomy · not confirmed in SA',remote.filter(r=>!existing.has(normName(r.name)+'|'+normName(r.scientific))));
    if(remote.length)box.append(make('p','Live names: Atlas of Living Australia. Not a safety or occurrence assessment.','suggestion-note'));
   }catch{}},400);
  }
 }
 input.addEventListener('input',show);
 input.addEventListener('focus',show);
 input.addEventListener('keydown',e=>{if(e.key==='Escape'){hide();e.stopPropagation();}else if(e.key==='ArrowDown'&&!box.hidden){const b=box.querySelector('button');if(b){e.preventDefault();b.focus();}}});
 box.addEventListener('keydown',e=>{const buttons=[...box.querySelectorAll('button')],i=buttons.indexOf(document.activeElement);if(e.key==='Escape'){hide();input.focus();}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const next=buttons[i+(e.key==='ArrowDown'?1:-1)];(next||input).focus();}});
 const wrapper=input.closest('.name-wrap,.search-wrap');
 wrapper.addEventListener('focusout',e=>{if(!wrapper.contains(e.relatedTarget))hide();});
 return hide;
}
const SA={lat:-30.7,lng:135.2}, DAY=86400000, RADIUS=10;
const configured=Boolean(CFG.supabaseUrl&&CFG.supabaseAnonKey);
const localMode=!configured;
let userLocation=null,mapSortCentre=SA,locationInProgress=false;
let db=null,user=null,map=null,markers=[],circles=[],pins=[],category='all',selected=null,editing=null,picking=false,locationMarker=null,installPrompt=null,loadSeq=0,toastTimer,photoURL=null;
const clean=(v)=>String(v??'').trim();
function legacyCategory(p){
 if(p.category!=='food')return CATEGORIES[p.category]?p.category:'food';
 const name=normName(p.name),scientific=normName(p.scientific_name);
 const direct=LEGACY_CATEGORY_HINTS.filter(r=>['fruit','nuts','herbs','vegetables','seeds','flowers','fungi'].includes(r.category)&&(normName(r.name)===name||(scientific.length>3&&normName(r.scientific)===scientific)||normName(r.terms).split(' ').includes(name)));
 const unique=new Set(direct.map(r=>r.category));return unique.size===1?[...unique][0]:'food';
}
function validCategories(values){return [...new Set((Array.isArray(values)?values:[]).filter(c=>Object.hasOwn(CATEGORIES,c)))];}
function effectiveCategories(p){const cats=validCategories(p.categories);if(cats.length===1&&cats[0]==='food'&&p.category==='food')return [legacyCategory(p)];return cats.length?cats:[legacyCategory(p)];}
function effectiveCategory(p){return effectiveCategories(p)[0];}
const categoryInfo=p=>CATEGORIES[effectiveCategory(p)]||CATEGORIES.food;
const categoryLabels=p=>effectiveCategories(p).map(c=>CATEGORIES[c].label);
let selectedPinCategories=[];
function setPinCategories(values){
 selectedPinCategories=validCategories(values);
 for(const cb of $('pinCategories').querySelectorAll('input[type=checkbox]')){
  cb.checked=selectedPinCategories.includes(cb.value);
  cb.closest('label').classList.toggle('checked',cb.checked);
 }
 $('categorySummary').textContent=selectedPinCategories.length?'Selected: '+selectedPinCategories.map(c=>CATEGORIES[c].label).join(', ')+' · Main: '+CATEGORIES[selectedPinCategories[0]].label:'No categories selected';
 $('categoryError').hidden=true;
}
function buildPinCategories(){
 const box=$('pinCategories');box.replaceChildren();
 for(const [key,cat] of Object.entries(CATEGORIES)){
  const label=make('label',undefined,'category-check'),check=make('input');
  check.type='checkbox';check.value=key;check.name='resourceCategory';
  check.addEventListener('change',()=>setPinCategories(check.checked?[...selectedPinCategories,key]:selectedPinCategories.filter(c=>c!==key)));
  label.append(check,categoryIcon(key),make('span',cat.label));box.append(label);
 }
 setPinCategories([]);
}
function pinCategoryOrder(p){
 const cs=effectiveCategories(p);
 return category!=='all'&&cs.includes(category)?[category,...cs.filter(c=>c!==category)]:cs;
}
function combinedIconURL(cats,resting=false){
 if(cats.length<2)return iconURL(cats[0]||'food',resting);
 const key='combined-'+cats.join('-')+'-'+resting;
 if(markerCache.has(key))return markerCache.get(key);
 const color=c=>resting?'#bd8395':CATEGORIES[c].color;
 const one=(c,x,y,r)=>{
  const base=resting?'<g transform="translate('+(x-r)+' '+(y-r)+') scale('+(r/24)+')"><path d="M24 44C18 39 2 27 2 15 2 3 16 -1 24 10 32 -1 46 3 46 15 46 27 30 39 24 44Z" fill="#bd8395" fill-opacity=".78" stroke="white" stroke-width="2.5"/></g>':'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color(c)+'" stroke="white" stroke-width="2.2"/>';
  return base+'<g transform="translate('+(x-r*.60)+' '+(y-r*.60)+') scale('+(r*1.20/32)+')" fill="white">'+symbolArt(CATEGORIES[c],resting)+'</g>';
 };
 const more=cats.length>2?'<circle cx="40" cy="11" r="9" fill="'+(resting?'#bd8395':'#294b3a')+'" stroke="white" stroke-width="1.8"/><text x="40" y="14" text-anchor="middle" font-size="9" font-family="Arial,sans-serif" font-weight="bold" fill="white">+'+(cats.length-2)+'</text>':'';
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56 56">'+one(cats[0],22,22,20)+one(cats[1],40,40,13)+more+'</svg>';
 const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);markerCache.set(key,url);return url;
}
function combinedPinIcon(p,resting,cls){
 const img=make('img');img.src=combinedIconURL(pinCategoryOrder(p),resting);img.alt='';img.className=cls;img.setAttribute('aria-hidden','true');return img;
}
function appendCategoryTags(container,p){
 for(const c of effectiveCategories(p)){
  const tag=make('span',undefined,'tag category-tag');tag.append(categoryIcon(c),document.createTextNode(CATEGORIES[c].label));container.append(tag);
 }
}
const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
const safeError=e=>e?.message||String(e||'Something went wrong.');
const formatDate=d=>new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Adelaide',day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'}).format(new Date(d));
function toast(message){$('toast').textContent=message;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('toast').textContent='';},4500);}
function showDialog(id){const d=$(id);if(!d.open)d.showModal();}
function closeDialog(id){if($(id).open)$(id).close();}
function localRead(){try{return JSON.parse(localStorage.getItem('forage-sa-local-v1')||'[]').filter(p=>p&&Number.isFinite(p.lat)&&Number.isFinite(p.lng));}catch{return [];}}
function localWrite(data){try{localStorage.setItem('forage-sa-local-v1',JSON.stringify(data));return true;}catch{toast('Device storage is unavailable. Nothing was saved.');return false;}}
function isMine(p){return localMode||Boolean(user&&p.owner_id===user.id);}
const HARVEST_LABELS={plentiful:'Still plentiful',some_to_share:'Some to share',needs_recovery:'Needs recovery'};
function harvestInfo(p){
 const h=Array.isArray(p.harvest_status)?p.harvest_status[0]:p.harvest_status;
 return {availability:p.availability||h?.availability||((p.cooldown_until||h?.cooldown_until)?'needs_recovery':null),harvestedAt:p.harvested_at||h?.harvested_at||null,cooldown:p.cooldown_until||h?.cooldown_until||null};
}
function ownCooldown(p){return harvestInfo(p).cooldown;}
function availabilityTag(p){
 const h=harvestInfo(p);
 if(!HARVEST_LABELS[h.availability])return null;
 if(h.availability==='needs_recovery'&&h.cooldown&&Date.parse(h.cooldown)<=Date.now())return make('span','Recovery ended · check condition','tag');
 const tag=make('span',h.availability==='needs_recovery'?'♥ Needs recovery':HARVEST_LABELS[h.availability],'tag '+h.availability);
 if(h.harvestedAt)tag.title='Last reported '+formatDate(h.harvestedAt);return tag;
}
function heartPath(p,radius){
 const raw=[];
 for(let i=0;i<=100;i++){const t=2*Math.PI*i/100;raw.push({x:16*Math.sin(t)**3,y:13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)});}
 const max=Math.max(...raw.map(v=>Math.hypot(v.x,v.y))),scale=radius/max;
 return raw.map(v=>({lat:p.lat+v.y*scale/111320,lng:p.lng+v.x*scale/(111320*Math.cos(p.lat*Math.PI/180))}));
}
function activeUntil(p){const d=ownCooldown(p);return d&&Date.parse(d)>Date.now()?d:null;}
function metres(a,b){const r=Math.PI/180;const dLat=(b.lat-a.lat)*r,dLng=(b.lng-a.lng)*r;const x=Math.sin(dLat/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dLng/2)**2;return 6371000*2*Math.asin(Math.min(1,Math.sqrt(x)));}
function cooldownFor(p){let until=activeUntil(p);for(const q of pins){const t=activeUntil(q);if(t&&metres(p,q)<=RADIUS&&(!until||Date.parse(t)>Date.parse(until)))until=t;}return until;}
function matches(p){const hay=[p.name,p.scientific_name,p.region,p.part,p.season,p.notes,p.cautions,categoryLabels(p).join(' ')].join(' ').toLowerCase();const terms=$('search').value.trim().toLowerCase().split(/\s+/).filter(Boolean);if(!terms.every(t=>hay.includes(t)))return false;if(category!=='all'&&!effectiveCategories(p).includes(category))return false;switch($('scope').value){case'mine':return isMine(p);case'public':return p.visibility==='public';case'private':return isMine(p)&&p.visibility==='private';case'ready':return !cooldownFor(p);case'resting':return Boolean(cooldownFor(p));default:return true;}}
function setConnection(msg,error=false){$('connection').textContent=msg;$('connection').classList.toggle('error',error);}
let accountMode='signin',pendingPin=null;
function accountMessage(message,success=false){$('accountError').textContent=message;$('accountError').classList.toggle('success',success);}
function setAccountMode(mode){accountMode=mode;$('passwordInput').value='';$('confirmPassword').value='';accountMessage('');updateAccount();}
function updateAccount(){
 const logged=!!user,available=!!db&&!localMode;
 const change=accountMode==='change'&&logged,recovery=accountMode==='recovery'&&logged,special=change||recovery;
 if(logged&&!special)accountMode='signin';
 const signup=accountMode==='signup',reset=accountMode==='reset';
 const form=available&&(!logged||special),pass=form&&!reset,confirm=pass&&(signup||special);
 $('accountBtn').textContent=logged?'My account':'Sign in';$('mobileAccount').textContent='◎ Account';
 $('accountTitle').textContent=recovery?'Set a new password':change?'Set / change password':logged?'Your account':signup?'Create an account':reset?'Reset your password':'Sign in';
 $('loginFields').hidden=!form;$('accountTabs').hidden=special||reset;
 $('signinMode').classList.toggle('active',!signup);$('signupMode').classList.toggle('active',signup);
 $('emailLabel').hidden=special;$('emailInput').required=form&&!special;$('emailInput').disabled=!form||special;
 $('passwordLabel').hidden=!pass;$('passwordInput').required=pass;$('passwordInput').disabled=!pass;$('passwordInput').minLength=signup||special?8:0;
 $('passwordInput').autocomplete=signup||special?'new-password':'current-password';
 $('confirmLabel').hidden=!confirm;$('confirmPassword').required=confirm;$('confirmPassword').disabled=!confirm;$('passwordHint').hidden=!confirm;
 $('resetMode').hidden=logged||signup||reset;$('backSignin').hidden=!reset;
 $('loginBtn').hidden=!form;$('loginBtn').textContent=reset?'Send reset email':signup?'Create account':special?'Save new password':'Sign in';
 $('logoutBtn').hidden=!logged||special;
 $('accountIntro').textContent=recovery?'Choose and confirm a new password for your existing account.':change?'Set a password for this account. Your saved pins and email address will stay the same.':reset?'We will email a secure link to set or reset your password.':signup?'Create an email and password account. Confirm your email before signing in.':'Sign in to access your private pins and contribute to the public map.';
 const status=$('accountStatus');status.replaceChildren();
 if(localMode)status.append(make('p','Device-only mode. Set up the shared database to enable accounts and public pins.'));
 else if(!db)status.append(make('p','Account service unavailable. Reload when connected to the internet.'));
 else if(logged&&!special){
  status.append(make('p','Signed in as '+(user.email||'your account')));
  const changeBtn=make('button','Set / change password','btn neutral');changeBtn.type='button';changeBtn.onclick=()=>setAccountMode('change');status.append(changeBtn);
 }
 if(!special){
  const install=make('button','Install app','text-btn');install.type='button';install.onclick=()=>{closeDialog('accountDialog');installApp();};status.append(install);
 }
 if(localMode)setConnection('Device-only mode · private pins on this browser only',true);
 else if(db)setConnection(logged?'Connected · public and your private pins':'Public map · sign in to add or harvest a pin');
}
function openAccount(){if(accountMode!=='recovery')setAccountMode('signin');else updateAccount();showDialog('accountDialog');}
function accountRedirect(){return new URL('./',location.href).href;}
async function refresh(){const token=++loadSeq;if(localMode){pins=localRead();render();return;}if(!db){setConnection('Database client unavailable. Connect to the internet and reload.',true);return;}let data=[];for(let start=0;;start+=500){let r=await db.from('observations').select('*,harvest_status(cooldown_until,availability,harvested_at)').order('id').range(start,start+499);if(r.error&&/availability|harvested_at/i.test(r.error.message||'')){r=await db.from('observations').select('*,harvest_status(cooldown_until)').order('id').range(start,start+499);}if(token!==loadSeq)return;if(r.error){pins=[];selected=null;render();setConnection('Could not load shared pins: '+safeError(r.error),true);return;}data.push(...r.data);if(r.data.length<500)break;}if(token!==loadSeq)return;pins=data;updateAccount();if(selected&&!pins.some(p=>p.id===selected))selected=null;render();}
function renderFilters(){const group=$('filters');group.replaceChildren();for(const [key,val] of Object.entries({all:{label:'All'},...CATEGORIES})){let el=make('button',undefined,'chip'+(category===key?' active':''));el.type='button';el.setAttribute('aria-pressed',String(category===key));if(key!=='all'){el.append(categoryIcon(key));}el.append(document.createTextNode(val.label));el.onclick=()=>{category=key;renderFilters();render();};group.append(el);}}
function sortByDistance(records,origin){
 return records.map((p,i)=>({p,i,d:metres(origin,p)})).sort((a,b)=>a.d-b.d||a.i-b.i).map(x=>x.p);
}
function formatDistance(m){if(!Number.isFinite(m))return '';if(m<1000)return Math.round(m)+' m';return (m/1000).toFixed(m<10000?1:0)+' km';}
function updateNearbyStatus(){
 $('nearbyLocate').textContent=locationInProgress?'Locating…':userLocation?'◎ Update location':'◎ Use my location';
 $('nearbyLocate').disabled=locationInProgress;
 $('nearbyStatus').textContent=userLocation?'Closest first · straight-line distance from your location.':'Closest to map centre for now. Use your location for nearby resources.';
}
function renderResourceList(visible){const origin=userLocation||mapSortCentre;const ordered=sortByDistance(visible,origin);updateNearbyStatus();$('count').textContent=visible.length+' '+(visible.length===1?'resource':'resources');const result=$('results');result.replaceChildren();if(!visible.length){const empty=make('div',undefined,'empty');empty.append(make('div','⌖','empty-icon'),make('strong',pins.length?'No matching resources':'No resources yet'),make('span',pins.length?'Try another search or filter.':'Add your first observation when you find a resource.'));result.append(empty);}for(const p of ordered){const info=categoryInfo(p),until=cooldownFor(p),b=make('button',undefined,'resource'+(selected===p.id?' selected':''));b.type='button';const top=make('div',undefined,'resource-top'),icon=combinedPinIcon(p,!!until,'resource-icon');const body=make('div');body.append(make('h3',p.name),make('p',[p.scientific_name,p.region].filter(Boolean).join(' · ')||info.label));const distance=make('span',formatDistance(metres(origin,p)),'resource-distance');distance.title=userLocation?'Straight-line distance from your location':'Straight-line distance from map centre';top.append(icon,body,distance);const meta=make('div',undefined,'resource-meta');appendCategoryTags(meta,p);meta.append(make('span',p.visibility==='private'?'Private':'Public','tag'));const availability=availabilityTag(p);if(availability)meta.append(availability);if(until&&!activeUntil(p))meta.append(make('span','♥ Nearby recovery','tag resting'));b.append(top,meta);b.onclick=()=>selectPin(p.id,true);result.append(b);}}
function render(){const visible=pins.filter(matches);renderResourceList(visible);renderMap(visible);renderDetails();}
function focusPlantMatches(){
 const q=$('search').value.trim();
 if(!q)return;
 const found=pins.filter(matches);
 if(selected&&!found.some(p=>p.id===selected)){selected=null;render();}
 if(!found.length){toast('No saved plant resources match this search and filters.');return;}
 if(!map){document.querySelector('.sidebar').classList.add('open');toast(found.length+' matching resource'+(found.length===1?'':'s')+' in the list.');return;}
 document.querySelector('.sidebar').classList.remove('open');
 if(found.length===1){map.panTo({lat:found[0].lat,lng:found[0].lng});if(map.getZoom()<14)map.setZoom(14);}
 else {
   const bounds=new google.maps.LatLngBounds();for(const p of found)bounds.extend({lat:p.lat,lng:p.lng});
   map.fitBounds(bounds,{top:130,right:80,bottom:80,left:30});
   google.maps.event.addListenerOnce(map,'idle',()=>{if(map.getZoom()>15)map.setZoom(15);});
 }
 toast(found.length+' matching resource'+(found.length===1?'':'s'));
}

function renderMap(visible){if(!map)return;markers.forEach(m=>m.setMap(null));circles.forEach(c=>c.setMap(null));markers=[];circles=[];for(const p of pins){if(!activeUntil(p))continue;const c=new google.maps.Polygon({map,paths:heartPath(p,RADIUS),fillColor:'#d6a3b2',fillOpacity:.42,strokeColor:'#bd8395',strokeWeight:1.3,strokeOpacity:.55,clickable:false,zIndex:1});circles.push(c);}for(const p of visible){const info=categoryInfo(p),until=cooldownFor(p);const m=new google.maps.Marker({map,position:{lat:p.lat,lng:p.lng},title:p.name+' · '+categoryLabels(p).join(', '),icon:{url:combinedIconURL(pinCategoryOrder(p),!!until),scaledSize:new google.maps.Size(selected===p.id?50:42,selected===p.id?50:42),anchor:new google.maps.Point(selected===p.id?25:21,selected===p.id?25:21)},zIndex:selected===p.id?100:2});m.addListener('click',()=>{if(picking){setPicked(p.lat,p.lng);return;}selectPin(p.id,false);});markers.push(m);}}
function selectPin(id,pan){selected=id;const p=pins.find(x=>x.id===id);if(!p)return;if(pan&&map){map.panTo({lat:p.lat,lng:p.lng});if(map.getZoom()<12)map.setZoom(14);}$('details').hidden=false;document.querySelector('.sidebar').classList.remove('open');render();}
function renderDetails(){const el=$('details'),p=pins.find(x=>x.id===selected);$('floatingAdd').classList.toggle('details-open',!!p&&!picking);if(!p||picking){el.hidden=true;el.replaceChildren();return;}el.hidden=false;el.replaceChildren();const top=make('div',undefined,'details-top'),title=make('div');title.append(make('h2',p.name));if(p.scientific_name)title.append(make('p',p.scientific_name,'scientific'));const close=make('button','×','close');close.type='button';close.setAttribute('aria-label','Close details');close.onclick=()=>{selected=null;render();};top.append(title,close);el.append(top);const meta=make('div',undefined,'resource-meta');appendCategoryTags(meta,p);meta.append(make('span',p.visibility==='private'?'Private':'Public','tag'));const availability=availabilityTag(p);if(availability)meta.append(availability);el.append(meta);const until=cooldownFor(p);if(until)el.append(make('div','♥ Recovery until '+formatDate(until)+' (Adelaide time). Please leave the 10-metre area undisturbed.','message recovery'));const dl=make('dl');for(const [k,v] of [['Region',p.region],['Last harvest report',harvestInfo(p).harvestedAt?formatDate(harvestInfo(p).harvestedAt):null],['Location',p.lat.toFixed(5)+', '+p.lng.toFixed(5)],['Plant part',p.part],['Season',p.season],['Land access',p.access],['Abundance',p.abundance],['Certainty',p.confidence],['Notes',p.notes],['Cautions',p.cautions]]){if(v){dl.append(make('dt',k),make('dd',v));}}el.append(dl);const actions=make('div',undefined,'action-row');const harvest=make('button',until?'Area resting':'Mark as harvested','btn primary');harvest.disabled=!!until;harvest.onclick=()=>harvestPin(p);actions.append(harvest);if(isMine(p)){const edit=make('button','Edit','btn neutral');edit.onclick=()=>openPin(p);const del=make('button','Delete','btn neutral');del.onclick=()=>deletePin(p);actions.append(edit,del);}el.append(actions);if(!localMode&&!user)el.append(make('p','Sign in to report a harvest.','hint'));}
function setupMap(){if(!CFG.googleMapsKey){$('mapMessage').textContent='No Google Maps browser key configured.';return;}let settled=false;const fail=()=>{if(settled)return;settled=true;$('mapMessage').hidden=false;$('mapMessage').textContent='Google Maps could not load. Check the API key, billing, referrer restrictions and connection. Coordinates can still be entered manually.';};window.gm_authFailure=()=>{settled=false;fail();map=null;};window.initMap=()=>{try{map=new google.maps.Map($('map'),{center:SA,zoom:6,mapTypeId:'hybrid',mapTypeControl:false,streetViewControl:false,fullscreenControl:false,gestureHandling:'greedy',clickableIcons:false,disableDoubleClickZoom:true});settled=true;$('mapMessage').hidden=true;map.addListener('idle',()=>{const c=map?.getCenter();if(!c)return;mapSortCentre={lat:c.lat(),lng:c.lng()};if(!userLocation)renderResourceList(pins.filter(matches));});if(userLocation)drawLocationMarker();map.addListener('click',e=>{if(picking&&e.latLng)setPicked(e.latLng.lat(),e.latLng.lng());});map.addListener('dblclick',e=>{if(picking||document.querySelector('dialog[open]')||!e.latLng)return;openPin(null,null,{lat:e.latLng.lat(),lng:e.latLng.lng()});});render();}catch(e){fail();}};const script=document.createElement('script');script.src='https://maps.googleapis.com/maps/api/js?key='+encodeURIComponent(CFG.googleMapsKey)+'&loading=async&callback=initMap&v=quarterly&region=AU&language=en';script.async=true;script.onerror=fail;document.head.append(script);setTimeout(fail,18000);}
function switchMap(type){if(!map){toast('Google Maps is not available yet.');return;}map.setMapTypeId(type);$('hybridBtn').classList.toggle('active',type==='hybrid');$('roadBtn').classList.toggle('active',type==='roadmap');}
function drawLocationMarker(){
 if(!map||!userLocation)return;
 locationMarker?.setMap(null);
 locationMarker=new google.maps.Marker({map,position:userLocation,title:'Your location (not a saved pin)',icon:{path:google.maps.SymbolPath.CIRCLE,scale:8,fillColor:'#4285f4',fillOpacity:1,strokeColor:'#fff',strokeWeight:2}});
}
function requestUserLocation(pan=false,quiet=false){
 if(!navigator.geolocation){if(!quiet)toast('Location is not supported on this device.');return;}
 if(locationInProgress)return;locationInProgress=true;updateNearbyStatus();
 navigator.geolocation.getCurrentPosition(pos=>{
  locationInProgress=false;
  const {latitude:lat,longitude:lng}=pos.coords;
  userLocation={lat,lng};drawLocationMarker();updateNearbyStatus();renderResourceList(pins.filter(matches));
  if(pan&&map){map.panTo(userLocation);map.setZoom(15);if(picking)setPicked(lat,lng);}
  if(!quiet)toast('Resources sorted nearest to your location.');
 },()=>{
  locationInProgress=false;updateNearbyStatus();
  if(!quiet)toast('Location unavailable. Allow browser location access, or use the map centre.');
 },{enableHighAccuracy:pan,timeout:12000,maximumAge:60000});
}
function locate(){requestUserLocation(true);}
async function restoreGrantedLocation(){
 // Only request automatically where the browser has already granted permission.
 // No GPS coordinates are written to storage or the database.
 try{if(navigator.permissions){const p=await navigator.permissions.query({name:'geolocation'});if(p.state==='granted')requestUserLocation(false,true);}}catch{}
}

function requireAccount(){if(localMode)return true;if(!db||!user||accountMode==='recovery'){toast(db?'Sign in first.':'Connection unavailable.');openAccount();return false;}return true;}
function openPin(p=null,suggestion=null,coords=null){if(!requireAccount()){if(!p)pendingPin=[p,suggestion,coords];return;}pendingPin=null;hidePinSuggestions?.();editing=p?.id||null;$('pinTitle').textContent=p?'Edit resource':'Add a resource';$('pinName').value=p?.name||suggestion?.common||suggestion?.scientific||'';$('pinScientific').value=p?.scientific_name||suggestion?.scientific||'';setPinCategories(p?effectiveCategories(p):[]);$('pinVisibility').value=localMode?'private':p?.visibility||(suggestion?.visibility==='public'?'public':'private');$('pinVisibility').disabled=localMode;$('pinLat').value=p?.lat??coords?.lat?.toFixed(6)??'';$('pinLng').value=p?.lng??coords?.lng?.toFixed(6)??'';if(!p&&!coords&&locationMarker){const loc=locationMarker.getPosition();$('pinLat').value=loc.lat().toFixed(6);$('pinLng').value=loc.lng().toFixed(6);}for(const [id,k] of [['pinRegion','region'],['pinPart','part'],['pinSeason','season'],['pinNotes','notes'],['pinCautions','cautions']])$(id).value=p?.[k]||'';$('pinAbundance').value=p?.abundance||'Not assessed';$('pinAccess').value=['Public','Private','Permission obtained'].includes(p?.access)?p.access:'';$('pinConfidence').value=p?.confidence||'Unverified';$('pinResponsible').checked=false;$('pinError').textContent='';privacyHint();document.querySelector('.sidebar').classList.remove('open');showDialog('pinDialog');}
function privacyHint(){$('privacyHint').textContent=localMode?'Stored on this device only. Public sharing requires the database.':$('pinVisibility').value==='public'?'Public pins expose their exact coordinates and all entered details. Only publish non-sensitive locations with permission.':'Private pins are visible to your signed-in account only.';}
function startPick(){if(!map){$('pinError').textContent='Google Maps is unavailable. Enter latitude and longitude directly.';return;}closeDialog('pinDialog');picking=true;$('floatingAdd').hidden=true;$('details').hidden=true;document.querySelector('.sidebar').classList.remove('open');$('pickBanner').hidden=false;map.setOptions({draggableCursor:'crosshair'});}
function cancelPick(){picking=false;$('floatingAdd').hidden=false;$('pickBanner').hidden=true;map?.setOptions({draggableCursor:null});showDialog('pinDialog');}
function setPicked(lat,lng){$('pinLat').value=lat.toFixed(6);$('pinLng').value=lng.toFixed(6);cancelPick();}
async function savePin(e){e.preventDefault();const form=$('pinForm');if(!form.reportValidity())return;if(!requireAccount())return;if(!selectedPinCategories.length){$('categoryError').hidden=false;$('pinCategories').querySelector('input')?.focus();return;}const record={name:clean($('pinName').value),scientific_name:clean($('pinScientific').value),category:selectedPinCategories[0],categories:[...selectedPinCategories],visibility:localMode?'private':$('pinVisibility').value,lat:Number($('pinLat').value),lng:Number($('pinLng').value),region:clean($('pinRegion').value),part:clean($('pinPart').value),season:clean($('pinSeason').value),access:$('pinAccess').value,abundance:$('pinAbundance').value,confidence:$('pinConfidence').value,notes:clean($('pinNotes').value),cautions:clean($('pinCautions').value)};if(!record.name){$('pinError').textContent='Enter a plant name.';return;}if(record.lat< -39||record.lat> -25||record.lng<128||record.lng>142){$('pinError').textContent='Choose a location within or near South Australia.';return;}const previous=pins.find(p=>p.id===editing);if(previous&&activeUntil(previous)&&(record.lat!==previous.lat||record.lng!==previous.lng)){$('pinError').textContent='A harvested pin cannot be moved until its cooldown expires.';return;}const btn=$('saveBtn');btn.disabled=true;$('pinError').textContent='';try{let id=editing;if(localMode){if(editing){const list=pins.map(p=>p.id===editing?{...p,...record}:p);if(!localWrite(list))return;}else{id=crypto.randomUUID();if(!localWrite([...pins,{...record,id,owner_id:'local',created_at:new Date().toISOString()}]))return;}}else{const query=editing?db.from('observations').update(record).eq('id',editing):db.from('observations').insert({...record,owner_id:user.id});const {data,error}=await query.select('id').single();if(error){if(error.code==='23514'&&/access/i.test(error.message||''))throw new Error('Land access requires the v7 land-access update in Supabase. Ask the site administrator.');if(error.code==='PGRST204'||error.code==='23514'&&/categor/.test(error.message||''))throw new Error('Multiple categories need the v5 categories update in Supabase. Ask the site administrator.');throw error;}id=data.id;}closeDialog('pinDialog');await refresh();selectPin(id,true);toast('Resource saved.');}catch(err){$('pinError').textContent=safeError(err);}finally{btn.disabled=false;}}
let reportingPinId=null;
function harvestPin(p){
 if(!requireAccount())return;
 if(cooldownFor(p)){toast('This area is already resting.');return;}
 reportingPinId=p.id;$('harvestForm').reset();$('harvestName').textContent=p.name;$('harvestError').textContent='';showDialog('harvestDialog');
}
async function saveHarvest(e){
 e.preventDefault();
 if(!requireAccount())return;
 const p=pins.find(v=>v.id===reportingPinId),level=$('harvestForm').querySelector('input[name=availability]:checked')?.value;
 if(!p||!HARVEST_LABELS[level]){$('harvestError').textContent='Choose one availability option.';return;}
 if(cooldownFor(p)){$('harvestError').textContent='This area is already resting.';return;}
 const btn=$('saveHarvestBtn');btn.disabled=true;
 try{
  if(localMode){
   const now=Date.now(),list=pins.map(x=>x.id===p.id?{...x,availability:level,harvested_at:new Date(now).toISOString(),cooldown_until:level==='needs_recovery'?new Date(now+7*DAY).toISOString():null}:x);
   if(!localWrite(list))return;
  }else{
   const {error}=await db.rpc('report_harvest',{pin_id:p.id,availability_level:level});
   if(error){if(error.code==='PGRST202'||/function.*report_harvest/i.test(error.message||''))throw new Error('Run the v5 database update before recording availability.');throw error;}
  }
  closeDialog('harvestDialog');await refresh();
  toast(level==='needs_recovery'?'♥ Recovery started: 10 metres for seven days.':'Harvest recorded: '+HARVEST_LABELS[level]+'.');
 }catch(err){$('harvestError').textContent=safeError(err);}
 finally{btn.disabled=false;}
}
async function deletePin(p){if(!isMine(p)||!confirm('Delete this resource and its harvest status?'))return;try{if(localMode){if(!localWrite(pins.filter(x=>x.id!==p.id)))return;}else{const {error}=await db.from('observations').delete().eq('id',p.id);if(error)throw error;}selected=null;await refresh();toast('Resource deleted.');}catch(err){toast(safeError(err));}}
async function sendLogin(e){
 e.preventDefault();if(!db||$('loginBtn').disabled||!$('accountForm').reportValidity())return;
 accountMessage('');const mode=accountMode,email=clean($('emailInput').value),password=$('passwordInput').value,confirmation=$('confirmPassword').value;
 if(['signup','change','recovery'].includes(mode)&&(password.length<8||password!==confirmation)){accountMessage(password.length<8?'Use at least 8 characters.':'Passwords do not match.');return;}
 $('loginBtn').disabled=true;
 try{
  if(mode==='reset'){
   const {error}=await db.auth.resetPasswordForEmail(email,{redirectTo:accountRedirect()});if(error)throw error;
   accountMessage('If an account exists, a password reset link has been sent. Open the newest email.',true);return;
  }
  if(mode==='signup'){
   const {data,error}=await db.auth.signUp({email,password,options:{emailRedirectTo:accountRedirect()}});if(error)throw error;
   if(!data.session){$('passwordInput').value='';$('confirmPassword').value='';setAccountMode('signin');accountMessage('Check your email to confirm the account, then sign in with your password.',true);return;}
   user=data.session.user;
  }else if(mode==='change'||mode==='recovery'){
   const {data,error}=await db.auth.updateUser({password});if(error)throw error;user=data.user||user;
   accountMode='signin';accountMessage('Password saved.',true);
  }else{
   const {data,error}=await db.auth.signInWithPassword({email,password});if(error)throw error;user=data.session?.user||data.user;
  }
  $('passwordInput').value='';$('confirmPassword').value='';accountMode='signin';updateAccount();closeDialog('accountDialog');await refresh();
  toast(mode==='change'||mode==='recovery'?'Password saved.':'Signed in.');
  if(pendingPin){const args=pendingPin;pendingPin=null;openPin(...args);}
 }catch(err){accountMessage(safeError(err));}finally{$('loginBtn').disabled=false;}
}
async function signOut(){if(!db)return;const {error}=await db.auth.signOut();if(error){$('accountError').textContent=safeError(error);return;}user=null;accountMode='signin';pendingPin=null;$('passwordInput').value='';$('confirmPassword').value='';pins=[];selected=null;render();closeDialog('accountDialog');await refresh();toast('Signed out.');}
let selectedPhoto=null,cameraStream=null,cameraRequest=0,photoRequest=0;
function openIdentify(){
 $('identifyError').textContent=localMode?'Photo identification requires the configured database and Pl@ntNet service.':!user?'Sign in to use photo identification.':'';
 $('identifySubmit').disabled=localMode||!db||!user;
 $('identifyResults').replaceChildren();showDialog('identifyDialog');
}
function setPhoto(file){
 photoRequest++;selectedPhoto=file||null;
 if(photoURL)URL.revokeObjectURL(photoURL);photoURL=null;
 $('identifyResults').replaceChildren();
 if(file){photoURL=URL.createObjectURL(file);$('photoPreview').src=photoURL;$('photoPreview').hidden=false;$('photoPlaceholder').hidden=true;}
 else{$('photoPreview').removeAttribute('src');$('photoPreview').hidden=true;$('photoPlaceholder').hidden=false;}
 $('identifySubmit').disabled=localMode||!db||!user;
}
function changePhoto(e){stopCamera();setPhoto(e?.target?.files?.[0]||null);}
function stopCamera(){
 cameraRequest++;if(cameraStream){for(const track of cameraStream.getTracks())track.stop();cameraStream=null;}
 $('cameraVideo').srcObject=null;$('cameraPanel').hidden=true;$('openCameraBtn').disabled=false;
}
async function openCamera(){
 if(!navigator.mediaDevices?.getUserMedia){$('identifyError').textContent='Live camera is unavailable. Try Device camera or Choose an existing photo.';return;}
 stopCamera();const seq=++cameraRequest;$('openCameraBtn').disabled=true;
 try{
  const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
  if(seq!==cameraRequest||!$('identifyDialog').open){stream.getTracks().forEach(t=>t.stop());return;}
  cameraStream=stream;$('cameraVideo').srcObject=stream;$('cameraPanel').hidden=false;$('identifyError').textContent='';
  await $('cameraVideo').play().catch(()=>{});
 }catch(err){if(seq===cameraRequest)$('identifyError').textContent='Camera unavailable. Check permission or use Device camera / Choose an existing photo.';}
 finally{if(seq===cameraRequest)$('openCameraBtn').disabled=false;}
}
async function takePhoto(){
 const video=$('cameraVideo');if(!cameraStream||!video.videoWidth){$('identifyError').textContent='Wait for the camera preview, then take a photo.';return;}
 const canvas=document.createElement('canvas'),scale=Math.min(1,1600/Math.max(video.videoWidth,video.videoHeight));
 canvas.width=Math.round(video.videoWidth*scale);canvas.height=Math.round(video.videoHeight*scale);
 canvas.getContext('2d').drawImage(video,0,0,canvas.width,canvas.height);
 const seq=cameraRequest;const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.9));
 if(seq!==cameraRequest||!$('identifyDialog').open)return;
 if(!blob){$('identifyError').textContent='Could not capture the photo. Try again.';return;}
 stopCamera();$('photoInput').value='';$('cameraInput').value='';setPhoto(blob);$('identifyError').textContent='';
}
async function imageForUpload(file){if(!['image/jpeg','image/png'].includes(file.type))throw new Error('Choose a JPG or PNG image.');if(file.size>20*1024*1024)throw new Error('Choose a photo smaller than 20 MB.');let bitmap;try{bitmap=await createImageBitmap(file);const ratio=Math.min(1,1600/Math.max(bitmap.width,bitmap.height));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*ratio));canvas.height=Math.max(1,Math.round(bitmap.height*ratio));const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);return await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Could not resize the photo.')),'image/jpeg',.9));}finally{bitmap?.close();}}
async function identify(e){e.preventDefault();if(!user||!db)return;const file=selectedPhoto;if(!file){$('identifyError').textContent='Take or choose a photo first.';return;}const request=++photoRequest;$('identifySubmit').disabled=true;$('identifyError').textContent='';$('identifyResults').replaceChildren(make('p','Lookups may take a few seconds…','hint'));try{const photo=await imageForUpload(file);const body=new FormData();body.append('image',photo,'plant.jpg');body.append('organ',$('photoOrgan').value);const {data,error}=await db.functions.invoke('identify-plant',{body});if(error){let msg=safeError(error);try{const d=await error.context?.json();if(d?.error)msg=d.error;}catch{}throw new Error(msg);}if(data?.error)throw new Error(data.error);if(request!==photoRequest||!$('identifyDialog').open)return;const results=$('identifyResults');results.replaceChildren();if(!data?.results?.length){results.append(make('p','No confident suggestion. Try a clearer photo.','hint'));return;}results.append(make('p','Possible matches — verify independently before saving or using a plant.','hint'));for(const r of data.results){const card=make('div',undefined,'suggestion');card.append(make('h3',r.common||r.scientific),make('p',r.scientific),make('p','Suggestion score: '+Math.round(r.score*100)+'%'));const actions=make('div',undefined,'identify-actions');for(const visibility of ['private','public']){const b=make('button',visibility==='private'?'Add private pin':'Add public pin','btn '+(visibility==='private'?'primary':'neutral')+' small');b.type='button';b.onclick=()=>{closeDialog('identifyDialog');openPin(null,{...r,visibility});};actions.append(b);}card.append(actions);results.append(card);}}catch(err){if(request===photoRequest){$('identifyError').textContent=safeError(err);$('identifyResults').replaceChildren();}}finally{if(request===photoRequest)$('identifySubmit').disabled=!user;}}
async function installApp(){if(installPrompt){await installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;return;}showDialog('installDialog');}
let hidePinSuggestions,hideSearchSuggestions;
function wire(){
 buildPinCategories();
 hidePinSuggestions=setupNameSuggestions('pinName','pinSuggestions','pin');hideSearchSuggestions=setupNameSuggestions('search','searchSuggestions','search');
 $('signinMode').onclick=()=>setAccountMode('signin');$('signupMode').onclick=()=>setAccountMode('signup');$('resetMode').onclick=()=>setAccountMode('reset');$('backSignin').onclick=()=>setAccountMode('signin');
 $('accountDialog').addEventListener('close',()=>{$('passwordInput').value='';$('confirmPassword').value='';if(accountMode!=='recovery'){accountMode='signin';}});
 $('pinDialog').addEventListener('close',()=>hidePinSuggestions());
 for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>closeDialog(b.dataset.close);
 $('mapAddBtn').onclick=()=>openPin();wireLibrary();
 for(const id of ['identifyBtn','mobileIdentify','mapIdentifyBtn'])$(id).onclick=openIdentify;
 for(const id of ['accountBtn','mobileAccount'])$(id).onclick=()=>{openAccount();};
 $('installBtn').hidden=false;$('installBtn').onclick=installApp;$('mobileInstall').onclick=installApp;$('guideBtn').onclick=()=>showDialog('guideDialog');$('mobileExplore').onclick=()=>document.querySelector('.sidebar').classList.toggle('open');
 $('search').addEventListener('input',()=>{if(selected&&!pins.some(p=>p.id===selected&&matches(p)))selected=null;render();});$('plantSearchForm').addEventListener('submit',e=>{e.preventDefault();hideSearchSuggestions();$('search').blur();focusPlantMatches();});$('scope').onchange=render;$('refreshBtn').onclick=refresh;$('nearbyLocate').onclick=()=>requestUserLocation(false);$('hybridBtn').onclick=()=>switchMap('hybrid');$('roadBtn').onclick=()=>switchMap('roadmap');$('locationBtn').onclick=locate;
 $('chooseMapBtn').onclick=startPick;$('cancelPick').onclick=cancelPick;$('pinVisibility').onchange=privacyHint;$('pinForm').onsubmit=savePin;$('accountForm').onsubmit=sendLogin;$('logoutBtn').onclick=signOut;
 $('photoInput').onchange=changePhoto;$('cameraInput').onchange=changePhoto;$('openCameraBtn').onclick=openCamera;$('stopCameraBtn').onclick=stopCamera;$('takePhotoBtn').onclick=takePhoto;$('harvestForm').onsubmit=saveHarvest;$('identifyForm').onsubmit=identify;
 $('identifyDialog').addEventListener('close',()=>{stopCamera();setPhoto(null);$('photoInput').value='';$('cameraInput').value='';});window.addEventListener('pagehide',stopCamera);
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;});
 window.addEventListener('online',refresh);window.addEventListener('focus',refresh);
 setInterval(()=>{render();},60000);setInterval(()=>{if(!document.hidden)refresh();},120000);
 if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('App installation unavailable',e));
}
async function init(){
 wire();renderFilters();setupMap();restoreGrantedLocation();
 try{
  if(configured){
   if(!window.supabase)throw new Error('Database library could not load.');
   db=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey);
   db.auth.onAuthStateChange((event,session)=>{
    const before=user?.id;user=session?.user||null;
    if(event==='PASSWORD_RECOVERY'&&user)accountMode='recovery';
    if(before!==user?.id){pins=[];selected=null;render();}
    setTimeout(()=>{updateAccount();if(accountMode==='recovery'&&user)showDialog('accountDialog');refresh();},0);
   });
   const {data,error}=await db.auth.getSession();if(error)toast(safeError(error));user=data?.session?.user||null;
  }
  updateAccount();await refresh();
 }catch(err){setConnection(safeError(err),true);updateAccount();}
}
init();
