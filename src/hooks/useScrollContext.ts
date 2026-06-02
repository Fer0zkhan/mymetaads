import { useContext } from 'react'
import { ScrollContext } from '../context/ScrollContext'

export function useScrollContext() {
  return useContext(ScrollContext)
}
