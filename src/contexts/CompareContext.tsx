import React, { createContext, useContext, useState, ReactNode } from 'react'

interface CompareItem {
  id: string
  name: string
  price: number
  image: string
  category: string
  specifications: Record<string, string>
}

interface CompareContextType {
  compareList: CompareItem[]
  addToCompare: (item: CompareItem) => void
  removeFromCompare: (id: string) => void
  isInCompare: (id: string) => boolean
  clearCompare: () => void
  maxCompareItems: number
}

const CompareContext = createContext<CompareContextType | undefined>(undefined)

export const useCompare = () => {
  const context = useContext(CompareContext)
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider')
  }
  return context
}

interface CompareProviderProps {
  children: ReactNode
}

export const CompareProvider: React.FC<CompareProviderProps> = ({ children }) => {
  const [compareList, setCompareList] = useState<CompareItem[]>([])
  const maxCompareItems = 3

  const addToCompare = (item: CompareItem) => {
    setCompareList(prev => {
      if (prev.find(i => i.id === item.id)) {
        return prev
      }
      if (prev.length >= maxCompareItems) {
        return prev
      }
      return [...prev, item]
    })
  }

  const removeFromCompare = (id: string) => {
    setCompareList(prev => prev.filter(item => item.id !== id))
  }

  const isInCompare = (id: string) => {
    return compareList.some(item => item.id === id)
  }

  const clearCompare = () => {
    setCompareList([])
  }

  const value = {
    compareList,
    addToCompare,
    removeFromCompare,
    isInCompare,
    clearCompare,
    maxCompareItems
  }

  return (
    <CompareContext.Provider value={value}>
      {children}
    </CompareContext.Provider>
  )
}

export default CompareProvider
