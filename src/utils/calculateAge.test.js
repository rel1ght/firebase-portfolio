import calculateAge from "./calculateAge"

describe("calculateAge", () => {
  afterEach(() => {
    jest.useRealTimers()
  })

  test("returns full age when birthday has already passed this year", () => {
    jest.useFakeTimers()
    jest.setSystemTime(new Date(2026, 5, 15).getTime()) // June 15, 2026 (month 0-indexed)

    expect(calculateAge(3, 10, 1996)).toBe(30) // Mar 10
  })

  test("subtracts one year when birthday is later this month", () => {
    jest.useFakeTimers()
    jest.setSystemTime(new Date(2026, 2, 5).getTime()) // Mar 5

    expect(calculateAge(3, 10, 1996)).toBe(29)
  })

  test("subtracts one year when birthday is later this year (month before)", () => {
    jest.useFakeTimers()
    jest.setSystemTime(new Date(2026, 1, 10).getTime()) // Feb 10

    expect(calculateAge(3, 10, 1996)).toBe(29)
  })

  test("subtracts one year when same month but day not reached", () => {
    jest.useFakeTimers()
    jest.setSystemTime(new Date(2026, 2, 9).getTime()) // Mar 9

    expect(calculateAge(3, 10, 1996)).toBe(29)
  })

  test("counts birthday when same month and same day", () => {
    jest.useFakeTimers()
    jest.setSystemTime(new Date(2026, 2, 10).getTime()) // Mar 10

    expect(calculateAge(3, 10, 1996)).toBe(30)
  })
})
