import { create } from 'zustand'

interface GravityState {
  active: boolean
}

export const useGravityStore = create<GravityState>(() => ({
  active: false,
}))
