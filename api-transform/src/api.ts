import type { User, UsersResponse } from './types.js'

const BASE = 'https://dummyjson.com/users'
const LIMIT = 100
const SELECT = 'firstName,lastName,gender,age,hair,address,company'

function buildUrl(skip: number): string {
  return `${BASE}?limit=${LIMIT}&skip=${skip}&select=${SELECT}`
}

async function fetchPage(skip: number): Promise<UsersResponse> {
  const res = await fetch(buildUrl(skip))
  if (!res.ok) throw new Error(`dummyjson fetch failed: ${res.status}`)
  return res.json() as Promise<UsersResponse>
}

export async function fetchAllUsers(): Promise<User[]> {
  const first = await fetchPage(0)
  const { total, users } = first

  if (total <= LIMIT) return users

  // Remaining pages fetched in parallel for performance
  const pageCount = Math.ceil(total / LIMIT)
  const remaining = await Promise.all(
    Array.from({ length: pageCount - 1 }, (_, i) => fetchPage((i + 1) * LIMIT))
  )

  return users.concat(...remaining.map((r) => r.users))
}
