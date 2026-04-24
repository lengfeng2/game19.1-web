import type { BattleUnit, PokemonUnit, Player } from '@/types'
import { BOARD_ROWS, BOARD_COLS, ELEMENT_ADVANTAGE, ELEMENT_RESISTANCE, ELEMENT_IMMUNITY } from '@/types'
import { POKEMON_DATABASE, getPokemonById } from '@/data/pokemon'

class BattleService {
  private battleTick: number = 0
  private tickInterval: number = 100
  private isRunning: boolean = false

  createBattleUnit(pokemonUnit: PokemonUnit, isPlayerUnit: boolean, battleX?: number, battleY?: number): BattleUnit {
    return {
      ...JSON.parse(JSON.stringify(pokemonUnit)),
      isPlayerUnit,
      battlePosition: battleX !== undefined && battleY !== undefined ? { x: battleX, y: battleY } : undefined,
      isStunned: false,
      isSilenced: false,
      isTaunted: false,
      taunter: undefined
    }
  }

  getBattleUnitsFromPlayer(player: Player, isPlayerUnit: boolean): BattleUnit[] {
    const units: BattleUnit[] = []
    for (let row = 0; row < BOARD_ROWS; row++) {
      for (let col = 0; col < BOARD_COLS; col++) {
        const unit = player.board[row][col]
        if (unit) {
          const battleX = isPlayerUnit ? col : BOARD_COLS - 1 - col
          const battleY = row
          units.push(this.createBattleUnit(unit, isPlayerUnit, battleX, battleY))
        }
      }
    }
    return units
  }

  createPvEEnemies(wave: number): BattleUnit[] {
    const waveData = {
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
    
    const pokemonIds = waveData[Math.min(wave, 10) as keyof typeof waveData] || waveData[1]
    const enemies: BattleUnit[] = []
    
    for (let i = 0; i < pokemonIds.length; i++) {
      const pokemonId = pokemonIds[i]
      const pokemon = getPokemonById(pokemonId)
      if (!pokemon) continue
      
      const star = Math.min(1 + Math.floor(wave / 3), 3)
      const starMultiplier = 1 + (star - 1) * 0.5
      const waveMultiplier = 1 + (wave - 1) * 0.1
      
      const unit: BattleUnit = {
        id: `enemy_${Date.now()}_${i}`,
        pokemonId: pokemon.id,
        name: pokemon.name,
        element: pokemon.element,
        synergies: pokemon.synergies,
        rarity: pokemon.rarity,
        cost: pokemon.cost,
        stats: {
          hp: Math.floor(pokemon.baseStats.hp * starMultiplier * waveMultiplier),
          attack: Math.floor(pokemon.baseStats.attack * starMultiplier * waveMultiplier),
          defense: Math.floor(pokemon.baseStats.defense * starMultiplier * waveMultiplier),
          specialAttack: Math.floor(pokemon.baseStats.specialAttack * starMultiplier * waveMultiplier),
          specialDefense: Math.floor(pokemon.baseStats.specialDefense * starMultiplier * waveMultiplier),
          speed: Math.floor(pokemon.baseStats.speed * starMultiplier)
        },
        currentHp: Math.floor(pokemon.baseStats.hp * starMultiplier * waveMultiplier),
        maxHp: Math.floor(pokemon.baseStats.hp * starMultiplier * waveMultiplier),
        level: star,
        star,
        position: undefined,
        battlePosition: { x: BOARD_COLS - 1 - (i % 4), y: 2 + Math.floor(i / 4) * 2 },
        equipment: [],
        buffs: [],
        deBuffs: [],
        isAlive: true,
        attackRange: pokemon.attackRange,
        attackCooldown: 1 / pokemon.baseAttackSpeed,
        currentCooldown: 0,
        abilities: [...pokemon.abilities],
        image: pokemon.image,
        isPlayerUnit: false,
        isStunned: false,
        isSilenced: false,
        isTaunted: false,
        taunter: undefined
      }
      
      enemies.push(unit)
    }
    
    return enemies
  }

  calculateElementalMultiplier(attacker: BattleUnit, defender: BattleUnit): number {
    const attackerElement = attacker.element
    const defenderElement = defender.element
    
    if (ELEMENT_IMMUNITY[defenderElement]?.includes(attackerElement)) {
      return 0
    }
    
    let multiplier = 1
    
    if (ELEMENT_ADVANTAGE[attackerElement]?.includes(defenderElement)) {
      multiplier *= 1.5
    }
    
    if (ELEMENT_RESISTANCE[defenderElement]?.includes(attackerElement)) {
      multiplier *= 0.5
    }
    
    return multiplier
  }

  calculateDamage(attacker: BattleUnit, defender: BattleUnit, baseDamage: number, isSpecial: boolean = false): number {
    const elementalMultiplier = this.calculateElementalMultiplier(attacker, defender)
    
    let damage: number
    if (isSpecial) {
      const attackStat = attacker.stats.specialAttack
      const defenseStat = defender.stats.specialDefense
      damage = (2 * attacker.star * baseDamage * (attackStat / defenseStat) / 50 + 2) * elementalMultiplier
    } else {
      const attackStat = attacker.stats.attack
      const defenseStat = defender.stats.defense
      damage = (2 * attacker.star * baseDamage * (attackStat / defenseStat) / 50 + 2) * elementalMultiplier
    }
    
    return Math.max(1, Math.floor(damage))
  }

  findTarget(attacker: BattleUnit, allTargets: BattleUnit[]): BattleUnit | null {
    const livingTargets = allTargets.filter(t => t.isAlive && t.isPlayerUnit !== attacker.isPlayerUnit)
    
    if (livingTargets.length === 0) return null
    
    if (attacker.isTaunted && attacker.taunter && attacker.taunter.isAlive) {
      return attacker.taunter
    }
    
    if (!attacker.battlePosition) {
      return livingTargets[Math.floor(Math.random() * livingTargets.length)]
    }
    
    const inRange = livingTargets.filter(target => {
      if (!target.battlePosition) return false
      const distance = Math.abs(target.battlePosition.x - attacker.battlePosition.x) + 
                       Math.abs(target.battlePosition.y - attacker.battlePosition.y)
      return distance <= attacker.attackRange
    })
    
    if (inRange.length > 0) {
      return inRange[0]
    }
    
    return livingTargets[0]
  }

  applyDamage(target: BattleUnit, damage: number): void {
    target.currentHp = Math.max(0, target.currentHp - damage)
    if (target.currentHp <= 0) {
      target.isAlive = false
    }
  }

  processTick(playerUnits: BattleUnit[], enemyUnits: BattleUnit[]): { logs: string[], isFinished: boolean } {
    const logs: string[] = []
    const allUnits = [...playerUnits, ...enemyUnits]
    
    const aliveUnits = allUnits.filter(u => u.isAlive)
    aliveUnits.sort((a, b) => b.stats.speed - a.stats.speed)
    
    for (const unit of aliveUnits) {
      if (!unit.isAlive) continue
      
      if (unit.isStunned) {
        logs.push(`${unit.name} 被眩晕，无法行动`)
        continue
      }
      
      const targets = unit.isPlayerUnit ? enemyUnits : playerUnits
      const target = this.findTarget(unit, targets)
      
      if (!target) continue
      
      unit.currentCooldown -= this.tickInterval / 1000
      
      if (unit.currentCooldown <= 0) {
        const isSpecial = unit.stats.specialAttack > unit.stats.attack
        const baseDamage = isSpecial ? unit.stats.specialAttack : unit.stats.attack
        const damage = this.calculateDamage(unit, target, baseDamage, isSpecial)
        
        this.applyDamage(target, damage)
        logs.push(`${unit.name} 攻击 ${target.name}，造成 ${damage} 点伤害`)
        
        if (!target.isAlive) {
          logs.push(`${target.name} 被击败！`)
        }
        
        unit.currentCooldown = unit.attackCooldown
      }
    }
    
    const playerAlive = playerUnits.some(u => u.isAlive)
    const enemyAlive = enemyUnits.some(u => u.isAlive)
    
    const isFinished = !playerAlive || !enemyAlive
    
    return { logs, isFinished }
  }

  calculateLoseDamage(survivingEnemies: BattleUnit[]): number {
    const aliveEnemies = survivingEnemies.filter(u => u.isAlive)
    let damage = 0
    
    for (const enemy of aliveEnemies) {
      damage += enemy.star * 2 + Math.floor(enemy.currentHp / 20)
    }
    
    return Math.max(1, damage)
  }

  getBattleResult(playerUnits: BattleUnit[], enemyUnits: BattleUnit[]): 'player' | 'enemy' | 'draw' {
    const playerAlive = playerUnits.some(u => u.isAlive)
    const enemyAlive = enemyUnits.some(u => u.isAlive)
    
    if (playerAlive && !enemyAlive) return 'player'
    if (!playerAlive && enemyAlive) return 'enemy'
    return 'draw'
  }
}

export const battleService = new BattleService()
