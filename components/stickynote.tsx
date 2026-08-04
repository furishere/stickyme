import React from 'react'
import { CircleProps, colors, colorsd } from './Circle'


function Stickynote({
  color
}:CircleProps) {
  return <div className='mt-4'>
    <div className={`${colors[color]} w-50 h-50`}>
    <textarea
    placeholder='write something...'
    rows={7}
    className='mt-5 mx-4 outline-none border-none resize-none font-mono scrollbar-none placeholder:font-mono'
    />
    <div className={`${colorsd[color]} h-1.5`}></div>
    </div>
  </div>
}

export default Stickynote