<template>
  <div class="home-container">
    <div class="home-content">
      <h1 class="title">宝可梦自走棋</h1>
      <p class="subtitle">Pokemon Auto Chess</p>
      
      <div class="input-section">
        <label for="playerName">玩家名称</label>
        <input 
          v-model="playerName" 
          id="playerName"
          type="text" 
          placeholder="请输入你的名称"
          maxlength="20"
        />
      </div>
      
      <div class="button-section">
        <button @click="startSinglePlayer" class="btn btn-primary">
          <span class="btn-icon">🎮</span>
          单人模式
        </button>
        <button @click="goToLobby" class="btn btn-secondary">
          <span class="btn-icon">🌐</span>
          多人模式
        </button>
      </div>
      
      <div class="quick-actions">
        <button @click="viewLeaderboard" class="btn btn-small">
          🏆 排行榜
        </button>
        <button @click="showGameInstructions = true" class="btn btn-small">
          📖 游戏说明
        </button>
      </div>
    </div>
    
    <div class="modal-overlay" v-if="showGameInstructions" @click="showGameInstructions = false">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2>📖 游戏说明</h2>
          <button class="btn-close" @click="showGameInstructions = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="instruction-section">
            <h3>🎮 基本玩法</h3>
            <ul>
              <li>在商店购买宝可梦棋子</li>
              <li>将棋子放置到棋盘上</li>
              <li>相同3个1星棋子可以合成2星，3个2星合成3星</li>
              <li>准备阶段布置阵容，战斗阶段自动战斗</li>
            </ul>
          </div>
          
          <div class="instruction-section">
            <h3>💰 金币系统</h3>
            <ul>
              <li>每回合基础获得5金币</li>
              <li>利息：每10金币每回合获得1金币利息（最高10金币）</li>
              <li>连胜/连败奖励：连续2回合以上获得额外金币</li>
              <li>刷新商店需要2金币</li>
            </ul>
          </div>
          
          <div class="instruction-section">
            <h3>⚔️ 属性克制</h3>
            <ul>
              <li>🔥 火克草、冰、虫、钢</li>
              <li>💧 水克火、地面、岩石</li>
              <li>🌿 草克水、地面、岩石</li>
              <li>⚡ 电克水、飞行</li>
              <li>克制造成1.5倍伤害，被克制造成0.5倍伤害</li>
            </ul>
          </div>
          
          <div class="instruction-section">
            <h3>🌟 羁绊系统</h3>
            <ul>
              <li>激活特定数量的同羁绊宝可梦获得加成</li>
              <li>御三家：2/4/6只激活不同等级加成</li>
              <li>传说宝可梦：2/4只激活强力加成</li>
              <li>查看左侧面板了解当前激活的羁绊</li>
            </ul>
          </div>
          
          <div class="instruction-section">
            <h3>❤️ 血量与淘汰</h3>
            <ul>
              <li>初始100点血量</li>
              <li>战斗失败时根据敌方存活单位扣血</li>
              <li>血量归0时被淘汰</li>
              <li>坚持到最后的玩家获胜</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    
    <div class="pokemon-decoration">
      <div class="pika-bounce">⚡</div>
      <div class="poke-ball">🎱</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '@/stores/gameStore'

const router = useRouter()
const gameStore = useGameStore()

const playerName = ref('训练师')
const showGameInstructions = ref(false)

function startSinglePlayer() {
  gameStore.resetGame()
  gameStore.player.name = playerName.value
  router.push('/game')
}

function goToLobby() {
  router.push('/lobby')
}

function viewLeaderboard() {
  router.push('/leaderboard')
}
</script>

<style scoped>
.home-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.home-content {
  text-align: center;
  z-index: 10;
}

.title {
  font-size: 4rem;
  color: #ffcb05;
  text-shadow: 
    3px 3px 0 #2a75bb,
    -1px -1px 0 #2a75bb,
    1px -1px 0 #2a75bb,
    -1px 1px 0 #2a75bb;
  margin-bottom: 0.5rem;
  animation: title-glow 2s ease-in-out infinite alternate;
}

.subtitle {
  font-size: 1.5rem;
  color: #e0e0e0;
  margin-bottom: 3rem;
  opacity: 0.8;
}

.input-section {
  margin-bottom: 2rem;
}

.input-section label {
  display: block;
  color: #ffcb05;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}

.input-section input {
  width: 300px;
  padding: 1rem 1.5rem;
  font-size: 1.1rem;
  border: 3px solid #2a75bb;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  outline: none;
  transition: all 0.3s ease;
}

.input-section input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.input-section input:focus {
  border-color: #ffcb05;
  box-shadow: 0 0 20px rgba(255, 203, 5, 0.3);
}

.button-section {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  margin-bottom: 2rem;
}

.btn {
  padding: 1rem 2rem;
  font-size: 1.2rem;
  font-weight: bold;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
}

.btn:active {
  transform: translateY(0);
}

.btn-primary {
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
  color: white;
}

.btn-secondary {
  background: linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%);
  color: white;
}

.btn-icon {
  font-size: 1.5rem;
}

.quick-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn-small {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.2);
}

.btn-small:hover {
  background: rgba(255, 255, 255, 0.2);
}

.pokemon-decoration {
  position: absolute;
  pointer-events: none;
}

.pika-bounce {
  position: fixed;
  top: 20%;
  left: 10%;
  font-size: 4rem;
  animation: bounce 1.5s ease-in-out infinite;
  opacity: 0.6;
}

.poke-ball {
  position: fixed;
  bottom: 20%;
  right: 10%;
  font-size: 4rem;
  animation: rotate 3s linear infinite;
  opacity: 0.6;
}

@keyframes title-glow {
  from {
    text-shadow: 
      3px 3px 0 #2a75bb,
      -1px -1px 0 #2a75bb,
      1px -1px 0 #2a75bb,
      -1px 1px 0 #2a75bb,
      0 0 10px rgba(255, 203, 5, 0.5);
  }
  to {
    text-shadow: 
      3px 3px 0 #2a75bb,
      -1px -1px 0 #2a75bb,
      1px -1px 0 #2a75bb,
      -1px 1px 0 #2a75bb,
      0 0 30px rgba(255, 203, 5, 0.8);
  }
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-30px);
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.modal-content {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  border-radius: 15px;
  width: 90%;
  max-width: 700px;
  max-height: 85vh;
  overflow-y: auto;
  border: 3px solid rgba(255, 203, 5, 0.5);
  animation: slideUp 0.3s ease;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 25px;
  border-bottom: 2px solid rgba(255, 203, 5, 0.3);
  background: rgba(0, 0, 0, 0.2);
  border-radius: 15px 15px 0 0;
}

.modal-header h2 {
  color: #ffcb05;
  margin: 0;
  font-size: 1.5rem;
}

.btn-close {
  background: rgba(239, 68, 68, 0.3);
  border: 2px solid #ef4444;
  border-radius: 50%;
  width: 35px;
  height: 35px;
  color: #ef4444;
  font-size: 1.2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.btn-close:hover {
  background: rgba(239, 68, 68, 0.5);
}

.modal-body {
  padding: 25px;
}

.instruction-section {
  margin-bottom: 25px;
  padding: 15px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  border-left: 4px solid #ffcb05;
}

.instruction-section:last-child {
  margin-bottom: 0;
}

.instruction-section h3 {
  color: #ffcb05;
  margin: 0 0 12px 0;
  font-size: 1.15rem;
}

.instruction-section ul {
  margin: 0;
  padding-left: 20px;
  color: #e0e0e0;
  line-height: 1.8;
}

.instruction-section li {
  margin-bottom: 5px;
  font-size: 0.95rem;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
