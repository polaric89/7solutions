import type { User, DepartmentMap } from './types.js'

export function groupByDepartment(users: User[]): DepartmentMap {
  const result: DepartmentMap = {}
  const ageRange: Record<string, { min: number; max: number }> = {}

  for (const user of users) {
    const dept = user.company.department

    if (!result[dept]) {
      result[dept] = { male: 0, female: 0, ageRange: '', hair: {}, addressUser: {} }
      ageRange[dept] = { min: user.age, max: user.age }
    }

    const s = result[dept]
    const r = ageRange[dept]

    user.gender === 'male' ? s.male++ : s.female++

    if (user.age < r.min) r.min = user.age
    if (user.age > r.max) r.max = user.age

    s.hair[user.hair.color] = (s.hair[user.hair.color] ?? 0) + 1

    s.addressUser[`${user.firstName}${user.lastName}`] = user.address.postalCode
  }

  for (const dept of Object.keys(result)) {
    const { min, max } = ageRange[dept]
    result[dept].ageRange = `${min}-${max}`
  }

  return result
}
