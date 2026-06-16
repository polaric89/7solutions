import { create } from 'zustand'

type ItemType = 'Fruit' | 'Vegetable'

interface Item {
  name: string
  type: ItemType
  status: 'list' | ItemType
  order: number
}

interface TodoStore {
  items: Item[]
  moveToColumn: (name: string) => void
  returnToList: (name: string) => void
}

const ITEMS: Omit<Item, 'status' | 'order'>[] = [
  { type: 'Fruit', name: 'Apple' },
  { type: 'Vegetable', name: 'Broccoli' },
  { type: 'Vegetable', name: 'Mushroom' },
  { type: 'Fruit', name: 'Banana' },
  { type: 'Vegetable', name: 'Tomato' },
  { type: 'Fruit', name: 'Orange' },
  { type: 'Fruit', name: 'Mango' },
  { type: 'Fruit', name: 'Pineapple' },
  { type: 'Vegetable', name: 'Cucumber' },
  { type: 'Fruit', name: 'Watermelon' },
  { type: 'Vegetable', name: 'Carrot' },
]

export const useTodoStore = create<TodoStore>((set) => ({
  items: ITEMS.map((item, i) => ({ ...item, status: 'list', order: i })),

  moveToColumn: (name) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.name === name ? { ...item, status: item.type } : item
      ),
    })),

  returnToList: (name) =>
    set((state) => {
      const maxOrder = Math.max(...state.items.map((i) => i.order))
      return {
        items: state.items.map((item) =>
          item.name === name
            ? { ...item, status: 'list', order: maxOrder + 1 }
            : item
        ),
      }
    }),
}))
