export type PeltCategory = "Satchel" | "Camp" | "Trapper";

export interface PeltEntry {
  id: string;
  animal: string;
  item: string;
  category: PeltCategory;
  group: string;
  qty: number;
  weapon: string;
  location: string;
  tip?: string;
}

export const RDR2_PELTS: PeltEntry[] = [
  // All 7 Satchels = exact 21 perfect pelts/skins/carcasses
  { id: "sat-val-deer", animal: "Deer", item: "Perfect Deer Pelt", category: "Satchel", group: "Valuables Satchel", qty: 1, weapon: "Rifle / Bow (Regular)", location: "Heartlands, Big Valley" },
  { id: "sat-val-beaver", animal: "Beaver", item: "Perfect Beaver Pelt", category: "Satchel", group: "Valuables Satchel", qty: 1, weapon: "Varmint Rifle", location: "Lake Owanjila, Kamassa River" },
  { id: "sat-val-rabbit", animal: "Rabbit", item: "Perfect Rabbit Pelt", category: "Satchel", group: "Valuables Satchel", qty: 1, weapon: "Varmint Rifle", location: "Everywhere along roads" },

  { id: "sat-mat-deer", animal: "Deer", item: "Perfect Deer Pelt", category: "Satchel", group: "Materials Satchel", qty: 1, weapon: "Rifle / Bow (Regular)", location: "Heartlands, Big Valley" },
  { id: "sat-mat-boar", animal: "Boar", item: "Perfect Boar Pelt", category: "Satchel", group: "Materials Satchel", qty: 1, weapon: "Rifle / Bow (Regular)", location: "Bluewater Marsh, Scarlett Meadows" },
  { id: "sat-mat-iguana", animal: "Iguana", item: "Perfect Iguana Skin", category: "Satchel", group: "Materials Satchel", qty: 1, weapon: "Varmint Rifle", location: "Flat Iron Lake islands west of Rhodes" },

  { id: "sat-pro-deer", animal: "Deer", item: "Perfect Deer Pelt", category: "Satchel", group: "Provisions Satchel", qty: 1, weapon: "Rifle / Bow (Regular)", location: "Heartlands, Big Valley" },
  { id: "sat-pro-bison", animal: "Bison", item: "Perfect Bison Pelt", category: "Satchel", group: "Provisions Satchel", qty: 1, weapon: "Rifle (High Velocity) / Improved Arrow", location: "Heartlands west of Emerald Ranch" },
  { id: "sat-pro-raccoon", animal: "Raccoon", item: "Perfect Raccoon Pelt", category: "Satchel", group: "Provisions Satchel", qty: 1, weapon: "Varmint Rifle", location: "Scarlett Meadows, night near rivers" },

  { id: "sat-kit-deer", animal: "Deer", item: "Perfect Deer Pelt", category: "Satchel", group: "Kit Satchel", qty: 1, weapon: "Rifle / Bow (Regular)", location: "Heartlands, Big Valley" },
  { id: "sat-kit-elk", animal: "Elk", item: "Perfect Elk Pelt", category: "Satchel", group: "Kit Satchel", qty: 1, weapon: "Rifle / Improved Arrow", location: "Ambarino, Big Valley" },
  { id: "sat-kit-panther", animal: "Panther", item: "Perfect Panther Pelt", category: "Satchel", group: "Kit Satchel", qty: 1, weapon: "Rifle / Poison Arrow", location: "Woods south of Braithwaite Manor" },

  { id: "sat-ing-deer", animal: "Deer", item: "Perfect Deer Pelt", category: "Satchel", group: "Ingredients Satchel", qty: 1, weapon: "Rifle / Bow (Regular)", location: "Heartlands, Big Valley" },
  { id: "sat-ing-badger", animal: "Badger", item: "Perfect Badger Pelt", category: "Satchel", group: "Ingredients Satchel", qty: 1, weapon: "Varmint Rifle", location: "Bolger Glade, Riggs Station at dusk" },
  { id: "sat-ing-squirrel", animal: "Squirrel", item: "Perfect Squirrel Carcass", category: "Satchel", group: "Ingredients Satchel", qty: 1, weapon: "Small Game Arrow", location: "Roanoke Ridge, forests", tip: "Must be turned in as a carcass, not skinned." },

  { id: "sat-ton-deer", animal: "Deer", item: "Perfect Deer Pelt", category: "Satchel", group: "Tonics Satchel", qty: 1, weapon: "Rifle / Bow (Regular)", location: "Heartlands, Big Valley" },
  { id: "sat-ton-buck", animal: "Buck", item: "Perfect Buck Pelt", category: "Satchel", group: "Tonics Satchel", qty: 1, weapon: "Rifle / Bow (Regular)", location: "Big Valley, Heartlands" },
  { id: "sat-ton-elk", animal: "Elk", item: "Perfect Elk Pelt", category: "Satchel", group: "Tonics Satchel", qty: 1, weapon: "Rifle / Improved Arrow", location: "Ambarino, Big Valley" },

  { id: "sat-lote-deer", animal: "Deer", item: "Perfect Deer Pelt", category: "Satchel", group: "Legend of the East Satchel", qty: 1, weapon: "Rifle / Bow (Regular)", location: "Heartlands, Big Valley" },
  { id: "sat-lote-cougar", animal: "Cougar", item: "Perfect Cougar Pelt", category: "Satchel", group: "Legend of the East Satchel", qty: 1, weapon: "Rifle / Poison Arrow", location: "West of Owanjila, Roanoke Ridge" },
  { id: "sat-lote-wolf", animal: "Wolf", item: "Perfect Wolf Pelt", category: "Satchel", group: "Legend of the East Satchel", qty: 1, weapon: "Rifle / Bow (Regular)", location: "Cumberland Forest, Grizzlies West" },

  // Selected Pearson Camp Upgrades
  { id: "camp-alligator", animal: "Alligator", item: "Perfect Alligator Skin", category: "Camp", group: "Arthur's Lodging / Camp", qty: 1, weapon: "Rifle (Headshot)", location: "Bayou Nwa" },
  { id: "camp-wolf-skull", animal: "Wolf", item: "Wolf Carcass", category: "Camp", group: "Main Campfire", qty: 1, weapon: "Rifle / Bow", location: "Grizzlies West, Roanoke Ridge" },
  { id: "camp-ox", animal: "Ox", item: "Perfect Ox Hide", category: "Camp", group: "Main Campfire (Rug)", qty: 2, weapon: "Rifle / Improved Arrow", location: "Emerald Ranch, Hill Haven Ranch" },
  { id: "camp-cow", animal: "Cow", item: "Perfect Cow Hide", category: "Camp", group: "Arthur's Lodging", qty: 1, weapon: "Rifle / Improved Arrow", location: "Emerald Ranch, Carmody Dell" },
  { id: "camp-goat", animal: "Goat", item: "Perfect Goat Hide", category: "Camp", group: "Main Campfire", qty: 1, weapon: "Repeater / Bow", location: "Larned Sod, Emerald Ranch" },
  { id: "camp-boar", animal: "Boar", item: "Perfect Boar Pelt", category: "Camp", group: "Arthur's Lodging", qty: 1, weapon: "Rifle / Bow", location: "Bluewater Marsh" },
  { id: "camp-pronghorn", animal: "Pronghorn", item: "Perfect Pronghorn Hide", category: "Camp", group: "Scout Campfire", qty: 2, weapon: "Rifle / Bow", location: "Heartlands, New Austin" },
  { id: "camp-cougar", animal: "Cougar", item: "Perfect Cougar Pelt", category: "Camp", group: "Main Campfire (Chest)", qty: 2, weapon: "Rifle / Poison Arrow", location: "West of Owanjila" },
  { id: "camp-snake", animal: "Snake", item: "Perfect Snake Skin", category: "Camp", group: "Scout Campfire (Banjo)", qty: 2, weapon: "Small Game Arrow", location: "Bluewater Marsh, rivers" },

  // Key Trapper Picks (Outfits & Saddles)
  { id: "trap-panther-saddle", animal: "Panther", item: "Perfect Panther Pelt", category: "Trapper", group: "Panther Trail Saddle", qty: 1, weapon: "Rifle / Poison Arrow", location: "Woods south of Braithwaite Manor" },
  { id: "trap-beaver-saddle", animal: "Beaver", item: "Perfect Beaver Pelt", category: "Trapper", group: "Beaver Roping Saddle", qty: 1, weapon: "Varmint Rifle", location: "Lake Owanjila" },
  { id: "trap-snakeskin-saddle", animal: "Snake", item: "Perfect Snake Skin", category: "Trapper", group: "Rattlesnake Vaquero Saddle", qty: 10, weapon: "Small Game Arrow", location: "Bayou Nwa, Roanoke Ridge" },
  { id: "trap-gila", animal: "Gila Monster", item: "Perfect Gila Monster Skin", category: "Trapper", group: "Outfits & Boots", qty: 2, weapon: "Varmint Rifle", location: "New Austin (Epilogue)" },
  { id: "trap-muskrat", animal: "Muskrat", item: "Perfect Muskrat Pelt", category: "Trapper", group: "Hats & Garments", qty: 3, weapon: "Varmint Rifle", location: "Rivers & Bayou Nwa" },
  { id: "trap-grizzly", animal: "Grizzly Bear", item: "Perfect Bear Pelt", category: "Trapper", group: "Bear Hunter Outfit", qty: 3, weapon: "Rifle / Improved Arrow", location: "West of Wallace Station" },
  { id: "trap-ram", animal: "Bighorn Ram", item: "Perfect Ram Hide", category: "Trapper", group: "The Ghost Bison / Garments", qty: 3, weapon: "Rifle / Bow", location: "Cattail Pond, Grizzlies" },
  { id: "trap-moose", animal: "Moose", item: "Perfect Moose Pelt", category: "Trapper", group: "Night Wrangler / Garments", qty: 4, weapon: "Rifle / Improved Arrow", location: "Cairn Lake, Brandywine Drop" },
];

export const SATCHEL_SUMMARY = [
  { animal: "Deer", qty: 7, item: "Perfect Deer Pelt", weapon: "Rifle / Bow" },
  { animal: "Elk", qty: 2, item: "Perfect Elk Pelt", weapon: "Rifle / Improved Arrow" },
  { animal: "Buck", qty: 1, item: "Perfect Buck Pelt", weapon: "Rifle / Bow" },
  { animal: "Bison", qty: 1, item: "Perfect Bison Pelt", weapon: "Rifle / Improved Arrow" },
  { animal: "Raccoon", qty: 1, item: "Perfect Raccoon Pelt", weapon: "Varmint Rifle" },
  { animal: "Badger", qty: 1, item: "Perfect Badger Pelt", weapon: "Varmint Rifle" },
  { animal: "Squirrel", qty: 1, item: "Perfect Squirrel Carcass", weapon: "Small Game Arrow" },
  { animal: "Boar", qty: 1, item: "Perfect Boar Pelt", weapon: "Rifle / Bow" },
  { animal: "Iguana", qty: 1, item: "Perfect Iguana Skin", weapon: "Varmint Rifle" },
  { animal: "Beaver", qty: 1, item: "Perfect Beaver Pelt", weapon: "Varmint Rifle" },
  { animal: "Rabbit", qty: 1, item: "Perfect Rabbit Pelt", weapon: "Varmint Rifle" },
  { animal: "Panther", qty: 1, item: "Perfect Panther Pelt", weapon: "Rifle / Poison Arrow" },
  { animal: "Cougar", qty: 1, item: "Perfect Cougar Pelt", weapon: "Rifle / Poison Arrow" },
  { animal: "Wolf", qty: 1, item: "Perfect Wolf Pelt", weapon: "Rifle / Bow" },
] as const;

export const HORSES_LIST = [
  { name: "Arabian (White)", breed: "Arabian", health: 5, stamina: 5, speed: 6, acceleration: 6, handling: "Elite", access: "Wild near Lake Isabella (Ch. 2 Free)" },
  { name: "Missouri Fox Trotter (Silver Dapple)", breed: "Missouri Fox Trotter", health: 5, stamina: 6, speed: 7, acceleration: 5, handling: "Standard", access: "Blackwater Stable (Epilogue) / Arcadia glitch" },
  { name: "Turkoman (Dark Bay)", breed: "Turkoman", health: 7, stamina: 5, speed: 6, acceleration: 5, handling: "Standard", access: "Blackwater Stable (Epilogue)" },
  { name: "Turkoman (Gold)", breed: "Turkoman", health: 7, stamina: 5, speed: 6, acceleration: 5, handling: "Standard", access: "Saint Denis Stable (Ch. 4)" },
  { name: "Thoroughbred (Brindle)", breed: "Thoroughbred", health: 3, stamina: 3, speed: 7, acceleration: 5, handling: "Race", access: "Strawberry Stable (Ch. 3)" },
  { name: "Andalusian (Perlino)", breed: "Andalusian", health: 7, stamina: 5, speed: 3, acceleration: 3, handling: "Standard", access: "Wild near Brandywine Drop (Ch. 2 Free)" },
  { name: "Hungarian Halfbred (Dapple Dark Grey)", breed: "Hungarian Halfbred", health: 5, stamina: 4, speed: 3, acceleration: 3, handling: "Heavy", access: "Valentine Stable (Ch. 2)" },
] as const;

export const CHALLENGES_LIST = [
  { name: "Bandit", ranks: 10, reward: "Bandit Equipment (Health)", tip: "Best done in Story Chapters before raising honor at the end." },
  { name: "Explorer", ranks: 10, reward: "Explorer Equipment (Stamina)", tip: "Quickest category—complete 3 treasure maps (Jack Hall, Poisonous Trail, High Stakes)." },
  { name: "Gambler", ranks: 10, reward: "Gambler Equipment (Health)", tip: "Gambler 8 (Blackjack 3 hits) is pure RNG; sit in the first seat at Rhodes to cycle fast." },
  { name: "Herbalist", ranks: 10, reward: "Herbalist Equipment (Health)", tip: "43 total plants for Herbalist 9; keep a manual tick list since the game hides collected names." },
  { name: "Horseman", ranks: 10, reward: "Horseman Equipment (Stamina)", tip: "Horseman 9 (Van Horn to Blackwater dry dash) is easiest in the Epilogue or via Owanjila route." },
  { name: "Master Hunter", ranks: 10, reward: "Master Hunter Equipment (Stamina)", tip: "Unlock Legend of the East Satchel first; Legendary Panther unlocks at Rank 10." },
  { name: "Sharpshooter", ranks: 10, reward: "Sharpshooter Equipment (Dead Eye)", tip: "Use Dead Eye without reloading at Hanging Dog Ranch or O'Driscoll camps." },
  { name: "Survivalist", ranks: 10, reward: "Survivalist Equipment (Dead Eye)", tip: "Pair fishing challenges with the Legendary Fish questline." },
  { name: "Weapons Expert", ranks: 10, reward: "Weapons Expert Equipment (Health)", tip: "Use enemy gang camps for dynamite, tomahawk, and knife kills." },
] as const;

export const WEAPON_GUIDE = [
  { size: "Tiny (Squirrel, Chipmunk, Small Birds, Snakes)", weapon: "Bow + Small Game Arrows", ammo: "Small Game Arrow", notes: "Never use Varmint Rifle on tiny species unless you have Buck Trinket luck." },
  { size: "Small (Rabbit, Beaver, Iguana, Badger, Raccoon, Muskrat)", weapon: "Varmint Rifle", ammo: ".22 Caliber", notes: "Clean headshot or upper torso preserves 3-star rating." },
  { size: "Moderate (Fox, Coyote)", weapon: "Repeater (Lancaster / Evans) or Bow", ammo: "Express / Regular Arrow", notes: "Single headshot only; avoid body shots." },
  { size: "Large (Deer, Buck, Wolf, Boar, Ram, Pronghorn)", weapon: "Bolt Action / Springfield Rifle or Bow", ammo: "Express / Regular Arrow", notes: "Use Dead Eye for clean neck/head shots." },
  { size: "Massive (Elk, Bison, Moose, Bear, Alligator, Cougar, Panther)", weapon: "Springfield / Bolt Action / Carcano / Improved Arrow", ammo: "Express / High Velocity / Improved or Poison Arrow", notes: "Poison Arrows stop charging cougars/panthers cleanly in one shot." },
] as const;
