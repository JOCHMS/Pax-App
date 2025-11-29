
export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  CODEX = 'CODEX',
  MAP = 'MAP',
  GUILDHALL = 'GUILDHALL',
  BAZAAR = 'BAZAAR',
  ARMOURY = 'ARMOURY',
  ARTISAN_AI = 'ARTISAN_AI'
}

export enum ItemCategory {
  RESOURCE = 'RESOURCE',
  COMPONENT = 'COMPONENT',
  WEAPON = 'WEAPON',
  ARMOR = 'ARMOR',
  CONSUMABLE = 'CONSUMABLE',
  FURNITURE = 'FURNITURE',
  TOOL = 'TOOL',
  MAGIC = 'MAGIC'
}

export enum EquipmentSlot {
  HEAD = 'Head',
  CHEST = 'Chest',
  LEGS = 'Legs',
  FEET = 'Feet',
  HANDS = 'Hands',
  MAIN_HAND = 'Main Hand',
  OFF_HAND = 'Off Hand',
  ACCESSORY1 = 'Accessory 1',
  ACCESSORY2 = 'Accessory 2'
}

export interface Item {
  id: string;
  name: string;
  tier: number;
  stackSize: number;
  category?: ItemCategory;
  equipmentSlot?: EquipmentSlot; // New: For equippable items
  stats?: Record<string, number>; // New: For gear stats e.g. { "Armor": 50, "Stamina": 5 }
}

export interface Recipe {
  id: string;
  outputItemId: string;
  outputQuantity: number;
  ingredients: { itemId: string; quantity: number; optional?: boolean }[];
  station: string;
  skill: string;
  levelRequired: number; 
  xp: number; 
}

export interface MarketListing {
  id: string;
  itemId: string;
  sellerName: string;
  pricePerUnit: number;
  quantity: number;
  location: string;
  timestamp: number;
}

export interface WorkOrder {
  id: string;
  requester: string;
  itemId: string;
  quantity: number;
  progress: number;
  status: 'Open' | 'In Progress' | 'Delivered';
}

export enum Quality {
  POOR = 0,
  COMMON = 1,
  UNCOMMON = 2,
  RARE = 3,
  MAGIC = 4
}

export const QUALITY_LABELS: Record<Quality, string> = {
  [Quality.POOR]: 'Poor',
  [Quality.COMMON]: 'Common',
  [Quality.UNCOMMON]: 'Uncommon',
  [Quality.RARE]: 'Rare',
  [Quality.MAGIC]: 'Magic'
};

export type CharacterEquipment = {
  [key in EquipmentSlot]?: Item;
};

export interface Skill {
  level: number;
  xp: number;
}
