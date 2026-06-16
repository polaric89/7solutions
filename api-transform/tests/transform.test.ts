import { describe, it, expect } from 'vitest'
import { groupByDepartment } from '../src/transform.js'
import type { User } from '../src/types.js'

const users: User[] = [
  {
    id: 1, firstName: 'Alice', lastName: 'Smith', gender: 'female', age: 30,
    hair: { color: 'Black', type: 'Straight' },
    address: { postalCode: '10001' },
    company: { department: 'Engineering' },
  },
  {
    id: 2, firstName: 'Bob', lastName: 'Jones', gender: 'male', age: 25,
    hair: { color: 'Brown', type: 'Wavy' },
    address: { postalCode: '10002' },
    company: { department: 'Engineering' },
  },
  {
    id: 3, firstName: 'Carol', lastName: 'White', gender: 'female', age: 40,
    hair: { color: 'Black', type: 'Curly' },
    address: { postalCode: '20001' },
    company: { department: 'Marketing' },
  },
]

describe('groupByDepartment', () => {
  it('returns one key per unique department', () => {
    const result = groupByDepartment(users)
    expect(Object.keys(result).sort()).toEqual(['Engineering', 'Marketing'])
  })

  it('counts genders per department', () => {
    const { Engineering, Marketing } = groupByDepartment(users)
    expect(Engineering).toMatchObject({ male: 1, female: 1 })
    expect(Marketing).toMatchObject({ male: 0, female: 1 })
  })

  it('computes ageRange as min-max string', () => {
    const { Engineering, Marketing } = groupByDepartment(users)
    expect(Engineering.ageRange).toBe('25-30')
    expect(Marketing.ageRange).toBe('40-40')
  })

  it('counts hair colors per department', () => {
    const { Engineering, Marketing } = groupByDepartment(users)
    expect(Engineering.hair).toEqual({ Black: 1, Brown: 1 })
    expect(Marketing.hair).toEqual({ Black: 1 })
  })

  it('maps "firstNamelastName" to postalCode in addressUser', () => {
    const { Engineering } = groupByDepartment(users)
    expect(Engineering.addressUser).toEqual({
      AliceSmith: '10001',
      BobJones: '10002',
    })
  })

  it('handles an empty user list', () => {
    expect(groupByDepartment([])).toEqual({})
  })

  it('single-user department has ageRange equal to that age', () => {
    const single: User[] = [{ ...users[2] }]
    expect(groupByDepartment(single).Marketing.ageRange).toBe('40-40')
  })
})
