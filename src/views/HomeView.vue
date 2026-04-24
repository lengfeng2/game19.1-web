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
        <button class="btn btn-small">
          📖 游戏说明
        </button>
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
</style>
