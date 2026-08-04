import React from 'react'

export type Color  = "yellow"| "pink"| "blue"| "green"| "orange"| "purple";

export interface CircleProps {
    color : Color,
    onClick? : () => void
}

export const colors = {
    yellow : "bg-yellow",
    pink : "bg-pink",
    blue : "bg-blue",
    green : "bg-green",
    orange : "bg-orange",
    purple : "bg-purple"
}

export const colorsd = {
    yellow : "bg-yellow-d",
    pink : "bg-pink-d",
    blue : "bg-blue-d",
    green : "bg-green-d",
    orange : "bg-orange-d",
    purple : "bg-purple-d"
}


function Circle({
    color,
    onClick
} : CircleProps ) {
  return <button
  onClick={onClick} 
  className={`rounded-full w-7 cursor-pointer h-7 focus:outline-1
  ${colors[color]}`
  }>
  </button>
}

export default Circle