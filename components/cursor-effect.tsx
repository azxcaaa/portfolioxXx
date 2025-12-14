"use client"

import { useEffect, useState } from "react"

export default function CursorEffect() {
    const [position, setPosition] = useState({ x: 0, y: 0 })
    const [isPointer, setIsPointer] = useState(false)

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY })

            const target = e.target as HTMLElement
            setIsPointer(window.getComputedStyle(target).cursor === "pointer")
        }

        window.addEventListener("mousemove", handleMouseMove)
        return () => window.removeEventListener("mousemove", handleMouseMove)
    }, [])

    return (
        <>
            <div
                className="fixed top-0 left-0 w-4 h-4 bg-black rounded-full pointer-events-none z-50 transition-transform duration-100 ease-out -translate-x-1/2 -translate-y-1/2"
                style={{
                    transform: `translate(${position.x}px, ${position.y}px) scale(${isPointer ? 1.5 : 1})`,
                }}
            />
            <div
                className="fixed top-0 left-0 w-8 h-8 border border-black rounded-full pointer-events-none z-50 transition-transform duration-300 ease-out -translate-x-1/2 -translate-y-1/2"
                style={{
                    transform: `translate(${position.x}px, ${position.y}px) scale(${isPointer ? 1.5 : 1})`,
                }}
            />
        </>
    )
}
