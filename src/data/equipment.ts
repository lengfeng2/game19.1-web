import type { EquipmentItem, PokemonStats } from '@/types'

const createStats = (
  hp?: number,
  attack?: number,
  defense?: number,
  specialAttack?: number,
  specialDefense?: number,
  speed?: number
): Partial<PokemonStats> => ({
  hp,
  attack,
  defense,
  specialAttack,
  specialDefense,
  speed
})

export const EQUIPMENT_DATABASE: EquipmentItem[] = [
  {
    id: 'power_lens',
    name: '力量透镜',
    description: '+20 攻击力',
    rarity: 'common',
    stats: createStats(undefined, 20),
    image: 'power_lens'
  },
  {
    id: 'defensive_band',
    name: '防御带',
    description: '+20 防御力',
    rarity: 'common',
    stats: createStats(undefined, undefined, 20),
    image: 'defensive_band'
  },
  {
    id: 'special_lens',
    name: '特殊透镜',
    description: '+20 特攻',
    rarity: 'common',
    stats: createStats(undefined, undefined, undefined, 20),
    image: 'special_lens'
  },
  {
    id: 'special_band',
    name: '特殊带',
    description: '+20 特防',
    rarity: 'common',
    stats: createStats(undefined, undefined, undefined, undefined, 20),
    image: 'special_band'
  },
  {
    id: 'speed_shoes',
    name: '速度鞋',
    description: '+20 速度',
    rarity: 'common',
    stats: createStats(undefined, undefined, undefined, undefined, undefined, 20),
    image: 'speed_shoes'
  },
  {
    id: 'health_potion',
    name: '生命药剂',
    description: '+100 生命值',
    rarity: 'common',
    stats: createStats(100),
    image: 'health_potion'
  },
  {
    id: 'choice_band',
    name: '讲究头带',
    description: '+40 攻击力，但只能使用第一个技能',
    rarity: 'uncommon',
    stats: createStats(undefined, 40),
    image: 'choice_band'
  },
  {
    id: 'choice_specs',
    name: '讲究眼镜',
    description: '+40 特攻，但只能使用第一个技能',
    rarity: 'uncommon',
    stats: createStats(undefined, undefined, undefined, 40),
    image: 'choice_specs'
  },
  {
    id: 'life_orb',
    name: '生命宝珠',
    description: '+30 攻击力 +30 特攻，每回合损失5%生命',
    rarity: 'uncommon',
    stats: createStats(undefined, 30, undefined, 30),
    image: 'life_orb'
  },
  {
    id: 'focus_sash',
    name: '气势披带',
    description: '满HP时受到致命攻击会留下1HP',
    rarity: 'uncommon',
    image: 'focus_sash',
    passive: 'focus_sash'
  },
  {
    id: 'leftovers',
    name: '吃剩的东西',
    description: '每回合恢复10%最大生命值',
    rarity: 'uncommon',
    image: 'leftovers',
    passive: 'leftovers'
  },
  {
    id: 'shell_bell',
    name: '贝壳之铃',
    description: '造成伤害时恢复25%伤害值的生命',
    rarity: 'uncommon',
    image: 'shell_bell',
    passive: 'shell_bell'
  },
  {
    id: 'bright_powder',
    name: '光之黏土',
    description: '闪避率+15%',
    rarity: 'uncommon',
    image: 'bright_powder',
    passive: 'bright_powder'
  },
  {
    id: 'scope_lens',
    name: '对焦镜',
    description: '暴击率+20%',
    rarity: 'uncommon',
    image: 'scope_lens',
    passive: 'scope_lens'
  },
  {
    id: 'white_herb',
    name: '白色香草',
    description: '被降低的能力会复原一次',
    rarity: 'uncommon',
    image: 'white_herb',
    passive: 'white_herb'
  },
  {
    id: 'expert_belt',
    name: '达人腰带',
    description: '属性克制时伤害+25%',
    rarity: 'rare',
    image: 'expert_belt',
    passive: 'expert_belt'
  },
  {
    id: 'life_dew',
    name: '生命之露',
    description: '+200 生命值 +20 特防',
    rarity: 'rare',
    stats: createStats(200, undefined, undefined, undefined, 20),
    image: 'life_dew'
  },
  {
    id: 'power_weight',
    name: '力量负重',
    description: '+60 攻击力 -20 速度',
    rarity: 'rare',
    stats: createStats(undefined, 60, undefined, undefined, undefined, -20),
    image: 'power_weight'
  },
  {
    id: 'macho_brace',
    name: '竞争背心',
    description: '+40 攻击力 +40 防御力 -20 速度',
    rarity: 'rare',
    stats: createStats(undefined, 40, 40, undefined, undefined, -20),
    image: 'macho_brace'
  },
  {
    id: 'assault_vest',
    name: '突击背心',
    description: '+50 特防，无法使用变化技能',
    rarity: 'rare',
    stats: createStats(undefined, undefined, undefined, undefined, 50),
    image: 'assault_vest'
  },
  {
    id: 'flame_orb',
    name: '火焰宝珠',
    description: '攻击时附加灼烧效果',
    rarity: 'rare',
    image: 'flame_orb',
    passive: 'flame_orb'
  },
  {
    id: 'toxic_orb',
    name: '剧毒宝珠',
    description: '攻击时附加中毒效果',
    rarity: 'rare',
    image: 'toxic_orb',
    passive: 'toxic_orb'
  },
  {
    id: 'kings_rock',
    name: '王者之证',
    description: '攻击有20%几率使目标畏缩',
    rarity: 'rare',
    image: 'kings_rock',
    passive: 'kings_rock'
  },
  {
    id: 'razor_claw',
    name: '锐利之爪',
    description: '暴击率+30%，暴击伤害+25%',
    rarity: 'rare',
    image: 'razor_claw',
    passive: 'razor_claw'
  },
  {
    id: 'razor_fang',
    name: '锐利之牙',
    description: '攻击有30%几率使目标畏缩',
    rarity: 'rare',
    image: 'razor_fang',
    passive: 'razor_fang'
  },
  {
    id: 'ring_target',
    name: '环靶',
    description: '可以命中免疫属性',
    rarity: 'rare',
    image: 'ring_target',
    passive: 'ring_target'
  },
  {
    id: 'choice_scarf',
    name: '讲究围巾',
    description: '+50 速度，但只能使用第一个技能',
    rarity: 'epic',
    stats: createStats(undefined, undefined, undefined, undefined, undefined, 50),
    image: 'choice_scarf'
  },
  {
    id: 'heavy_duty_boots',
    name: '重踩靴',
    description: '免疫场地伤害，+30 防御力',
    rarity: 'epic',
    stats: createStats(undefined, undefined, 30),
    image: 'heavy_duty_boots',
    passive: 'heavy_duty_boots'
  },
  {
    id: 'weakness_policy',
    name: '弱点保险',
    description: '被克制属性攻击后，攻击力和特攻+50%',
    rarity: 'epic',
    image: 'weakness_policy',
    passive: 'weakness_policy'
  },
  {
    id: 'terrain_extender',
    name: '场地 extender',
    description: '所有能力+25',
    rarity: 'epic',
    stats: createStats(25, 25, 25, 25, 25, 25),
    image: 'terrain_extender'
  },
  {
    id: 'electric_seed',
    name: '电气种子',
    description: '+60 防御力，麻痹敌人时有20%几率回复20%生命',
    rarity: 'epic',
    stats: createStats(undefined, undefined, 60),
    image: 'electric_seed',
    passive: 'electric_seed'
  },
  {
    id: 'grass_seed',
    name: '草蚕种子',
    description: '+60 防御力，回合结束时回复5%生命',
    rarity: 'epic',
    stats: createStats(undefined, undefined, 60),
    image: 'grass_seed',
    passive: 'grass_seed'
  },
  {
    id: 'misty_seed',
    name: '薄雾种子',
    description: '+60 特防，免疫异常状态',
    rarity: 'epic',
    stats: createStats(undefined, undefined, undefined, undefined, 60),
    image: 'misty_seed',
    passive: 'misty_seed'
  },
  {
    id: 'psychic_seed',
    name: '精神种子',
    description: '+60 特防，技能威力+20%',
    rarity: 'epic',
    stats: createStats(undefined, undefined, undefined, undefined, 60),
    image: 'psychic_seed',
    passive: 'psychic_seed'
  },
  {
    id: 'red_card',
    name: '红牌',
    description: '被攻击后随机切换目标，一次战斗生效一次',
    rarity: 'epic',
    image: 'red_card',
    passive: 'red_card'
  },
  {
    id: 'eject_button',
    name: '脱出按钮',
    description: '受到伤害后可以换位置',
    rarity: 'epic',
    image: 'eject_button',
    passive: 'eject_button'
  },
  {
    id: 'air_balloon',
    name: '气势头带',
    description: '免疫地面属性攻击，受到攻击后破裂',
    rarity: 'epic',
    image: 'air_balloon',
    passive: 'air_balloon'
  },
  {
    id: 'power_herb',
    name: '力量香草',
    description: '蓄力技能可以立刻发动，一次生效',
    rarity: 'epic',
    image: 'power_herb',
    passive: 'power_herb'
  },
  {
    id: 'damp_rock',
    name: '潮湿岩石',
    description: '+80 生命值 +30 防御力',
    rarity: 'epic',
    stats: createStats(80, undefined, 30),
    image: 'damp_rock'
  },
  {
    id: 'heat_rock',
    name: '炽热岩石',
    description: '+80 生命值 +30 攻击力',
    rarity: 'epic',
    stats: createStats(80, 30),
    image: 'heat_rock'
  },
  {
    id: 'smooth_rock',
    name: '沙沙岩石',
    description: '+80 生命值 +30 特防',
    rarity: 'epic',
    stats: createStats(80, undefined, undefined, undefined, 30),
    image: 'smooth_rock'
  },
  {
    id: 'icy_rock',
    name: '冰冷岩石',
    description: '+80 生命值 +30 特攻',
    rarity: 'epic',
    stats: createStats(80, undefined, undefined, 30),
    image: 'icy_rock'
  },
  {
    id: 'light_clay',
    name: '光之黏土',
    description: '所有防御+50，护盾效果+50%',
    rarity: 'legendary',
    stats: createStats(undefined, undefined, 50, undefined, 50),
    image: 'light_clay',
    passive: 'light_clay'
  },
  {
    id: 'soul_dew',
    name: '心之水滴',
    description: '+80 特攻 +80 特防',
    rarity: 'legendary',
    stats: createStats(undefined, undefined, undefined, 80, 80),
    image: 'soul_dew'
  },
  {
    id: 'deep_sea_tooth',
    name: '深海之牙',
    description: '+100 特攻',
    rarity: 'legendary',
    stats: createStats(undefined, undefined, undefined, 100),
    image: 'deep_sea_tooth'
  },
  {
    id: 'deep_sea_scale',
    name: '深海之鳞',
    description: '+100 特防',
    rarity: 'legendary',
    stats: createStats(undefined, undefined, undefined, undefined, 100),
    image: 'deep_sea_scale'
  },
  {
    id: 'adamant_orb',
    name: '金刚宝玉',
    description: '+60 攻击力 +60 防御力',
    rarity: 'legendary',
    stats: createStats(undefined, 60, 60),
    image: 'adamant_orb'
  },
  {
    id: 'lustrous_orb',
    name: '白玉宝珠',
    description: '+60 特攻 +60 特防',
    rarity: 'legendary',
    stats: createStats(undefined, undefined, undefined, 60, 60),
    image: 'lustrous_orb'
  },
  {
    id: 'griseous_orb',
    name: '白金宝珠',
    description: '+50 所有属性',
    rarity: 'legendary',
    stats: createStats(50, 50, 50, 50, 50, 50),
    image: 'griseous_orb'
  },
  {
    id: 'mega_stone',
    name: '超级石',
    description: '所有属性+100，技能威力+30%',
    rarity: 'legendary',
    stats: createStats(100, 100, 100, 100, 100, 100),
    image: 'mega_stone',
    passive: 'mega_stone'
  }
]

export const EQUIPMENT_RECIPES: { [result: string]: string[] } = {
  'choice_band': ['power_lens', 'power_lens'],
  'choice_specs': ['special_lens', 'special_lens'],
  'life_orb': ['power_lens', 'special_lens'],
  'life_dew': ['health_potion', 'special_band'],
  'power_weight': ['power_lens', 'power_lens', 'speed_shoes'],
  'macho_brace': ['power_lens', 'defensive_band', 'speed_shoes'],
  'terrain_extender': ['power_lens', 'defensive_band', 'special_lens', 'special_band', 'speed_shoes', 'health_potion'],
  'choice_scarf': ['speed_shoes', 'speed_shoes'],
  'soul_dew': ['special_lens', 'special_band', 'special_lens', 'special_band'],
  'adamant_orb': ['power_lens', 'defensive_band', 'power_lens', 'defensive_band'],
  'lustrous_orb': ['special_lens', 'special_band', 'special_lens', 'special_band'],
  'griseous_orb': ['power_lens', 'defensive_band', 'special_lens', 'special_band', 'speed_shoes'],
  'mega_stone': ['adamant_orb', 'lustrous_orb', 'griseous_orb']
}

export function getEquipmentById(id: string): EquipmentItem | undefined {
  return EQUIPMENT_DATABASE.find(e => e.id === id)
}

export function canCraftEquipment(equipmentIds: string[]): EquipmentItem | undefined {
  for (const [result, recipe] of Object.entries(EQUIPMENT_RECIPES)) {
    const sortedRecipe = [...recipe].sort()
    const sortedInput = [...equipmentIds].sort()
    if (sortedRecipe.length === sortedInput.length && 
        sortedRecipe.every((item, index) => item === sortedInput[index])) {
      return getEquipmentById(result)
    }
  }
  return undefined
}
