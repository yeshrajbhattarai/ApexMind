import { useState, useEffect } from 'react'

function useTypewriter(words, { typingSpeed = 90, deletingSpeed = 45, pauseTime = 1400 } = {}) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!deleting && subIndex === words[index].length) {
      const pause = setTimeout(() => setDeleting(true), pauseTime)
      return () => clearTimeout(pause)
    }

    if (deleting && subIndex === 0) {
      const nextWordTimeout = setTimeout(() => {
        setDeleting(false)
        setIndex((prev) => (prev + 1) % words.length)
      }, 0)
      return () => clearTimeout(nextWordTimeout)
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1))
    }, deleting ? deletingSpeed : typingSpeed)

    return () => clearTimeout(timeout)
  }, [subIndex, deleting, index, words, typingSpeed, deletingSpeed, pauseTime])

  return words[index].substring(0, subIndex)
}

export default useTypewriter
