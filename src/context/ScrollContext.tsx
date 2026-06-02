/* eslint-disable react-refresh/only-export-components */
import { createContext, type ReactNode, useMemo } from 'react'
import { useScroll, MotionValue } from 'framer-motion'

interface ScrollContextValue {
  scrollYProgress: MotionValue<number>
}

export const ScrollContext = createContext<ScrollContextValue>({
  scrollYProgress: { get: () => 0 } as MotionValue<number>,
})

export function ScrollProvider({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll()

  const value = useMemo(
    () => ({ scrollYProgress }),
    [scrollYProgress],
  )

  return (
    <ScrollContext.Provider value={value}>
      {children}
    </ScrollContext.Provider>
  )
}
