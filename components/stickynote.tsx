import React from 'react'
import { CircleProps, Color, colors, colorsd } from './Circle'
import Tape from './Tape'

interface StickynoteProps {
  color : Color
  text : string
  onTextChange : (text: string) => void
  onDelete? : () => void
}

function Stickynote({
  color,
  text,
  onTextChange,
  onDelete
}: StickynoteProps) {
  return <div className='mt-4 relative group'>
     <div className="absolute -top-3 left-1/2 -translate-x-1/2">
    <Tape />
  </div>

    <div className={`${colors[color]} w-50 h-50`}>
    <button className='absolute top-2 right-2 w-5 h-5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity text-sm cursor-pointer'
    onClick={onDelete}>
      x
    </button>
    <textarea
    value={text}
    onChange={(e) => onTextChange(e.target.value)}
    placeholder='write something...'
    rows={7}
    className='mt-5 mx-4 outline-none border-none resize-none font-mono scrollbar-none placeholder:font-mono'
    />
    <div className={`${colorsd[color]} h-1.5`}></div>
    </div>
  </div>
}

export default Stickynote