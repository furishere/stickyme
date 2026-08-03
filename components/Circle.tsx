import React from 'react'

export interface CircleProps {
    color : "yellow" | "pink" | "blue" | "green" | "orange" | "purple"
}

const colors = {
    yellow : "bg-yellow",
    pink : "bg-pink",
    blue : "bg-blue",
    green : "bg-green",
    orange : "bg-orange",
    purple : "bg-purple"
}

function Circle({color} : CircleProps ) {
  return <div className={`rounded-full w-7 cursor-pointer h-7
  ${colors[color]}`
  }>
  </div>
}

export default Circle