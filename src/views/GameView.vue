<template>
  <div class="game-container">
    <div class="top-bar">
      <div class="player-info">
        <div class="avatar">
          <span class="avatar-icon">👤</span>
        </div>
        <div class="info-details">
          <div class="name">{{ player.name }}</div>
          <div class="stats">
            <span class="hp">❤️ {{ currentHp }}/{{ player.maxHp }}</span>
            <span class="wins">🏆 {{ player.wins }}</span>
            <span class="losses">💀 {{ player.losses }}</span>
            <span class="streak" :class="player.streakType">{{ player.streakType === 'win' ? '🔥' : '💔' }} {{ player.streak }}</span>
          </div>
        </div>
      </div>
      
      <div class="round-info">
        <div class="round-number">回合 {{ gameState.round }}</div>
        <div class="phase" :class="gameState.phase">
          {{ phaseText }}
        </div>
      </div>
      
      <div class="gold-info">
        <div class="gold-amount">💰 {{ currentGold }}</div>
        <div class="gold-interest">利息: +{{ interest }}</div>
      </div>
      
      <div class="level-info">
        <div class="level-number">Lv.{{ currentLevel }}</div>
        <div class="exp-bar">
          <div class="exp-fill" :style="{ width: expPercent + '%' }"></div>
        </div>
        <button @click="buyExperience" class="btn-buy-exp" :disabled="!canBuyExp">
          购买经验 ({{ BUY_EXP_COST }})
        </button>
      </div>
      
      <div class="controls">
        <button @click="toggleAutoBattle" class="btn-auto" :class="{ active: gameState.autoBattle }">
          {{ gameState.autoBattle ? '⚡ 自动战斗' : '🎮 手动战斗' }}
        </button>
        <button @click="openLeaderboard" class="btn-leaderboard">
          🏆 排行榜
        </button>
      </div>
    </div>
    
    <div class="main-content">
      <div class="left-panel">
        <div class="synergy-panel">
          <h3>激活的羁绊</h3>
          <div class="synergy-list">
            <div 
              v-for="(count, synergy) in player.activeSynergies" 
              :key="synergy"
              class="synergy-item"
              :class="{ active: isSynergyActive(synergy, count) }"
            >
              <span class="synergy-name">{{ synergyName(synergy) }}</span>
              <span class="synergy-count">{{ count }}/{{ nextSynergyRequirement(synergy, count) }}</span>
            </div>
            <div v-if="Object.keys(player.activeSynergies).length === 0" class="empty-synergies">
              暂无激活的羁绊
            </div>
          </div>
        </div>
        
        <div class="element-panel">
          <h3>属性克制</h3>
          <div class="element-info">
            <div class="element-advantage">
              <span class="label">克制:</span>
              <span v-for="element in playerElementAdvantages" :key="element" class="element-tag advantage">
                {{ elementIcon(element) }}
              </span>
            </div>
            <div class="element-disadvantage">
              <span class="label">被克制:</span>
              <span v-for="element in playerElementDisadvantages" :key="element" class="element-tag disadvantage">
                {{ elementIcon(element) }}
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="game-area">
        <div ref="gameCanvasContainer" class="canvas-container"></div>
        
        <div class="battle-info" v-if="gameState.phase === 'battle'">
          <div class="battle-status">
            <span>战斗进行中...</span>
            <button v-if="!gameState.autoBattle" @click="skipBattle" class="btn-skip">
              跳过战斗
            </button>
          </div>
        </div>
        
        <div class="phase-actions" v-if="gameState.phase === 'prepare'">
          <button @click="startBattle" class="btn-start-battle">
            ⚔️ 开始战斗
          </button>
        </div>
      </div>
      
      <div class="right-panel">
        <div class="shop-panel">
          <h3>商店 (等级 {{ player.shopLevel }})</h3>
          <div class="shop-items">
            <div 
              v-for="(item, index) in shopItems" 
              :key="item.id"
              class="shop-item"
              :class="{ sold: !item.isAvailable, canAfford: canBuy(index) }"
              @click="buyItem(index)"
            >
              <div class="shop-card" :class="item.pokemon.rarity">
                <div class="pokemon-icon">{{ getElementIcon(item.pokemon.element) }}</div>
                <div class="pokemon-name">{{ item.pokemon.name }}</div>
                <div class="pokemon-cost">💰 {{ item.cost }}</div>
              </div>
            </div>
          </div>
          <div class="shop-actions">
            <button @click="refreshShop" class="btn-refresh" :disabled="!canRefresh">
              🔄 刷新 ({{ refreshCost }})
            </button>
          </div>
        </div>
        
        <div class="bench-panel">
          <h3>备战区</h3>
          <div class="bench-info">
            <span>{{ benchUnits.length }}/{{ BENCH_SIZE }}</span>
          </div>
          <div class="selected-unit" v-if="selectedUnit">
            <div class="unit-details">
              <div class="unit-header">
                <span class="unit-name">{{ selectedUnit.name }}</span>
                <span class="unit-star">{{ '★'.repeat(selectedUnit.star) }}</span>
              </div>
              <div class="unit-stats">
                <div class="stat">❤️ {{ selectedUnit.currentHp }}/{{ selectedUnit.maxHp }}</div>
                <div class="stat">⚔️ {{ selectedUnit.stats.attack }}</div>
                <div class="stat">🛡️ {{ selectedUnit.stats.defense }}</div>
                <div class="stat">✨ {{ selectedUnit.stats.specialAttack }}</div>
                <div class="stat">🔮 {{ selectedUnit.stats.specialDefense }}</div>
                <div class="stat">💨 {{ selectedUnit.stats.speed }}</div>
              </div>
              <div class="unit-actions">
                <button @click="sellSelectedUnit" class="btn-sell">
                  出售 (+{{ sellPrice }})
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="bottom-bar">
      <div class="equipment-panel">
        <h4>背包</h4>
        <div class="equipment-slots">
          <div v-for="i in 6" :key="i" class="equipment-slot">
            <span class="slot-icon">📦</span>
          </div>
        </div>
      </div>
      
      <div class="chat-panel">
        <h4>聊天</h4>
        <div class="chat-messages">
          <div class="chat-message" v-for="msg in chatMessages" :key="msg.timestamp">
            <span class="sender">{{ msg.sender }}:</span>
            <span class="text">{{ msg.text }}</span>
          </div>
        </div>
        <div class="chat-input">
          <input v-model="chatInput" @keyup.enter="sendChat" placeholder="输入消息..." />
          <button @click="sendChat">发送</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '@/stores/gameStore'
import { useShopStore } from '@/stores/shopStore'
import { GameEngine } from '@/game/GameEngine'
import { battleService } from '@/services/battleService'
import type { PokemonUnit, SynergyType, ElementType } from '@/types'
import { SYNERGY_CONFIG, ELEMENT_ADVANTAGE, ELEMENT_RESISTANCE, BUY_EXP_COST, BENCH_SIZE } from '@/types'

const router = useRouter()
const gameStore = useGameStore()
const shopStore = useShopStore()

const gameCanvasContainer = ref<HTMLElement | null>(null)
let gameEngine: GameEngine | null = null

const selectedUnit = ref<PokemonUnit | null>(null)
const chatInput = ref('')
const chatMessages = ref<{ sender: string; text: string; timestamp: number }[]>([])

const player = computed(() => gameStore.player)
const gameState = computed(() => gameStore.gameState)
const currentGold = computed(() => gameStore.currentGold)
const currentHp = computed(() => gameStore.currentHp)
const currentLevel = computed(() => gameStore.currentLevel)
const currentExp = computed(() => gameStore.currentExp)
const expToNext = computed(() => gameStore.expToNext)
const shopItems = computed(() => shopStore.shopItems)
const refreshCost = computed(() => shopStore.refreshCost)
const canRefresh = computed(() => shopStore.canRefresh() && gameStore.currentGold >= shopStore.refreshCost)
const canBuyExp = computed(() => gameStore.currentGold >= BUY_EXP_COST)
const benchUnits = computed(() => gameStore.getBenchUnits())
const boardUnits = computed(() => gameStore.getBoardUnits())

const expPercent = computed(() => {
  return (currentExp.value / expToNext.value * 100)
})

const interest = computed(() => gameStore.calculateInterest())

const phaseText = computed(() => {
  switch (gameState.value.phase) {
    case 'waiting': return '等待中...'
    case 'prepare': return '准备阶段'
    case 'battle': return '战斗阶段'
    case 'results': return '结算阶段'
    case 'gameover': return '游戏结束'
    default: return '准备阶段'
  }
})

const sellPrice = computed(() => {
  if (!selectedUnit.value) return 0
  return Math.floor(selectedUnit.value.cost * 0.5 * selectedUnit.value.star)
})

const playerElementAdvantages = computed(() => {
  const elements = new Set<ElementType>()
  const advantages = new Set<ElementType>()
  
  for (const unit of boardUnits.value) {
    elements.add(unit.element)
  }
  
  for (const element of elements) {
    const adv = ELEMENT_ADVANTAGE[element] || []
    for (const e of adv) {
      advantages.add(e)
    }
  }
  
  return Array.from(advantages)
})

const playerElementDisadvantages = computed(() => {
  const elements = new Set<ElementType>()
  const disadvantages = new Set<ElementType>()
  
  for (const unit of boardUnits.value) {
    elements.add(unit.element)
  }
  
  for (const [attacker, defenders] of Object.entries(ELEMENT_ADVANTAGE)) {
    for (const defender of defenders) {
      if (elements.has(defender as ElementType)) {
        disadvantages.add(attacker as ElementType)
      }
    }
  }
  
  return Array.from(disadvantages)
})

function isSynergyActive(synergy: string, count: number): boolean {
  const config = SYNERGY_CONFIG[synergy as SynergyType]
  if (!config) return false
  return config.required.some(req => count >= req)
}

function nextSynergyRequirement(synergy: string, count: number): number {
  const config = SYNERGY_CONFIG[synergy as SynergyType]
  if (!config) return count
  const next = config.required.find(req => req > count)
  return next || config.required[config.required.length - 1]
}

function synergyName(synergy: string): string {
  const names: { [key: string]: string } = {
    starter: '御三家',
    legendary: '传说宝可梦',
    mythic: '幻之宝可梦',
    pokemon: '宝可梦',
    trainer: '训练家',
    gym_leader: '馆主',
    elite_four: '四天王',
    champion: '冠军'
  }
  return names[synergy] || synergy
}

function elementIcon(element: ElementType): string {
  const icons: { [key in ElementType]: string } = {
    fire: '🔥',
    water: '💧',
    grass: '🌿',
    electric: '⚡',
    psychic: '🔮',
    dark: '🌑',
    fighting: '👊',
    normal: '⚪',
    poison: '☠️',
    ground: '🌍',
    flying: '🕊️',
    rock: '🪨',
    bug: '🐛',
    ghost: '👻',
    steel: '⚙️',
    fairy: '✨',
    ice: '❄️',
    dragon: '🐉'
  }
  return icons[element] || '❓'
}

function getElementIcon(element: ElementType): string {
  return elementIcon(element)
}

function canBuy(index: number): boolean {
  return shopStore.canBuy(index)
}

function buyItem(index: number) {
  if (!shopStore.canBuy(index)) return
  
  if (benchUnits.value.length >= BENCH_SIZE) {
    alert('备战区已满！')
    return
  }
  
  shopStore.buyUnit(index)
  updateGameBoard()
}

function refreshShop() {
  shopStore.payToRefresh()
}

function buyExperience() {
  gameStore.buyExp()
}

function toggleAutoBattle() {
  gameStore.gameState.autoBattle = !gameStore.gameState.autoBattle
}

function openLeaderboard() {
  router.push('/leaderboard')
}

function startBattle() {
  gameStore.startBattlePhase(true)
  runBattle()
}

async function runBattle() {
  if (!gameStore.battleState) return
  
  const { playerUnits, enemyUnits } = gameStore.battleState
  
  if (gameEngine) {
    await gameEngine.showBattleAnimation(playerUnits, enemyUnits)
  }
  
  let isFinished = false
  while (!isFinished && gameStore.battleState) {
    const result = battleService.processTick(playerUnits, enemyUnits)
    
    if (gameState.value.battleLog.push(...result.logs)
    
    isFinished = result.isFinished
    
    if (gameState.value.autoBattle) {
      await new Promise(resolve => setTimeout(resolve, 100))
    } else {
      await new Promise(resolve => setTimeout(resolve, 500))
    }
  }
  
  if (gameStore.battleState) {
    const winner = battleService.getBattleResult(playerUnits, enemyUnits)
    gameStore.finishBattle(winner)
    
    if (winner === 'player') {
      addChatMessage('系统', '🎉 战斗胜利！')
    } else if (winner === 'enemy') {
      addChatMessage('系统', '💀 战斗失败...')
    } else {
      addChatMessage('系统', '⚔️ 平局！')
    }
    
    setTimeout(() => {
      if (!gameStore.isGameOver) {
        gameStore.advanceRound()
        gameStore.startPreparePhase()
        shopStore.refreshShop()
        updateGameBoard()
      } else {
        showGameOver()
      }
    }, 2000)
  }
}

function skipBattle() {
  if (!gameStore.battleState) return
  
  const { playerUnits, enemyUnits } = gameStore.battleState
  
  while (true) {
    const result = battleService.processTick(playerUnits, enemyUnits)
    gameState.value.battleLog.push(...result.logs)
    
    if (result.isFinished) break
  }
  
  const winner = battleService.getBattleResult(playerUnits, enemyUnits)
  gameStore.finishBattle(winner)
  
  if (winner === 'player') {
    addChatMessage('系统', '🎉 战斗胜利！')
  } else if (winner === 'enemy') {
    addChatMessage('系统', '💀 战斗失败...')
  }
  
  setTimeout(() => {
    if (!gameStore.isGameOver) {
      gameStore.advanceRound()
      gameStore.startPreparePhase()
      shopStore.refreshShop()
      updateGameBoard()
    } else {
      showGameOver()
    }
  }, 1000)
}

function showGameOver() {
  const result = {
    winner: gameStore.player.isAlive ? 'player' : 'opponent',
    playerRank: 1,
    totalPlayers: 8,
    goldEarned: 0,
    expEarned: 0,
    kills: 0,
    deaths: 0,
    survivalTime: 0,
    roundsPlayed: gameState.value.round,
    synergiesActivated: [],
    mostUsedPokemon: '',
    stats: {
      totalDamageDealt: 0,
      totalDamageTaken: 0,
      totalGoldSpent: 0,
      totalUnitsPurchased: 0,
      totalSynergyBonuses: 0
    }
  }
  
  gameStore.setGameResult(result)
  router.push('/result')
}

function sellSelectedUnit() {
  if (!selectedUnit.value) return
  
  gameStore.sellUnit(selectedUnit.value.id)
  selectedUnit.value = null
  updateGameBoard()
}

function handleUnitClick(unit: PokemonUnit) {
  selectedUnit.value = unit
}

function handleCellClick(row: number, col: number, isBench: boolean) {
  if (!selectedUnit.value) return
}

function handleUnitDrop(unit: PokemonUnit, fromRow: number, fromCol: number, toRow: number, toCol: number, isBench: boolean) {
  if (isBench) {
    const fromBoard = unit.position !== undefined
    if (fromBoard && unit.position) {
      gameStore.moveFromBoardToBench(unit.position.row, unit.position.col, toCol)
    }
  } else {
    const fromBench = unit.position === undefined
    if (fromBench) {
      const benchIndex = gameStore.getBenchUnits().findIndex(u => u.id === unit.id)
      if (benchIndex !== -1) {
        gameStore.moveUnit(benchIndex, toRow, toCol)
      }
    } else if (unit.position) {
      gameStore.moveUnitOnBoard(unit.position.row, unit.position.col, toRow, toCol)
    }
  }
  
  gameStore.updateSynergies()
  updateGameBoard()
}

function updateGameBoard() {
  if (!gameEngine) return
  
  gameEngine.clearAll()
  
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const unit = gameStore.player.board[row][col]
      if (unit) {
        gameEngine.addBoardUnit(unit, row, col)
      }
    }
  }
  
  const benchUnits = gameStore.getBenchUnits()
  benchUnits.forEach((unit, index) => {
    gameEngine.addBenchUnit(unit, index)
  })
}

function addChatMessage(sender: string, text: string) {
  chatMessages.value.push({
    sender,
    text,
    timestamp: Date.now()
  })
}

function sendChat() {
  if (!chatInput.value.trim()) return
  
  addChatMessage(gameStore.player.name, chatInput.value)
  chatInput.value = ''
}

onMounted(() => {
  gameStore.startPreparePhase()
  shopStore.refreshShop()
  
  if (gameCanvasContainer.value) {
    gameEngine = new GameEngine()
    gameCanvasContainer.value.appendChild(gameEngine.getView())
    
    gameEngine.setOnUnitClick(handleUnitClick)
    gameEngine.setOnCellClick(handleCellClick)
    gameEngine.setOnUnitDrop(handleUnitDrop)
    
    updateGameBoard()
  }
  
  addChatMessage('系统', '欢迎来到宝可梦自走棋！')
  addChatMessage('系统', '购买宝可梦，布置阵容，开始战斗吧！')
})

onUnmounted(() => {
  if (gameEngine) {
    gameEngine.destroy()
    gameEngine = null
  }
})

watch([boardUnits, benchUnits], () => {
  updateGameBoard()
}, { deep: true })
</script>

<style scoped>
.game-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 10px;
  gap: 10px;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 10px;
  border: 2px solid rgba(255, 203, 5, 0.3);
}

.player-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.avatar {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #ff6b6b, #ee5a6f);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  border: 3px solid #ffcb05;
}

.info-details .name {
  font-size: 1.2rem;
  font-weight: bold;
  color: #ffcb05;
  margin-bottom: 5px;
}

.stats {
  display: flex;
  gap: 15px;
  font-size: 0.9rem;
}

.stats span {
  color: #e0e0e0;
}

.hp {
  color: #ef4444 !important;
}

.wins {
  color: #22c55e !important;
}

.streak.win {
  color: #f59e0b !important;
}

.streak.loss {
  color: #6366f1 !important;
}

.round-info {
  text-align: center;
}

.round-number {
  font-size: 1.5rem;
  font-weight: bold;
  color: #ffcb05;
}

.phase {
  font-size: 1rem;
  padding: 5px 15px;
  border-radius: 20px;
  margin-top: 5px;
}

.phase.prepare {
  background: rgba(34, 197, 94, 0.3);
  color: #22c55e;
}

.phase.battle {
  background: rgba(239, 68, 68, 0.3);
  color: #ef4444;
}

.gold-info {
  text-align: center;
}

.gold-amount {
  font-size: 1.8rem;
  font-weight: bold;
  color: #ffd700;
}

.gold-interest {
  font-size: 0.9rem;
  color: #a0a0a0;
}

.level-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.level-number {
  font-size: 1.3rem;
  font-weight: bold;
  color: #818cf8;
}

.exp-bar {
  width: 100px;
  height: 8px;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 4px;
  overflow: hidden;
}

.exp-fill {
  height: 100%;
  background: linear-gradient(90deg, #818cf8, #a78bfa);
  transition: width 0.3s ease;
}

.btn-buy-exp {
  padding: 5px 15px;
  font-size: 0.85rem;
  background: rgba(129, 140, 248, 0.3);
  border: 2px solid #818cf8;
  border-radius: 5px;
  color: white;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-buy-exp:hover:not(:disabled) {
  background: rgba(129, 140, 248, 0.5);
}

.btn-buy-exp:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.controls {
  display: flex;
  gap: 10px;
}

.btn-auto, .btn-leaderboard {
  padding: 10px 20px;
  font-size: 1rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-auto {
  background: rgba(245, 158, 11, 0.3);
  border: 2px solid #f59e0b;
  color: #f59e0b;
}

.btn-auto.active {
  background: rgba(245, 158, 11, 0.6);
}

.btn-leaderboard {
  background: rgba(139, 92, 246, 0.3);
  border: 2px solid #8b5cf6;
  color: #8b5cf6;
}

.main-content {
  flex: 1;
  display: flex;
  gap: 10px;
  min-height: 0;
}

.left-panel, .right-panel {
  width: 250px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.synergy-panel, .element-panel, .shop-panel, .bench-panel {
  background: rgba(0, 0, 0, 0.5);
  border-radius: 10px;
  padding: 15px;
  border: 2px solid rgba(255, 203, 5, 0.2);
}

.synergy-panel h3, .element-panel h3, .shop-panel h3, .bench-panel h3 {
  color: #ffcb05;
  margin-bottom: 10px;
  font-size: 1.1rem;
}

.synergy-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.synergy-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 5px;
  transition: all 0.2s ease;
}

.synergy-item.active {
  background: rgba(34, 197, 94, 0.2);
  border-left: 3px solid #22c55e;
}

.synergy-name {
  color: #e0e0e0;
  font-size: 0.95rem;
}

.synergy-count {
  color: #ffcb05;
  font-weight: bold;
  font-size: 0.9rem;
}

.empty-synergies {
  color: #666;
  text-align: center;
  padding: 20px;
  font-size: 0.9rem;
}

.element-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.element-advantage, .element-disadvantage {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.label {
  color: #a0a0a0;
  font-size: 0.9rem;
  min-width: 50px;
}

.element-tag {
  font-size: 1.2rem;
  padding: 2px 6px;
  border-radius: 4px;
}

.element-tag.advantage {
  background: rgba(34, 197, 94, 0.2);
}

.element-tag.disadvantage {
  background: rgba(239, 68, 68, 0.2);
}

.game-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.canvas-container {
  flex: 1;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.battle-info, .phase-actions {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  padding: 15px;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 10px;
}

.battle-status {
  display: flex;
  align-items: center;
  gap: 20px;
  color: #ef4444;
  font-size: 1.1rem;
}

.btn-skip, .btn-start-battle {
  padding: 12px 30px;
  font-size: 1.1rem;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-skip {
  background: rgba(107, 114, 128, 0.3);
  border: 2px solid #6b7280;
  color: #e0e0e0;
}

.btn-start-battle {
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: white;
}

.shop-items {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
  margin-bottom: 15px;
}

.shop-item {
  cursor: pointer;
  transition: all 0.2s ease;
}

.shop-item:hover .shop-card:not(.sold) {
  transform: scale(1.05);
}

.shop-card {
  padding: 10px 8px;
  border-radius: 8px;
  text-align: center;
  transition: all 0.2s ease;
  border: 2px solid transparent;
}

.shop-card.common {
  background: rgba(139, 139, 139, 0.3);
  border-color: rgba(139, 139, 139, 0.5);
}

.shop-card.uncommon {
  background: rgba(26, 154, 26, 0.3);
  border-color: rgba(26, 154, 26, 0.5);
}

.shop-card.rare {
  background: rgba(26, 26, 154, 0.3);
  border-color: rgba(26, 26, 154, 0.5);
}

.shop-card.epic {
  background: rgba(154, 26, 154, 0.3);
  border-color: rgba(154, 26, 154, 0.5);
}

.shop-card.legendary {
  background: rgba(255, 170, 0, 0.3);
  border-color: rgba(255, 170, 0, 0.5);
  animation: legendary-glow 2s ease-in-out infinite;
}

.shop-card.sold {
  opacity: 0.4;
  cursor: not-allowed;
}

.shop-card.canAfford {
  box-shadow: 0 0 15px rgba(34, 197, 94, 0.4);
}

.pokemon-icon {
  font-size: 1.8rem;
  margin-bottom: 5px;
}

.pokemon-name {
  font-size: 0.8rem;
  color: #e0e0e0;
  margin-bottom: 3px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pokemon-cost {
  font-size: 0.85rem;
  color: #ffd700;
  font-weight: bold;
}

.shop-actions {
  display: flex;
  justify-content: center;
}

.btn-refresh {
  padding: 10px 25px;
  font-size: 1rem;
  background: rgba(59, 130, 246, 0.3);
  border: 2px solid #3b82f6;
  border-radius: 8px;
  color: #3b82f6;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-refresh:hover:not(:disabled) {
  background: rgba(59, 130, 246, 0.5);
}

.btn-refresh:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.bench-info {
  text-align: right;
  color: #a0a0a0;
  font-size: 0.9rem;
  margin-bottom: 10px;
}

.selected-unit {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 15px;
}

.unit-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.unit-name {
  font-size: 1.1rem;
  font-weight: bold;
  color: #ffcb05;
}

.unit-star {
  color: #ffd700;
  font-size: 1.2rem;
}

.unit-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin-bottom: 15px;
}

.stat {
  color: #e0e0e0;
  font-size: 0.9rem;
}

.unit-actions {
  display: flex;
  justify-content: center;
}

.btn-sell {
  padding: 8px 20px;
  font-size: 0.95rem;
  background: rgba(239, 68, 68, 0.3);
  border: 2px solid #ef4444;
  border-radius: 5px;
  color: #ef4444;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-sell:hover {
  background: rgba(239, 68, 68, 0.5);
}

.bottom-bar {
  display: flex;
  gap: 10px;
  height: 120px;
}

.equipment-panel, .chat-panel {
  flex: 1;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 10px;
  padding: 10px 15px;
  border: 2px solid rgba(255, 203, 5, 0.2);
}

.equipment-panel h4, .chat-panel h4 {
  color: #ffcb05;
  margin-bottom: 8px;
  font-size: 0.95rem;
}

.equipment-slots {
  display: flex;
  gap: 8px;
}

.equipment-slot {
  width: 50px;
  height: 50px;
  background: rgba(255, 255, 255, 0.05);
  border: 2px dashed rgba(255, 203, 5, 0.3);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.slot-icon {
  font-size: 1.5rem;
  opacity: 0.5;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  margin-bottom: 8px;
  max-height: 50px;
}

.chat-message {
  font-size: 0.85rem;
  color: #e0e0e0;
  margin-bottom: 3px;
}

.chat-message .sender {
  color: #ffcb05;
  font-weight: bold;
}

.chat-input {
  display: flex;
  gap: 8px;
}

.chat-input input {
  flex: 1;
  padding: 6px 12px;
  font-size: 0.9rem;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 203, 5, 0.3);
  border-radius: 5px;
  color: white;
  outline: none;
}

.chat-input input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.chat-input button {
  padding: 6px 15px;
  font-size: 0.9rem;
  background: rgba(59, 130, 246, 0.3);
  border: 2px solid #3b82f6;
  border-radius: 5px;
  color: #3b82f6;
  cursor: pointer;
}

@keyframes legendary-glow {
  0%, 100% {
    box-shadow: 0 0 10px rgba(255, 170, 0, 0.4);
  }
  50% {
    box-shadow: 0 0 25px rgba(255, 170, 0, 0.8);
  }
}
</style>
