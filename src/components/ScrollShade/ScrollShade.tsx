import { useEffect, useState } from 'react'

const THRESHOLD = 4

export default function ScrollShade() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const checkScroll = () => {
      const distanceFromBottom = document.documentElement.scrollHeight - window.scrollY - window.innerHeight
      setVisible(distanceFromBottom > THRESHOLD)
    }

    checkScroll();

    window.addEventListener('scroll', checkScroll, { passive: true })
    window.addEventListener('resize', checkScroll)

    const resizeObserver = new ResizeObserver(checkScroll)
    resizeObserver.observe(document.body)

    return () => {
			window.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
      resizeObserver.disconnect()
    }
  }, [])

  return (
    <div
      className={`fixed left-0 right-0 bottom-16 h-10 pointer-events-none
        bg-gradient-to-t from-black/15 to-transparent
        transition-opacity duration-200
        ${visible ? 'opacity-100' : 'opacity-0'}`}
    />
  )
}
