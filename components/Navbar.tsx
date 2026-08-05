"use client"
import React, { useState } from 'react'
import Circle, { Color } from './Circle'
import { FiGithub } from "react-icons/fi";
import Link from 'next/link';

interface NavBarProp  {
    onAddNote : (color : Color) => void;
}

function Navbar({
    onAddNote
}: NavBarProp) {
    const[selectedColor, setSelectedColor] = useState<Color>('yellow')

    const colors : Color[]  = ["yellow", "pink", "blue", "green", "orange", "purple"]

  return <div>
    <div className='ml-8 my-2 flex justify-between items-center'>
        <div className='font-mono text-[22px] font-bold items-center'>
          Sticky Me.
        </div>
        <div className='flex items-center mr-8 justify-around ml-2'>
            <div className='text-[12px] text-gray-1 mr-2'>
                Click a color, then add a note
            </div>
            <div className='mr-2 flex gap-1 bg-gray-2 rounded-3xl py-1 px-2 border border-line'>
            {colors.map(color => (
                <Circle
                onClick={() => setSelectedColor(color)}
                key={color} color={color}/>
            ))}
            </div>
            <div className='mr-2'>
                <button
                onClick={() => onAddNote(selectedColor) }                 className='font-inter text-[14px] bg-black-1 rounded-3xl cursor-pointer px-4 py-2 text-white'> + Add note </button>
            </div>
            <div className='p-2'>
                <Link href={"https://github.com/furishere/stickyme"}>
                <FiGithub size={20}/>
                </Link>
            </div>
        </div>
    </div>

    <hr className='text-line'/>
  </div>
}

export default Navbar