import type { WebSocketMessage, Room, Player, LeaderboardEntry, GameResult } from '@/types'
import { ref } from 'vue'

class NetworkService {
  private ws: WebSocket | null = null
  private reconnectAttempts: number = 0
  private maxReconnectAttempts: number = 5
  private reconnectDelay: number = 3000
  
  public isConnected = ref(false)
  public currentRoom = ref<Room | null>(null)
  public playerId = ref<string>('')
  public playerName = ref<string>('')
  public messages = ref<WebSocketMessage[]>([])

  private url: string = 'ws://localhost:8080'

  connect(playerName: string): Promise<boolean> {
    return new Promise((resolve, reject) => {
      try {
        this.playerName.value = playerName
        this.ws = new WebSocket(this.url)
        
        this.ws.onopen = () => {
          this.isConnected.value = true
          this.reconnectAttempts = 0
          
          const joinMessage: WebSocketMessage = {
            type: 'join_room',
            data: { playerName },
            timestamp: Date.now()
          }
          
          this.send(joinMessage)
          resolve(true)
        }
        
        this.ws.onmessage = (event) => {
          try {
            const message: WebSocketMessage = JSON.parse(event.data)
            this.handleMessage(message)
          } catch (e) {
            console.error('Failed to parse message:', e)
          }
        }
        
        this.ws.onclose = () => {
          this.isConnected.value = false
          this.attemptReconnect(playerName)
        }
        
        this.ws.onerror = (error) => {
          console.error('WebSocket error:', error)
          reject(error)
        }
      } catch (e) {
        reject(e)
      }
    })
  }

  private attemptReconnect(playerName: string): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++
      console.log(`Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`)
      
      setTimeout(() => {
        this.connect(playerName).catch(() => {
          console.log('Reconnection failed')
        })
      }, this.reconnectDelay)
    }
  }

  disconnect(): void {
    if (this.ws) {
      this.ws.close()
      this.ws = null
    }
    this.isConnected.value = false
    this.currentRoom.value = null
  }

  send(message: WebSocketMessage): boolean {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      console.error('WebSocket is not connected')
      return false
    }
    
    try {
      this.ws.send(JSON.stringify(message))
      return true
    } catch (e) {
      console.error('Failed to send message:', e)
      return false
    }
  }

  private handleMessage(message: WebSocketMessage): void {
    this.messages.value.push(message)
    
    switch (message.type) {
      case 'join_room':
        this.handleJoinRoom(message)
        break
      case 'leave_room':
        this.handleLeaveRoom(message)
        break
      case 'ready':
        this.handleReady(message)
        break
      case 'start_game':
        this.handleStartGame(message)
        break
      case 'game_update':
        this.handleGameUpdate(message)
        break
      case 'battle_result':
        this.handleBattleResult(message)
        break
      case 'matchmaking':
        this.handleMatchmaking(message)
        break
      case 'error':
        console.error('Server error:', message.data)
        break
      case 'heartbeat':
        this.send({
          type: 'heartbeat',
          data: {},
          timestamp: Date.now()
        })
        break
    }
  }

  private handleJoinRoom(message: WebSocketMessage): void {
    if (message.data.success) {
      this.playerId.value = message.data.playerId
      this.currentRoom.value = message.data.room
    }
  }

  private handleLeaveRoom(message: WebSocketMessage): void {
    if (message.data.playerId === this.playerId.value) {
      this.currentRoom.value = null
    } else if (this.currentRoom.value) {
      this.currentRoom.value.players = this.currentRoom.value.players.filter(
        p => p.id !== message.data.playerId
      )
      this.currentRoom.value.currentPlayers--
    }
  }

  private handleReady(message: WebSocketMessage): void {
    if (this.currentRoom.value) {
      const player = this.currentRoom.value.players.find(p => p.id === message.data.playerId)
      if (player) {
        player.isReady = message.data.isReady
      }
    }
  }

  private handleStartGame(message: WebSocketMessage): void {
    if (this.currentRoom.value) {
      this.currentRoom.value.isGameStarted = true
    }
  }

  private handleGameUpdate(message: WebSocketMessage): void {
    console.log('Game update:', message.data)
  }

  private handleBattleResult(message: WebSocketMessage): void {
    console.log('Battle result:', message.data)
  }

  private handleMatchmaking(message: WebSocketMessage): void {
    console.log('Matchmaking update:', message.data)
  }

  createRoom(name: string, maxPlayers: number = 8, isPrivate: boolean = false, password?: string): boolean {
    const message: WebSocketMessage = {
      type: 'join_room',
      data: {
        action: 'create',
        name,
        maxPlayers,
        isPrivate,
        password,
        playerName: this.playerName.value
      },
      timestamp: Date.now()
    }
    
    return this.send(message)
  }

  joinRoom(roomId: string, password?: string): boolean {
    const message: WebSocketMessage = {
      type: 'join_room',
      data: {
        action: 'join',
        roomId,
        password,
        playerName: this.playerName.value
      },
      timestamp: Date.now()
    }
    
    return this.send(message)
  }

  leaveRoom(): boolean {
    if (!this.currentRoom.value) return false
    
    const message: WebSocketMessage = {
      type: 'leave_room',
      data: {
        roomId: this.currentRoom.value.id,
        playerId: this.playerId.value
      },
      timestamp: Date.now(),
      roomId: this.currentRoom.value.id
    }
    
    return this.send(message)
  }

  setReady(isReady: boolean): boolean {
    if (!this.currentRoom.value) return false
    
    const message: WebSocketMessage = {
      type: 'ready',
      data: {
        isReady,
        playerId: this.playerId.value
      },
      timestamp: Date.now(),
      roomId: this.currentRoom.value.id
    }
    
    return this.send(message)
  }

  startMatchmaking(): boolean {
    const message: WebSocketMessage = {
      type: 'matchmaking',
      data: {
        action: 'queue',
        playerName: this.playerName.value
      },
      timestamp: Date.now()
    }
    
    return this.send(message)
  }

  cancelMatchmaking(): boolean {
    const message: WebSocketMessage = {
      type: 'matchmaking',
      data: {
        action: 'cancel'
      },
      timestamp: Date.now()
    }
    
    return this.send(message)
  }

  sendGameUpdate(data: any): boolean {
    if (!this.currentRoom.value) return false
    
    const message: WebSocketMessage = {
      type: 'game_update',
      data,
      timestamp: Date.now(),
      playerId: this.playerId.value,
      roomId: this.currentRoom.value.id
    }
    
    return this.send(message)
  }

  sendBattleResult(result: GameResult): boolean {
    if (!this.currentRoom.value) return false
    
    const message: WebSocketMessage = {
      type: 'battle_result',
      data: result,
      timestamp: Date.now(),
      playerId: this.playerId.value,
      roomId: this.currentRoom.value.id
    }
    
    return this.send(message)
  }

  sendChatMessage(content: string): boolean {
    if (!this.currentRoom.value) return false
    
    const message: WebSocketMessage = {
      type: 'chat',
      data: {
        content,
        playerName: this.playerName.value
      },
      timestamp: Date.now(),
      playerId: this.playerId.value,
      roomId: this.currentRoom.value.id
    }
    
    return this.send(message)
  }
}

export const networkService = new NetworkService()
