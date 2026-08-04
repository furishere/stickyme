"use client"
import React, { useRef } from 'react'
import { Color } from './Circle'
import Draggable from 'react-draggable'
import Stickynote from './stickynote'

interface DraggableNoteProps {
    color : Color
    x : number
    y : number
}

function DraggableNote({
    color,
    x,
    y
}: DraggableNoteProps) {
    const noderef = useRef(null)

  return <Draggable nodeRef={noderef} defaultPosition={{x , y}}>
    <div ref={noderef}>
    <Stickynote color={color}/>
    </div>
  </Draggable>
}

export default DraggableNote