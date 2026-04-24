<template>
  <div class="leaderboard-container">
    <div class="leaderboard-content">
      <div class="header-section">
        <h1 class="title">🏆 排行榜</h1>
        <button @click="goBack" class="btn-back">
          ← 返回
        </button>
      </div>
      
      <div class="tabs-section">
        <button 
          v-for="tab in tabs" 
          :key="tab.id"
          class="tab-btn"
          :class="{ active: activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          {{ tab.name }}
        </button>
      </div>
      
      <div class="top-three">
        <div 
          v-for="player in topThreePlayers" 
          :key="player.rank"
          class="player-card"
          :class="'rank-' + player.rank"
        >
          <div class="rank-badge">
            <span class="rank-icon">{{ getRankIcon(player.rank) }}</span>
          </div>
          <div class="player-avatar">
            <span class="avatar-icon">👤</span>
          </div>
          <div class="player-name">{{ player.playerName }}</div>
          <div class="player-stats">
            <div class="stat">❤️ {{ player.hp }}/{{ player.maxHp }}</div>
            <div class="stat">🏆 {{ player.wins }}胜</div>
            <div class="stat">Lvl.{{ player.level }}</div>
          </div>
        </div>
      </div>
      
      <div class="list-section">
        <div class="list-header">
          <span class="col-rank">排名</span>
          <span class="col-player">玩家</span>
          <span class="col-hp">生命值</span>
          <span class="col-wins">胜场</span>
          <span class="col-level">等级</span>
          <span class="col-status">状态</span>
        </div>
        
        <div class="list-body">
          <div 
            v-for="player in remainingPlayers" 
            :key="player.rank"
            class="list-row"
            :class="{ 'is-me': player.playerId === currentPlayerId }"
          >
            <div class="col-rank">
              <span class="rank-number">#{{ player.rank }}</span>
            </div>
            <div class="col-player">
              <div class="player-info">
                <span class="avatar">👤</span>
                <span class="name">{{ player.playerName }}</span>
              </div>
            </div>
            <div class="col-hp">
              <div class="hp-bar-container">
                <div class="hp-bar" :style="{ width: (player.hp / player.maxHp * 100) + '%' }"></div>
                <span class="hp-text">{{ player.hp }}/{{ player.maxHp }}</span>
              </div>
            </div>
            <div class="col-wins">
              <span class="wins-count">{{ player.wins }}</span>
            </div>
            <div class="col-level">
              <span class="level-badge">Lvl.{{ player.level }}</span>
            </div>
            <div class="col-status">
              <span class="status-badge" :class="player.isAlive ? 'alive' : 'eliminated'">
                {{ player.isAlive ? '存活' : '已淘汰' }}
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="my-stats" v-if="myRank">
        <h3>我的排名</h3>
        <div class="my-rank-card">
          <div class="my-rank">#{{ myRank.rank }}</div>
          <div class="my-info">
            <div class="my-name">{{ myRank.playerName }}</div>
            <div class="my-details">
              <span>❤️ {{ myRank.hp }}/{{ myRank.maxHp }}</span>
              <span>🏆 {{ myRank.wins }}胜</span>
              <span>Lvl.{{ myRank.level }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import type { LeaderboardEntry } from '@/types'

const router = useRouter()

const tabs = ref([
  { id: 'current', name: '当前游戏' },
  { id: 'global', name: '全球排名' },
  { id: 'season', name: '赛季排名' }
])

const activeTab = ref('current')

const currentPlayerId = ref('player_1')

const mockCurrentGameLeaderboard: LeaderboardEntry[] = [
  { rank: 1, playerName: '冠军训练师', playerId: 'player_101', avatar: 'default', hp: 100, maxHp: 100, gold: 150, level: 8, wins: 12, losses: 2, isAlive: true },
  { rank: 2, playerName: '宝可梦大师', playerId: 'player_102', avatar: 'default', hp: 85, maxHp: 100, gold: 120, level: 7, wins: 10, losses: 3, isAlive: true },
  { rank: 3, playerName: '小智', playerId: 'player_1', avatar: 'default', hp: 60, maxHp: 100, gold: 90, level: 6, wins: 8, losses: 5, isAlive: true },
  { rank: 4, playerName: '小霞', playerId: 'player_104', avatar: 'default', hp: 45, maxHp: 100, gold: 70, level: 5, wins: 7, losses: 6, isAlive: true },
  { rank: 5, playerName: '小刚', playerId: 'player_105', avatar: 'default', hp: 30, maxHp: 100, gold: 50, level: 5, wins: 6, losses: 7, isAlive: true },
  { rank: 6, playerName: '小茂', playerId: 'player_106', avatar: 'default', hp: 0, maxHp: 100, gold: 0, level: 4, wins: 5, losses: 8, isAlive: false, eliminatedRound: 15 },
  { rank: 7, playerName: '阿渡', playerId: 'player_107', avatar: 'default', hp: 0, maxHp: 100, gold: 0, level: 4, wins: 4, losses: 9, isAlive: false, eliminatedRound: 12 },
  { rank: 8, playerName: '大木博士', playerId: 'player_108', avatar: 'default', hp: 0, maxHp: 100, gold: 0, level: 3, wins: 3, losses: 10, isAlive: false, eliminatedRound: 10 }
]

const mockGlobalLeaderboard: LeaderboardEntry[] = [
  { rank: 1, playerName: '传说玩家', playerId: 'global_1', avatar: 'default', hp: 100, maxHp: 100, gold: 9999, level: 9, wins: 999, losses: 10, isAlive: true },
  { rank: 2, playerName: '不败王者', playerId: 'global_2', avatar: 'default', hp: 100, maxHp: 100, gold: 8500, level: 9, wins: 850, losses: 50, isAlive: true },
  { rank: 3, playerName: '宝可梦之神', playerId: 'global_3', avatar: 'default', hp: 100, maxHp: 100, gold: 7000, level: 9, wins: 700, losses: 100, isAlive: true },
  { rank: 4, playerName: '策略大师', playerId: 'global_4', avatar: 'default', hp: 100, maxHp: 100, gold: 6500, level: 8, wins: 650, losses: 120, isAlive: true },
  { rank: 5, playerName: '运气王', playerId: 'global_5', avatar: 'default', hp: 100, maxHp: 100, gold: 5500, level: 8, wins: 550, losses: 150, isAlive: true },
  { rank: 6, playerName: '新手战神', playerId: 'global_6', avatar: 'default', hp: 100, maxHp: 100, gold: 4500, level: 8, wins: 450, losses: 200, isAlive: true },
  { rank: 7, playerName: '快乐玩家', playerId: 'global_7', avatar: 'default', hp: 100, maxHp: 100, gold: 3500, level: 7, wins: 350, losses: 250, isAlive: true },
  { rank: 8, playerName: '学习中', playerId: 'global_8', avatar: 'default', hp: 100, maxHp: 100, gold: 2500, level: 7, wins: 250, losses: 300, isAlive: true }
]

const mockSeasonLeaderboard: LeaderboardEntry[] = [
  { rank: 1, playerName: '本赛季MVP', playerId: 'season_1', avatar: 'default', hp: 100, maxHp: 100, gold: 5000, level: 9, wins: 500, losses: 50, isAlive: true },
  { rank: 2, playerName: '冲分达人', playerId: 'season_2', avatar: 'default', hp: 100, maxHp: 100, gold: 4200, level: 9, wins: 420, losses: 80, isAlive: true },
  { rank: 3, playerName: '上分机器', playerId: 'season_3', avatar: 'default', hp: 100, maxHp: 100, gold: 3800, level: 8, wins: 380, losses: 100, isAlive: true },
  { rank: 4, playerName: '技术流', playerId: 'season_4', avatar: 'default', hp: 100, maxHp: 100, gold: 3200, level: 8, wins: 320, losses: 120, isAlive: true },
  { rank: 5, playerName: '稳定上分', playerId: 'season_5', avatar: 'default', hp: 100, maxHp: 100, gold: 2800, level: 8, wins: 280, losses: 150, isAlive: true },
  { rank: 6, playerName: '偶尔翻车', playerId: 'season_6', avatar: 'default', hp: 100, maxHp: 100, gold: 2200, level: 7, wins: 220, losses: 180, isAlive: true },
  { rank: 7, playerName: '娱乐玩家', playerId: 'season_7', avatar: 'default', hp: 100, maxHp: 100, gold: 1500, level: 7, wins: 150, losses: 200, isAlive: true },
  { rank: 8, playerName: '新手上路', playerId: 'season_8', avatar: 'default', hp: 100, maxHp: 100, gold: 800, level: 6, wins: 80, losses: 250, isAlive: true }
]

const leaderboardData: { [key: string]: LeaderboardEntry[] } = {
  current: mockCurrentGameLeaderboard,
  global: mockGlobalLeaderboard,
  season: mockSeasonLeaderboard
}

const leaderboard = computed(() => {
  return leaderboardData[activeTab.value] || mockCurrentGameLeaderboard
})

const topThreePlayers = computed(() => {
  return leaderboard.value.slice(0, 3)
})

const remainingPlayers = computed(() => {
  return leaderboard.value.slice(3)
})

const myRank = computed(() => {
  return leaderboard.value.find(p => p.playerId === currentPlayerId.value)
})

function getRankIcon(rank: number): string {
  switch (rank) {
    case 1: return '🥇'
    case 2: return '🥈'
    case 3: return '🥉'
    default: return `#${rank}`
  }
}

function goBack() {
  router.back()
}

onMounted(() => {
})
</script>

<style scoped>
.leaderboard-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  padding: 20px;
  overflow-y: auto;
}

.leaderboard-content {
  max-width: 1000px;
  width: 100%;
}

.header-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.title {
  font-size: 2.5rem;
  color: #ffcb05;
  text-shadow: 3px 3px 0 #2a75bb;
}

.btn-back {
  padding: 10px 20px;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 203, 5, 0.5);
  border-radius: 8px;
  color: #ffcb05;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-back:hover {
  background: rgba(255, 203, 5, 0.2);
}

.tabs-section {
  display: flex;
  gap: 10px;
  margin-bottom: 2rem;
}

.tab-btn {
  padding: 12px 25px;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid rgba(255, 203, 5, 0.2);
  border-radius: 8px;
  color: #a0a0a0;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tab-btn:hover {
  background: rgba(255, 203, 5, 0.1);
}

.tab-btn.active {
  background: rgba(255, 203, 5, 0.2);
  border-color: #ffcb05;
  color: #ffcb05;
}

.top-three {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 20px;
  margin-bottom: 2rem;
  padding: 30px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 15px;
}

.player-card {
  text-align: center;
  padding: 20px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.05);
  transition: transform 0.3s ease;
}

.player-card:hover {
  transform: translateY(-5px);
}

.player-card.rank-1 {
  order: 2;
  transform: scale(1.15);
  background: linear-gradient(180deg, rgba(255, 215, 0, 0.3), rgba(255, 215, 0, 0.1));
  border: 3px solid #ffd700;
}

.player-card.rank-2 {
  order: 1;
  background: linear-gradient(180deg, rgba(192, 192, 192, 0.3), rgba(192, 192, 192, 0.1));
  border: 2px solid #c0c0c0;
}

.player-card.rank-3 {
  order: 3;
  background: linear-gradient(180deg, rgba(205, 127, 50, 0.3), rgba(205, 127, 50, 0.1));
  border: 2px solid #cd7f32;
}

.rank-badge {
  font-size: 2.5rem;
  margin-bottom: 10px;
}

.player-avatar {
  width: 60px;
  height: 60px;
  margin: 0 auto 10px;
  background: linear-gradient(135deg, #ff6b6b, #ee5a6f);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  border: 3px solid #ffcb05;
}

.player-name {
  font-size: 1.1rem;
  font-weight: bold;
  color: #e0e0e0;
  margin-bottom: 10px;
}

.player-stats {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 0.85rem;
}

.player-stats .stat {
  color: #a0a0a0;
}

.list-section {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 2rem;
}

.list-header {
  display: grid;
  grid-template-columns: 80px 1fr 150px 80px 100px 100px;
  padding: 15px 20px;
  background: rgba(255, 203, 5, 0.1);
  border-bottom: 2px solid rgba(255, 203, 5, 0.3);
  font-weight: bold;
  color: #ffcb05;
  font-size: 0.9rem;
}

.list-body {
  max-height: 400px;
  overflow-y: auto;
}

.list-row {
  display: grid;
  grid-template-columns: 80px 1fr 150px 80px 100px 100px;
  padding: 12px 20px;
  align-items: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  transition: background 0.2s ease;
}

.list-row:hover {
  background: rgba(255, 255, 255, 0.05);
}

.list-row.is-me {
  background: rgba(34, 197, 94, 0.1);
  border-left: 4px solid #22c55e;
}

.col-rank {
  text-align: center;
}

.rank-number {
  font-size: 1.1rem;
  font-weight: bold;
  color: #a0a0a0;
}

.player-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar {
  font-size: 1.5rem;
}

.name {
  color: #e0e0e0;
  font-weight: bold;
}

.hp-bar-container {
  position: relative;
  width: 100px;
  height: 20px;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 10px;
  overflow: hidden;
}

.hp-bar {
  height: 100%;
  background: linear-gradient(90deg, #22c55e, #16a34a);
  transition: width 0.3s ease;
}

.hp-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 0.8rem;
  font-weight: bold;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
}

.wins-count {
  text-align: center;
  color: #22c55e;
  font-weight: bold;
}

.level-badge {
  background: rgba(129, 140, 248, 0.3);
  padding: 5px 10px;
  border-radius: 5px;
  color: #818cf8;
  font-size: 0.85rem;
  font-weight: bold;
}

.status-badge {
  padding: 5px 12px;
  border-radius: 5px;
  font-size: 0.85rem;
  font-weight: bold;
}

.status-badge.alive {
  background: rgba(34, 197, 94, 0.2);
  color: #22c55e;
}

.status-badge.eliminated {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}

.my-stats {
  background: rgba(34, 197, 94, 0.1);
  border-radius: 10px;
  padding: 20px;
  border: 2px solid rgba(34, 197, 94, 0.3);
}

.my-stats h3 {
  color: #22c55e;
  margin-bottom: 15px;
}

.my-rank-card {
  display: flex;
  align-items: center;
  gap: 20px;
}

.my-rank {
  font-size: 2.5rem;
  font-weight: bold;
  color: #22c55e;
}

.my-info {
  flex: 1;
}

.my-name {
  font-size: 1.3rem;
  font-weight: bold;
  color: #e0e0e0;
  margin-bottom: 8px;
}

.my-details {
  display: flex;
  gap: 20px;
}

.my-details span {
  color: #a0a0a0;
}

@media (max-width: 768px) {
  .list-header, .list-row {
    grid-template-columns: 60px 1fr 100px 60px 80px;
  }
  
  .col-status {
    display: none;
  }
  
  .top-three {
    flex-direction: column;
    align-items: center;
  }
  
  .player-card {
    order: 0 !important;
    width: 100%;
    max-width: 300px;
  }
  
  .player-card.rank-1 {
    transform: none;
  }
}
</style>
