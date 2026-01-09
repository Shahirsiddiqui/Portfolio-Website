import React, { useEffect, useState } from 'react'

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [followerPosition, setFollowerPosition] = useState({ x: 0, y: 0 })

  // Custom cursor - adds a nice touch but only on desktop

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const updateFollowerPosition = () => {
      setFollowerPosition((prev) => ({
        x: prev.x + (mousePosition.x - prev.x) * 0.1,
        y: prev.y + (mousePosition.y - prev.y) * 0.1,
      }))
    }

    window.addEventListener('mousemove', updateMousePosition)
    const followerInterval = setInterval(updateFollowerPosition, 16)

    return () => {
      window.removeEventListener('mousemove', updateMousePosition)
      clearInterval(followerInterval)
    }
  }, [mousePosition])

  // Don't show custom cursor on touch devices
  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) {
      document.body.style.cursor = 'auto'
    }
  }, [])

  return (
    <>
      <div
        className="cursor hidden md:block"
        style={{
          left: mousePosition.x - 10,
          top: mousePosition.y - 10,
        }}
      />
      <div
        className="cursor-follower hidden md:block"
        style={{
          left: followerPosition.x - 4,
          top: followerPosition.y - 4,
        }}
      />
    </>
  )
}

export default CustomCursor
