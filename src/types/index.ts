export type ElementType = 'fire' | 'water' | 'grass' | 'electric' | 'psychic' | 'dark' | 'fighting' | 'normal' | 'poison' | 'ground' | 'flying' | 'rock' | 'bug' | 'ghost' | 'steel' | 'fairy' | 'ice' | 'dragon'

export type SynergyType = 
  | 'starter' 
  | 'legendary' 
  | 'mythic' 
  | 'pokemon'
  | 'trainer'
  | 'gym_leader'
  | 'elite_four'
  | 'champion'

export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'

export interface PokemonStats {
  hp: number
  attack: number
  defense: number
  specialAttack: number
  specialDefense: number
  speed: number
}

export interface PokemonUnit {
  id: string
  pokemonId: string
  name: string
  element: ElementType
  synergies: SynergyType[]
  rarity: Rarity
  cost: number
  stats: PokemonStats
  currentHp: number
  maxHp: number
  level: number
  star: number
  position?: { row: number; col: number }
  equipment?: EquipmentItem[]
  buffs?: Buff[]
  deBuffs?: DeBuff[]
  isAlive: boolean
  attackRange: number
  attackCooldown: number
  currentCooldown: number
  abilities: Ability[]
  image: string
}

export interface PokemonConfig {
  id: string
  name: string
  element: ElementType
  synergies: SynergyType[]
  rarity: Rarity
  cost: number
  baseStats: PokemonStats
  attackRange: number
  baseAttackSpeed: number
  abilities: Ability[]
  image: string
}

export interface Ability {
  id: string
  name: string
  description: string
  type: 'active' | 'passive'
  cooldown: number
  manaCost: number
  damage?: number
  heal?: number
  buff?: Buff
  targetType: 'single' | 'area' | 'self' | 'ally' | 'enemy'
}

export interface Buff {
  id: string
  name: string
  description: string
  duration: number
  stats?: Partial<PokemonStats>
  percent?: { [key in keyof PokemonStats]?: number }
  unique?: boolean
  isDebuff?: boolean
}

export type DeBuff = Buff

export interface EquipmentItem {
  id: string
  name: string
  description: string
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'
  stats?: Partial<PokemonStats>
  passive?: string
  active?: Ability
  image: string
  recipes?: string[]
}

export interface Player {
  id: string
  name: string
  avatar: string
  gold: number
  hp: number
  maxHp: number
  level: number
  exp: number
  expToNext: number
  shopLevel: number
  board: (PokemonUnit | null)[][]
  bench: (PokemonUnit | null)[]
  activeSynergies: { [key in SynergyType]?: number }
  synergyBonuses: { [key in SynergyType]?: { bonus: string; active: boolean } }
  isAlive: boolean
  wins: number
  losses: number
  streak: number
  streakType: 'win' | 'loss' | 'none'
}

export interface GameState {
  phase: 'waiting' | 'prepare' | 'battle' | 'results' | 'gameover'
  round: number
  turn: number
  isPvE: boolean
  enemies?: PokemonUnit[]
  enemyWave?: number
  isPvP: boolean
  opponent?: Player
  battleLog: string[]
  autoBattle: boolean
  gameSpeed: number
}

export interface ShopItem {
  pokemon: PokemonConfig
  cost: number
  isAvailable: boolean
  id: string
}

export interface Shop {
  items: ShopItem[]
  refreshCost: number
  level: number
}

export interface BattleUnit extends PokemonUnit {
  target?: BattleUnit
  isPlayerUnit: boolean
  battlePosition?: { x: number; y: number }
  isStunned: boolean
  isSilenced: boolean
  isTaunted: boolean
  taunter?: BattleUnit
}

export interface BattleState {
  playerUnits: BattleUnit[]
  enemyUnits: BattleUnit[]
  isRunning: boolean
  winner: 'player' | 'enemy' | 'draw' | null
  damageDealtToPlayer: number
  damageDealtToEnemy: number
}

export interface LeaderboardEntry {
  rank: number
  playerName: string
  playerId: string
  avatar: string
  hp: number
  maxHp: number
  gold: number
  level: number
  wins: number
  losses: number
  isAlive: boolean
  eliminatedRound?: number
}

export interface Room {
  id: string
  name: string
  host: string
  hostId: string
  maxPlayers: number
  currentPlayers: number
  isPrivate: boolean
  password?: string
  players: {
    id: string
    name: string
    avatar: string
    isReady: boolean
  }[]
  isGameStarted: boolean
}

export interface MatchmakingState {
  isInQueue: boolean
  queueTime: number
  estimatedTime: number
  foundMatch: boolean
  opponentName?: string
  opponentAvatar?: string
}

export interface GameResult {
  winner: 'player' | 'opponent' | 'draw'
  playerRank: number
  totalPlayers: number
  goldEarned: number
  expEarned: number
  kills: number
  deaths: number
  survivalTime: number
  roundsPlayed: number
  synergiesActivated: string[]
  mostUsedPokemon: string
  stats: {
    totalDamageDealt: number
    totalDamageTaken: number
    totalGoldSpent: number
    totalUnitsPurchased: number
    totalSynergyBonuses: number
  }
}

export interface WebSocketMessage {
  type: 'join_room' | 'leave_room' | 'ready' | 'start_game' | 'game_update' | 'battle_result' | 'chat' | 'matchmaking' | 'error' | 'heartbeat'
  data: any
  timestamp: number
  playerId?: string
  roomId?: string
}

export const BOARD_ROWS = 8
export const BOARD_COLS = 8
export const BENCH_SIZE = 9

export const LEVEL_EXP_REQUIREMENTS: { [level: number]: number } = {
  1: 2,
  2: 6,
  3: 10,
  4: 20,
  5: 24,
  6: 32,
  7: 40,
  8: 40,
  9: 50
}

export const BASE_INTEREST = 5
export const MAX_INTEREST = 10
export const INTEREST_PER_10_GOLD = 1

export const REFRESH_COST_BASE = 2
export const BUY_EXP_COST = 4
export const EXP_PER_BUY = 4

export const PVE_WAVES: { [wave: number]: string[] } = {
  1: ['pidgey', 'rattata'],
  2: ['pidgey', 'rattata', 'caterpie'],
  3: ['pidgeotto', 'raticate', 'butterfree'],
  4: ['pidgeotto', 'raticate', 'butterfree', 'weedle'],
  5: ['pidgeot', 'raticate', 'butterfree', 'kakuna'],
  6: ['pidgeot', 'arcanine', 'ninetales', 'beedrill'],
  7: ['gengar', 'alakazam', 'machamp', 'golem'],
  8: ['gengar', 'alakazam', 'machamp', 'golem', 'rhydon'],
  9: ['dragonite', 'mewtwo', 'articuno', 'zapdos', 'moltres'],
  10: ['mewtwo', 'mew', 'rayquaza', 'giratina', 'arceus']
}

export const ELEMENT_ADVANTAGE: { [attacker in ElementType]: ElementType[] } = {
  fire: ['grass', 'bug', 'steel', 'ice'],
  water: ['fire', 'ground', 'rock'],
  grass: ['water', 'ground', 'rock'],
  electric: ['water', 'flying'],
  psychic: ['fighting', 'poison'],
  dark: ['psychic', 'ghost'],
  fighting: ['normal', 'ice', 'rock', 'dark', 'steel'],
  normal: [],
  poison: ['grass', 'fairy'],
  ground: ['fire', 'electric', 'poison', 'rock', 'steel'],
  flying: ['grass', 'fighting', 'bug'],
  rock: ['fire', 'ice', 'flying', 'bug'],
  bug: ['grass', 'psychic', 'dark'],
  ghost: ['psychic', 'ghost'],
  steel: ['ice', 'rock', 'fairy'],
  fairy: ['fighting', 'dragon', 'dark'],
  ice: ['grass', 'ground', 'flying', 'dragon'],
  dragon: ['dragon']
}

export const ELEMENT_RESISTANCE: { [defender in ElementType]: ElementType[] } = {
  fire: ['fire', 'grass', 'ice', 'bug', 'steel', 'fairy'],
  water: ['fire', 'water', 'ice', 'steel'],
  grass: ['water', 'grass', 'electric', 'ground'],
  electric: ['electric', 'flying', 'steel'],
  psychic: ['fighting', 'psychic'],
  dark: ['dark', 'ghost'],
  fighting: ['bug', 'rock', 'dark'],
  normal: [],
  poison: ['grass', 'fighting', 'poison', 'bug', 'fairy'],
  ground: ['poison', 'rock'],
  flying: ['grass', 'fighting', 'bug'],
  rock: ['normal', 'fire', 'poison', 'flying'],
  bug: ['grass', 'fighting', 'ground'],
  ghost: ['poison', 'bug'],
  steel: ['normal', 'grass', 'ice', 'flying', 'psychic', 'bug', 'rock', 'dragon', 'steel', 'fairy'],
  fairy: ['fighting', 'bug', 'dark'],
  ice: ['ice'],
  dragon: ['fire', 'water', 'grass', 'electric']
}

export const ELEMENT_IMMUNITY: { [defender in ElementType]?: ElementType[] } = {
  normal: ['ghost'],
  ground: ['electric'],
  flying: ['ground'],
  ghost: ['normal', 'fighting'],
  steel: ['poison'],
  dark: ['psychic'],
  fairy: ['dragon']
}

export const SYNERGY_CONFIG: { [key in SynergyType]: { 
  required: number[], 
  description: string[],
  statBonus?: { [count: number]: Partial<PokemonStats> },
  percentBonus?: { [count: number]: { [key in keyof PokemonStats]?: number } }
}} = {
  starter: {
    required: [2, 4, 6],
    description: [
      '2只御三家: +15% 攻击力',
      '4只御三家: +30% 攻击力 +15% 暴击率',
      '6只御三家: +50% 攻击力 +25% 暴击率'
    ],
    percentBonus: {
      2: { attack: 15 },
      4: { attack: 30 },
      6: { attack: 50 }
    }
  },
  legendary: {
    required: [2, 4],
    description: [
      '2只传说宝可梦: +300 生命值',
      '4只传说宝可梦: +500 生命值 +20% 所有属性'
    ],
    statBonus: {
      2: { hp: 300 },
      4: { hp: 500 }
    }
  },
  mythic: {
    required: [1, 3],
    description: [
      '1只幻之宝可梦: 战斗开始时获得护盾',
      '3只幻之宝可梦: 护盾值翻倍'
    ]
  },
  pokemon: {
    required: [3, 6, 9],
    description: [
      '3只宝可梦: +10% 闪避率',
      '6只宝可梦: +20% 闪避率 +10% 技能伤害',
      '9只宝可梦: +30% 闪避率 +20% 技能伤害'
    ]
  },
  trainer: {
    required: [2, 4, 6],
    description: [
      '2位训练家: +50 金币收入/回合',
      '4位训练家: +100 金币收入/回合 +2 经验值/回合',
      '6位训练家: +150 金币收入/回合 +4 经验值/回合'
    ]
  },
  gym_leader: {
    required: [2, 4],
    description: [
      '2位馆主: 击败敌人额外获得2金币',
      '4位馆主: 击败敌人额外获得5金币 +1 刷新次数'
    ]
  },
  elite_four: {
    required: [2, 4],
    description: [
      '2位四天王: +25% 暴击伤害',
      '4位四天王: +50% 暴击伤害 +10% 暴击率'
    ]
  },
  champion: {
    required: [1, 2],
    description: [
      '1位冠军: 所有单位+10% 所有属性',
      '2位冠军: 所有单位+20% 所有属性'
    ],
    percentBonus: {
      1: { attack: 10, defense: 10, specialAttack: 10, specialDefense: 10, speed: 10, hp: 10 },
      2: { attack: 20, defense: 20, specialAttack: 20, specialDefense: 20, speed: 20, hp: 20 }
    }
  }
}
