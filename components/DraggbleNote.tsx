"use client"
import React, { useRef } from 'react'
import { Color } from './Circle'
import Draggable from 'react-draggable'
import Stickynote from './stickynote'

interface Note {
  id : string
  color : Color
  text : string
  x : number
  y : number
}

interface DraggableNoteProps {
  note: Note;
  onDelete: () => void;
  onDragStop: (x: number, y: number) => void;
  onTextChange: (text: string) => void;
}

export default function DraggableNote({ note, onDelete, onDragStop, onTextChange }: DraggableNoteProps) {
  const nodeRef = useRef<HTMLDivElement>(null);

  return <Draggable
      nodeRef={nodeRef}
      defaultPosition={{ x: note.x, y: note.y }}
      bounds="parent"
      onStop={(_, data) => onDragStop(data.x, data.y)}
    >
      <div ref={nodeRef} className="absolute cursor-grab active:cursor-grabbing">
        <Stickynote color={note.color} text={note.text} onTextChange={onTextChange} onDelete={onDelete} />
      </div>
    </Draggable>
}
