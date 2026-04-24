import type { PokemonConfig, ElementType, SynergyType, Rarity, Ability, PokemonStats } from '@/types'

const createAbility = (
  id: string,
  name: string,
  description: string,
  type: 'active' | 'passive',
  cooldown: number,
  manaCost: number,
  targetType: 'single' | 'area' | 'self' | 'ally' | 'enemy',
  damage?: number,
  heal?: number
): Ability => ({
  id,
  name,
  description,
  type,
  cooldown,
  manaCost,
  targetType,
  damage,
  heal
})

const createStats = (
  hp: number,
  attack: number,
  defense: number,
  specialAttack: number,
  specialDefense: number,
  speed: number
): PokemonStats => ({
  hp,
  attack,
  defense,
  specialAttack,
  specialDefense,
  speed
})

export const POKEMON_DATABASE: PokemonConfig[] = [
  {
    id: 'pidgey',
    name: '波波',
    element: 'flying',
    synergies: ['pokemon'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(40, 45, 40, 35, 35, 56),
    attackRange: 2,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('gust', '烈暴风', '发射风刃攻击敌人', 'active', 4, 20, 'single', 30)
    ],
    image: 'pidgey'
  },
  {
    id: 'rattata',
    name: '小拉达',
    element: 'normal',
    synergies: ['pokemon'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(30, 56, 35, 25, 35, 72),
    attackRange: 1,
    baseAttackSpeed: 1.2,
    abilities: [
      createAbility('tackle', '撞击', '猛撞敌人造成伤害', 'active', 3, 15, 'single', 25)
    ],
    image: 'rattata'
  },
  {
    id: 'caterpie',
    name: '绿毛虫',
    element: 'bug',
    synergies: ['pokemon'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(45, 30, 35, 20, 20, 45),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('string_shot', '吐丝', '发射丝线降低敌人速度', 'active', 5, 20, 'single')
    ],
    image: 'caterpie'
  },
  {
    id: 'weedle',
    name: '独角虫',
    element: 'bug',
    synergies: ['pokemon', 'poison'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(40, 35, 30, 20, 20, 50),
    attackRange: 1,
    baseAttackSpeed: 1.1,
    abilities: [
      createAbility('poison_sting', '毒针', '发射毒针造成伤害并中毒', 'active', 4, 20, 'single', 20)
    ],
    image: 'weedle'
  },
  {
    id: 'pidgeotto',
    name: '比比鸟',
    element: 'flying',
    synergies: ['pokemon'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(63, 60, 55, 50, 50, 71),
    attackRange: 2,
    baseAttackSpeed: 1.1,
    abilities: [
      createAbility('wing_attack', '翅膀攻击', '用翅膀攻击敌人', 'active', 4, 25, 'single', 45)
    ],
    image: 'pidgeotto'
  },
  {
    id: 'raticate',
    name: '拉达',
    element: 'normal',
    synergies: ['pokemon'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(55, 81, 60, 50, 70, 97),
    attackRange: 1,
    baseAttackSpeed: 1.3,
    abilities: [
      createAbility('hyper_fang', '必杀门牙', '强力咬合敌人', 'active', 5, 30, 'single', 60)
    ],
    image: 'raticate'
  },
  {
    id: 'butterfree',
    name: '巴大蝶',
    element: 'bug',
    synergies: ['pokemon', 'flying'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(60, 45, 50, 90, 80, 70),
    attackRange: 2,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('psybeam', '幻象光线', '发射神秘光线', 'active', 5, 30, 'single', 50)
    ],
    image: 'butterfree'
  },
  {
    id: 'kakuna',
    name: '铁壳昆',
    element: 'bug',
    synergies: ['pokemon', 'poison'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(45, 25, 50, 25, 25, 35),
    attackRange: 1,
    baseAttackSpeed: 0.8,
    abilities: [
      createAbility('harden', '变硬', '提升自身防御', 'active', 6, 25, 'self')
    ],
    image: 'kakuna'
  },
  {
    id: 'pidgeot',
    name: '大比鸟',
    element: 'flying',
    synergies: ['pokemon'],
    rarity: 'rare',
    cost: 3,
    baseStats: createStats(83, 80, 75, 70, 70, 101),
    attackRange: 2,
    baseAttackSpeed: 1.2,
    abilities: [
      createAbility('hurricane', '暴风', '释放强大风暴攻击', 'active', 6, 40, 'area', 80)
    ],
    image: 'pidgeot'
  },
  {
    id: 'beedrill',
    name: '大针蜂',
    element: 'bug',
    synergies: ['pokemon', 'poison'],
    rarity: 'rare',
    cost: 3,
    baseStats: createStats(65, 90, 40, 45, 80, 75),
    attackRange: 1,
    baseAttackSpeed: 1.4,
    abilities: [
      createAbility('twineedle', '双针', '连续两次攻击', 'active', 5, 35, 'single', 45)
    ],
    image: 'beedrill'
  },
  {
    id: 'bulbasaur',
    name: '妙蛙种子',
    element: 'grass',
    synergies: ['starter', 'pokemon'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(45, 49, 49, 65, 65, 45),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('vine_whip', '藤鞭', '用藤蔓抽打敌人', 'active', 3, 20, 'single', 25)
    ],
    image: 'bulbasaur'
  },
  {
    id: 'charmander',
    name: '小火龙',
    element: 'fire',
    synergies: ['starter', 'pokemon'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(39, 52, 43, 60, 50, 65),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('ember', '火花', '喷出小火花', 'active', 3, 20, 'single', 25)
    ],
    image: 'charmander'
  },
  {
    id: 'squirtle',
    name: '杰尼龟',
    element: 'water',
    synergies: ['starter', 'pokemon'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(44, 48, 65, 50, 64, 43),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('water_gun', '水枪', '喷射水柱', 'active', 3, 20, 'single', 25)
    ],
    image: 'squirtle'
  },
  {
    id: 'ivysaur',
    name: '妙蛙草',
    element: 'grass',
    synergies: ['starter', 'pokemon'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(60, 62, 63, 80, 80, 60),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('razor_leaf', '飞叶快刀', '发射锋利的叶子', 'active', 4, 25, 'single', 40)
    ],
    image: 'ivysaur'
  },
  {
    id: 'charmeleon',
    name: '火恐龙',
    element: 'fire',
    synergies: ['starter', 'pokemon'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(58, 64, 58, 80, 65, 80),
    attackRange: 1,
    baseAttackSpeed: 1.1,
    abilities: [
      createAbility('flamethrower', '喷射火焰', '喷出强力火焰', 'active', 5, 30, 'single', 50)
    ],
    image: 'charmeleon'
  },
  {
    id: 'wartortle',
    name: '卡咪龟',
    element: 'water',
    synergies: ['starter', 'pokemon'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(59, 63, 80, 65, 80, 58),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('water_pulse', '水之波动', '发射水波动', 'active', 4, 25, 'single', 45)
    ],
    image: 'wartortle'
  },
  {
    id: 'venusaur',
    name: '妙蛙花',
    element: 'grass',
    synergies: ['starter', 'pokemon'],
    rarity: 'rare',
    cost: 3,
    baseStats: createStats(80, 82, 83, 100, 100, 80),
    attackRange: 2,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('solar_beam', '阳光烈焰', '蓄力释放强力光束', 'active', 8, 50, 'area', 120)
    ],
    image: 'venusaur'
  },
  {
    id: 'charizard',
    name: '喷火龙',
    element: 'fire',
    synergies: ['starter', 'pokemon', 'flying'],
    rarity: 'rare',
    cost: 3,
    baseStats: createStats(78, 84, 78, 109, 85, 100),
    attackRange: 2,
    baseAttackSpeed: 1.2,
    abilities: [
      createAbility('fire_blitz', '闪焰冲锋', '猛冲攻击敌人', 'active', 7, 45, 'single', 90)
    ],
    image: 'charizard'
  },
  {
    id: 'blastoise',
    name: '水箭龟',
    element: 'water',
    synergies: ['starter', 'pokemon'],
    rarity: 'rare',
    cost: 3,
    baseStats: createStats(79, 83, 100, 85, 105, 78),
    attackRange: 2,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('hydro_cannon', '水炮', '发射强力水柱', 'active', 7, 45, 'single', 85)
    ],
    image: 'blastoise'
  },
  {
    id: 'pikachu',
    name: '皮卡丘',
    element: 'electric',
    synergies: ['pokemon'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(35, 55, 40, 50, 50, 90),
    attackRange: 2,
    baseAttackSpeed: 1.3,
    abilities: [
      createAbility('thunderbolt', '十万伏特', '发射强力电击', 'active', 5, 30, 'single', 60)
    ],
    image: 'pikachu'
  },
  {
    id: 'raichu',
    name: '雷丘',
    element: 'electric',
    synergies: ['pokemon'],
    rarity: 'rare',
    cost: 3,
    baseStats: createStats(60, 90, 55, 90, 80, 110),
    attackRange: 2,
    baseAttackSpeed: 1.4,
    abilities: [
      createAbility('thunder', '打雷', '召唤雷电攻击', 'active', 7, 40, 'area', 80)
    ],
    image: 'raichu'
  },
  {
    id: 'nidoran_f',
    name: '尼多兰',
    element: 'poison',
    synergies: ['pokemon', 'poison'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(55, 47, 52, 40, 40, 41),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('poison_sting', '毒针', '发射毒针', 'active', 3, 20, 'single', 20)
    ],
    image: 'nidoran_f'
  },
  {
    id: 'nidoran_m',
    name: '尼多朗',
    element: 'poison',
    synergies: ['pokemon', 'poison'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(46, 57, 40, 40, 40, 50),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('peck', '啄', '用角攻击', 'active', 3, 20, 'single', 22)
    ],
    image: 'nidoran_m'
  },
  {
    id: 'nidorina',
    name: '尼多娜',
    element: 'poison',
    synergies: ['pokemon', 'poison'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(70, 62, 67, 55, 55, 56),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('poison_fang', '毒牙', '用毒牙攻击', 'active', 4, 25, 'single', 40)
    ],
    image: 'nidorina'
  },
  {
    id: 'nidorino',
    name: '尼多力诺',
    element: 'poison',
    synergies: ['pokemon', 'poison'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(61, 72, 57, 55, 55, 65),
    attackRange: 1,
    baseAttackSpeed: 1.1,
    abilities: [
      createAbility('horn_attack', '角撞', '用角猛撞', 'active', 4, 25, 'single', 42)
    ],
    image: 'nidorino'
  },
  {
    id: 'nidoqueen',
    name: '尼多后',
    element: 'poison',
    synergies: ['pokemon', 'poison', 'ground'],
    rarity: 'rare',
    cost: 3,
    baseStats: createStats(90, 92, 87, 75, 85, 76),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('earthquake', '地震', '制造地震攻击', 'active', 7, 45, 'area', 85)
    ],
    image: 'nidoqueen'
  },
  {
    id: 'nidoking',
    name: '尼多王',
    element: 'poison',
    synergies: ['pokemon', 'poison', 'ground'],
    rarity: 'rare',
    cost: 3,
    baseStats: createStats(81, 102, 77, 85, 75, 85),
    attackRange: 1,
    baseAttackSpeed: 1.1,
    abilities: [
      createAbility('earth_power', '大地之力', '释放大地能量', 'active', 7, 45, 'area', 80)
    ],
    image: 'nidoking'
  },
  {
    id: 'clefairy',
    name: '皮皮',
    element: 'fairy',
    synergies: ['pokemon', 'fairy'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(70, 45, 48, 60, 65, 35),
    attackRange: 1,
    baseAttackSpeed: 0.9,
    abilities: [
      createAbility('sing', '唱歌', '让敌人睡眠', 'active', 6, 25, 'single')
    ],
    image: 'clefairy'
  },
  {
    id: 'jigglypuff',
    name: '胖丁',
    element: 'normal',
    synergies: ['pokemon', 'fairy'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(115, 45, 20, 45, 25, 20),
    attackRange: 1,
    baseAttackSpeed: 0.8,
    abilities: [
      createAbility('sing', '唱歌', '让敌人睡眠', 'active', 6, 25, 'single')
    ],
    image: 'jigglypuff'
  },
  {
    id: 'zubat',
    name: '超音蝠',
    element: 'poison',
    synergies: ['pokemon', 'poison', 'flying'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(40, 45, 35, 30, 40, 55),
    attackRange: 2,
    baseAttackSpeed: 1.2,
    abilities: [
      createAbility('supersonic', '超音波', '发射超音波', 'active', 4, 20, 'single')
    ],
    image: 'zubat'
  },
  {
    id: 'oddish',
    name: '走路草',
    element: 'grass',
    synergies: ['pokemon', 'grass', 'poison'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(45, 50, 55, 75, 65, 30),
    attackRange: 1,
    baseAttackSpeed: 0.9,
    abilities: [
      createAbility('absorb', '吸取', '吸取敌人生命', 'active', 4, 20, 'single', 25)
    ],
    image: 'oddish'
  },
  {
    id: 'venonat',
    name: '毛球',
    element: 'bug',
    synergies: ['pokemon', 'bug', 'poison'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(60, 55, 50, 40, 55, 45),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('confusion', '混乱', '让敌人混乱', 'active', 5, 20, 'single')
    ],
    image: 'venonat'
  },
  {
    id: 'diglett',
    name: '地鼠',
    element: 'ground',
    synergies: ['pokemon', 'ground'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(10, 55, 25, 35, 45, 95),
    attackRange: 1,
    baseAttackSpeed: 1.3,
    abilities: [
      createAbility('mud_slap', '泼沙', '用泥巴攻击', 'active', 3, 15, 'single', 20)
    ],
    image: 'diglett'
  },
  {
    id: 'meowth',
    name: '喵喵',
    element: 'normal',
    synergies: ['pokemon'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(40, 45, 35, 40, 40, 90),
    attackRange: 1,
    baseAttackSpeed: 1.2,
    abilities: [
      createAbility('pay_day', '聚宝功', '攻击并获得金币', 'active', 4, 20, 'single', 25)
    ],
    image: 'meowth'
  },
  {
    id: 'psyduck',
    name: '可达鸭',
    element: 'water',
    synergies: ['pokemon', 'water'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(50, 52, 48, 65, 50, 55),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('water_gun', '水枪', '喷射水柱', 'active', 3, 20, 'single', 25)
    ],
    image: 'psyduck'
  },
  {
    id: 'mankey',
    name: '猴怪',
    element: 'fighting',
    synergies: ['pokemon', 'fighting'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(40, 80, 35, 35, 45, 70),
    attackRange: 1,
    baseAttackSpeed: 1.1,
    abilities: [
      createAbility('low_kick', '踢倒', '低踢敌人', 'active', 3, 20, 'single', 30)
    ],
    image: 'mankey'
  },
  {
    id: 'growlithe',
    name: '卡蒂狗',
    element: 'fire',
    synergies: ['pokemon', 'fire'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(55, 70, 45, 70, 50, 60),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('ember', '火花', '喷出火焰', 'active', 3, 20, 'single', 25)
    ],
    image: 'growlithe'
  },
  {
    id: 'poliwag',
    name: '蚊香蝌蚪',
    element: 'water',
    synergies: ['pokemon', 'water'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(40, 50, 40, 40, 40, 90),
    attackRange: 1,
    baseAttackSpeed: 1.2,
    abilities: [
      createAbility('water_gun', '水枪', '喷射水柱', 'active', 3, 20, 'single', 25)
    ],
    image: 'poliwag'
  },
  {
    id: 'abra',
    name: '凯西',
    element: 'psychic',
    synergies: ['pokemon', 'psychic'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(25, 20, 15, 105, 55, 90),
    attackRange: 2,
    baseAttackSpeed: 1.2,
    abilities: [
      createAbility('teleport', '瞬间移动', '传送位置', 'active', 3, 15, 'self')
    ],
    image: 'abra'
  },
  {
    id: 'machop',
    name: '腕力',
    element: 'fighting',
    synergies: ['pokemon', 'fighting'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(70, 80, 50, 35, 35, 35),
    attackRange: 1,
    baseAttackSpeed: 0.9,
    abilities: [
      createAbility('low_sweep', '低扫', '扫击敌人', 'active', 3, 20, 'single', 30)
    ],
    image: 'machop'
  },
  {
    id: 'bellsprout',
    name: '喇叭芽',
    element: 'grass',
    synergies: ['pokemon', 'grass', 'poison'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(50, 75, 35, 70, 30, 40),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('vine_whip', '藤鞭', '用藤蔓攻击', 'active', 3, 20, 'single', 25)
    ],
    image: 'bellsprout'
  },
  {
    id: 'tentacool',
    name: '玛瑙水母',
    element: 'water',
    synergies: ['pokemon', 'water', 'poison'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(40, 40, 35, 50, 100, 70),
    attackRange: 1,
    baseAttackSpeed: 1.1,
    abilities: [
      createAbility('poison_sting', '毒针', '发射毒针', 'active', 3, 20, 'single', 20)
    ],
    image: 'tentacool'
  },
  {
    id: 'geodude',
    name: '小拳石',
    element: 'rock',
    synergies: ['pokemon', 'rock', 'ground'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(40, 80, 100, 30, 30, 20),
    attackRange: 1,
    baseAttackSpeed: 0.8,
    abilities: [
      createAbility('rock_throw', '落石', '投掷岩石', 'active', 3, 20, 'single', 25)
    ],
    image: 'geodude'
  },
  {
    id: 'ponyta',
    name: '小火马',
    element: 'fire',
    synergies: ['pokemon', 'fire'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(50, 85, 55, 65, 65, 90),
    attackRange: 1,
    baseAttackSpeed: 1.2,
    abilities: [
      createAbility('ember', '火花', '喷出火焰', 'active', 3, 20, 'single', 25)
    ],
    image: 'ponyta'
  },
  {
    id: 'slowpoke',
    name: '呆呆兽',
    element: 'water',
    synergies: ['pokemon', 'water', 'psychic'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(90, 65, 65, 40, 40, 15),
    attackRange: 1,
    baseAttackSpeed: 0.7,
    abilities: [
      createAbility('water_gun', '水枪', '喷射水柱', 'active', 3, 20, 'single', 25)
    ],
    image: 'slowpoke'
  },
  {
    id: 'magnemite',
    name: '小磁怪',
    element: 'electric',
    synergies: ['pokemon', 'electric', 'steel'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(25, 35, 70, 95, 55, 45),
    attackRange: 2,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('thunder_shock', '电击', '发射电击', 'active', 3, 20, 'single', 25)
    ],
    image: 'magnemite'
  },
  {
    id: 'farfetchd',
    name: '大葱鸭',
    element: 'normal',
    synergies: ['pokemon', 'flying'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(52, 65, 55, 58, 62, 60),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('cut', '居合斩', '用大葱攻击', 'active', 3, 20, 'single', 25)
    ],
    image: 'farfetchd'
  },
  {
    id: 'doduo',
    name: '嘟嘟',
    element: 'normal',
    synergies: ['pokemon', 'flying'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(35, 85, 45, 35, 35, 75),
    attackRange: 1,
    baseAttackSpeed: 1.1,
    abilities: [
      createAbility('peck', '啄', '用喙攻击', 'active', 3, 20, 'single', 25)
    ],
    image: 'doduo'
  },
  {
    id: 'seel',
    name: '小海狮',
    element: 'water',
    synergies: ['pokemon', 'water'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(65, 45, 55, 45, 70, 45),
    attackRange: 1,
    baseAttackSpeed: 0.9,
    abilities: [
      createAbility('water_gun', '水枪', '喷射水柱', 'active', 3, 20, 'single', 25)
    ],
    image: 'seel'
  },
  {
    id: 'grimer',
    name: '臭泥',
    element: 'poison',
    synergies: ['pokemon', 'poison'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(80, 80, 50, 40, 50, 25),
    attackRange: 1,
    baseAttackSpeed: 0.8,
    abilities: [
      createAbility('poison_gas', '毒瓦斯', '释放毒气', 'active', 4, 20, 'area')
    ],
    image: 'grimer'
  },
  {
    id: 'shellder',
    name: '大舌贝',
    element: 'water',
    synergies: ['pokemon', 'water'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(30, 65, 100, 45, 25, 40),
    attackRange: 1,
    baseAttackSpeed: 0.9,
    abilities: [
      createAbility('water_gun', '水枪', '喷射水柱', 'active', 3, 20, 'single', 25)
    ],
    image: 'shellder'
  },
  {
    id: 'gastly',
    name: '鬼斯',
    element: 'ghost',
    synergies: ['pokemon', 'ghost', 'poison'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(30, 35, 30, 100, 35, 80),
    attackRange: 2,
    baseAttackSpeed: 1.1,
    abilities: [
      createAbility('lick', '舌舔', '用舌头攻击', 'active', 3, 20, 'single', 20)
    ],
    image: 'gastly'
  },
  {
    id: 'onix',
    name: '大岩蛇',
    element: 'rock',
    synergies: ['pokemon', 'rock', 'ground'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(35, 45, 160, 30, 45, 70),
    attackRange: 2,
    baseAttackSpeed: 0.9,
    abilities: [
      createAbility('rock_slide', '岩石封锁', '投掷岩石', 'active', 5, 30, 'single', 40)
    ],
    image: 'onix'
  },
  {
    id: 'drowzee',
    name: '催眠貘',
    element: 'psychic',
    synergies: ['pokemon', 'psychic'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(60, 48, 45, 43, 90, 42),
    attackRange: 1,
    baseAttackSpeed: 0.9,
    abilities: [
      createAbility('hypnosis', '催眠术', '让敌人睡眠', 'active', 6, 25, 'single')
    ],
    image: 'drowzee'
  },
  {
    id: 'krabby',
    name: '大钳蟹',
    element: 'water',
    synergies: ['pokemon', 'water'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(30, 105, 90, 25, 25, 50),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('crabhammer', '蟹钳锤', '用大钳攻击', 'active', 4, 25, 'single', 40)
    ],
    image: 'krabby'
  },
  {
    id: 'voltorb',
    name: '霹雳电球',
    element: 'electric',
    synergies: ['pokemon', 'electric'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(40, 30, 50, 55, 55, 100),
    attackRange: 2,
    baseAttackSpeed: 1.3,
    abilities: [
      createAbility('spark', '电击', '发射电击', 'active', 3, 20, 'single', 25)
    ],
    image: 'voltorb'
  },
  {
    id: 'exeggcute',
    name: '蛋蛋',
    element: 'grass',
    synergies: ['pokemon', 'grass', 'psychic'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(60, 40, 80, 60, 45, 40),
    attackRange: 1,
    baseAttackSpeed: 0.9,
    abilities: [
      createAbility('confusion', '念力', '发射念力', 'active', 4, 25, 'single', 35)
    ],
    image: 'exeggcute'
  },
  {
    id: 'cubone',
    name: '卡拉卡拉',
    element: 'ground',
    synergies: ['pokemon', 'ground'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(50, 50, 95, 40, 50, 35),
    attackRange: 1,
    baseAttackSpeed: 0.9,
    abilities: [
      createAbility('bone_club', '骨棒', '用骨头攻击', 'active', 4, 25, 'single', 35)
    ],
    image: 'cubone'
  },
  {
    id: 'lickitung',
    name: '大舌头',
    element: 'normal',
    synergies: ['pokemon'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(90, 60, 75, 60, 75, 30),
    attackRange: 1,
    baseAttackSpeed: 0.8,
    abilities: [
      createAbility('lick', '舌舔', '用舌头攻击', 'active', 3, 20, 'single', 20)
    ],
    image: 'lickitung'
  },
  {
    id: 'koffing',
    name: '瓦斯弹',
    element: 'poison',
    synergies: ['pokemon', 'poison'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(40, 65, 95, 60, 45, 35),
    attackRange: 1,
    baseAttackSpeed: 0.9,
    abilities: [
      createAbility('sludge', '污泥', '发射污泥', 'active', 4, 25, 'single', 35)
    ],
    image: 'koffing'
  },
  {
    id: 'rhyhorn',
    name: '独角犀牛',
    element: 'ground',
    synergies: ['pokemon', 'ground', 'rock'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(80, 85, 95, 30, 30, 25),
    attackRange: 1,
    baseAttackSpeed: 0.8,
    abilities: [
      createAbility('horn_drill', '独角钻', '用角攻击', 'active', 5, 30, 'single', 45)
    ],
    image: 'rhyhorn'
  },
  {
    id: 'tangela',
    name: '蔓藤怪',
    element: 'grass',
    synergies: ['pokemon', 'grass'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(65, 55, 115, 100, 40, 60),
    attackRange: 1,
    baseAttackSpeed: 0.9,
    abilities: [
      createAbility('vine_whip', '藤鞭', '用藤蔓攻击', 'active', 3, 20, 'single', 25)
    ],
    image: 'tangela'
  },
  {
    id: 'kangaskhan',
    name: '袋兽',
    element: 'normal',
    synergies: ['pokemon'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(105, 95, 80, 40, 80, 90),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('comet_punch', '连续拳', '连续攻击', 'active', 5, 30, 'single', 45)
    ],
    image: 'kangaskhan'
  },
  {
    id: 'horsea',
    name: '墨海马',
    element: 'water',
    synergies: ['pokemon', 'water'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(30, 40, 70, 70, 25, 60),
    attackRange: 2,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('water_gun', '水枪', '喷射水柱', 'active', 3, 20, 'single', 25)
    ],
    image: 'horsea'
  },
  {
    id: 'goldeen',
    name: '角金鱼',
    element: 'water',
    synergies: ['pokemon', 'water'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(45, 67, 60, 35, 50, 63),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('peck', '啄', '用角攻击', 'active', 3, 20, 'single', 25)
    ],
    image: 'goldeen'
  },
  {
    id: 'staryu',
    name: '海星星',
    element: 'water',
    synergies: ['pokemon', 'water'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(30, 45, 55, 70, 55, 85),
    attackRange: 2,
    baseAttackSpeed: 1.1,
    abilities: [
      createAbility('water_gun', '水枪', '喷射水柱', 'active', 3, 20, 'single', 25)
    ],
    image: 'staryu'
  },
  {
    id: 'mrmime',
    name: '魔墙人偶',
    element: 'psychic',
    synergies: ['pokemon', 'psychic', 'fairy'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(40, 45, 65, 100, 120, 90),
    attackRange: 2,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('confusion', '念力', '发射念力', 'active', 4, 25, 'single', 35)
    ],
    image: 'mrmime'
  },
  {
    id: 'scyther',
    name: '飞天螳螂',
    element: 'bug',
    synergies: ['pokemon', 'bug', 'flying'],
    rarity: 'rare',
    cost: 3,
    baseStats: createStats(70, 110, 80, 55, 80, 105),
    attackRange: 1,
    baseAttackSpeed: 1.3,
    abilities: [
      createAbility('slash', '劈开', '用镰刀攻击', 'active', 5, 35, 'single', 60)
    ],
    image: 'scyther'
  },
  {
    id: 'jynx',
    name: '迷唇姐',
    element: 'ice',
    synergies: ['pokemon', 'ice', 'psychic'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(65, 50, 35, 115, 95, 95),
    attackRange: 1,
    baseAttackSpeed: 1.1,
    abilities: [
      createAbility('ice_punch', '冰冻拳', '用冰冻拳攻击', 'active', 5, 30, 'single', 45)
    ],
    image: 'jynx'
  },
  {
    id: 'electabuzz',
    name: '电击兽',
    element: 'electric',
    synergies: ['pokemon', 'electric'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(65, 83, 57, 95, 85, 105),
    attackRange: 2,
    baseAttackSpeed: 1.2,
    abilities: [
      createAbility('thunderbolt', '十万伏特', '强力电击', 'active', 6, 35, 'single', 60)
    ],
    image: 'electabuzz'
  },
  {
    id: 'magmar',
    name: '鸭嘴火兽',
    element: 'fire',
    synergies: ['pokemon', 'fire'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(65, 95, 57, 100, 85, 93),
    attackRange: 1,
    baseAttackSpeed: 1.1,
    abilities: [
      createAbility('fire_punch', '火焰拳', '用火焰拳攻击', 'active', 5, 30, 'single', 50)
    ],
    image: 'magmar'
  },
  {
    id: 'pinsir',
    name: '凯罗斯',
    element: 'bug',
    synergies: ['pokemon', 'bug'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(65, 125, 100, 55, 70, 85),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('vice_grip', '夹住', '用钳子攻击', 'active', 5, 30, 'single', 55)
    ],
    image: 'pinsir'
  },
  {
    id: 'tauros',
    name: '肯泰罗',
    element: 'normal',
    synergies: ['pokemon'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(75, 100, 95, 40, 70, 110),
    attackRange: 1,
    baseAttackSpeed: 1.2,
    abilities: [
      createAbility('tackle', '猛撞', '猛撞敌人', 'active', 5, 30, 'single', 45)
    ],
    image: 'tauros'
  },
  {
    id: 'magikarp',
    name: '鲤鱼王',
    element: 'water',
    synergies: ['pokemon', 'water'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(20, 10, 55, 15, 20, 80),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('splash', '跃起', '跃起攻击', 'active', 3, 15, 'single', 10)
    ],
    image: 'magikarp'
  },
  {
    id: 'gyarados',
    name: '暴鲤龙',
    element: 'water',
    synergies: ['pokemon', 'water', 'flying'],
    rarity: 'rare',
    cost: 3,
    baseStats: createStats(95, 125, 79, 60, 100, 81),
    attackRange: 2,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('hydro_pump', '水炮', '强力水柱', 'active', 7, 45, 'area', 85)
    ],
    image: 'gyarados'
  },
  {
    id: 'lapras',
    name: '拉普拉斯',
    element: 'water',
    synergies: ['pokemon', 'water', 'ice'],
    rarity: 'rare',
    cost: 3,
    baseStats: createStats(130, 85, 80, 85, 95, 60),
    attackRange: 2,
    baseAttackSpeed: 0.9,
    abilities: [
      createAbility('ice_beam', '冰冻光线', '发射冰冻光线', 'active', 6, 40, 'single', 70)
    ],
    image: 'lapras'
  },
  {
    id: 'ditto',
    name: '百变怪',
    element: 'normal',
    synergies: ['pokemon'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(48, 48, 48, 48, 48, 48),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('transform', '变身', '变身成其他宝可梦', 'active', 5, 30, 'self')
    ],
    image: 'ditto'
  },
  {
    id: 'eevee',
    name: '伊布',
    element: 'normal',
    synergies: ['pokemon'],
    rarity: 'common',
    cost: 1,
    baseStats: createStats(55, 55, 50, 45, 65, 55),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('tackle', '撞击', '撞击敌人', 'active', 3, 20, 'single', 25)
    ],
    image: 'eevee'
  },
  {
    id: 'vaporeon',
    name: '水伊布',
    element: 'water',
    synergies: ['pokemon', 'water'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(130, 65, 60, 110, 95, 65),
    attackRange: 2,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('hydro_pump', '水炮', '强力水柱', 'active', 6, 35, 'single', 65)
    ],
    image: 'vaporeon'
  },
  {
    id: 'jolteon',
    name: '雷伊布',
    element: 'electric',
    synergies: ['pokemon', 'electric'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(65, 65, 60, 110, 95, 130),
    attackRange: 2,
    baseAttackSpeed: 1.3,
    abilities: [
      createAbility('thunderbolt', '十万伏特', '强力电击', 'active', 5, 30, 'single', 60)
    ],
    image: 'jolteon'
  },
  {
    id: 'flareon',
    name: '火伊布',
    element: 'fire',
    synergies: ['pokemon', 'fire'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(65, 130, 60, 95, 110, 65),
    attackRange: 1,
    baseAttackSpeed: 1.1,
    abilities: [
      createAbility('fire_blitz', '闪焰冲锋', '猛冲攻击', 'active', 6, 35, 'single', 65)
    ],
    image: 'flareon'
  },
  {
    id: 'porygon',
    name: '多边兽',
    element: 'normal',
    synergies: ['pokemon'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(65, 60, 70, 85, 75, 40),
    attackRange: 2,
    baseAttackSpeed: 0.9,
    abilities: [
      createAbility('tri_attack', '三角攻击', '发射三角攻击', 'active', 5, 30, 'single', 50)
    ],
    image: 'porygon'
  },
  {
    id: 'omanyte',
    name: '菊石兽',
    element: 'rock',
    synergies: ['pokemon', 'rock', 'water'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(35, 40, 100, 90, 55, 35),
    attackRange: 2,
    baseAttackSpeed: 0.9,
    abilities: [
      createAbility('water_gun', '水枪', '喷射水柱', 'active', 4, 25, 'single', 35)
    ],
    image: 'omanyte'
  },
  {
    id: 'kabuto',
    name: '化石盔',
    element: 'rock',
    synergies: ['pokemon', 'rock', 'water'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(30, 80, 90, 55, 45, 55),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('scratch', '抓', '用爪子攻击', 'active', 3, 20, 'single', 25)
    ],
    image: 'kabuto'
  },
  {
    id: 'aerodactyl',
    name: '化石翼龙',
    element: 'rock',
    synergies: ['pokemon', 'rock', 'flying'],
    rarity: 'rare',
    cost: 3,
    baseStats: createStats(80, 105, 65, 60, 75, 130),
    attackRange: 2,
    baseAttackSpeed: 1.3,
    abilities: [
      createAbility('ancient_power', '原始之力', '释放原始能量', 'active', 6, 40, 'single', 65)
    ],
    image: 'aerodactyl'
  },
  {
    id: 'snorlax',
    name: '卡比兽',
    element: 'normal',
    synergies: ['pokemon'],
    rarity: 'rare',
    cost: 3,
    baseStats: createStats(160, 110, 65, 65, 110, 30),
    attackRange: 1,
    baseAttackSpeed: 0.8,
    abilities: [
      createAbility('body_slam', '泰山压顶', '用身体猛压', 'active', 7, 45, 'single', 75)
    ],
    image: 'snorlax'
  },
  {
    id: 'articuno',
    name: '急冻鸟',
    element: 'ice',
    synergies: ['pokemon', 'ice', 'flying', 'legendary'],
    rarity: 'epic',
    cost: 4,
    baseStats: createStats(90, 85, 100, 95, 125, 85),
    attackRange: 2,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('blizzard', '暴风雪', '召唤暴风雪', 'active', 8, 50, 'area', 90)
    ],
    image: 'articuno'
  },
  {
    id: 'zapdos',
    name: '闪电鸟',
    element: 'electric',
    synergies: ['pokemon', 'electric', 'flying', 'legendary'],
    rarity: 'epic',
    cost: 4,
    baseStats: createStats(90, 90, 85, 125, 90, 100),
    attackRange: 2,
    baseAttackSpeed: 1.1,
    abilities: [
      createAbility('thunder', '打雷', '召唤雷电', 'active', 8, 50, 'area', 85)
    ],
    image: 'zapdos'
  },
  {
    id: 'moltres',
    name: '火焰鸟',
    element: 'fire',
    synergies: ['pokemon', 'fire', 'flying', 'legendary'],
    rarity: 'epic',
    cost: 4,
    baseStats: createStats(90, 100, 90, 125, 85, 90),
    attackRange: 2,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('fire_spin', '火焰旋涡', '释放火焰旋涡', 'active', 8, 50, 'area', 95)
    ],
    image: 'moltres'
  },
  {
    id: 'dratini',
    name: '迷你龙',
    element: 'dragon',
    synergies: ['pokemon', 'dragon'],
    rarity: 'uncommon',
    cost: 2,
    baseStats: createStats(41, 64, 45, 50, 50, 50),
    attackRange: 1,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('wrap', '缠绕', '缠绕敌人', 'active', 4, 25, 'single')
    ],
    image: 'dratini'
  },
  {
    id: 'dragonair',
    name: '哈克龙',
    element: 'dragon',
    synergies: ['pokemon', 'dragon'],
    rarity: 'rare',
    cost: 3,
    baseStats: createStats(61, 84, 65, 70, 70, 70),
    attackRange: 2,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('dragon_rage', '龙之怒', '释放龙之怒', 'active', 6, 40, 'single', 65)
    ],
    image: 'dragonair'
  },
  {
    id: 'dragonite',
    name: '快龙',
    element: 'dragon',
    synergies: ['pokemon', 'dragon', 'flying'],
    rarity: 'epic',
    cost: 4,
    baseStats: createStats(91, 134, 95, 100, 100, 80),
    attackRange: 2,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('outrage', '逆鳞', '狂暴攻击', 'active', 9, 55, 'area', 110)
    ],
    image: 'dragonite'
  },
  {
    id: 'mewtwo',
    name: '超梦',
    element: 'psychic',
    synergies: ['pokemon', 'psychic', 'legendary'],
    rarity: 'legendary',
    cost: 5,
    baseStats: createStats(106, 110, 90, 154, 90, 130),
    attackRange: 2,
    baseAttackSpeed: 1.2,
    abilities: [
      createAbility('psycho_boost', '精神击破', '释放最强精神攻击', 'active', 10, 60, 'area', 130)
    ],
    image: 'mewtwo'
  },
  {
    id: 'mew',
    name: '梦幻',
    element: 'psychic',
    synergies: ['pokemon', 'psychic', 'mythic'],
    rarity: 'legendary',
    cost: 5,
    baseStats: createStats(100, 100, 100, 100, 100, 100),
    attackRange: 2,
    baseAttackSpeed: 1.0,
    abilities: [
      createAbility('transform', '变身', '变身成任意宝可梦', 'active', 8, 50, 'self')
    ],
    image: 'mew'
  }
]

export function getPokemonById(id: string): PokemonConfig | undefined {
  return POKEMON_DATABASE.find(p => p.id === id)
}

export function getPokemonsByRarity(rarity: Rarity): PokemonConfig[] {
  return POKEMON_DATABASE.filter(p => p.rarity === rarity)
}

export function getPokemonsByElement(element: ElementType): PokemonConfig[] {
  return POKEMON_DATABASE.filter(p => p.element === element)
}

export function getPokemonsBySynergy(synergy: SynergyType): PokemonConfig[] {
  return POKEMON_DATABASE.filter(p => p.synergies.includes(synergy))
}
