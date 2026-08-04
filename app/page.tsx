"use client"
import { Color } from '@/components/Circle'
import DraggableNote from '@/components/DraggbleNote'
import Navbar from '@/components/Navbar'
import React, { useState } from 'react'

interface Note {
  id : string
  color : Color,
  x : number,
  y : number
}

export default function Home(){
  const [notes, setNotes] = useState<Note[]>([]);

  function addNote(color : Color){
    const newNote : Note = {
      id : crypto.randomUUID(),
      color,
      x :  Math.random() * (window.innerWidth - 250),
      y : Math.random() * (window.innerHeight - 300),
    }
    setNotes((c) => [...c,newNote])
  }

  return <div className='mx-5'>
    <Navbar onAddNote={addNote}/>

    <div className='relative w-full'>
    {notes.map((note) => (
      <DraggableNote key={note.id} color={note.color} x={note.x} y={note.y}/>
    ))}
    </div>
  </div>
}
