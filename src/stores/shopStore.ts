import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Shop, ShopItem, Rarity } from '@/types'
import { POKEMON_DATABASE, getPokemonsByRarity } from '@/data/pokemon'
import { useGameStore } from './gameStore'

const SHOP_SIZE = 5

const RARITY_WEIGHTS: { [level: number]: { [key in Rarity]: number } } = {
  1: { common: 100, uncommon: 0, rare: 0, epic: 0, legendary: 0 },
  2: { common: 75, uncommon: 25, rare: 0, epic: 0, legendary: 0 },
  3: { common: 55, uncommon: 30, rare: 15, epic: 0, legendary: 0 },
  4: { common: 40, uncommon: 30, rare: 25, epic: 5, legendary: 0 },
  5: { common: 30, uncommon: 30, rare: 25, epic: 12, legendary: 3 }
}

const RARITY_ORDER: Rarity[] = ['common', 'uncommon', 'rare', 'epic', 'legendary']

export const useShopStore = defineStore('shop', () => {
  const gameStore = useGameStore()

  const shop = ref<Shop>({
    items: [],
    refreshCost: 2,
    level: 1
  })

  const isShopOpen = ref(false)

  const shopItems = computed(() => shop.value.items)
  const refreshCost = computed(() => shop.value.refreshCost)
  const shopLevel = computed(() => shop.value.level)

  function getRarityPool(level: number): Rarity[] {
    const weights = RARITY_WEIGHTS[level] || RARITY_WEIGHTS[5]
    const pool: Rarity[] = []
    
    for (const rarity of RARITY_ORDER) {
      const count = weights[rarity]
      for (let i = 0; i < count; i++) {
        pool.push(rarity)
      }
    }
    
    return pool
  }

  function selectRandomRarity(level: number): Rarity {
    const pool = getRarityPool(level)
    return pool[Math.floor(Math.random() * pool.length)]
  }

  function selectRandomPokemon(rarity: Rarity) {
    const pokemons = getPokemonsByRarity(rarity)
    if (pokemons.length === 0) {
      const fallbackPokemons = POKEMON_DATABASE.filter(p => p.rarity === 'common')
      return fallbackPokemons[Math.floor(Math.random() * fallbackPokemons.length)]
    }
    return pokemons[Math.floor(Math.random() * pokemons.length)]
  }

  function refreshShop(): void {
    const level = gameStore.shopLevel
    shop.value.level = level
    
    const items: ShopItem[] = []
    const selectedPokemonIds: string[] = []
    
    for (let i = 0; i < SHOP_SIZE; i++) {
      let attempts = 0
      let pokemon
      do {
        const rarity = selectRandomRarity(level)
        pokemon = selectRandomPokemon(rarity)
        attempts++
      } while (selectedPokemonIds.includes(pokemon.id) && attempts < 20)
      
      if (!selectedPokemonIds.includes(pokemon.id)) {
        selectedPokemonIds.push(pokemon.id)
        items.push({
          id: `shop_${Date.now()}_${i}`,
          pokemon,
          cost: pokemon.cost,
          isAvailable: true
        })
      }
    }
    
    shop.value.items = items
  }

  function canBuy(index: number): boolean {
    if (index < 0 || index >= shop.value.items.length) return false
    const item = shop.value.items[index]
    if (!item || !item.isAvailable) return false
    return gameStore.currentGold >= item.cost
  }

  function buyUnit(index: number): boolean {
    if (!canBuy(index)) return false
    
    const item = shop.value.items[index]
    if (!gameStore.spendGold(item.cost)) return false
    
    const unit = gameStore.createPokemonUnit(item.pokemon.id, 1)
    if (!unit) return false
    
    if (!gameStore.addToBench(unit)) {
      gameStore.addGold(item.cost)
      return false
    }
    
    item.isAvailable = false
    return true
  }

  function buyAndReplace(index: number, benchIndex: number): boolean {
    if (!canBuy(index)) return false
    
    const item = shop.value.items[index]
    if (!gameStore.spendGold(item.cost)) return false
    
    const unit = gameStore.createPokemonUnit(item.pokemon.id, 1)
    if (!unit) {
      gameStore.addGold(item.cost)
      return false
    }
    
    const existingUnit = gameStore.removeFromBench(benchIndex)
    gameStore.addToBench(unit)
    
    if (existingUnit) {
      gameStore.sellUnit(existingUnit.id)
    }
    
    item.isAvailable = false
    return true
  }

  function canRefresh(): boolean {
    return gameStore.gameState.phase === 'prepare'
  }

  function payToRefresh(): boolean {
    const cost = gameStore.getRefreshCost()
    if (!gameStore.spendGold(cost)) return false
    
    refreshShop()
    return true
  }

  function openShop(): void {
    isShopOpen.value = true
    if (shop.value.items.length === 0) {
      refreshShop()
    }
  }

  function closeShop(): void {
    isShopOpen.value = false
  }

  function resetShop(): void {
    shop.value = {
      items: [],
      refreshCost: 2,
      level: 1
    }
    isShopOpen.value = false
  }

  return {
    shop,
    isShopOpen,
    shopItems,
    refreshCost,
    shopLevel,
    getRarityPool,
    selectRandomRarity,
    selectRandomPokemon,
    refreshShop,
    canRefresh,
    canBuy,
    buyUnit,
    buyAndReplace,
    payToRefresh,
    openShop,
    closeShop,
    resetShop
  }
})
