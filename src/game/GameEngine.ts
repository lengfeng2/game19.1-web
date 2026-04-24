import * as PIXI from 'pixi.js'
import type { PokemonUnit, BattleUnit, BOARD_ROWS, BOARD_COLS } from '@/types'
import { BOARD_ROWS as ROWS, BOARD_COLS as COLS } from '@/types'

export class GameEngine {
  private app: PIXI.Application
  private container: PIXI.Container
  private boardContainer: PIXI.Container
  private benchContainer: PIXI.Container
  private unitSprites: Map<string, PIXI.Container> = new Map()
  
  private cellWidth: number = 60
  private cellHeight: number = 60
  private boardOffsetX: number = 100
  private boardOffsetY: number = 100
  private benchOffsetX: number = 100
  private benchOffsetY: number = 600
  
  private selectedUnit: PokemonUnit | null = null
  private selectedPosition: { row: number; col: number } | null = null
  private isDragging: boolean = false
  private dragStartPos: { x: number; y: number } = { x: 0, y: 0 }
  
  private onUnitClick: ((unit: PokemonUnit | BattleUnit) => void) | null = null
  private onCellClick: ((row: number, col: number, isBench: boolean) => void) | null = null
  private onUnitDrop: ((unit: PokemonUnit, fromRow: number, fromCol: number, toRow: number, toCol: number, isBench: boolean) => void) | null = null

  constructor() {
    this.app = new PIXI.Application({
      width: 1200,
      height: 800,
      backgroundColor: 0x1a1a2e,
      resolution: window.devicePixelRatio || 1,
      antialias: true
    })
    
    this.container = new PIXI.Container()
    this.boardContainer = new PIXI.Container()
    this.benchContainer = new PIXI.Container()
    
    this.container.addChild(this.boardContainer)
    this.container.addChild(this.benchContainer)
    this.app.stage.addChild(this.container)
    
    this.initBoard()
    this.initBench()
    this.initInteractions()
  }

  getView(): HTMLCanvasElement {
    return this.app.view
  }

  getApp(): PIXI.Application {
    return this.app
  }

  private initBoard(): void {
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const cell = this.createCell(row, col, false)
        this.boardContainer.addChild(cell)
      }
    }
  }

  private initBench(): void {
    for (let i = 0; i < 9; i++) {
      const cell = this.createCell(0, i, true)
      this.benchContainer.addChild(cell)
    }
  }

  private createCell(row: number, col: number, isBench: boolean): PIXI.Graphics {
    const graphics = new PIXI.Graphics()
    
    const x = isBench 
      ? this.benchOffsetX + col * this.cellWidth 
      : this.boardOffsetX + col * this.cellWidth
    const y = isBench 
      ? this.benchOffsetY 
      : this.boardOffsetY + row * this.cellHeight
    
    graphics.beginFill(0x2d2d44, 0.5)
    graphics.lineStyle(2, 0x4a4a6a)
    graphics.drawRect(x, y, this.cellWidth - 2, this.cellHeight - 2)
    graphics.endFill()
    
    graphics.interactive = true
    graphics.cursor = 'pointer'
    
    graphics.on('pointerdown', () => {
      if (this.onCellClick) {
        this.onCellClick(row, col, isBench)
      }
    })
    
    return graphics
  }

  private initInteractions(): void {
    this.app.stage.interactive = true
    
    this.app.stage.on('pointermove', (event: PIXI.FederatedPointerEvent) => {
      if (this.isDragging && this.selectedUnit) {
        const sprite = this.unitSprites.get(this.selectedUnit.id)
        if (sprite) {
          const newPosition = event.data.getLocalPosition(this.app.stage)
          sprite.x = newPosition.x - this.dragStartPos.x
          sprite.y = newPosition.y - this.dragStartPos.y
        }
      }
    })
    
    this.app.stage.on('pointerup', (event: PIXI.FederatedPointerEvent) => {
      if (this.isDragging && this.selectedUnit) {
        this.handleDrop(event)
      }
      this.isDragging = false
      this.selectedUnit = null
    })
    
    this.app.stage.on('pointerupoutside', () => {
      if (this.isDragging && this.selectedUnit) {
        this.resetUnitPosition(this.selectedUnit)
      }
      this.isDragging = false
      this.selectedUnit = null
    })
  }

  private handleDrop(event: PIXI.FederatedPointerEvent): void {
    if (!this.selectedUnit) return
    
    const position = event.data.getLocalPosition(this.app.stage)
    
    let targetRow: number | null = null
    let targetCol: number | null = null
    let isBench = false
    
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const cellX = this.boardOffsetX + col * this.cellWidth
        const cellY = this.boardOffsetY + row * this.cellHeight
        
        if (position.x >= cellX && position.x < cellX + this.cellWidth &&
            position.y >= cellY && position.y < cellY + this.cellHeight) {
          targetRow = row
          targetCol = col
          break
        }
      }
      if (targetRow !== null) break
    }
    
    if (targetRow === null) {
      for (let col = 0; col < 9; col++) {
        const cellX = this.benchOffsetX + col * this.cellWidth
        const cellY = this.benchOffsetY
        
        if (position.x >= cellX && position.x < cellX + this.cellWidth &&
            position.y >= cellY && position.y < cellY + this.cellHeight) {
          targetRow = 0
          targetCol = col
          isBench = true
          break
        }
      }
    }
    
    if (targetRow !== null && targetCol !== null) {
      if (this.onUnitDrop && this.selectedPosition) {
        this.onUnitDrop(
          this.selectedUnit,
          this.selectedPosition.row,
          this.selectedPosition.col,
          targetRow,
          targetCol,
          isBench
        )
      }
    } else {
      this.resetUnitPosition(this.selectedUnit)
    }
  }

  private resetUnitPosition(unit: PokemonUnit): void {
    const sprite = this.unitSprites.get(unit.id)
    if (!sprite) return
    
    if (unit.position) {
      sprite.x = this.boardOffsetX + unit.position.col * this.cellWidth
      sprite.y = this.boardOffsetY + unit.position.row * this.cellHeight
    }
  }

  createUnitSprite(unit: PokemonUnit | BattleUnit, row: number, col: number, isBench: boolean = false): PIXI.Container {
    const container = new PIXI.Container()
    
    const background = new PIXI.Graphics()
    const rarityColors: { [key: string]: number } = {
      common: 0x888888,
      uncommon: 0x1a9a1a,
      rare: 0x1a1a9a,
      epic: 0x9a1a9a,
      legendary: 0xffaa00
    }
    const color = rarityColors[unit.rarity] || 0x888888
    
    background.beginFill(color, 0.3)
    background.lineStyle(2, color)
    background.drawRoundedRect(0, 0, this.cellWidth - 4, this.cellHeight - 4, 5)
    background.endFill()
    container.addChild(background)
    
    const icon = this.createPokemonIcon(unit)
    icon.x = (this.cellWidth - 4 - icon.width) / 2
    icon.y = (this.cellHeight - 4 - icon.height) / 2
    container.addChild(icon)
    
    if (unit.star > 1) {
      const stars = this.createStarIndicator(unit.star)
      stars.x = 5
      stars.y = this.cellHeight - 20
      container.addChild(stars)
    }
    
    const hpBar = this.createHpBar(unit)
    hpBar.x = 5
    hpBar.y = 2
    container.addChild(hpBar)
    
    container.x = isBench 
      ? this.benchOffsetX + col * this.cellWidth + 2
      : this.boardOffsetX + col * this.cellWidth + 2
    container.y = isBench 
      ? this.benchOffsetY + 2
      : this.boardOffsetY + row * this.cellHeight + 2
    
    container.interactive = true
    container.cursor = 'pointer'
    
    container.on('pointerdown', (event: PIXI.FederatedPointerEvent) => {
      this.selectedUnit = unit as PokemonUnit
      this.selectedPosition = unit.position ? { row: unit.position.row, col: unit.position.col } : { row: 0, col: col }
      this.isDragging = true
      
      const localPos = event.data.getLocalPosition(container)
      this.dragStartPos = { x: localPos.x, y: localPos.y }
      
      if (this.onUnitClick) {
        this.onUnitClick(unit)
      }
    })
    
    return container
  }

  private createPokemonIcon(unit: PokemonUnit | BattleUnit): PIXI.Container {
    const container = new PIXI.Container()
    
    const elementColors: { [key: string]: number } = {
      fire: 0xff6b6b,
      water: 0x4dabf7,
      grass: 0x69db7c,
      electric: 0xffd43b,
      psychic: 0xe599f7,
      dark: 0x495057,
      fighting: 0xff8c00,
      normal: 0xadb5bd,
      poison: 0x9775fa,
      ground: 0xd4a279,
      flying: 0x74c0fc,
      rock: 0x868e96,
      bug: 0xa9e34b,
      ghost: 0x845ef7,
      steel: 0x868e96,
      fairy: 0xf783ac,
      ice: 0x66d9e8,
      dragon: 0x9c36b5
    }
    
    const color = elementColors[unit.element] || 0xadb5bd
    
    const bg = new PIXI.Graphics()
    bg.beginFill(color, 0.6)
    bg.drawCircle(20, 20, 18)
    bg.endFill()
    container.addChild(bg)
    
    const text = new PIXI.Text(unit.name.substring(0, 2), {
      fontFamily: 'Arial',
      fontSize: 14,
      fill: 0xffffff,
      fontWeight: 'bold'
    })
    text.x = (40 - text.width) / 2
    text.y = (40 - text.height) / 2
    container.addChild(text)
    
    return container
  }

  private createStarIndicator(stars: number): PIXI.Container {
    const container = new PIXI.Container()
    
    for (let i = 0; i < stars; i++) {
      const star = new PIXI.Text('★', {
        fontFamily: 'Arial',
        fontSize: 12,
        fill: 0xffd700
      })
      star.x = i * 12
      container.addChild(star)
    }
    
    return container
  }

  private createHpBar(unit: PokemonUnit | BattleUnit): PIXI.Container {
    const container = new PIXI.Container()
    const barWidth = this.cellWidth - 14
    const barHeight = 6
    
    const bg = new PIXI.Graphics()
    bg.beginFill(0x333333)
    bg.drawRect(0, 0, barWidth, barHeight)
    bg.endFill()
    container.addChild(bg)
    
    const hpPercent = unit.currentHp / unit.maxHp
    const hpColor = hpPercent > 0.6 ? 0x4ade80 : hpPercent > 0.3 ? 0xfbbf24 : 0xef4444
    
    const hpBar = new PIXI.Graphics()
    hpBar.beginFill(hpColor)
    hpBar.drawRect(0, 0, barWidth * hpPercent, barHeight)
    hpBar.endFill()
    container.addChild(hpBar)
    
    return container
  }

  addBoardUnit(unit: PokemonUnit, row: number, col: number): void {
    this.removeUnit(unit.id)
    
    const sprite = this.createUnitSprite(unit, row, col, false)
    this.unitSprites.set(unit.id, sprite)
    this.boardContainer.addChild(sprite)
  }

  addBenchUnit(unit: PokemonUnit, index: number): void {
    this.removeUnit(unit.id)
    
    const sprite = this.createUnitSprite(unit, 0, index, true)
    this.unitSprites.set(unit.id, sprite)
    this.benchContainer.addChild(sprite)
  }

  removeUnit(unitId: string): void {
    const sprite = this.unitSprites.get(unitId)
    if (sprite) {
      sprite.parent?.removeChild(sprite)
      this.unitSprites.delete(unitId)
    }
  }

  updateUnit(unit: PokemonUnit | BattleUnit): void {
    const sprite = this.unitSprites.get(unit.id)
    if (!sprite) return
    
    sprite.parent?.removeChild(sprite)
    
    let newSprite: PIXI.Container
    if (unit.position) {
      newSprite = this.createUnitSprite(unit, unit.position.row, unit.position.col, false)
      this.boardContainer.addChild(newSprite)
    } else {
      const benchIndex = 0
      newSprite = this.createUnitSprite(unit, 0, benchIndex, true)
      this.benchContainer.addChild(newSprite)
    }
    
    this.unitSprites.set(unit.id, newSprite)
  }

  clearBoard(): void {
    for (let i = this.boardContainer.children.length - 1; i >= 0; i--) {
      const child = this.boardContainer.children[i]
      if (!('beginFill' in child)) {
        this.boardContainer.removeChild(child)
      }
    }
    this.unitSprites.clear()
  }

  clearBench(): void {
    for (let i = this.benchContainer.children.length - 1; i >= 0; i--) {
      const child = this.benchContainer.children[i]
      if (!('beginFill' in child)) {
        this.benchContainer.removeChild(child)
      }
    }
  }

  clearAll(): void {
    this.clearBoard()
    this.clearBench()
  }

  setOnUnitClick(callback: (unit: PokemonUnit | BattleUnit) => void): void {
    this.onUnitClick = callback
  }

  setOnCellClick(callback: (row: number, col: number, isBench: boolean) => void): void {
    this.onCellClick = callback
  }

  setOnUnitDrop(callback: (unit: PokemonUnit, fromRow: number, fromCol: number, toRow: number, toCol: number, isBench: boolean) => void): void {
    this.onUnitDrop = callback
  }

  showBattleAnimation(playerUnits: BattleUnit[], enemyUnits: BattleUnit[]): Promise<void> {
    return new Promise((resolve) => {
      playerUnits.forEach((unit, index) => {
        if (unit.battlePosition) {
          this.addBoardUnit(unit as unknown as PokemonUnit, unit.battlePosition.y, unit.battlePosition.x)
        }
      })
      
      enemyUnits.forEach((unit, index) => {
        if (unit.battlePosition) {
          unit.battlePosition.x = COLS - 1 - unit.battlePosition.x
          this.addBoardUnit(unit as unknown as PokemonUnit, unit.battlePosition.y, unit.battlePosition.x)
        }
      })
      
      setTimeout(resolve, 1000)
    })
  }

  destroy(): void {
    this.app.destroy(true)
  }
}
