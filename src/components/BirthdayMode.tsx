'use client'

import { useEffect } from 'react'

export const isBirthday = (date: Date) => date.getMonth() === 2 && date.getDate() === 21

export function BirthdayMode() {
  useEffect(() => {
    if (isBirthday(new Date())) document.documentElement.dataset.birthday = ''
    return () => void delete document.documentElement.dataset.birthday
  }, [])

  return null
}
