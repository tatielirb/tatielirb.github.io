export type Mode = 'default' | 'double' | 'christmas' | 'newyear'

export const modeOf = (date: Date): Mode => {
  const month = date.getMonth() + 1
  const day = date.getDate()
  if (day === 22) return 'double'
  if (month === 12 && day >= 23 && day <= 25) return 'christmas'
  if ((month === 12 && day >= 26) || (month === 1 && day === 1)) return 'newyear'
  return 'default'
}
