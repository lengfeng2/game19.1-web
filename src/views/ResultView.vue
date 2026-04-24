<template>
  <div class="result-container">
    <div class="result-content">
      <div class="result-header">
        <h1 class="result-title" :class="resultClass">
          {{ resultText }}
        </h1>
        <div class="rank-display">
          <span class="rank-number">#{{ gameResult?.playerRank || 1 }}</span>
          <span class="rank-text">/{{ gameResult?.totalPlayers || 8 }}</span>
        </div>
      </div>
      
      <div class="stats-section">
        <h2>游戏统计</h2>
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon">🎯</div>
            <div class="stat-value">{{ gameResult?.roundsPlayed || 0 }}</div>
            <div class="stat-label">回合数</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">⚔️</div>
            <div class="stat-value">{{ gameResult?.wins || 0 }}</div>
            <div class="stat-label">胜利</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">💀</div>
            <div class="stat-value">{{ gameResult?.deaths || 0 }}</div>
            <div class="stat-label">失败</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">💰</div>
            <div class="stat-value">{{ gameResult?.goldEarned || 0 }}</div>
            <div class="stat-label">获得金币</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">⭐</div>
            <div class="stat-value">{{ gameResult?.totalUnitsPurchased || 0 }}</div>
            <div class="stat-label">购买单位</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">🔥</div>
            <div class="stat-value">{{ gameResult?.stats?.totalDamageDealt || 0 }}</div>
            <div class="stat-label">造成伤害</div>
          </div>
        </div>
      </div>
      
      <div class="synergies-section" v-if="gameResult?.synergiesActivated?.length">
        <h2>激活的羁绊</h2>
        <div class="synergy-tags">
          <span 
            v-for="synergy in gameResult.synergiesActivated" 
            :key="synergy"
            class="synergy-tag"
          >
            {{ synergyName(synergy) }}
          </span>
        </div>
      </div>
      
      <div class="actions-section">
        <button @click="playAgain" class="btn btn-primary">
          🔄 再来一局
        </button>
        <button @click="goToHome" class="btn btn-secondary">
          🏠 返回主页
        </button>
        <button @click="viewLeaderboard" class="btn btn-secondary">
          🏆 排行榜
        </button>
      </div>
    </div>
    
    <div class="background-effects">
      <div class="particle" v-for="i in 20" :key="i" :style="getParticleStyle(i)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '@/stores/gameStore'

const router = useRouter()
const gameStore = useGameStore()

const gameResult = computed(() => gameStore.gameResult)

const resultClass = computed(() => {
  if (gameResult.value?.winner === 'player') return 'victory'
  if (gameResult.value?.winner === 'opponent') return 'defeat'
  return 'draw'
})

const resultText = computed(() => {
  if (gameResult.value?.winner === 'player') return '🎉 胜利！'
  if (gameResult.value?.winner === 'opponent') return '💔 失败...'
  return '⚔️ 平局'
})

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

function getParticleStyle(index: number) {
  const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#9b59b6']
  return {
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 2}s`,
    backgroundColor: colors[index % colors.length]
  }
}

function playAgain() {
  gameStore.resetGame()
  router.push('/game')
}

function goToHome() {
  router.push('/')
}

function viewLeaderboard() {
  router.push('/leaderboard')
}
</script>

<style scoped>
.result-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow: hidden;
}

.result-content {
  text-align: center;
  z-index: 10;
  max-width: 800px;
  width: 90%;
}

.result-header {
  margin-bottom: 3rem;
}

.result-title {
  font-size: 4rem;
  margin-bottom: 1rem;
  animation: title-appear 0.8s ease-out;
}

.result-title.victory {
  color: #22c55e;
  text-shadow: 0 0 30px rgba(34, 197, 94, 0.5);
}

.result-title.defeat {
  color: #ef4444;
  text-shadow: 0 0 30px rgba(239, 68, 68, 0.5);
}

.result-title.draw {
  color: #f59e0b;
  text-shadow: 0 0 30px rgba(245, 158, 11, 0.5);
}

.rank-display {
  font-size: 1.5rem;
  color: #ffcb05;
}

.rank-number {
  font-size: 3rem;
  font-weight: bold;
  color: #ffd700;
}

.stats-section, .synergies-section {
  background: rgba(0, 0, 0, 0.5);
  border-radius: 15px;
  padding: 2rem;
  margin-bottom: 2rem;
  border: 2px solid rgba(255, 203, 5, 0.3);
}

.stats-section h2, .synergies-section h2 {
  color: #ffcb05;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.stat-card {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  padding: 1.5rem;
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.1);
}

.stat-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
  color: #ffcb05;
  margin-bottom: 0.3rem;
}

.stat-label {
  color: #a0a0a0;
  font-size: 0.9rem;
}

.synergy-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
}

.synergy-tag {
  padding: 8px 20px;
  background: rgba(34, 197, 94, 0.2);
  border: 2px solid #22c55e;
  border-radius: 20px;
  color: #22c55e;
  font-size: 1rem;
}

.actions-section {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 1rem 2.5rem;
  font-size: 1.2rem;
  font-weight: bold;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn:hover {
  transform: translateY(-3px);
}

.btn-primary {
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: white;
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 203, 5, 0.5);
  color: #ffcb05;
}

.background-effects {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.particle {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  animation: float 4s ease-in-out infinite;
  opacity: 0.6;
}

@keyframes title-appear {
  from {
    opacity: 0;
    transform: translateY(-30px) scale(0.8);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.6;
  }
  50% {
    transform: translateY(-30px) rotate(180deg);
    opacity: 0.3;
  }
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .result-title {
    font-size: 2.5rem;
  }
  
  .actions-section {
    flex-direction: column;
    align-items: center;
  }
  
  .btn {
    width: 200px;
  }
}
</style>
