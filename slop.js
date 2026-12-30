// =============================================================================
// 1. Item Registry
// =============================================================================
const ITEMS = {
  air: "/assets/pics/0_Air.png",

  // Starter items
  oak_wood: "/assets/pics/17_Oak Wood.png",
  cobblestone: "/assets/pics/4_Cobblestone.png",
  iron_ingot: "/assets/pics/265_Iron Ingot.png",
  gold_ingot: "/assets/pics/266_Gold Ingot.png",
  diamond: "/assets/pics/264_Diamond.png",
  redstone: "/assets/pics/331_Redstone.png",
  string: "/assets/pics/287_String.png",
  feather: "/assets/pics/288_Feather.png",
  flint: "/assets/pics/318_Flint.png",
  coal: "/assets/pics/263_Coal.png",

  // Blocks & components
  oak_plank: "/assets/pics/5_Oak Wood Plank.png",
  stick: "/assets/pics/280_Stick.png",
  furnace: "/assets/pics/61_Furnace.png",
  iron_block: "/assets/pics/42_Iron Block.png",
  gold_block: "/assets/pics/41_Gold Block.png",
  diamond_block: "/assets/pics/57_Diamond Block.png",
  redstone_block: "/assets/pics/152_Redstone Block.png",
  coal_block: "/assets/pics/173_Block of Coal.png",
  chest: "/assets/pics/54_Chest.png",
  crafting_table: "/assets/pics/58_Crafting Table.png",
  white_wool: "/assets/pics/35_White Wool.png",
  note_block: "/assets/pics/25_Note Block.png",
  anvil: "/assets/pics/145_Anvil.png",
  bed: "/assets/pics/355_Bed.png",
  wooden_sign: "/assets/pics/63_Standing Sign Block.png",
  ladder: "/assets/pics/65_Ladder.png",
  oak_door: "/assets/pics/324_Oak Door.png",
  iron_door: "/assets/pics/330_Iron Door.png",
  wooden_stairs: "/assets/pics/53_Oak Wood Stairs.png",
  stone_stairs: "/assets/pics/67_Cobblestone Stairs.png",

  // Redstone & mechanisms
  torch: "/assets/pics/50_Torch.png",
  redstone_torch: "/assets/pics/76_Redstone Torch on.png",
  lever: "/assets/pics/69_Lever.png",
  tripwire_hook: "/assets/pics/131_Tripwire Hook.png",
  dropper: "/assets/pics/158_Dropper.png",
  dispenser: "/assets/pics/23_Dispenser.png",
  piston: "/assets/pics/33_Piston.png",
  hopper: "/assets/pics/154_Hopper.png",
  wooden_button: "/assets/pics/143_Wooden Button.png",
  stone_button: "/assets/pics/77_Stone Button.png",
  wooden_pressure_plate: "/assets/pics/72_Wooden Pressure Plate.png",
  stone_pressure_plate: "/assets/pics/70_Stone Pressure Plate.png",
  iron_pressure_plate: "/assets/pics/148_Weighted Pressure Plate heavy.png",
  gold_pressure_plate: "/assets/pics/147_Weighted Pressure Plate light.png",

  // Transport & rails
  rail: "/assets/pics/66_Rail.png",
  activator_rail: "/assets/pics/157_Activator Rail.png",
  powered_rail: "/assets/pics/27_Powered Rail.png",
  detector_rail: "/assets/pics/28_Detector Rail.png",
  oak_boat: "/assets/pics/333_Oak Boat.png",
  minecart: "/assets/pics/328_Minecart.png",
  minecart_chest: "/assets/pics/342_Minecart with Chest.png",
  minecart_furnace: "/assets/pics/343_Minecart with Furnace.png",

  // Misc items & utility
  flint_and_steel: "/assets/pics/259_Flint and Steel.png",
  compass: "/assets/pics/345_Compass.png",
  clock: "/assets/pics/347_Clock.png",
  bucket: "/assets/pics/325_Bucket.png",
  bowl: "/assets/pics/281_Bowl.png", // Verify filename (original had 436_Beetroot Soup.png)
  shield: "/assets/pics/442_Shield.png",
  iron_nugget: "/assets/pics/452_Iron Nugget.png",
  gold_nugget: "/assets/pics/371_Gold Nugget.png",
  bow: "/assets/pics/261_Bow.png",
  arrow: "/assets/pics/262_Arrow.png",
  fishing_rod: "/assets/pics/346_Fishing Rod.png",

  // Swords
  wooden_sword: "/assets/pics/268_Wooden Sword.png",
  stone_sword: "/assets/pics/272_Stone Sword.png",
  iron_sword: "/assets/pics/267_Iron Sword.png",
  gold_sword: "/assets/pics/283_Golden Sword.png",
  diamond_sword: "/assets/pics/276_Diamond Sword.png",

  // Shovels
  wooden_shovel: "/assets/pics/269_Wooden Shovel.png",
  stone_shovel: "/assets/pics/273_Stone Shovel.png",
  iron_shovel: "/assets/pics/256_Iron Shovel.png",
  gold_shovel: "/assets/pics/284_Golden Shovel.png",
  diamond_shovel: "/assets/pics/277_Diamond Shovel.png",

  // Pickaxes
  wooden_pickaxe: "/assets/pics/270_Wooden Pickaxe.png",
  stone_pickaxe: "/assets/pics/274_Stone Pickaxe.png",
  iron_pickaxe: "/assets/pics/257_Iron Pickaxe.png",
  gold_pickaxe: "/assets/pics/285_Golden Pickaxe.png",
  diamond_pickaxe: "/assets/pics/278_Diamond Pickaxe.png",

  // Axes
  wooden_axe: "/assets/pics/271_Wooden Axe.png",
  stone_axe: "/assets/pics/275_Stone Axe.png", // Verify filename (original had 273_Stone Shovel.png)
  iron_axe: "/assets/pics/258_Iron Axe.png",
  gold_axe: "/assets/pics/286_Golden Axe.png",
  diamond_axe: "/assets/pics/279_Diamond Axe.png",

  // Hoes
  wooden_hoe: "/assets/pics/290_Wooden Hoe.png",
  stone_hoe: "/assets/pics/291_Stone Hoe.png",
  iron_hoe: "/assets/pics/292_Iron Hoe.png",
  gold_hoe: "/assets/pics/294_Golden Hoe.png",
  diamond_hoe: "/assets/pics/293_Diamond Hoe.png",

  // Armor
  iron_helmet: "/assets/pics/306_Iron Helmet.png",
  gold_helmet: "/assets/pics/314_Golden Helmet.png",
  diamond_helmet: "/assets/pics/310_Diamond Helmet.png",
  iron_chestplate: "/assets/pics/307_Iron Chestplate.png",
  gold_chestplate: "/assets/pics/315_Golden Chestplate.png",
  diamond_chestplate: "/assets/pics/311_Diamond Chestplate.png",
  iron_leggings: "/assets/pics/308_Iron Leggings.png",
  gold_leggings: "/assets/pics/316_Golden Leggings.png",
  diamond_leggings: "/assets/pics/312_Diamond Leggings.png",
  iron_boots: "/assets/pics/309_Iron Boots.png",
  gold_boots: "/assets/pics/317_Golden Boots.png",
  diamond_boots: "/assets/pics/313_Diamond Boots.png",
};

const INITIAL_INVENTORY = [
  "oak_wood",
  "cobblestone",
  "iron_ingot",
  "gold_ingot",
  "diamond",
  "redstone",
  "string",
  "feather",
  "flint",
  "coal",
];

// =============================================================================
// 2. Recipes
// =============================================================================
const TOOL_TIERS = [
  { prefix: "wooden", material: "oak_plank" },
  { prefix: "stone", material: "cobblestone" },
  { prefix: "iron", material: "iron_ingot" },
  { prefix: "gold", material: "gold_ingot" },
  { prefix: "diamond", material: "diamond" },
];

const ARMOR_TIERS = [
  { prefix: "iron", material: "iron_ingot" },
  { prefix: "gold", material: "gold_ingot" },
  { prefix: "diamond", material: "diamond" },
];

const BLOCK_COMPRESSIONS = [
  { result: "iron_block", material: "iron_ingot" },
  { result: "gold_block", material: "gold_ingot" },
  { result: "diamond_block", material: "diamond" },
  { result: "redstone_block", material: "redstone" },
  { result: "coal_block", material: "coal" },
];

const PRESSURE_PLATES = [
  { result: "wooden_pressure_plate", material: "oak_plank" },
  { result: "stone_pressure_plate", material: "cobblestone" },
  { result: "iron_pressure_plate", material: "iron_ingot" },
  { result: "gold_pressure_plate", material: "gold_ingot" },
];

const SHAPED_RECIPES = [
  // 3x3 compression blocks
  ...BLOCK_COMPRESSIONS.map(({ result, material }) => ({
    result,
    pattern: [
      [material, material, material],
      [material, material, material],
      [material, material, material],
    ],
  })),

  // Pressure plates
  ...PRESSURE_PLATES.map(({ result, material }) => ({
    result,
    pattern: [[material, material]],
  })),

  // Tools & weapons
  ...TOOL_TIERS.flatMap(({ prefix, material: m }) => [
    {
      result: `${prefix}_sword`,
      pattern: [[m], [m], ["stick"]],
    },
    {
      result: `${prefix}_shovel`,
      pattern: [[m], ["stick"], ["stick"]],
    },
    {
      result: `${prefix}_pickaxe`,
      pattern: [
        [m, m, m],
        [null, "stick", null],
        [null, "stick", null],
      ],
    },
    {
      result: `${prefix}_axe`,
      mirror: true,
      pattern: [
        [m, m],
        [m, "stick"],
        [null, "stick"],
      ],
    },
    {
      result: `${prefix}_hoe`,
      mirror: true,
      pattern: [
        [m, m],
        [null, "stick"],
        [null, "stick"],
      ],
    },
  ]),

  // Armor
  ...ARMOR_TIERS.flatMap(({ prefix, material: m }) => [
    {
      result: `${prefix}_helmet`,
      pattern: [
        [m, m, m],
        [m, null, m],
      ],
    },
    {
      result: `${prefix}_chestplate`,
      pattern: [
        [m, null, m],
        [m, m, m],
        [m, m, m],
      ],
    },
    {
      result: `${prefix}_leggings`,
      pattern: [
        [m, m, m],
        [m, null, m],
        [m, null, m],
      ],
    },
    {
      result: `${prefix}_boots`,
      pattern: [
        [m, null, m],
        [m, null, m],
      ],
    },
  ]),

  // Blocks & furniture
  {
    result: "furnace",
    pattern: [
      ["cobblestone", "cobblestone", "cobblestone"],
      ["cobblestone", null, "cobblestone"],
      ["cobblestone", "cobblestone", "cobblestone"],
    ],
  },
  {
    result: "chest",
    pattern: [
      ["oak_plank", "oak_plank", "oak_plank"],
      ["oak_plank", null, "oak_plank"],
      ["oak_plank", "oak_plank", "oak_plank"],
    ],
  },
  {
    result: "crafting_table",
    pattern: [
      ["oak_plank", "oak_plank"],
      ["oak_plank", "oak_plank"],
    ],
  },
  {
    result: "white_wool",
    pattern: [
      ["string", "string"],
      ["string", "string"],
    ],
  },
  {
    result: "note_block",
    pattern: [
      ["oak_plank", "oak_plank", "oak_plank"],
      ["oak_plank", "redstone", "oak_plank"],
      ["oak_plank", "oak_plank", "oak_plank"],
    ],
  },
  {
    result: "bed",
    pattern: [
      ["white_wool", "white_wool", "white_wool"],
      ["oak_plank", "oak_plank", "oak_plank"],
    ],
  },
  {
    result: "anvil",
    pattern: [
      ["iron_block", "iron_block", "iron_block"],
      [null, "iron_ingot", null],
      ["iron_ingot", "iron_ingot", "iron_ingot"],
    ],
  },
  {
    result: "wooden_sign",
    pattern: [
      ["oak_plank", "oak_plank", "oak_plank"],
      ["oak_plank", "oak_plank", "oak_plank"],
      [null, "stick", null],
    ],
  },
  {
    result: "ladder",
    pattern: [
      ["stick", null, "stick"],
      ["stick", "stick", "stick"],
      ["stick", null, "stick"],
    ],
  },
  {
    result: "oak_door",
    pattern: [
      ["oak_plank", "oak_plank"],
      ["oak_plank", "oak_plank"],
      ["oak_plank", "oak_plank"],
    ],
  },
  {
    result: "iron_door",
    pattern: [
      ["iron_ingot", "iron_ingot"],
      ["iron_ingot", "iron_ingot"],
      ["iron_ingot", "iron_ingot"],
    ],
  },
  {
    result: "wooden_stairs",
    mirror: true,
    pattern: [
      ["oak_plank", null, null],
      ["oak_plank", "oak_plank", null],
      ["oak_plank", "oak_plank", "oak_plank"],
    ],
  },
  {
    result: "stone_stairs",
    mirror: true,
    pattern: [
      ["cobblestone", null, null],
      ["cobblestone", "cobblestone", null],
      ["cobblestone", "cobblestone", "cobblestone"],
    ],
  },

  // Redstone & mechanisms
  {
    result: "stick",
    pattern: [["oak_plank"], ["oak_plank"]],
  },
  {
    result: "torch",
    pattern: [["coal"], ["stick"]],
  },
  {
    result: "redstone_torch",
    pattern: [["redstone"], ["stick"]],
  },
  {
    result: "lever",
    pattern: [["stick"], ["cobblestone"]],
  },
  {
    result: "tripwire_hook",
    pattern: [["iron_ingot"], ["stick"], ["oak_plank"]],
  },
  {
    result: "dropper",
    pattern: [
      ["cobblestone", "cobblestone", "cobblestone"],
      ["cobblestone", null, "cobblestone"],
      ["cobblestone", "redstone", "cobblestone"],
    ],
  },
  {
    result: "dispenser",
    pattern: [
      ["cobblestone", "cobblestone", "cobblestone"],
      ["cobblestone", "bow", "cobblestone"],
      ["cobblestone", "redstone", "cobblestone"],
    ],
  },
  {
    result: "piston",
    pattern: [
      ["oak_plank", "oak_plank", "oak_plank"],
      ["cobblestone", "iron_ingot", "cobblestone"],
      ["cobblestone", "redstone", "cobblestone"],
    ],
  },
  {
    result: "hopper",
    pattern: [
      ["iron_ingot", null, "iron_ingot"],
      ["iron_ingot", "chest", "iron_ingot"],
      [null, "iron_ingot", null],
    ],
  },

  // Transport & rails
  {
    result: "rail",
    pattern: [
      ["iron_ingot", null, "iron_ingot"],
      ["iron_ingot", "stick", "iron_ingot"],
      ["iron_ingot", null, "iron_ingot"],
    ],
  },
  {
    result: "activator_rail",
    pattern: [
      ["iron_ingot", "stick", "iron_ingot"],
      ["iron_ingot", "redstone_torch", "iron_ingot"],
      ["iron_ingot", "stick", "iron_ingot"],
    ],
  },
  {
    result: "powered_rail",
    pattern: [
      ["gold_ingot", null, "gold_ingot"],
      ["gold_ingot", "stick", "gold_ingot"],
      ["gold_ingot", "redstone", "gold_ingot"],
    ],
  },
  {
    result: "detector_rail",
    pattern: [
      ["iron_ingot", null, "iron_ingot"],
      ["iron_ingot", "stone_pressure_plate", "iron_ingot"],
      ["iron_ingot", "redstone", "iron_ingot"],
    ],
  },
  {
    result: "oak_boat",
    pattern: [
      ["oak_plank", null, "oak_plank"],
      ["oak_plank", "oak_plank", "oak_plank"],
    ],
  },
  {
    result: "minecart",
    pattern: [
      ["iron_ingot", null, "iron_ingot"],
      ["iron_ingot", "iron_ingot", "iron_ingot"],
    ],
  },

  // Misc items & combat
  {
    result: "compass",
    pattern: [
      [null, "iron_ingot", null],
      ["iron_ingot", "redstone", "iron_ingot"],
      [null, "iron_ingot", null],
    ],
  },
  {
    result: "clock",
    pattern: [
      [null, "gold_ingot", null],
      ["gold_ingot", "redstone", "gold_ingot"],
      [null, "gold_ingot", null],
    ],
  },
  {
    result: "bucket",
    pattern: [
      ["iron_ingot", null, "iron_ingot"],
      [null, "iron_ingot", null],
    ],
  },
  {
    result: "bowl",
    pattern: [
      ["oak_plank", null, "oak_plank"],
      [null, "oak_plank", null],
    ],
  },
  {
    result: "shield",
    pattern: [
      ["oak_plank", "iron_ingot", "oak_plank"],
      ["oak_plank", "oak_plank", "oak_plank"],
      [null, "oak_plank", null],
    ],
  },
  {
    result: "bow",
    mirror: true,
    pattern: [
      [null, "stick", "string"],
      ["stick", null, "string"],
      [null, "stick", "string"],
    ],
  },
  {
    result: "arrow",
    pattern: [["flint"], ["stick"], ["feather"]],
  },
  {
    result: "fishing_rod",
    mirror: true,
    pattern: [
      [null, null, "stick"],
      [null, "stick", "string"],
      ["stick", null, "string"],
    ],
  },
];

const SHAPELESS_RECIPES = [
  { result: "oak_plank", ingredients: { oak_wood: 1 } },
  { result: "flint_and_steel", ingredients: { flint: 1, iron_ingot: 1 } },
  { result: "minecart_chest", ingredients: { minecart: 1, chest: 1 } },
  { result: "minecart_furnace", ingredients: { minecart: 1, furnace: 1 } },
  { result: "iron_nugget", ingredients: { iron_ingot: 1 } },
  { result: "gold_nugget", ingredients: { gold_ingot: 1 } },
  { result: "wooden_button", ingredients: { oak_plank: 1 } },
  { result: "stone_button", ingredients: { cobblestone: 1 } },
];

// =============================================================================
// 3. Recipe Matching Helpers
// =============================================================================
function trimGrid(grid) {
  let minRow = 3;
  let maxRow = -1;
  let minCol = 3;
  let maxCol = -1;

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (grid[r * 3 + c] !== "air") {
        if (r < minRow) minRow = r;
        if (r > maxRow) maxRow = r;
        if (c < minCol) minCol = c;
        if (c > maxCol) maxCol = c;
      }
    }
  }

  if (maxRow === -1) return [];

  const trimmed = [];
  for (let r = minRow; r <= maxRow; r++) {
    const row = [];
    for (let c = minCol; c <= maxCol; c++) {
      const id = grid[r * 3 + c];
      row.push(id === "air" ? null : id);
    }
    trimmed.push(row);
  }
  return trimmed;
}

function mirrorPattern(pattern) {
  return pattern.map((row) => [...row].reverse());
}

function patternsEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let r = 0; r < a.length; r++) {
    if (a[r].length !== b[r].length) return false;
    for (let c = 0; c < a[r].length; c++) {
      if (a[r][c] !== b[r][c]) return false;
    }
  }
  return true;
}

function getIngredientCounts(grid) {
  const counts = {};
  for (const id of grid) {
    if (id !== "air") {
      counts[id] = (counts[id] || 0) + 1;
    }
  }
  return counts;
}

function countsEqual(a, b) {
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((key) => a[key] === b[key]);
}

function findMatchingRecipe(grid) {
  const trimmed = trimGrid(grid);
  if (trimmed.length === 0) return "air";

  const counts = getIngredientCounts(grid);
  for (const recipe of SHAPELESS_RECIPES) {
    if (countsEqual(counts, recipe.ingredients)) {
      return recipe.result;
    }
  }

  for (const recipe of SHAPED_RECIPES) {
    if (patternsEqual(trimmed, recipe.pattern)) {
      return recipe.result;
    }
    if (recipe.mirror && patternsEqual(trimmed, mirrorPattern(recipe.pattern))) {
      return recipe.result;
    }
  }

  return "air";
}

// =============================================================================
// 4. DOM References & State
// =============================================================================
const main = document.querySelector(".main_container");
const resultEl = document.querySelector(".result-img");
const resetBtn = document.querySelector(".reset-btn");
const craftCells = Array.from(document.querySelectorAll(".craft-cell-img"));
const inventoryCells = [
  ...Array.from({ length: 27 }, (_, i) =>
    document.querySelector(`.inventory-${i + 1}`)
  ),
  ...Array.from({ length: 9 }, (_, i) =>
    document.querySelector(`.tool${i + 1}`)
  ),
].filter(Boolean);
const dropBoxes = Array.from({ length: 10 }, (_, i) =>
  document.querySelector(`.box${i + 1}`)
).filter(Boolean);

let inventory = [];
let craftGrid = [];
let resultItem = "air";
let heldItem = null;

function createInitialInventory() {
  return Array.from(
    { length: inventoryCells.length },
    (_, i) => INITIAL_INVENTORY[i] || "air"
  );
}

function ensureItemInInventory(itemId) {
  if (!itemId || itemId === "air" || inventory.includes(itemId)) return;
  const emptyIndex = inventory.indexOf("air");
  if (emptyIndex !== -1) {
    inventory[emptyIndex] = itemId;
  }
}

function resetGame() {
  inventory = createInitialInventory();
  craftGrid = Array(craftCells.length).fill("air");
  resultItem = "air";
  heldItem = null;
  render();
}

function render() {
  inventoryCells.forEach((cell, i) => {
    cell.src = ITEMS[inventory[i]];
    if (inventory[i] !== "air") {
      cell.style.display = "block";
    }
  });

  craftCells.forEach((cell, i) => {
    cell.src = ITEMS[craftGrid[i]];
    if (craftGrid[i] !== "air") {
      cell.style.display = "block";
    }
  });

  resultEl.src = ITEMS[resultItem];
  resultEl.style.display = resultItem === "air" ? "none" : "block";

  main.style.cursor = heldItem
    ? `url("${ITEMS[heldItem]}"), pointer`
    : "default";
}

// =============================================================================
// 5. Event Listeners
// =============================================================================
inventoryCells.forEach((cell, i) => {
  cell.addEventListener("click", () => {
    const slotItem = inventory[i];

    if (heldItem !== null && slotItem === "air") {
      inventory[i] = heldItem;
      heldItem = null;
    } else if (heldItem !== null && slotItem !== "air") {
      if (heldItem === slotItem) {
        heldItem = null;
      } else {
        inventory[i] = heldItem;
        heldItem = slotItem;
      }
    } else if (slotItem !== "air") {
      heldItem = slotItem;
      inventory[i] = "air";
    }

    render();
  });
});

craftCells.forEach((cell, i) => {
  cell.addEventListener("click", () => {
    craftGrid[i] = heldItem !== null ? heldItem : "air";
    resultItem = findMatchingRecipe(craftGrid);

    if (resultItem !== "air") {
      ensureItemInInventory(heldItem);
    }

    render();
  });
});

resultEl.addEventListener("click", () => {
  if (resultItem === "air") return;

  ensureItemInInventory(heldItem);
  heldItem = resultItem;
  craftGrid.fill("air");
  resultItem = "air";
  render();
});

dropBoxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (heldItem === null) return;
    ensureItemInInventory(heldItem);
    heldItem = null;
    render();
  });
});

resetBtn?.addEventListener("click", resetGame);

// Initialize
resetGame();
