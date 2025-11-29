import { Item, Recipe, ItemCategory, EquipmentSlot } from "./types";
import { Hammer, Scissors, Axe, Shield, FlaskConical, Utensils, Wheat, Gem, Target, Wine } from 'lucide-react';
import React from "react";

export const TIER_MULTIPLIER = 100;
export const QUALITY_MULTIPLIER = 100;
export const SKILL_MULTIPLIER = 100; 

export const MARKET_FEE_PERCENT = 0.05;
export const MIN_MARKET_FEE = 1;

export const THREAT_ROAR = 50;
export const THREAT_COMMANDING_STRIKE_MOD = 4.34;

// Progression Logic
export const XP_PER_LEVEL_BASE = 1000;
export const XP_SCALING_FACTOR = 1.1; // 10% increase per level

export const SKILL_DEFINITIONS: { name: string; icon: React.FC<any> }[] = [
    { name: 'Blacksmithing', icon: Hammer },
    { name: 'Leatherworking', icon: Shield },
    { name: 'Tailoring', icon: Scissors },
    { name: 'Carpentry', icon: Axe },
    { name: 'Fletching', icon: Target },
    { name: 'Alchemy', icon: FlaskConical },
    { name: 'Cooking', icon: Utensils },
    { name: 'Baking', icon: Wheat },
    { name: 'Distilling', icon: Wine },
    { name: 'Jewelcrafting', icon: Gem },
];


// --- MASTER DATABASE (REVISED) ---

export const MOCK_ITEMS: Item[] = [
  // ==========================================
  // RAW RESOURCES (GATHERING)
  // ==========================================
  // Wood
  { id: 'sapwood_log', name: 'Sapwood Log', tier: 1, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'heartwood_log', name: 'Heartwood Log', tier: 2, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'hardwood_log', name: 'Hardwood Log', tier: 3, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'ironwood_log', name: 'Ironwood Log', tier: 4, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'ancient_wood_log', name: 'Ancient Wood Log', tier: 5, stackSize: 100, category: ItemCategory.RESOURCE }, // T5 Rare
  
  // Stone & Ore
  { id: 'gneiss', name: 'Gneiss', tier: 1, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'granite', name: 'Granite', tier: 2, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'limestone', name: 'Limestone', tier: 1, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'impure_iron_ore', name: 'Impure Iron Ore', tier: 1, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'iron_ore', name: 'Iron Ore', tier: 2, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'pure_iron_ore', name: 'Pure Iron Ore', tier: 3, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'meteorite_ore', name: 'Meteorite Ore', tier: 4, stackSize: 20, category: ItemCategory.RESOURCE }, // T4 Rare
  { id: 'copper_ore', name: 'Copper Ore', tier: 1, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'tin_ore', name: 'Tin Ore', tier: 1, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'silver_ore', name: 'Silver Ore', tier: 2, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'gold_ore', name: 'Gold Ore', tier: 3, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'obsidian', name: 'Obsidian', tier: 3, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'coal', name: 'Coal', tier: 1, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'sulfur', name: 'Sulfur', tier: 2, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'clay', name: 'Clay', tier: 1, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'sand', name: 'Sand', tier: 1, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'flint', name: 'Flint', tier: 1, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'salt_rock', name: 'Rock Salt', tier: 1, stackSize: 100, category: ItemCategory.RESOURCE },

  // Flora & Fauna
  { id: 'flax', name: 'Flax', tier: 1, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'cotton', name: 'Cotton', tier: 2, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'hemp', name: 'Hemp', tier: 2, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'rawhide', name: 'Rawhide', tier: 1, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'boar_hide', name: 'Boar Hide', tier: 2, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'bear_hide', name: 'Bear Hide', tier: 3, stackSize: 20, category: ItemCategory.RESOURCE },
  { id: 'wolf_hide', name: 'Wolf Hide', tier: 2, stackSize: 20, category: ItemCategory.RESOURCE },
  { id: 'wyrm_hide', name: 'Wyrm Hide', tier: 4, stackSize: 10, category: ItemCategory.RESOURCE }, // T4 Rare
  { id: 'animal_fat', name: 'Animal Fat', tier: 1, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'bone', name: 'Bone', tier: 1, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'beeswax', name: 'Beeswax', tier: 1, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'intestines', name: 'Intestines', tier: 1, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'tallow', name: 'Tallow', tier: 1, stackSize: 50, category: ItemCategory.COMPONENT },

  // Herbs & Magic
  { id: 'red_mushroom', name: 'Red Mushroom', tier: 1, stackSize: 50, category: ItemCategory.MAGIC },
  { id: 'brown_mushroom', name: 'Brown Mushroom', tier: 1, stackSize: 50, category: ItemCategory.MAGIC },
  { id: 'mandrake', name: 'Mandrake', tier: 2, stackSize: 50, category: ItemCategory.MAGIC },
  { id: 'nightshade', name: 'Nightshade', tier: 2, stackSize: 50, category: ItemCategory.MAGIC },
  { id: 'gillweed', name: 'Gillweed', tier: 1, stackSize: 50, category: ItemCategory.MAGIC },
  { id: 'sage', name: 'Sage', tier: 1, stackSize: 50, category: ItemCategory.MAGIC },
  { id: 'bone_meal', name: 'Bone Meal', tier: 1, stackSize: 100, category: ItemCategory.MAGIC },
  { id: 'spirit_essence', name: 'Spirit Essence', tier: 3, stackSize: 50, category: ItemCategory.MAGIC },
  { id: 'ectoplasm', name: 'Ectoplasm', tier: 3, stackSize: 50, category: ItemCategory.MAGIC },
  { id: 'holy_water', name: 'Holy Water', tier: 3, stackSize: 20, category: ItemCategory.MAGIC },

  // Food Raw & Farming
  { id: 'red_meat', name: 'Raw Red Meat', tier: 1, stackSize: 20, category: ItemCategory.CONSUMABLE },
  { id: 'pork', name: 'Raw Pork', tier: 2, stackSize: 20, category: ItemCategory.CONSUMABLE },
  { id: 'chicken', name: 'Raw Chicken', tier: 1, stackSize: 20, category: ItemCategory.CONSUMABLE },
  { id: 'wheat', name: 'Wheat', tier: 1, stackSize: 100, category: ItemCategory.CONSUMABLE },
  { id: 'barley', name: 'Barley', tier: 1, stackSize: 100, category: ItemCategory.CONSUMABLE },
  { id: 'berries', name: 'Red Berries', tier: 1, stackSize: 50, category: ItemCategory.CONSUMABLE },
  { id: 'blueberries', name: 'Blueberries', tier: 1, stackSize: 50, category: ItemCategory.CONSUMABLE },
  { id: 'grapes', name: 'Grapes', tier: 2, stackSize: 50, category: ItemCategory.CONSUMABLE },
  { id: 'onion', name: 'Onion', tier: 1, stackSize: 50, category: ItemCategory.CONSUMABLE },
  { id: 'carrot', name: 'Carrot', tier: 1, stackSize: 50, category: ItemCategory.CONSUMABLE },
  { id: 'garlic', name: 'Garlic', tier: 1, stackSize: 50, category: ItemCategory.CONSUMABLE },
  { id: 'honey', name: 'Honey', tier: 2, stackSize: 20, category: ItemCategory.CONSUMABLE },
  { id: 'water', name: 'Water', tier: 1, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'milk', name: 'Milk', tier: 1, stackSize: 20, category: ItemCategory.CONSUMABLE },
  { id: 'egg', name: 'Egg', tier: 1, stackSize: 50, category: ItemCategory.CONSUMABLE },
  { id: 'flax_seeds', name: 'Flax Seeds', tier: 1, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'carrot_seeds', name: 'Carrot Seeds', tier: 1, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'wheat_seeds', name: 'Wheat Seeds', tier: 1, stackSize: 100, category: ItemCategory.RESOURCE },
  { id: 'rotten_meat', name: 'Rotten Meat', tier: 1, stackSize: 50, category: ItemCategory.RESOURCE },
  { id: 'compost', name: 'Compost', tier: 1, stackSize: 50, category: ItemCategory.RESOURCE },

  // ==========================================
  // PROCESSED MATERIALS (INTERMEDIATE)
  // ==========================================
  // Blacksmithing / Smelting
  { id: 'iron_ingot', name: 'Iron Ingot', tier: 1, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'wrought_iron_ingot', name: 'Wrought Iron Ingot', tier: 2, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'steel_ingot', name: 'Steel Ingot', tier: 3, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'star_metal_ingot', name: 'Star Metal Ingot', tier: 4, stackSize: 20, category: ItemCategory.COMPONENT }, // T4 Processed
  { id: 'bronze_ingot', name: 'Bronze Ingot', tier: 1, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'silver_ingot', name: 'Silver Ingot', tier: 2, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'gold_ingot', name: 'Gold Ingot', tier: 3, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'flux', name: 'Limestone Flux', tier: 2, stackSize: 50, category: ItemCategory.COMPONENT },
  
  // Metal Parts
  { id: 'iron_nails', name: 'Iron Nails', tier: 1, stackSize: 100, category: ItemCategory.COMPONENT },
  { id: 'iron_rivets', name: 'Iron Rivets', tier: 1, stackSize: 100, category: ItemCategory.COMPONENT },
  { id: 'iron_buckle', name: 'Iron Buckle', tier: 1, stackSize: 50, category: ItemCategory.COMPONENT },
  { id: 'iron_hinge', name: 'Iron Hinge', tier: 1, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'iron_plate', name: 'Iron Plate', tier: 1, stackSize: 10, category: ItemCategory.COMPONENT },
  { id: 'steel_buckle', name: 'Steel Buckle', tier: 3, stackSize: 50, category: ItemCategory.COMPONENT },
  { id: 'chainmail_sheet', name: 'Chainmail Sheet', tier: 2, stackSize: 10, category: ItemCategory.COMPONENT },
  { id: 'metal_wire', name: 'Metal Wire', tier: 2, stackSize: 50, category: ItemCategory.COMPONENT },
  { id: 'weapon_pommel', name: 'Weapon Pommel', tier: 1, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'iron_band', name: 'Iron Banding', tier: 1, stackSize: 20, category: ItemCategory.COMPONENT },
  
  // Carpentry
  { id: 'sapwood_plank', name: 'Sapwood Plank', tier: 1, stackSize: 50, category: ItemCategory.COMPONENT },
  { id: 'heartwood_plank', name: 'Heartwood Plank', tier: 2, stackSize: 50, category: ItemCategory.COMPONENT },
  { id: 'hardwood_plank', name: 'Hardwood Plank', tier: 3, stackSize: 50, category: ItemCategory.COMPONENT },
  { id: 'ironwood_plank', name: 'Ironwood Plank', tier: 4, stackSize: 50, category: ItemCategory.COMPONENT },
  { id: 'elder_wood_plank', name: 'Elder Wood Plank', tier: 5, stackSize: 50, category: ItemCategory.COMPONENT },
  { id: 'wooden_peg', name: 'Wooden Peg', tier: 1, stackSize: 100, category: ItemCategory.COMPONENT },
  { id: 'wood_beam', name: 'Wooden Beam', tier: 1, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'heartwood_beam', name: 'Heartwood Beam', tier: 2, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'charcoal', name: 'Charcoal', tier: 1, stackSize: 50, category: ItemCategory.COMPONENT },
  { id: 'wood_handle', name: 'Wooden Handle', tier: 1, stackSize: 20, category: ItemCategory.COMPONENT },

  // Leatherworking
  { id: 'rough_leather', name: 'Rough Leather', tier: 1, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'cured_leather', name: 'Cured Leather', tier: 2, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'tanned_leather', name: 'Tanned Leather', tier: 3, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'wyrm_leather', name: 'Wyrm Leather', tier: 4, stackSize: 10, category: ItemCategory.COMPONENT }, // T4 Processed
  { id: 'leather_strips', name: 'Leather Strips', tier: 1, stackSize: 50, category: ItemCategory.COMPONENT },
  { id: 'leather_cord', name: 'Leather Cord', tier: 1, stackSize: 50, category: ItemCategory.COMPONENT },
  { id: 'leather_padding', name: 'Leather Padding', tier: 1, stackSize: 20, category: ItemCategory.COMPONENT },

  // Tailoring
  { id: 'coarse_thread', name: 'Coarse Thread', tier: 1, stackSize: 100, category: ItemCategory.COMPONENT },
  { id: 'linen_thread', name: 'Linen Thread', tier: 2, stackSize: 100, category: ItemCategory.COMPONENT },
  { id: 'silk_thread', name: 'Silk Thread', tier: 3, stackSize: 100, category: ItemCategory.COMPONENT },
  { id: 'coarse_linen', name: 'Coarse Linen', tier: 1, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'fine_linen', name: 'Fine Linen', tier: 2, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'wool_cloth', name: 'Wool Cloth', tier: 2, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'silk_cloth', name: 'Silk Cloth', tier: 3, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'cloth_padding', name: 'Cloth Padding', tier: 1, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'canvas', name: 'Canvas', tier: 2, stackSize: 20, category: ItemCategory.COMPONENT },

  // Construction Materials
  { id: 'clay_brick', name: 'Clay Brick', tier: 1, stackSize: 50, category: ItemCategory.COMPONENT },
  { id: 'stone_block', name: 'Stone Block', tier: 1, stackSize: 50, category: ItemCategory.COMPONENT },
  { id: 'mortar', name: 'Mortar', tier: 1, stackSize: 50, category: ItemCategory.COMPONENT },
  { id: 'glass', name: 'Glass Pane', tier: 2, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'ceramic_tile', name: 'Ceramic Tile', tier: 1, stackSize: 50, category: ItemCategory.COMPONENT },
  { id: 'clay_shingle', name: 'Clay Roof Shingle', tier: 1, stackSize: 50, category: ItemCategory.COMPONENT },

  // ==========================================
  // BUILDING PIECES (CONSTRUCTION)
  // ==========================================
  // Wood Tier
  { id: 'wood_foundation', name: 'Wooden Foundation', tier: 1, stackSize: 10, category: ItemCategory.FURNITURE },
  { id: 'wood_wall', name: 'Wooden Wall', tier: 1, stackSize: 10, category: ItemCategory.FURNITURE },
  { id: 'wood_floor', name: 'Wooden Floor', tier: 1, stackSize: 10, category: ItemCategory.FURNITURE },
  { id: 'wood_stairs', name: 'Wooden Stairs', tier: 1, stackSize: 5, category: ItemCategory.FURNITURE },
  { id: 'wood_door', name: 'Wooden Door', tier: 1, stackSize: 1, category: ItemCategory.FURNITURE },
  { id: 'wood_beam_support', name: 'Wooden Support Beam', tier: 1, stackSize: 10, category: ItemCategory.FURNITURE },
  { id: 'wood_window', name: 'Wooden Window', tier: 1, stackSize: 10, category: ItemCategory.FURNITURE },
  { id: 'thatch_roof', name: 'Thatch Roof', tier: 1, stackSize: 10, category: ItemCategory.FURNITURE },
  { id: 'wood_shutter', name: 'Wooden Window Shutter', tier: 1, stackSize: 10, category: ItemCategory.FURNITURE },
  
  // Stone Tier
  { id: 'stone_foundation', name: 'Stone Foundation', tier: 2, stackSize: 10, category: ItemCategory.FURNITURE },
  { id: 'stone_wall', name: 'Stone Wall', tier: 2, stackSize: 10, category: ItemCategory.FURNITURE },
  { id: 'stone_floor', name: 'Stone Floor', tier: 2, stackSize: 10, category: ItemCategory.FURNITURE },
  { id: 'stone_arch', name: 'Stone Arch', tier: 2, stackSize: 5, category: ItemCategory.FURNITURE },
  { id: 'stone_doorway', name: 'Stone Doorway', tier: 2, stackSize: 5, category: ItemCategory.FURNITURE },
  { id: 'shingle_roof', name: 'Shingle Roof', tier: 2, stackSize: 10, category: ItemCategory.FURNITURE },
  { id: 'stone_pillar', name: 'Stone Pillar', tier: 2, stackSize: 10, category: ItemCategory.FURNITURE },
  { id: 'stone_fireplace', name: 'Stone Fireplace', tier: 2, stackSize: 1, category: ItemCategory.FURNITURE },

  // ==========================================
  // EQUIPMENT: WEAPONS (BLACKSMITHING/FLETCHING)
  // ==========================================
  // Tier 1 (Iron)
  { id: 'iron_dagger', name: 'Iron Dagger', tier: 1, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.MAIN_HAND, stats: { "Damage": 10, "Speed": 1.2 } },
  { id: 'iron_sword', name: 'Iron Arming Sword', tier: 1, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.MAIN_HAND, stats: { "Damage": 15, "Block": 2 } },
  { id: 'iron_mace', name: 'Iron Mace', tier: 1, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.MAIN_HAND, stats: { "Damage": 18, "ArmorPen": 5 } },
  { id: 'iron_axe', name: 'Iron Battleaxe', tier: 1, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.MAIN_HAND, stats: { "Damage": 16, "Bleed": 3 } },
  { id: 'iron_spear', name: 'Iron Spear', tier: 1, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.MAIN_HAND, stats: { "Damage": 14, "Reach": 2 } },
  { id: 'wood_shield', name: 'Wooden Round Shield', tier: 1, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.OFF_HAND, stats: { "Block": 10, "Armor": 5 } },
  { id: 'shortbow', name: 'Simple Shortbow', tier: 1, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.MAIN_HAND, stats: { "Damage": 12, "Range": 20 } },
  { id: 'flint_arrow', name: 'Flint Arrow', tier: 1, stackSize: 100, category: ItemCategory.WEAPON },

  // Tier 2 (Wrought Iron / Steel / Heartwood)
  { id: 'wrought_sword', name: 'Wrought Iron Sword', tier: 2, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.MAIN_HAND, stats: { "Damage": 22, "Block": 3 } },
  { id: 'wrought_warhammer', name: 'Wrought Iron Warhammer', tier: 2, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.MAIN_HAND, stats: { "Damage": 30, "ArmorPen": 10 } },
  { id: 'longbow', name: 'Longbow', tier: 2, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.MAIN_HAND, stats: { "Damage": 20, "Range": 30 } },
  { id: 'iron_arrow', name: 'Iron Arrow', tier: 2, stackSize: 100, category: ItemCategory.WEAPON },
  { id: 'heater_shield', name: 'Heater Shield', tier: 2, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.OFF_HAND, stats: { "Block": 15, "Armor": 10 } },

  // Tier 3 (Steel)
  { id: 'steel_greatsword', name: 'Steel Greatsword', tier: 3, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.MAIN_HAND, stats: { "Damage": 45, "Cleave": 2 } },
  { id: 'steel_dagger', name: 'Steel Rondel', tier: 3, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.MAIN_HAND, stats: { "Damage": 25, "Speed": 1.4 } },
  { id: 'composite_bow', name: 'Composite Bow', tier: 3, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.MAIN_HAND, stats: { "Damage": 35, "Range": 25 } },
  { id: 'broadhead_arrow', name: 'Broadhead Arrow', tier: 3, stackSize: 100, category: ItemCategory.WEAPON },

  // Tier 4 (Star Metal / Wyrm / Ancient)
  { id: 'star_metal_sword', name: 'Star Metal Greatsword', tier: 4, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.MAIN_HAND, stats: { "Damage": 60, "Cleave": 3 } },
  { id: 'star_metal_axe', name: 'Star Metal Waraxe', tier: 4, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.MAIN_HAND, stats: { "Damage": 55, "Bleed": 8 } },
  { id: 'ancient_bow', name: 'Bow of the Ancients', tier: 4, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.MAIN_HAND, stats: { "Damage": 50, "Range": 35 } },
  { id: 'wyrm_shield', name: 'Wyrmscale Shield', tier: 4, stackSize: 1, category: ItemCategory.WEAPON, equipmentSlot: EquipmentSlot.OFF_HAND, stats: { "Block": 25, "Armor": 20, "FireResist": 10 } },

  // ==========================================
  // EQUIPMENT: ARMOR
  // ==========================================
  // CLOTH T1 (Tailoring) - Peasant Set
  { id: 'cloth_hood', name: 'Peasant Hood', tier: 1, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.HEAD, stats: { "Armor": 2, "Spirit": 2 } },
  { id: 'cloth_shirt', name: 'Peasant Shirt', tier: 1, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.CHEST, stats: { "Armor": 4, "Spirit": 5 } },
  { id: 'cloth_gloves', name: 'Peasant Gloves', tier: 1, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.HANDS, stats: { "Armor": 1, "Spirit": 1 } },
  { id: 'cloth_pants', name: 'Peasant Pants', tier: 1, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.LEGS, stats: { "Armor": 3, "Spirit": 3 } },
  { id: 'cloth_shoes', name: 'Peasant Shoes', tier: 1, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.FEET, stats: { "Armor": 1, "Spirit": 1 } },

  // CLOTH T2 (Tailoring) - Gambeson Set
  { id: 'gambeson_cap', name: 'Padded Cap', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.HEAD, stats: { "Armor": 5, "Health": 10 } },
  { id: 'padded_vest', name: 'Gambeson Vest', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.CHEST, stats: { "Armor": 12, "Health": 25 } },
  { id: 'padded_gloves', name: 'Padded Gloves', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.HANDS, stats: { "Armor": 3, "Health": 5 } },
  { id: 'padded_legs', name: 'Padded Chausses', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.LEGS, stats: { "Armor": 8, "Health": 15 } },
  { id: 'padded_boots', name: 'Padded Boots', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.FEET, stats: { "Armor": 3, "Health": 5 } },

  // LEATHER T1 (Leatherworking) - Rough Leather
  { id: 'leather_cap', name: 'Rough Leather Cap', tier: 1, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.HEAD, stats: { "Armor": 4, "Stamina": 5 } },
  { id: 'leather_tunic', name: 'Rough Leather Tunic', tier: 1, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.CHEST, stats: { "Armor": 8, "Stamina": 10 } },
  { id: 'leather_gloves', name: 'Rough Leather Gloves', tier: 1, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.HANDS, stats: { "Armor": 2, "Stamina": 2 } },
  { id: 'leather_trousers', name: 'Rough Leather Trousers', tier: 1, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.LEGS, stats: { "Armor": 5, "Stamina": 8 } },
  { id: 'leather_boots', name: 'Rough Leather Boots', tier: 1, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.FEET, stats: { "Armor": 2, "Stamina": 3 } },

  // LEATHER T2 (Leatherworking) - Cured/Ranger
  { id: 'ranger_hood', name: 'Ranger Hood', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.HEAD, stats: { "Armor": 8, "Stamina": 10 } },
  { id: 'cured_tunic', name: 'Cured Leather Tunic', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.CHEST, stats: { "Armor": 18, "Stamina": 20 } },
  { id: 'cured_gloves', name: 'Cured Leather Gloves', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.HANDS, stats: { "Armor": 5, "Stamina": 5 } },
  { id: 'cured_pants', name: 'Cured Leather Pants', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.LEGS, stats: { "Armor": 12, "Stamina": 15 } },
  { id: 'cured_boots', name: 'Cured Leather Boots', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.FEET, stats: { "Armor": 5, "Stamina": 8 } },

  // LEATHER T4 (Leatherworking) - Wyrmhunter
  { id: 'wyrm_helm', name: 'Wyrmhunter Helm', tier: 4, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.HEAD, stats: { "Armor": 25, "Stamina": 15, "FireResist": 5 } },
  { id: 'wyrm_chest', name: 'Wyrmhunter Chestpiece', tier: 4, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.CHEST, stats: { "Armor": 55, "Stamina": 30, "FireResist": 10 } },
  { id: 'wyrm_boots', name: 'Wyrmhunter Boots', tier: 4, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.FEET, stats: { "Armor": 18, "Stamina": 10, "FireResist": 5 } },

  // PLATE/CHAIN T1 (Blacksmithing) - Iron
  { id: 'iron_cap', name: 'Iron Skullcap', tier: 1, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.HEAD, stats: { "Armor": 10, "Health": 5 } },
  { id: 'iron_chest', name: 'Iron Cuirass', tier: 1, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.CHEST, stats: { "Armor": 25, "Health": 15 } },
  { id: 'iron_gauntlets', name: 'Iron Gauntlets', tier: 1, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.HANDS, stats: { "Armor": 8, "Health": 5 } },
  { id: 'iron_greaves', name: 'Iron Greaves', tier: 1, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.LEGS, stats: { "Armor": 18, "Health": 10 } },
  { id: 'iron_sabatons', name: 'Iron Sabatons', tier: 1, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.FEET, stats: { "Armor": 8, "Health": 5 } },

  // PLATE/CHAIN T2 (Blacksmithing) - Chainmail
  { id: 'chain_coif', name: 'Chainmail Coif', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.HEAD, stats: { "Armor": 15, "SlashResist": 5 } },
  { id: 'chain_hauberk', name: 'Chainmail Hauberk', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.CHEST, stats: { "Armor": 35, "SlashResist": 10 } },
  { id: 'chain_mittens', name: 'Chainmail Mittens', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.HANDS, stats: { "Armor": 10, "SlashResist": 2 } },
  { id: 'chain_chausses', name: 'Chainmail Chausses', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.LEGS, stats: { "Armor": 25, "SlashResist": 8 } },
  { id: 'chain_boots', name: 'Chainmail Boots', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.FEET, stats: { "Armor": 10, "SlashResist": 3 } },

  // PLATE/CHAIN T3 (Blacksmithing) - Steel
  { id: 'steel_helm', name: 'Steel Greathelm', tier: 3, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.HEAD, stats: { "Armor": 22, "Health": 20 } },
  { id: 'steel_breastplate', name: 'Steel Breastplate', tier: 3, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.CHEST, stats: { "Armor": 50, "Health": 40 } },
  { id: 'steel_gauntlets', name: 'Steel Gauntlets', tier: 3, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.HANDS, stats: { "Armor": 15, "Health": 10 } },
  { id: 'steel_greaves', name: 'Steel Greaves', tier: 3, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.LEGS, stats: { "Armor": 35, "Health": 25 } },
  { id: 'steel_sabatons', name: 'Steel Sabatons', tier: 3, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.FEET, stats: { "Armor": 15, "Health": 10 } },

  // Tools
  { id: 'stone_axe', name: 'Stone Axe', tier: 0, stackSize: 1, category: ItemCategory.TOOL },
  { id: 'stone_pickaxe', name: 'Stone Pickaxe', tier: 0, stackSize: 1, category: ItemCategory.TOOL },
  { id: 'iron_pickaxe', name: 'Iron Pickaxe', tier: 1, stackSize: 1, category: ItemCategory.TOOL },
  { id: 'iron_chopper', name: 'Iron Chopping Axe', tier: 1, stackSize: 1, category: ItemCategory.TOOL },
  { id: 'skinning_knife', name: 'Skinning Knife', tier: 1, stackSize: 1, category: ItemCategory.TOOL },
  { id: 'construction_hammer', name: 'Construction Hammer', tier: 1, stackSize: 1, category: ItemCategory.TOOL },
  
  // Furniture & Decor (Carpentry/Masonry/Blacksmithing)
  { id: 'simple_chest', name: 'Simple Chest', tier: 1, stackSize: 1, category: ItemCategory.FURNITURE },
  { id: 'reinforced_chest', name: 'Reinforced Chest', tier: 2, stackSize: 1, category: ItemCategory.FURNITURE },
  { id: 'wooden_chair', name: 'Wooden Chair', tier: 1, stackSize: 1, category: ItemCategory.FURNITURE },
  { id: 'wooden_table', name: 'Wooden Table', tier: 1, stackSize: 1, category: ItemCategory.FURNITURE },
  { id: 'bed_roll', name: 'Bed Roll', tier: 1, stackSize: 1, category: ItemCategory.FURNITURE },
  { id: 'standing_torch', name: 'Standing Torch', tier: 1, stackSize: 10, category: ItemCategory.FURNITURE },
  { id: 'bookshelf', name: 'Wooden Bookshelf', tier: 2, stackSize: 1, category: ItemCategory.FURNITURE },
  { id: 'barrel', name: 'Wooden Barrel', tier: 1, stackSize: 5, category: ItemCategory.FURNITURE },
  { id: 'large_crate', name: 'Large Storage Crate', tier: 2, stackSize: 1, category: ItemCategory.FURNITURE },
  { id: 'bear_rug', name: 'Bear Skin Rug', tier: 3, stackSize: 1, category: ItemCategory.FURNITURE },
  { id: 'ceramic_bowl', name: 'Ceramic Bowl', tier: 1, stackSize: 20, category: ItemCategory.FURNITURE },
  { id: 'tallow_candle', name: 'Tallow Candle', tier: 1, stackSize: 50, category: ItemCategory.FURNITURE },
  { id: 'iron_lantern', name: 'Iron Lantern', tier: 2, stackSize: 10, category: ItemCategory.FURNITURE },
  { id: 'iron_chandelier', name: 'Iron Chandelier', tier: 2, stackSize: 1, category: ItemCategory.FURNITURE },
  { id: 'iron_brazier', name: 'Iron Brazier', tier: 2, stackSize: 1, category: ItemCategory.FURNITURE },

  // Food & Potions (Cooking/Baking/Alchemy/Distilling)
  { id: 'salt', name: 'Salt', tier: 1, stackSize: 100, category: ItemCategory.CONSUMABLE },
  { id: 'yeast', name: 'Yeast', tier: 2, stackSize: 50, category: ItemCategory.CONSUMABLE },
  { id: 'vinegar', name: 'Vinegar', tier: 1, stackSize: 20, category: ItemCategory.CONSUMABLE },
  { id: 'oil', name: 'Cooking Oil', tier: 1, stackSize: 20, category: ItemCategory.CONSUMABLE },
  { id: 'sugar', name: 'Sugar', tier: 1, stackSize: 50, category: ItemCategory.CONSUMABLE },
  { id: 'spices', name: 'Mixed Spices', tier: 2, stackSize: 50, category: ItemCategory.CONSUMABLE },
  
  { id: 'flour', name: 'Flour', tier: 1, stackSize: 50, category: ItemCategory.CONSUMABLE },
  { id: 'dough', name: 'Dough', tier: 1, stackSize: 20, category: ItemCategory.CONSUMABLE },
  { id: 'flatbread', name: 'Flatbread', tier: 1, stackSize: 20, category: ItemCategory.CONSUMABLE },
  { id: 'roasted_meat', name: 'Roasted Meat', tier: 1, stackSize: 20, category: ItemCategory.CONSUMABLE },
  { id: 'sausage', name: 'Pork Sausage', tier: 1, stackSize: 20, category: ItemCategory.CONSUMABLE },
  { id: 'meat_stew', name: 'Hearty Meat Stew', tier: 2, stackSize: 10, category: ItemCategory.CONSUMABLE },
  { id: 'carrot_soup', name: 'Carrot Soup', tier: 1, stackSize: 10, category: ItemCategory.CONSUMABLE },
  { id: 'berry_pie', name: 'Red Berry Pie', tier: 2, stackSize: 10, category: ItemCategory.CONSUMABLE },
  { id: 'berry_jam', name: 'Berry Jam', tier: 1, stackSize: 20, category: ItemCategory.CONSUMABLE },
  { id: 'fruit_tart', name: 'Fruit Tart', tier: 3, stackSize: 10, category: ItemCategory.CONSUMABLE },
  { id: 'venison_roast', name: 'Spiced Venison Roast', tier: 3, stackSize: 5, category: ItemCategory.CONSUMABLE },
  
  { id: 'minor_healing', name: 'Minor Healing Potion', tier: 1, stackSize: 10, category: ItemCategory.CONSUMABLE },
  { id: 'healing_potion', name: 'Healing Potion', tier: 2, stackSize: 10, category: ItemCategory.CONSUMABLE },
  { id: 'potent_healing', name: 'Potent Healing Potion', tier: 3, stackSize: 10, category: ItemCategory.CONSUMABLE },
  { id: 'stamina_tonic', name: 'Stamina Tonic', tier: 1, stackSize: 10, category: ItemCategory.CONSUMABLE },
  { id: 'antidote', name: 'Antidote', tier: 2, stackSize: 10, category: ItemCategory.CONSUMABLE },
  { id: 'poison_coating', name: 'Poison Coating', tier: 2, stackSize: 20, category: ItemCategory.CONSUMABLE },
  { id: 'recall_stone', name: 'Recall Stone', tier: 4, stackSize: 1, category: ItemCategory.MAGIC },
  
  { id: 'ale', name: 'Pale Ale', tier: 1, stackSize: 20, category: ItemCategory.CONSUMABLE },
  { id: 'wine', name: 'Red Wine', tier: 2, stackSize: 20, category: ItemCategory.CONSUMABLE },
  { id: 'mead', name: 'Honey Mead', tier: 2, stackSize: 20, category: ItemCategory.CONSUMABLE },
  
  // Jewelcrafting
  { id: 'rough_amber', name: 'Rough Amber', tier: 1, stackSize: 20, category: ItemCategory.RESOURCE },
  { id: 'cut_amber', name: 'Cut Amber', tier: 1, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'rough_sapphire', name: 'Rough Sapphire', tier: 2, stackSize: 20, category: ItemCategory.RESOURCE },
  { id: 'cut_sapphire', name: 'Cut Sapphire', tier: 2, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'rough_ruby', name: 'Rough Ruby', tier: 3, stackSize: 20, category: ItemCategory.RESOURCE },
  { id: 'cut_ruby', name: 'Cut Ruby', tier: 3, stackSize: 20, category: ItemCategory.COMPONENT },
  { id: 'enchanted_gem', name: 'Enchanted Gem', tier: 4, stackSize: 10, category: ItemCategory.MAGIC },
  
  { id: 'silver_ring', name: 'Silver Ring', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.ACCESSORY1, stats: { "Spirit": 5 } },
  { id: 'gold_ring', name: 'Gold Ring', tier: 3, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.ACCESSORY1, stats: { "Spirit": 8, "Health": 5 } },
  { id: 'sapphire_ring', name: 'Sapphire Signet', tier: 2, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.ACCESSORY2, stats: { "Spirit": 7, "ManaRegen": 1 } },
  { id: 'ruby_ring', name: 'Ruby Ring', tier: 3, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.ACCESSORY2, stats: { "Health": 15, "Strength": 2 } },
  { id: 'gold_amulet', name: 'Gold Amulet', tier: 3, stackSize: 1, category: ItemCategory.ARMOR, equipmentSlot: EquipmentSlot.ACCESSORY1, stats: { "Health": 10, "Stamina": 10 } },
];

export const MOCK_RECIPES: Recipe[] = [
  // ==========================================
  // AGRICULTURE & BASICS
  // ==========================================
  { id: 'ag_compost', outputItemId: 'compost', outputQuantity: 1, ingredients: [{ itemId: 'rotten_meat', quantity: 2 }, { itemId: 'bone_meal', quantity: 1 }], station: 'Compost Bin', skill: 'Alchemy', levelRequired: 1, xp: 10 },
  { id: 'ag_salt', outputItemId: 'salt', outputQuantity: 5, ingredients: [{ itemId: 'salt_rock', quantity: 1 }], station: 'Quern', skill: 'Cooking', levelRequired: 1, xp: 5 },
  { id: 'ag_flour', outputItemId: 'flour', outputQuantity: 5, ingredients: [{ itemId: 'wheat', quantity: 5 }], station: 'Quern', skill: 'Baking', levelRequired: 1, xp: 20 },
  { id: 'ag_oil', outputItemId: 'oil', outputQuantity: 1, ingredients: [{ itemId: 'flax_seeds', quantity: 10 }], station: 'Oil Press', skill: 'Cooking', levelRequired: 5, xp: 40 },
  { id: 'ag_yeast', outputItemId: 'yeast', outputQuantity: 2, ingredients: [{ itemId: 'flour', quantity: 1 }, { itemId: 'water', quantity: 1 }, { itemId: 'sugar', quantity: 1 }], station: 'Fermentation Vat', skill: 'Cooking', levelRequired: 10, xp: 50 },
  
  // ==========================================
  // BLACKSMITHING
  // ==========================================
  { id: 'bs_iron_ingot', outputItemId: 'iron_ingot', outputQuantity: 1, ingredients: [{ itemId: 'impure_iron_ore', quantity: 2 }, { itemId: 'charcoal', quantity: 2 }], station: 'Furnace', skill: 'Blacksmithing', levelRequired: 1, xp: 25 },
  { id: 'bs_nails', outputItemId: 'iron_nails', outputQuantity: 10, ingredients: [{ itemId: 'iron_ingot', quantity: 1 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 1, xp: 15 },
  { id: 'bs_hinge', outputItemId: 'iron_hinge', outputQuantity: 2, ingredients: [{ itemId: 'iron_ingot', quantity: 1 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 3, xp: 20 },
  { id: 'bs_band', outputItemId: 'iron_band', outputQuantity: 4, ingredients: [{ itemId: 'iron_ingot', quantity: 1 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 2, xp: 15 },
  { id: 'bs_wrought', outputItemId: 'wrought_iron_ingot', outputQuantity: 1, ingredients: [{ itemId: 'iron_ingot', quantity: 2 }, { itemId: 'coal', quantity: 2 }], station: 'Furnace', skill: 'Blacksmithing', levelRequired: 10, xp: 80 },
  { id: 'bs_chain_sheet', outputItemId: 'chainmail_sheet', outputQuantity: 1, ingredients: [{ itemId: 'wrought_iron_ingot', quantity: 1 }, { itemId: 'iron_rivets', quantity: 4 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 15, xp: 120 },
  { id: 'bs_flux', outputItemId: 'flux', outputQuantity: 5, ingredients: [{ itemId: 'limestone', quantity: 2 }, { itemId: 'sand', quantity: 1 }], station: 'Mortar & Pestle', skill: 'Alchemy', levelRequired: 10, xp: 30 },
  { id: 'bs_steel', outputItemId: 'steel_ingot', outputQuantity: 1, ingredients: [{ itemId: 'pure_iron_ore', quantity: 2 }, { itemId: 'coal', quantity: 4 }, { itemId: 'flux', quantity: 1 }], station: 'Blast Furnace', skill: 'Blacksmithing', levelRequired: 25, xp: 300 },
  { id: 'bs_star_metal', outputItemId: 'star_metal_ingot', outputQuantity: 1, ingredients: [{ itemId: 'meteorite_ore', quantity: 2 }, { itemId: 'flux', quantity: 2 }, { itemId: 'steel_ingot', quantity: 1 }], station: 'Blast Furnace', skill: 'Blacksmithing', levelRequired: 40, xp: 1500 }, // T4

  // WEAPONS
  { id: 'bs_pickaxe', outputItemId: 'iron_pickaxe', outputQuantity: 1, ingredients: [{ itemId: 'iron_ingot', quantity: 3 }, { itemId: 'wood_handle', quantity: 1 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 3, xp: 150 },
  { id: 'bs_chopper', outputItemId: 'iron_chopper', outputQuantity: 1, ingredients: [{ itemId: 'iron_ingot', quantity: 3 }, { itemId: 'wood_handle', quantity: 1 }, { itemId: 'leather_strips', quantity: 2 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 4, xp: 160 },
  { id: 'bs_dagger', outputItemId: 'iron_dagger', outputQuantity: 1, ingredients: [{ itemId: 'iron_ingot', quantity: 2 }, { itemId: 'leather_strips', quantity: 1 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 4, xp: 120 },
  { id: 'bs_sword', outputItemId: 'iron_sword', outputQuantity: 1, ingredients: [{ itemId: 'iron_ingot', quantity: 4 }, { itemId: 'leather_strips', quantity: 1 }, { itemId: 'weapon_pommel', quantity: 1 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 5, xp: 200 },
  { id: 'bs_mace', outputItemId: 'iron_mace', outputQuantity: 1, ingredients: [{ itemId: 'iron_ingot', quantity: 5 }, { itemId: 'wood_handle', quantity: 1 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 6, xp: 210 },
  { id: 'bs_warhammer', outputItemId: 'wrought_warhammer', outputQuantity: 1, ingredients: [{ itemId: 'wrought_iron_ingot', quantity: 8 }, { itemId: 'hardwood_plank', quantity: 2 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 18, xp: 400 },
  { id: 'bs_steel_sword', outputItemId: 'steel_greatsword', outputQuantity: 1, ingredients: [{ itemId: 'steel_ingot', quantity: 8 }, { itemId: 'cured_leather', quantity: 2 }, { itemId: 'weapon_pommel', quantity: 1 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 30, xp: 1000 },
  { id: 'bs_star_sword', outputItemId: 'star_metal_sword', outputQuantity: 1, ingredients: [{ itemId: 'star_metal_ingot', quantity: 10 }, { itemId: 'wyrm_leather', quantity: 2 }, { itemId: 'gold_ingot', quantity: 2 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 45, xp: 5000 },

  // ARMOR
  { id: 'bs_iron_cap', outputItemId: 'iron_cap', outputQuantity: 1, ingredients: [{ itemId: 'iron_plate', quantity: 2 }, { itemId: 'leather_padding', quantity: 1 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 8, xp: 250 },
  { id: 'bs_iron_chest', outputItemId: 'iron_chest', outputQuantity: 1, ingredients: [{ itemId: 'iron_plate', quantity: 8 }, { itemId: 'leather_strips', quantity: 4 }, { itemId: 'iron_buckle', quantity: 2 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 10, xp: 500 },
  { id: 'bs_iron_legs', outputItemId: 'iron_greaves', outputQuantity: 1, ingredients: [{ itemId: 'iron_plate', quantity: 5 }, { itemId: 'leather_strips', quantity: 3 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 9, xp: 400 },
  { id: 'bs_chain_hauberk', outputItemId: 'chain_hauberk', outputQuantity: 1, ingredients: [{ itemId: 'chainmail_sheet', quantity: 8 }, { itemId: 'leather_strips', quantity: 4 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 20, xp: 600 },
  { id: 'bs_chain_coif', outputItemId: 'chain_coif', outputQuantity: 1, ingredients: [{ itemId: 'chainmail_sheet', quantity: 3 }, { itemId: 'leather_padding', quantity: 1 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 18, xp: 350 },
  
  // DECOR
  { id: 'bs_lantern', outputItemId: 'iron_lantern', outputQuantity: 1, ingredients: [{ itemId: 'iron_ingot', quantity: 2 }, { itemId: 'tallow_candle', quantity: 1 }, { itemId: 'glass', quantity: 4 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 12, xp: 150 },
  { id: 'bs_chandelier', outputItemId: 'iron_chandelier', outputQuantity: 1, ingredients: [{ itemId: 'iron_ingot', quantity: 6 }, { itemId: 'tallow_candle', quantity: 6 }, { itemId: 'metal_wire', quantity: 4 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 18, xp: 300 },
  { id: 'bs_brazier', outputItemId: 'iron_brazier', outputQuantity: 1, ingredients: [{ itemId: 'iron_plate', quantity: 6 }, { itemId: 'coal', quantity: 10 }], station: 'Anvil', skill: 'Blacksmithing', levelRequired: 15, xp: 250 },

  // ==========================================
  // CARPENTRY
  // ==========================================
  { id: 'cp_sap_plank', outputItemId: 'sapwood_plank', outputQuantity: 2, ingredients: [{ itemId: 'sapwood_log', quantity: 1 }], station: 'Chopping Block', skill: 'Carpentry', levelRequired: 1, xp: 10 },
  { id: 'cp_handle', outputItemId: 'wood_handle', outputQuantity: 2, ingredients: [{ itemId: 'sapwood_plank', quantity: 1 }], station: 'Workbench', skill: 'Carpentry', levelRequired: 1, xp: 5 },
  { id: 'cp_peg', outputItemId: 'wooden_peg', outputQuantity: 4, ingredients: [{ itemId: 'sapwood_plank', quantity: 1 }], station: 'Workbench', skill: 'Carpentry', levelRequired: 1, xp: 5 },
  { id: 'cp_beam', outputItemId: 'wood_beam', outputQuantity: 1, ingredients: [{ itemId: 'sapwood_log', quantity: 2 }], station: 'Chopping Block', skill: 'Carpentry', levelRequired: 5, xp: 30 },
  { id: 'cp_heart_plank', outputItemId: 'heartwood_plank', outputQuantity: 2, ingredients: [{ itemId: 'heartwood_log', quantity: 1 }], station: 'Sawmill', skill: 'Carpentry', levelRequired: 15, xp: 40 },
  { id: 'cp_iron_plank', outputItemId: 'ironwood_plank', outputQuantity: 2, ingredients: [{ itemId: 'ironwood_log', quantity: 1 }], station: 'Sawmill', skill: 'Carpentry', levelRequired: 30, xp: 100 },
  { id: 'cp_elder_plank', outputItemId: 'elder_wood_plank', outputQuantity: 2, ingredients: [{ itemId: 'ancient_wood_log', quantity: 1 }], station: 'Sawmill', skill: 'Carpentry', levelRequired: 45, xp: 300 },
  
  // BUILDING
  { id: 'cp_foundation', outputItemId: 'wood_foundation', outputQuantity: 1, ingredients: [{ itemId: 'wood_beam', quantity: 4 }, { itemId: 'sapwood_plank', quantity: 6 }], station: 'Workbench', skill: 'Carpentry', levelRequired: 2, xp: 100 },
  { id: 'cp_wall', outputItemId: 'wood_wall', outputQuantity: 1, ingredients: [{ itemId: 'wood_beam', quantity: 2 }, { itemId: 'sapwood_plank', quantity: 8 }, { itemId: 'wooden_peg', quantity: 4 }], station: 'Workbench', skill: 'Carpentry', levelRequired: 2, xp: 80 },
  { id: 'cp_floor', outputItemId: 'wood_floor', outputQuantity: 1, ingredients: [{ itemId: 'wood_beam', quantity: 2 }, { itemId: 'sapwood_plank', quantity: 10 }], station: 'Workbench', skill: 'Carpentry', levelRequired: 2, xp: 80 },
  { id: 'cp_door', outputItemId: 'wood_door', outputQuantity: 1, ingredients: [{ itemId: 'sapwood_plank', quantity: 6 }, { itemId: 'iron_hinge', quantity: 2 }], station: 'Workbench', skill: 'Carpentry', levelRequired: 5, xp: 120 },
  { id: 'cp_shield', outputItemId: 'wood_shield', outputQuantity: 1, ingredients: [{ itemId: 'sapwood_plank', quantity: 6 }, { itemId: 'iron_nails', quantity: 4 }, { itemId: 'leather_strips', quantity: 2 }], station: 'Workbench', skill: 'Carpentry', levelRequired: 4, xp: 150 },
  { id: 'cp_shutter', outputItemId: 'wood_shutter', outputQuantity: 1, ingredients: [{ itemId: 'sapwood_plank', quantity: 4 }, { itemId: 'iron_hinge', quantity: 2 }], station: 'Workbench', skill: 'Carpentry', levelRequired: 6, xp: 80 },
  
  // FURNITURE
  { id: 'cp_stool', outputItemId: 'wooden_chair', outputQuantity: 1, ingredients: [{ itemId: 'sapwood_plank', quantity: 4 }, { itemId: 'wooden_peg', quantity: 4 }], station: 'Workbench', skill: 'Carpentry', levelRequired: 5, xp: 80 },
  { id: 'cp_chest', outputItemId: 'simple_chest', outputQuantity: 1, ingredients: [{ itemId: 'sapwood_plank', quantity: 8 }, { itemId: 'iron_nails', quantity: 4 }], station: 'Workbench', skill: 'Carpentry', levelRequired: 8, xp: 150 },
  { id: 'cp_bookshelf', outputItemId: 'bookshelf', outputQuantity: 1, ingredients: [{ itemId: 'hardwood_plank', quantity: 12 }, { itemId: 'wooden_peg', quantity: 8 }], station: 'Workbench', skill: 'Carpentry', levelRequired: 15, xp: 200 },
  { id: 'cp_barrel', outputItemId: 'barrel', outputQuantity: 1, ingredients: [{ itemId: 'sapwood_plank', quantity: 6 }, { itemId: 'iron_band', quantity: 2 }], station: 'Workbench', skill: 'Carpentry', levelRequired: 10, xp: 120 },
  
  // MASONRY
  { id: 'ms_stone_pillar', outputItemId: 'stone_pillar', outputQuantity: 1, ingredients: [{ itemId: 'stone_block', quantity: 6 }, { itemId: 'mortar', quantity: 2 }], station: 'Masonry Bench', skill: 'Carpentry', levelRequired: 12, xp: 180 },
  { id: 'ms_fireplace', outputItemId: 'stone_fireplace', outputQuantity: 1, ingredients: [{ itemId: 'stone_block', quantity: 20 }, { itemId: 'clay_brick', quantity: 10 }, { itemId: 'mortar', quantity: 5 }], station: 'Masonry Bench', skill: 'Carpentry', levelRequired: 20, xp: 500 },

  // ==========================================
  // LEATHERWORKING
  // ==========================================
  { id: 'lw_rough', outputItemId: 'rough_leather', outputQuantity: 1, ingredients: [{ itemId: 'rawhide', quantity: 1 }, { itemId: 'animal_fat', quantity: 1 }], station: 'Tanning Rack', skill: 'Leatherworking', levelRequired: 1, xp: 25 },
  { id: 'lw_strips', outputItemId: 'leather_strips', outputQuantity: 4, ingredients: [{ itemId: 'rough_leather', quantity: 1 }], station: 'Workbench', skill: 'Leatherworking', levelRequired: 1, xp: 10 },
  { id: 'lw_padding', outputItemId: 'leather_padding', outputQuantity: 2, ingredients: [{ itemId: 'rough_leather', quantity: 1 }, { itemId: 'coarse_thread', quantity: 1 }], station: 'Workbench', skill: 'Leatherworking', levelRequired: 3, xp: 40 },
  { id: 'lw_tunic', outputItemId: 'leather_tunic', outputQuantity: 1, ingredients: [{ itemId: 'rough_leather', quantity: 4 }, { itemId: 'leather_cord', quantity: 2 }], station: 'Workbench', skill: 'Leatherworking', levelRequired: 5, xp: 180 },
  { id: 'lw_trousers', outputItemId: 'leather_trousers', outputQuantity: 1, ingredients: [{ itemId: 'rough_leather', quantity: 3 }, { itemId: 'leather_cord', quantity: 2 }], station: 'Workbench', skill: 'Leatherworking', levelRequired: 5, xp: 160 },
  { id: 'lw_boots', outputItemId: 'leather_boots', outputQuantity: 1, ingredients: [{ itemId: 'rough_leather', quantity: 2 }, { itemId: 'leather_cord', quantity: 1 }], station: 'Workbench', skill: 'Leatherworking', levelRequired: 4, xp: 140 },
  { id: 'lw_cured', outputItemId: 'cured_leather', outputQuantity: 1, ingredients: [{ itemId: 'boar_hide', quantity: 1 }, { itemId: 'salt', quantity: 1 }], station: 'Tanning Rack', skill: 'Leatherworking', levelRequired: 15, xp: 80 },
  { id: 'lw_cured_tunic', outputItemId: 'cured_tunic', outputQuantity: 1, ingredients: [{ itemId: 'cured_leather', quantity: 5 }, { itemId: 'linen_thread', quantity: 3 }], station: 'Workbench', skill: 'Leatherworking', levelRequired: 18, xp: 300 },
  { id: 'lw_rug', outputItemId: 'bear_rug', outputQuantity: 1, ingredients: [{ itemId: 'bear_hide', quantity: 1 }, { itemId: 'cured_leather', quantity: 2 }, { itemId: 'linen_thread', quantity: 4 }], station: 'Workbench', skill: 'Leatherworking', levelRequired: 25, xp: 400 },
  { id: 'lw_wyrm_leather', outputItemId: 'wyrm_leather', outputQuantity: 1, ingredients: [{ itemId: 'wyrm_hide', quantity: 1 }, { itemId: 'tallow', quantity: 2 }, { itemId: 'salt', quantity: 2 }], station: 'Tanning Rack', skill: 'Leatherworking', levelRequired: 40, xp: 1200 }, // T4

  // ==========================================
  // TAILORING
  // ==========================================
  { id: 'tl_thread', outputItemId: 'coarse_thread', outputQuantity: 2, ingredients: [{ itemId: 'flax', quantity: 2 }], station: 'Spinning Wheel', skill: 'Tailoring', levelRequired: 1, xp: 15 },
  { id: 'tl_linen', outputItemId: 'coarse_linen', outputQuantity: 1, ingredients: [{ itemId: 'coarse_thread', quantity: 4 }], station: 'Loom', skill: 'Tailoring', levelRequired: 3, xp: 50 },
  { id: 'tl_padding', outputItemId: 'cloth_padding', outputQuantity: 1, ingredients: [{ itemId: 'coarse_linen', quantity: 2 }], station: 'Tailoring Table', skill: 'Tailoring', levelRequired: 5, xp: 80 },
  { id: 'tl_peasant_shirt', outputItemId: 'cloth_shirt', outputQuantity: 1, ingredients: [{ itemId: 'coarse_linen', quantity: 3 }, { itemId: 'coarse_thread', quantity: 2 }], station: 'Tailoring Table', skill: 'Tailoring', levelRequired: 4, xp: 100 },
  { id: 'tl_peasant_pants', outputItemId: 'cloth_pants', outputQuantity: 1, ingredients: [{ itemId: 'coarse_linen', quantity: 3 }, { itemId: 'coarse_thread', quantity: 1 }], station: 'Tailoring Table', skill: 'Tailoring', levelRequired: 4, xp: 100 },
  { id: 'tl_gambeson', outputItemId: 'padded_vest', outputQuantity: 1, ingredients: [{ itemId: 'coarse_linen', quantity: 6 }, { itemId: 'cloth_padding', quantity: 4 }], station: 'Tailoring Table', skill: 'Tailoring', levelRequired: 10, xp: 250 },

  // ==========================================
  // ALCHEMY & DISTILLING
  // ==========================================
  { id: 'al_charcoal', outputItemId: 'charcoal', outputQuantity: 5, ingredients: [{ itemId: 'sapwood_log', quantity: 5 }], station: 'Kiln', skill: 'Alchemy', levelRequired: 1, xp: 20 },
  { id: 'al_tallow', outputItemId: 'tallow', outputQuantity: 2, ingredients: [{ itemId: 'animal_fat', quantity: 2 }], station: 'Alchemy Table', skill: 'Alchemy', levelRequired: 3, xp: 20 },
  { id: 'al_candle', outputItemId: 'tallow_candle', outputQuantity: 5, ingredients: [{ itemId: 'tallow', quantity: 1 }, { itemId: 'coarse_thread', quantity: 1 }], station: 'Alchemy Table', skill: 'Alchemy', levelRequired: 5, xp: 30 },
  { id: 'al_bone_meal', outputItemId: 'bone_meal', outputQuantity: 5, ingredients: [{ itemId: 'bone', quantity: 5 }], station: 'Mortar & Pestle', skill: 'Alchemy', levelRequired: 2, xp: 15 },
  { id: 'al_minor_heal', outputItemId: 'minor_healing', outputQuantity: 1, ingredients: [{ itemId: 'water', quantity: 1 }, { itemId: 'red_mushroom', quantity: 2 }], station: 'Alchemy Table', skill: 'Alchemy', levelRequired: 5, xp: 60 },
  { id: 'al_heal', outputItemId: 'healing_potion', outputQuantity: 1, ingredients: [{ itemId: 'water', quantity: 1 }, { itemId: 'red_mushroom', quantity: 2 }, { itemId: 'sage', quantity: 1 }], station: 'Alchemy Table', skill: 'Alchemy', levelRequired: 15, xp: 120 },
  { id: 'al_potent_heal', outputItemId: 'potent_healing', outputQuantity: 1, ingredients: [{ itemId: 'water', quantity: 1 }, { itemId: 'red_mushroom', quantity: 5 }, { itemId: 'sage', quantity: 2 }, { itemId: 'gillweed', quantity: 1 }], station: 'Alchemy Table', skill: 'Alchemy', levelRequired: 25, xp: 250 },
  { id: 'al_stamina', outputItemId: 'stamina_tonic', outputQuantity: 1, ingredients: [{ itemId: 'water', quantity: 1 }, { itemId: 'honey', quantity: 1 }, { itemId: 'berries', quantity: 2 }], station: 'Alchemy Table', skill: 'Alchemy', levelRequired: 8, xp: 80 },
  { id: 'al_poison', outputItemId: 'poison_coating', outputQuantity: 1, ingredients: [{ itemId: 'nightshade', quantity: 3 }, { itemId: 'animal_fat', quantity: 1 }], station: 'Alchemy Table', skill: 'Alchemy', levelRequired: 12, xp: 100 },
  { id: 'al_recall', outputItemId: 'recall_stone', outputQuantity: 1, ingredients: [{ itemId: 'gneiss', quantity: 1 }, { itemId: 'spirit_essence', quantity: 2 }, { itemId: 'bone_meal', quantity: 5 }], station: 'Alchemy Table', skill: 'Alchemy', levelRequired: 25, xp: 1000 },
  { id: 'ds_ale', outputItemId: 'ale', outputQuantity: 5, ingredients: [{ itemId: 'water', quantity: 5 }, { itemId: 'wheat', quantity: 5 }, { itemId: 'barley', quantity: 2 }], station: 'Brewing Barrel', skill: 'Distilling', levelRequired: 5, xp: 100 },
  { id: 'ds_mead', outputItemId: 'mead', outputQuantity: 5, ingredients: [{ itemId: 'water', quantity: 5 }, { itemId: 'honey', quantity: 5 }], station: 'Fermentation Vat', skill: 'Distilling', levelRequired: 10, xp: 150 },
  { id: 'ds_wine', outputItemId: 'wine', outputQuantity: 5, ingredients: [{ itemId: 'water', quantity: 5 }, { itemId: 'grapes', quantity: 10 }], station: 'Fermentation Vat', skill: 'Distilling', levelRequired: 15, xp: 200 },

  // ==========================================
  // FLETCHING
  // ==========================================
  { id: 'fl_flint_arrow', outputItemId: 'flint_arrow', outputQuantity: 10, ingredients: [{ itemId: 'sapwood_plank', quantity: 1 }, { itemId: 'flint', quantity: 1 }, { itemId: 'leather_strips', quantity: 1 }], station: 'Workbench', skill: 'Fletching', levelRequired: 1, xp: 30 },
  { id: 'fl_shortbow', outputItemId: 'shortbow', outputQuantity: 1, ingredients: [{ itemId: 'sapwood_plank', quantity: 3 }, { itemId: 'leather_cord', quantity: 2 }], station: 'Workbench', skill: 'Fletching', levelRequired: 5, xp: 150 },
  { id: 'fl_iron_arrow', outputItemId: 'iron_arrow', outputQuantity: 10, ingredients: [{ itemId: 'heartwood_plank', quantity: 1 }, { itemId: 'iron_ingot', quantity: 1 }, { itemId: 'leather_strips', quantity: 1 }], station: 'Workbench', skill: 'Fletching', levelRequired: 15, xp: 100 },
  { id: 'fl_longbow', outputItemId: 'longbow', outputQuantity: 1, ingredients: [{ itemId: 'heartwood_plank', quantity: 4 }, { itemId: 'leather_cord', quantity: 3 }, { itemId: 'flax', quantity: 2 }], station: 'Fletching Table', skill: 'Fletching', levelRequired: 20, xp: 400 },
  { id: 'fl_ancient_bow', outputItemId: 'ancient_bow', outputQuantity: 1, ingredients: [{ itemId: 'elder_wood_plank', quantity: 4 }, { itemId: 'silk_thread', quantity: 3 }, { itemId: 'enchanted_gem', quantity: 1, optional: true }], station: 'Fletching Table', skill: 'Fletching', levelRequired: 45, xp: 3000 },

  // ==========================================
  // COOKING & BAKING
  // ==========================================
  { id: 'bk_dough', outputItemId: 'dough', outputQuantity: 1, ingredients: [{ itemId: 'flour', quantity: 1 }, { itemId: 'water', quantity: 1 }, { itemId: 'yeast', quantity: 1 }], station: 'Kneading Table', skill: 'Baking', levelRequired: 5, xp: 15 },
  { id: 'bk_bread', outputItemId: 'flatbread', outputQuantity: 1, ingredients: [{ itemId: 'dough', quantity: 1 }], station: 'Oven', skill: 'Baking', levelRequired: 3, xp: 40 },
  { id: 'bk_pie', outputItemId: 'berry_pie', outputQuantity: 1, ingredients: [{ itemId: 'flour', quantity: 2 }, { itemId: 'berries', quantity: 5 }, { itemId: 'animal_fat', quantity: 1 }], station: 'Oven', skill: 'Baking', levelRequired: 12, xp: 180 },
  { id: 'bk_tart', outputItemId: 'fruit_tart', outputQuantity: 1, ingredients: [{ itemId: 'dough', quantity: 2 }, { itemId: 'blueberries', quantity: 5 }, { itemId: 'sugar', quantity: 2 }], station: 'Oven', skill: 'Baking', levelRequired: 20, xp: 300 },
  { id: 'ck_roast', outputItemId: 'roasted_meat', outputQuantity: 1, ingredients: [{ itemId: 'red_meat', quantity: 1 }], station: 'Campfire', skill: 'Cooking', levelRequired: 1, xp: 20 },
  { id: 'ck_sausage', outputItemId: 'sausage', outputQuantity: 2, ingredients: [{ itemId: 'pork', quantity: 2 }, { itemId: 'intestines', quantity: 1 }, { itemId: 'sage', quantity: 1 }], station: 'Cooking Pot', skill: 'Cooking', levelRequired: 8, xp: 120 },
  { id: 'ck_stew', outputItemId: 'meat_stew', outputQuantity: 1, ingredients: [{ itemId: 'red_meat', quantity: 2 }, { itemId: 'carrot', quantity: 1 }, { itemId: 'onion', quantity: 1 }, { itemId: 'water', quantity: 1 }], station: 'Cooking Pot', skill: 'Cooking', levelRequired: 10, xp: 150 },
  { id: 'ck_venison', outputItemId: 'venison_roast', outputQuantity: 1, ingredients: [{ itemId: 'red_meat', quantity: 3 }, { itemId: 'spices', quantity: 1 }, { itemId: 'oil', quantity: 1 }], station: 'Cooking Spit', skill: 'Cooking', levelRequired: 25, xp: 400 },
  { id: 'ck_soup', outputItemId: 'carrot_soup', outputQuantity: 1, ingredients: [{ itemId: 'carrot', quantity: 3 }, { itemId: 'water', quantity: 1 }, { itemId: 'onion', quantity: 1 }], station: 'Cooking Pot', skill: 'Cooking', levelRequired: 5, xp: 80 },

  // ==========================================
  // JEWELCRAFTING
  // ==========================================
  { id: 'jc_amber', outputItemId: 'cut_amber', outputQuantity: 1, ingredients: [{ itemId: 'rough_amber', quantity: 1 }], station: 'Jewelcrafting Table', skill: 'Jewelcrafting', levelRequired: 1, xp: 50 },
  { id: 'jc_sapphire', outputItemId: 'cut_sapphire', outputQuantity: 1, ingredients: [{ itemId: 'rough_sapphire', quantity: 1 }], station: 'Jewelcrafting Table', skill: 'Jewelcrafting', levelRequired: 15, xp: 150 },
  { id: 'jc_ruby', outputItemId: 'cut_ruby', outputQuantity: 1, ingredients: [{ itemId: 'rough_ruby', quantity: 1 }], station: 'Jewelcrafting Table', skill: 'Jewelcrafting', levelRequired: 25, xp: 250 },
  { id: 'jc_silver_ring', outputItemId: 'silver_ring', outputQuantity: 1, ingredients: [{ itemId: 'silver_ingot', quantity: 1 }], station: 'Jewelcrafting Table', skill: 'Jewelcrafting', levelRequired: 10, xp: 200 },
  { id: 'jc_gold_ring', outputItemId: 'gold_ring', outputQuantity: 1, ingredients: [{ itemId: 'gold_ingot', quantity: 1 }], station: 'Jewelcrafting Table', skill: 'Jewelcrafting', levelRequired: 20, xp: 350 },
  { id: 'jc_sapphire_ring', outputItemId: 'sapphire_ring', outputQuantity: 1, ingredients: [{ itemId: 'silver_ring', quantity: 1 }, { itemId: 'cut_sapphire', quantity: 1 }], station: 'Jewelcrafting Table', skill: 'Jewelcrafting', levelRequired: 18, xp: 300 },
  { id: 'jc_ruby_ring', outputItemId: 'ruby_ring', outputQuantity: 1, ingredients: [{ itemId: 'gold_ring', quantity: 1 }, { itemId: 'cut_ruby', quantity: 1 }], station: 'Jewelcrafting Table', skill: 'Jewelcrafting', levelRequired: 28, xp: 500 },
];
