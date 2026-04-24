<template>
  <div class="lobby-container">
    <div class="lobby-content">
      <div class="header">
        <h1 class="title">🌐 游戏大厅</h1>
        <button @click="goToHome" class="btn-back">
          ← 返回主页
        </button>
      </div>
      
      <div class="player-section">
        <div class="player-profile">
          <div class="avatar">👤</div>
          <div class="info">
            <input 
              v-model="playerName" 
              type="text" 
              class="name-input"
              placeholder="输入昵称"
              maxlength="15"
            />
            <div class="status" v-if="isConnected">
              <span class="connected">✅ 已连接</span>
            </div>
            <div class="status" v-else>
              <span class="disconnected">❌ 未连接</span>
              <button @click="connect" class="btn-connect">连接</button>
            </div>
          </div>
        </div>
      </div>
      
      <div class="action-section">
        <div class="quick-match">
          <h2>快速匹配</h2>
          <button 
            @click="startMatchmaking" 
            class="btn btn-large btn-primary"
            :disabled="isInQueue"
          >
            {{ isInQueue ? '⏳ 匹配中...' : '⚔️ 开始匹配' }}
          </button>
          <div v-if="isInQueue" class="queue-info">
            <p>等待时间: {{ queueTime }}秒</p>
            <p>预计时间: {{ estimatedTime }}秒</p>
            <button @click="cancelMatchmaking" class="btn-cancel">
              取消匹配
            </button>
          </div>
        </div>
        
        <div class="create-room">
          <h2>创建房间</h2>
          <div class="room-form">
            <input 
              v-model="newRoomName" 
              type="text" 
              placeholder="房间名称"
              maxlength="20"
              class="room-input"
            />
            <div class="room-settings">
              <label>
                <input type="checkbox" v-model="isPrivateRoom" />
                私密房间
              </label>
              <input 
                v-if="isPrivateRoom"
                v-model="roomPassword" 
                type="password" 
                placeholder="密码"
                class="password-input"
              />
            </div>
            <button 
              @click="createRoom" 
              class="btn btn-large btn-secondary"
              :disabled="!newRoomName.trim()"
            >
              🏠 创建房间
            </button>
          </div>
        </div>
      </div>
      
      <div class="rooms-section">
        <div class="section-header">
          <h2>🗺️ 公开房间</h2>
          <button @click="refreshRooms" class="btn-refresh">
            🔄 刷新
          </button>
        </div>
        
        <div class="rooms-list">
          <div 
            v-for="room in rooms" 
            :key="room.id"
            class="room-card"
            @click="joinRoom(room)"
          >
            <div class="room-info">
              <div class="room-name">{{ room.name }}</div>
              <div class="room-host">房主: {{ room.host }}</div>
            </div>
            <div class="room-stats">
              <div class="player-count">
                👥 {{ room.currentPlayers }}/{{ room.maxPlayers }}
              </div>
              <div class="room-status" :class="room.isGameStarted ? 'in-game' : 'waiting'">
                {{ room.isGameStarted ? '游戏中' : '等待中' }}
              </div>
            </div>
          </div>
          
          <div v-if="rooms.length === 0" class="no-rooms">
            <p>暂无公开房间，快来创建第一个吧！</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import type { Room } from '@/types'

const router = useRouter()

const playerName = ref('训练师')
const isConnected = ref(false)
const isInQueue = ref(false)
const queueTime = ref(0)
const estimatedTime = ref(30)

const newRoomName = ref('')
const isPrivateRoom = ref(false)
const roomPassword = ref('')

const mockRooms: Room[] = [
  {
    id: 'room_1',
    name: '新手训练场',
    host: '小明',
    hostId: 'player_101',
    maxPlayers: 8,
    currentPlayers: 3,
    isPrivate: false,
    players: [
      { id: 'player_101', name: '小明', avatar: 'default', isReady: true },
      { id: 'player_102', name: '小红', avatar: 'default', isReady: false },
      { id: 'player_103', name: '小刚', avatar: 'default', isReady: true }
    ],
    isGameStarted: false
  },
  {
    id: 'room_2',
    name: '高手对决',
    host: '冠军训练师',
    hostId: 'player_201',
    maxPlayers: 8,
    currentPlayers: 6,
    isPrivate: false,
    players: [
      { id: 'player_201', name: '冠军训练师', avatar: 'default', isReady: true },
      { id: 'player_202', name: '宝可梦大师', avatar: 'default', isReady: true },
      { id: 'player_203', name: '小智', avatar: 'default', isReady: true },
      { id: 'player_204', name: '小霞', avatar: 'default', isReady: true },
      { id: 'player_205', name: '小茂', avatar: 'default', isReady: false },
      { id: 'player_206', name: '阿渡', avatar: 'default', isReady: true }
    ],
    isGameStarted: true
  },
  {
    id: 'room_3',
    name: '休闲娱乐',
    host: '大木博士',
    hostId: 'player_301',
    maxPlayers: 4,
    currentPlayers: 2,
    isPrivate: false,
    players: [
      { id: 'player_301', name: '大木博士', avatar: 'default', isReady: true },
      { id: 'player_302', name: '乔伊小姐', avatar: 'default', isReady: false }
    ],
    isGameStarted: false
  }
]

const rooms = ref<Room[]>([...mockRooms])

let queueTimer: number | null = null

function connect() {
  isConnected.value = true
}

function goToHome() {
  router.push('/')
}

function startMatchmaking() {
  if (!playerName.value.trim()) {
    alert('请先输入昵称！')
    return
  }
  
  isInQueue.value = true
  queueTime.value = 0
  
  queueTimer = window.setInterval(() => {
    queueTime.value++
    
    if (queueTime.value >= 5) {
      clearInterval(queueTimer!)
      isInQueue.value = false
      router.push('/game')
    }
  }, 1000)
}

function cancelMatchmaking() {
  if (queueTimer) {
    clearInterval(queueTimer)
    queueTimer = null
  }
  isInQueue.value = false
  queueTime.value = 0
}

function createRoom() {
  if (!newRoomName.value.trim()) {
    alert('请输入房间名称！')
    return
  }
  
  const newRoom: Room = {
    id: `room_${Date.now()}`,
    name: newRoomName.value,
    host: playerName.value,
    hostId: 'player_local',
    maxPlayers: 8,
    currentPlayers: 1,
    isPrivate: isPrivateRoom.value,
    password: isPrivateRoom.value ? roomPassword.value : undefined,
    players: [
      { id: 'player_local', name: playerName.value, avatar: 'default', isReady: false }
    ],
    isGameStarted: false
  }
  
  rooms.value.unshift(newRoom)
  router.push(`/room/${newRoom.id}`)
}

function joinRoom(room: Room) {
  if (room.isGameStarted) {
    alert('该房间游戏已开始，无法加入')
    return
  }
  
  if (room.currentPlayers >= room.maxPlayers) {
    alert('该房间已满')
    return
  }
  
  if (room.isPrivate && room.password) {
    const password = prompt('请输入房间密码:')
    if (password !== room.password) {
      alert('密码错误')
      return
    }
  }
  
  router.push(`/room/${room.id}`)
}

function refreshRooms() {
  alert('刷新房间列表')
}

onUnmounted(() => {
  if (queueTimer) {
    clearInterval(queueTimer)
  }
})
</script>

<style scoped>
.lobby-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  padding: 20px;
  overflow-y: auto;
}

.lobby-content {
  max-width: 900px;
  width: 100%;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.title {
  font-size: 2rem;
  color: #ffcb05;
  text-shadow: 2px 2px 0 #2a75bb;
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

.player-section {
  background: rgba(0, 0, 0, 0.4);
  border-radius: 15px;
  padding: 20px;
  margin-bottom: 2rem;
  border: 2px solid rgba(255, 203, 5, 0.3);
}

.player-profile {
  display: flex;
  align-items: center;
  gap: 20px;
}

.avatar {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, #ff6b6b, #ee5a6f);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  border: 4px solid #ffcb05;
}

.name-input {
  padding: 10px 15px;
  font-size: 1.2rem;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 203, 5, 0.5);
  border-radius: 8px;
  color: white;
  outline: none;
  width: 200px;
}

.name-input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.name-input:focus {
  border-color: #ffcb05;
}

.status {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-top: 8px;
}

.connected {
  color: #22c55e;
}

.disconnected {
  color: #ef4444;
}

.btn-connect {
  padding: 6px 15px;
  font-size: 0.9rem;
  background: rgba(34, 197, 94, 0.3);
  border: 2px solid #22c55e;
  border-radius: 5px;
  color: #22c55e;
  cursor: pointer;
}

.action-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 2rem;
}

.quick-match, .create-room {
  background: rgba(0, 0, 0, 0.4);
  border-radius: 15px;
  padding: 25px;
  border: 2px solid rgba(255, 203, 5, 0.3);
}

.quick-match h2, .create-room h2 {
  color: #ffcb05;
  margin-bottom: 15px;
  font-size: 1.3rem;
}

.btn {
  padding: 15px 30px;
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
  width: 100%;
  padding: 18px 30px;
}

.btn-primary {
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: white;
}

.btn-secondary {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: white;
}

.queue-info {
  margin-top: 15px;
  padding: 15px;
  background: rgba(245, 158, 11, 0.1);
  border-radius: 8px;
  border: 1px solid rgba(245, 158, 11, 0.3);
}

.queue-info p {
  color: #f59e0b;
  margin-bottom: 8px;
}

.btn-cancel {
  padding: 8px 20px;
  font-size: 0.9rem;
  background: rgba(239, 68, 68, 0.3);
  border: 2px solid #ef4444;
  border-radius: 5px;
  color: #ef4444;
  cursor: pointer;
  margin-top: 5px;
}

.room-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.room-input, .password-input {
  padding: 12px 15px;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 203, 5, 0.3);
  border-radius: 8px;
  color: white;
  outline: none;
}

.room-input::placeholder, .password-input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.room-input:focus, .password-input:focus {
  border-color: #ffcb05;
}

.room-settings {
  display: flex;
  align-items: center;
  gap: 15px;
  color: #e0e0e0;
}

.room-settings label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.password-input {
  width: 150px;
}

.rooms-section {
  background: rgba(0, 0, 0, 0.4);
  border-radius: 15px;
  padding: 20px;
  border: 2px solid rgba(255, 203, 5, 0.3);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.section-header h2 {
  color: #ffcb05;
  font-size: 1.3rem;
}

.btn-refresh {
  padding: 8px 15px;
  font-size: 0.9rem;
  background: rgba(59, 130, 246, 0.3);
  border: 2px solid #3b82f6;
  border-radius: 5px;
  color: #3b82f6;
  cursor: pointer;
}

.rooms-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.room-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid transparent;
}

.room-card:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 203, 5, 0.3);
}

.room-name {
  font-size: 1.1rem;
  font-weight: bold;
  color: #e0e0e0;
  margin-bottom: 5px;
}

.room-host {
  font-size: 0.85rem;
  color: #a0a0a0;
}

.room-stats {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
}

.player-count {
  color: #a0a0a0;
  font-size: 0.95rem;
}

.room-status {
  padding: 4px 12px;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: bold;
}

.room-status.waiting {
  background: rgba(34, 197, 94, 0.2);
  color: #22c55e;
}

.room-status.in-game {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}

.no-rooms {
  text-align: center;
  padding: 40px;
  color: #666;
}

@media (max-width: 768px) {
  .action-section {
    grid-template-columns: 1fr;
  }
  
  .player-profile {
    flex-direction: column;
    text-align: center;
  }
  
  .status {
    justify-content: center;
  }
}
</style>
