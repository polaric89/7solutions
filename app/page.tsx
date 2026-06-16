'use client'

import { useRef, useEffect } from 'react'
import { useTodoStore } from '@/app/store'

const TIMER_MS = 5000

export default function Home() {
  const { items, moveToColumn, returnToList } = useTodoStore()
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>())

  const handleListClick = (name: string) => {
    moveToColumn(name)
    const timer = setTimeout(() => {
      returnToList(name)
      timers.current.delete(name)
    }, TIMER_MS)
    timers.current.set(name, timer)
  }

  const handleColumnClick = (name: string) => {
    const timer = timers.current.get(name)
    if (timer) clearTimeout(timer)
    timers.current.delete(name)
    returnToList(name)
  }

  useEffect(() => {
    return () => timers.current.forEach(clearTimeout)
  }, [])

  const listItems = items
    .filter((item) => item.status === 'list')
    .sort((a, b) => a.order - b.order)

  const fruitItems = items.filter((item) => item.status === 'Fruit')
  const vegetableItems = items.filter((item) => item.status === 'Vegetable')

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      <h1 className="mb-8 text-center text-2xl font-bold text-gray-800">
        Auto Delete Todo List
      </h1>

      <div className="mx-auto flex max-w-3xl gap-4">
        {/* Main list */}
        <div className="flex-1">
          <div className="mb-3 rounded-lg bg-gray-700 py-2 text-center font-semibold text-white">
            List
          </div>
          <div className="flex flex-col gap-2">
            {listItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleListClick(item.name)}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-left font-medium text-gray-800 shadow-sm transition-colors hover:bg-gray-50 active:scale-95"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        {/* Fruit column */}
        <div className="flex-1">
          <div className="mb-3 rounded-lg bg-red-500 py-2 text-center font-semibold text-white">
            Fruit
          </div>
          <div className="flex flex-col gap-2">
            {fruitItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleColumnClick(item.name)}
                className="relative w-full overflow-hidden rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-left font-medium text-red-900 shadow-sm transition-colors hover:bg-red-100 active:scale-95"
              >
                {item.name}
                <span
                  className="absolute bottom-0 left-0 h-1 bg-red-400"
                  style={{ animation: `shrink ${TIMER_MS}ms linear forwards` }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Vegetable column */}
        <div className="flex-1">
          <div className="mb-3 rounded-lg bg-green-600 py-2 text-center font-semibold text-white">
            Vegetable
          </div>
          <div className="flex flex-col gap-2">
            {vegetableItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleColumnClick(item.name)}
                className="relative w-full overflow-hidden rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-left font-medium text-green-900 shadow-sm transition-colors hover:bg-green-100 active:scale-95"
              >
                {item.name}
                <span
                  className="absolute bottom-0 left-0 h-1 bg-green-500"
                  style={{ animation: `shrink ${TIMER_MS}ms linear forwards` }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
