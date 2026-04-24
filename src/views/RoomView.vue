<template>
  <div class="room-container">
    <div class="room-content">
      <div class="header">
        <h1 class="title">🏠 {{ room?.name || '房间' }}</h1>
        <button @click="leaveRoom" class="btn-leave">
          ← 离开房间
        </button>
      </div>
      
      <div class="room-info">
        <div class="info-item">
          <span class="label">房主:</span>
          <span class="value">{{ room?.host }}</span>
        </div>
        <div class="info-item">
          <span class="label">玩家:</span>
          <span class="value">{{ room?.currentPlayers }}/{{ room?.maxPlayers }}</span>
        </div>
        <div class="info-item" v-if="room?.isPrivate">
          <span class="label">状态:</span>
          <span class="value private">私密房间</span>
        </div>
      </div>
      
      <div class="players-section">
        <h2>玩家列表</h2>
        <div class="players-grid">
          <div 
            v-for="player in playersWithSlots" 
            :key="player.id || `slot-${index}`"
            class="player-slot"
            :class="{ 
              empty: !player.id, 
              ready: player.isReady,
              host: player.id === room?.hostId
            }"
          >
            <div v-if="player.id" class="player-card">
              <div class="avatar">
                <span class="avatar-icon">👤</span>
                <span v-if="player.id === room?.hostId" class="host-badge">👑</span>
              </div>
              <div class="name">{{ player.name }}</div>
              <div class="status">
                <span v-if="player.isReady" class="ready-status">✅ 已准备</span>
                <span v-else class="not-ready-status">⏳ 未准备</span>
              </div>
            </div>
            <div v-else class="empty-slot">
              <span class="empty-icon">➕</span>
              <span class="empty-text">等待加入</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="action-section">
        <button 
          v-if="isHost && !isRoomStarted"
          @click="startGame" 
          class="btn btn-large btn-primary"
          :disabled="!allPlayersReady"
        >
          {{ allPlayersReady ? '🚀 开始游戏' : '等待所有玩家准备...' }}
        </button>
        
        <button 
          v-else-if="!isHost && !isRoomStarted"
          @click="toggleReady" 
          class="btn btn-large"
          :class="isReady ? 'btn-ready' : 'btn-not-ready'"
        >
          {{ isReady ? '✅ 已准备 (点击取消)' : '⏳ 准备游戏' }}
        </button>
        
        <div v-else class="game-started">
          <p>游戏已开始，请等待...</p>
        </div>
      </div>
      
      <div class="chat-section">
        <h3>💬 房间聊天</h3>
        <div class="chat-messages">
          <div 
            v-for="msg in chatMessages" 
            :key="msg.timestamp"
            class="chat-message"
            :class="{ 'my-message': msg.sender === myName }"
          >
            <span class="sender">{{ msg.sender }}:</span>
            <span class="text">{{ msg.text }}</span>
          </div>
        </div>
        <div class="chat-input">
          <input 
            v-model="chatInput" 
            @keyup.enter="sendChat"
            type="text" 
            placeholder="输入消息..."
          />
          <button @click="sendChat">发送</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Room } from '@/types'

const route = useRoute()
const router = useRouter()

const roomId = computed(() => route.params.id as string)

const mockRoom: Room = {
  id: 'room_test',
  name: '新手训练场',
  host: '我',
  hostId: 'player_local',
  maxPlayers: 8,
  currentPlayers: 3,
  isPrivate: false,
  players: [
    { id: 'player_local', name: '我', avatar: 'default', isReady: true },
    { id: 'player_101', name: '小明', avatar: 'default', isReady: true },
    { id: 'player_102', name: '小红', avatar: 'default', isReady: true }
  ],
  isGameStarted: false
}

const room = ref<Room | null>({ ...mockRoom })
const myName = ref('我')
const myPlayer = computed(() => room.value?.players.find(p => p.id === 'player_local'))
const isReady = computed(() => myPlayer.value?.isReady || false)
const chatInput = ref('')
const chatMessages = ref<{ sender: string; text: string; timestamp: number }[]>([])

const isHost = computed(() => room.value?.hostId === 'player_local')
const isRoomStarted = computed(() => room.value?.isGameStarted || false)

const playersWithSlots = computed(() => {
  if (!room.value) return []
  const players = [...room.value.players]
  const maxSlots = room.value.maxPlayers
  
  while (players.length < maxSlots) {
    players.push({ id: '', name: '', avatar: '', isReady: false })
  }
  
  return players
})

const allPlayersReady = computed(() => {
  if (!room.value) return false
  return room.value.players.every(p => p.isReady)
})

function leaveRoom() {
  router.push('/lobby')
}

function toggleReady() {
  if (!room.value) return
  
  const player = room.value.players.find(p => p.id === 'player_local')
  if (player) {
    player.isReady = !player.isReady
    addChatMessage('系统', `我 ${player.isReady ? '已准备' : '取消准备'}`)
  }
}

function startGame() {
  if (!allPlayersReady.value) return
  
  addChatMessage('系统', '游戏即将开始...')
  
  setTimeout(() => {
    router.push('/game')
  }, 1500)
}

function sendChat() {
  if (!chatInput.value.trim()) return
  
  addChatMessage(myName.value, chatInput.value)
  chatInput.value = ''
}

function addChatMessage(sender: string, text: string) {
  chatMessages.value.push({
    sender,
    text,
    timestamp: Date.now()
  })
}

onMounted(() => {
  addChatMessage('系统', '欢迎加入房间！')
  addChatMessage('系统', '准备好后点击"准备游戏"按钮')
})
</script>

<style scoped>
.room-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  padding: 20px;
  overflow-y: auto;
}

.room-content {
  max-width: 900px;
  width: 100%;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.title {
  font-size: 2rem;
  color: #ffcb05;
  text-shadow: 2px 2px 0 #2a75bb;
}

.btn-leave {
  padding: 10px 20px;
  font-size: 1rem;
  background: rgba(239, 68, 68, 0.3);
  border: 2px solid #ef4444;
  border-radius: 8px;
  color: #ef4444;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-leave:hover {
  background: rgba(239, 68, 68, 0.5);
}

.room-info {
  display: flex;
  gap: 30px;
  padding: 15px 20px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 10px;
  margin-bottom: 1.5rem;
  border: 2px solid rgba(255, 203, 5, 0.2);
}

.info-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.label {
  color: #a0a0a0;
  font-size: 0.95rem;
}

.value {
  color: #e0e0e0;
  font-weight: bold;
}

.value.private {
  color: #f59e0b;
}

.players-section {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 15px;
  padding: 20px;
  margin-bottom: 1.5rem;
  border: 2px solid rgba(255, 203, 5, 0.2);
}

.players-section h2 {
  color: #ffcb05;
  margin-bottom: 15px;
  font-size: 1.3rem;
}

.players-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.player-slot {
  min-height: 120px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.player-slot.empty {
  background: rgba(255, 255, 255, 0.05);
  border: 2px dashed rgba(255, 203, 5, 0.2);
}

.player-slot.ready {
  background: rgba(34, 197, 94, 0.1);
  border: 2px solid rgba(34, 197, 94, 0.5);
}

.player-slot:not(.empty) {
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid rgba(255, 203, 5, 0.3);
}

.player-card {
  text-align: center;
  padding: 10px;
}

.avatar {
  position: relative;
  width: 50px;
  height: 50px;
  margin: 0 auto 8px;
  background: linear-gradient(135deg, #ff6b6b, #ee5a6f);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  border: 3px solid #ffcb05;
}

.host-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  font-size: 1rem;
}

.name {
  color: #e0e0e0;
  font-weight: bold;
  margin-bottom: 5px;
}

.status {
  font-size: 0.85rem;
}

.ready-status {
  color: #22c55e;
}

.not-ready-status {
  color: #f59e0b;
}

.empty-slot {
  text-align: center;
  color: #666;
}

.empty-icon {
  font-size: 1.5rem;
  display: block;
  margin-bottom: 5px;
}

.empty-text {
  font-size: 0.85rem;
}

.action-section {
  text-align: center;
  margin-bottom: 1.5rem;
}

.btn {
  padding: 15px 40px;
  font-size: 1.1rem;
  font-weight: bold;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn:hover:not(:disabled) {
  transform: translateY(-2px);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-large {
  width: 300px;
  padding: 18px 40px;
}

.btn-primary {
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: white;
}

.btn-ready {
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: white;
}

.btn-not-ready {
  background: rgba(245, 158, 11, 0.3);
  border: 2px solid #f59e0b;
  color: #f59e0b;
}

.game-started {
  padding: 20px;
  background: rgba(34, 197, 94, 0.1);
  border-radius: 10px;
  color: #22c55e;
}

.chat-section {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 10px;
  padding: 15px;
  border: 2px solid rgba(255, 203, 5, 0.2);
}

.chat-section h3 {
  color: #ffcb05;
  margin-bottom: 10px;
  font-size: 1rem;
}

.chat-messages {
  max-height: 150px;
  overflow-y: auto;
  margin-bottom: 10px;
  padding: 10px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 5px;
}

.chat-message {
  margin-bottom: 5px;
  font-size: 0.9rem;
}

.chat-message .sender {
  color: #ffcb05;
  font-weight: bold;
}

.chat-message .text {
  color: #e0e0e0;
}

.chat-message.my-message {
  text-align: right;
}

.chat-input {
  display: flex;
  gap: 10px;
}

.chat-input input {
  flex: 1;
  padding: 10px 15px;
  font-size: 0.95rem;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 203, 5, 0.3);
  border-radius: 5px;
  color: white;
  outline: none;
}

.chat-input input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.chat-input input:focus {
  border-color: #ffcb05;
}

.chat-input button {
  padding: 10px 20px;
  font-size: 0.95rem;
  background: rgba(59, 130, 246, 0.3);
  border: 2px solid #3b82f6;
  border-radius: 5px;
  color: #3b82f6;
  cursor: pointer;
}

@media (max-width: 768px) {
  .players-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .room-info {
    flex-direction: column;
    gap: 10px;
  }
  
  .btn-large {
    width: 100%;
    max-width: 300px;
  }
}
</style>
