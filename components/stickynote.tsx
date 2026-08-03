import React from 'react'

interface StickyNote {
    text : string,

}

function Stickynote() {
  return <div className='mt-4'>
    <div className='bg-yellow w-50 h-50'>
    <textarea
    defaultValue={"Write something..."}
    className='mt-8 mx-4 outline-none border-none resize-none font-mono'
    >
    </textarea>
    </div>
    <div className='bg-yellow-d h-1'></div>
  </div>
}

export default Stickynote