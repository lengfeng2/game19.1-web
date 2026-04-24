import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { GameState, Player, PokemonUnit, BattleUnit, BattleState, GameResult, LeaderboardEntry } from '@/types'
import { BOARD_ROWS, BOARD_COLS, BENCH_SIZE, LEVEL_EXP_REQUIREMENTS, BASE_INTEREST, MAX_INTEREST, INTEREST_PER_10_GOLD, REFRESH_COST_BASE, BUY_EXP_COST, EXP_PER_BUY } from '@/types'
import { getPokemonById, POKEMON_DATABASE } from '@/data/pokemon'
import { battleService } from '@/services/battleService'

export const useGameStore = defineStore('game', () => {
  const gameState = ref<GameState>({
    phase: 'waiting',
    round: 1,
    turn: 1,
    isPvE: true,
    isPvP: false,
    battleLog: [],
    autoBattle: false,
    gameSpeed: 1
  })

  const player = ref<Player>({
    id: 'player_1',
    name: '玩家',
    avatar: 'default',
    gold: 50,
    hp: 100,
    maxHp: 100,
    level: 1,
    exp: 0,
    expToNext: LEVEL_EXP_REQUIREMENTS[1],
    shopLevel: 1,
    board: Array(BOARD_ROWS).fill(null).map(() => Array(BOARD_COLS).fill(null)),
    bench: Array(BENCH_SIZE).fill(null),
    activeSynergies: {},
    synergyBonuses: {},
    isAlive: true,
    wins: 0,
    losses: 0,
    streak: 0,
    streakType: 'none'
  })

  const opponent = ref<Player | null>(null)
  const battleState = ref<BattleState | null>(null)
  const gameResult = ref<GameResult | null>(null)
  const leaderboard = ref<LeaderboardEntry[]>([])

  const currentGold = computed(() => player.value.gold)
  const currentHp = computed(() => player.value.hp)
  const currentLevel = computed(() => player.value.level)
  const currentExp = computed(() => player.value.exp)
  const expToNext = computed(() => player.value.expToNext)
  const shopLevel = computed(() => player.value.shopLevel)
  const isGameOver = computed(() => gameState.value.phase === 'gameover' || !player.value.isAlive)

  function calculateInterest(): number {
    const interest = Math.min(
      BASE_INTEREST + Math.floor(player.value.gold / 10) * INTEREST_PER_10_GOLD,
      MAX_INTEREST
    )
    return interest
  }

  function addGold(amount: number): void {
    player.value.gold += amount
  }

  function spendGold(amount: number): boolean {
    if (player.value.gold >= amount) {
      player.value.gold -= amount
      return true
    }
    return false
  }

  function takeDamage(amount: number): void {
    player.value.hp = Math.max(0, player.value.hp - amount)
    if (player.value.hp <= 0) {
      player.value.isAlive = false
      gameState.value.phase = 'gameover'
    }
  }

  function healHp(amount: number): void {
    player.value.hp = Math.min(player.value.maxHp, player.value.hp + amount)
  }

  function addExp(amount: number): void {
    player.value.exp += amount
    while (player.value.exp >= player.value.expToNext && player.value.level < 9) {
      player.value.exp -= player.value.expToNext
      player.value.level += 1
      player.value.expToNext = LEVEL_EXP_REQUIREMENTS[player.value.level] || 999
      player.value.shopLevel = Math.min(player.value.level, 5)
    }
  }

  function buyExp(): boolean {
    if (spendGold(BUY_EXP_COST)) {
      addExp(EXP_PER_BUY)
      return true
    }
    return false
  }

  function getRefreshCost(): number {
    return REFRESH_COST_BASE
  }

  function canRefresh(): boolean {
    return player.value.gold >= getRefreshCost()
  }

  function createPokemonUnit(pokemonId: string, star: number = 1): PokemonUnit | null {
    const pokemon = getPokemonById(pokemonId)
    if (!pokemon) return null

    const starMultiplier = 1 + (star - 1) * 0.5
    const stats = {
      hp: Math.floor(pokemon.baseStats.hp * starMultiplier),
      attack: Math.floor(pokemon.baseStats.attack * starMultiplier),
      defense: Math.floor(pokemon.baseStats.defense * starMultiplier),
      specialAttack: Math.floor(pokemon.baseStats.specialAttack * starMultiplier),
      specialDefense: Math.floor(pokemon.baseStats.specialDefense * starMultiplier),
      speed: Math.floor(pokemon.baseStats.speed * starMultiplier)
    }

    return {
      id: `${pokemonId}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      pokemonId: pokemon.id,
      name: pokemon.name,
      element: pokemon.element,
      synergies: pokemon.synergies,
      rarity: pokemon.rarity,
      cost: pokemon.cost,
      stats,
      currentHp: stats.hp,
      maxHp: stats.hp,
      level: star,
      star,
      position: undefined,
      equipment: [],
      buffs: [],
      deBuffs: [],
      isAlive: true,
      attackRange: pokemon.attackRange,
      attackCooldown: 1 / pokemon.baseAttackSpeed,
      currentCooldown: 0,
      abilities: [...pokemon.abilities],
      image: pokemon.image
    }
  }

  function addToBench(unit: PokemonUnit): boolean {
    const emptyIndex = player.value.bench.findIndex(slot => slot === null)
    if (emptyIndex !== -1) {
      player.value.bench[emptyIndex] = unit
      return true
    }
    return false
  }

  function removeFromBench(index: number): PokemonUnit | null {
    if (index >= 0 && index < BENCH_SIZE && player.value.bench[index]) {
      const unit = player.value.bench[index]
      player.value.bench[index] = null
      return unit
    }
    return null
  }

  function placeOnBoard(unit: PokemonUnit, row: number, col: number): boolean {
    if (row < 0 || row >= BOARD_ROWS || col < 0 || col >= BOARD_COLS) return false
    if (player.value.board[row][col] !== null) return false
    
    player.value.board[row][col] = unit
    unit.position = { row, col }
    return true
  }

  function removeFromBoard(row: number, col: number): PokemonUnit | null {
    if (row < 0 || row >= BOARD_ROWS || col < 0 || col >= BOARD_COLS) return null
    const unit = player.value.board[row][col]
    if (unit) {
      player.value.board[row][col] = null
      unit.position = undefined
    }
    return unit
  }

  function getBoardUnits(): PokemonUnit[] {
    const units: PokemonUnit[] = []
    for (let row = 0; row < BOARD_ROWS; row++) {
      for (let col = 0; col < BOARD_COLS; col++) {
        const unit = player.value.board[row][col]
        if (unit) {
          units.push(unit)
        }
      }
    }
    return units
  }

  function getBenchUnits(): PokemonUnit[] {
    return player.value.bench.filter((unit): unit is PokemonUnit => unit !== null)
  }

  function moveUnit(fromBenchIndex: number, toRow: number, toCol: number): boolean {
    const unit = removeFromBench(fromBenchIndex)
    if (!unit) return false
    
    if (player.value.board[toRow][toCol] !== null) {
      const existingUnit = removeFromBoard(toRow, toCol)
      if (existingUnit) {
        addToBench(existingUnit)
      }
    }
    
    return placeOnBoard(unit, toRow, toCol)
  }

  function moveUnitOnBoard(fromRow: number, fromCol: number, toRow: number, toCol: number): boolean {
    const fromUnit = removeFromBoard(fromRow, fromCol)
    if (!fromUnit) return false
    
    const toUnit = removeFromBoard(toRow, toCol)
    
    placeOnBoard(fromUnit, toRow, toCol)
    if (toUnit) {
      placeOnBoard(toUnit, fromRow, fromCol)
    }
    
    return true
  }

  function moveFromBoardToBench(row: number, col: number, benchIndex: number): boolean {
    const unit = removeFromBoard(row, col)
    if (!unit) return false
    
    const existingUnit = player.value.bench[benchIndex]
    player.value.bench[benchIndex] = unit
    
    if (existingUnit) {
      placeOnBoard(existingUnit, row, col)
    }
    
    return true
  }

  function sellUnit(unitId: string): number {
    for (let i = 0; i < BENCH_SIZE; i++) {
      if (player.value.bench[i]?.id === unitId) {
        const unit = player.value.bench[i]!
        player.value.bench[i] = null
        const sellPrice = Math.floor(unit.cost * 0.5 * unit.star)
        addGold(sellPrice)
        return sellPrice
      }
    }
    
    for (let row = 0; row < BOARD_ROWS; row++) {
      for (let col = 0; col < BOARD_COLS; col++) {
        if (player.value.board[row][col]?.id === unitId) {
          const unit = player.value.board[row][col]!
          player.value.board[row][col] = null
          const sellPrice = Math.floor(unit.cost * 0.5 * unit.star)
          addGold(sellPrice)
          return sellPrice
        }
      }
    }
    
    return 0
  }

  function findMergeableUnits(pokemonId: string): PokemonUnit[] {
    const units: PokemonUnit[] = []
    
    for (let i = 0; i < BENCH_SIZE; i++) {
      const unit = player.value.bench[i]
      if (unit && unit.pokemonId === pokemonId && unit.star < 3) {
        units.push(unit)
      }
    }
    
    return units
  }

  function canMerge(pokemonId: string, targetStar: number = 2): boolean {
    const units = findMergeableUnits(pokemonId)
    const sameStarUnits = units.filter(u => u.star === targetStar - 1)
    return sameStarUnits.length >= 3
  }

  function mergeUnits(pokemonId: string, targetStar: number = 2): PokemonUnit | null {
    if (!canMerge(pokemonId, targetStar)) return null
    
    const unitsToMerge: PokemonUnit[] = []
    const indicesToRemove: number[] = []
    
    for (let i = 0; i < BENCH_SIZE && unitsToMerge.length < 3; i++) {
      const unit = player.value.bench[i]
      if (unit && unit.pokemonId === pokemonId && unit.star === targetStar - 1) {
        unitsToMerge.push(unit)
        indicesToRemove.push(i)
      }
    }
    
    if (unitsToMerge.length < 3) return null
    
    for (const index of indicesToRemove.sort((a, b) => b - a)) {
      player.value.bench[index] = null
    }
    
    const newUnit = createPokemonUnit(pokemonId, targetStar)
    if (newUnit) {
      addToBench(newUnit)
    }
    
    return newUnit
  }

  function updateSynergies(): void {
    const synergies: { [key: string]: number } = {}
    const boardUnits = getBoardUnits()
    
    for (const unit of boardUnits) {
      for (const synergy of unit.synergies) {
        synergies[synergy] = (synergies[synergy] || 0) + 1
      }
    }
    
    player.value.activeSynergies = synergies
  }

  function startPreparePhase(): void {
    gameState.value.phase = 'prepare'
    
    const interest = calculateInterest()
    addGold(interest)
    
    const baseGold = 5 + Math.min(gameState.value.round - 1, 5)
    addGold(baseGold)
    
    if (player.value.streakType === 'win' && player.value.streak >= 2) {
      addGold(Math.min(player.value.streak, 5))
    } else if (player.value.streakType === 'loss' && player.value.streak >= 2) {
      addGold(Math.min(player.value.streak, 5))
    }
    
    updateSynergies()
  }

  function startBattlePhase(isPvE: boolean = true): void {
    gameState.value.phase = 'battle'
    gameState.value.isPvE = isPvE
    gameState.value.isPvP = !isPvE
    
    const playerUnits = getBoardUnits().map(unit => ({
      ...JSON.parse(JSON.stringify(unit)),
      isPlayerUnit: true,
      isStunned: false,
      isSilenced: false,
      isTaunted: false
    })) as BattleUnit[]
    
    let enemyUnits: BattleUnit[] = []
    
    if (isPvE) {
      const wave = gameState.value.round
      enemyUnits = battleService.createPvEEnemies(wave)
    } else if (opponent.value) {
      enemyUnits = battleService.getBattleUnitsFromPlayer(opponent.value, false)
    }
    
    battleState.value = {
      playerUnits,
      enemyUnits,
      isRunning: true,
      winner: null,
      damageDealtToPlayer: 0,
      damageDealtToEnemy: 0
    }
  }

  function finishBattle(winner: 'player' | 'enemy' | 'draw'): void {
    if (!battleState.value) return
    
    battleState.value.winner = winner
    battleState.value.isRunning = false
    gameState.value.phase = 'results'
    
    if (winner === 'enemy' || winner === 'draw') {
      const damage = battleService.calculateLoseDamage(battleState.value.enemyUnits)
      takeDamage(damage)
      
      if (winner === 'enemy') {
        player.value.losses++
        if (player.value.streakType === 'win') {
          player.value.streak = 0
        }
        player.value.streakType = 'loss'
        player.value.streak++
      }
    }
    
    if (winner === 'player') {
      player.value.wins++
      if (player.value.streakType === 'loss') {
        player.value.streak = 0
      }
      player.value.streakType = 'win'
      player.value.streak++
    }
  }

  function advanceRound(): void {
    gameState.value.round++
    gameState.value.turn++
  }

  function resetGame(): void {
    gameState.value = {
      phase: 'waiting',
      round: 1,
      turn: 1,
      isPvE: true,
      isPvP: false,
      battleLog: [],
      autoBattle: false,
      gameSpeed: 1
    }
    
    player.value = {
      id: 'player_1',
      name: '玩家',
      avatar: 'default',
      gold: 50,
      hp: 100,
      maxHp: 100,
      level: 1,
      exp: 0,
      expToNext: LEVEL_EXP_REQUIREMENTS[1],
      shopLevel: 1,
      board: Array(BOARD_ROWS).fill(null).map(() => Array(BOARD_COLS).fill(null)),
      bench: Array(BENCH_SIZE).fill(null),
      activeSynergies: {},
      synergyBonuses: {},
      isAlive: true,
      wins: 0,
      losses: 0,
      streak: 0,
      streakType: 'none'
    }
    
    opponent.value = null
    battleState.value = null
    gameResult.value = null
  }

  function setGameResult(result: GameResult): void {
    gameResult.value = result
  }

  function updateLeaderboard(entries: LeaderboardEntry[]): void {
    leaderboard.value = entries
  }

  return {
    gameState,
    player,
    opponent,
    battleState,
    gameResult,
    leaderboard,
    currentGold,
    currentHp,
    currentLevel,
    currentExp,
    expToNext,
    shopLevel,
    isGameOver,
    calculateInterest,
    addGold,
    spendGold,
    takeDamage,
    healHp,
    addExp,
    buyExp,
    getRefreshCost,
    canRefresh,
    createPokemonUnit,
    addToBench,
    removeFromBench,
    placeOnBoard,
    removeFromBoard,
    getBoardUnits,
    getBenchUnits,
    moveUnit,
    moveUnitOnBoard,
    moveFromBoardToBench,
    sellUnit,
    findMergeableUnits,
    canMerge,
    mergeUnits,
    updateSynergies,
    startPreparePhase,
    startBattlePhase,
    finishBattle,
    advanceRound,
    resetGame,
    setGameResult,
    updateLeaderboard
  }
})
