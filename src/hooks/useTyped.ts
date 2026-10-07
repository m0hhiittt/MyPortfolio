import { useEffect, useState } from 'react'

// Typewriter effect: types a word, waits, deletes it, moves to the next word.
export function useTyped(words: string[]) {
  const [text, setText] = useState('')

  useEffect(() => {
    let wordIndex = 0
    let charCount = 0
    let deleting = false
    let timer: ReturnType<typeof setTimeout>

    const tick = () => {
      const word = words[wordIndex]
      setText(word.slice(0, charCount))

      if (!deleting && charCount === word.length) {
        deleting = true // finished typing -> pause, then start deleting
        timer = setTimeout(tick, 1400)
        return
      }
      if (deleting && charCount === 0) {
        deleting = false // finished deleting -> next word
        wordIndex = (wordIndex + 1) % words.length
      }
      charCount += deleting ? -1 : 1
      timer = setTimeout(tick, deleting ? 40 : 80)
    }

    tick()
    return () => clearTimeout(timer)
  }, [words])

  return text
}
