"use client";
import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import DraggableNote from "@/components/DraggbleNote";
import { Color } from "@/components/Circle";

interface Note {
  id: string;
  color: Color;
  text: string;
  x: number;
  y: number;
}

const NOTE_W = 200;
const NOTE_H = 220;
const STORAGE_KEY = "sticky-me-notes";

export default function Home() {
  const boardRef = useRef<HTMLDivElement>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setNotes(JSON.parse(saved));
      } catch {
      }
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes, loaded]);

  function addNote(color: Color) {
    const board = boardRef.current;
    if (!board) return;

    const rect = board.getBoundingClientRect();
    const maxX = Math.max(40, rect.width - NOTE_W - 40);
    const maxY = Math.max(40, rect.height - NOTE_H - 40);

    const newNote: Note = {
      id: crypto.randomUUID(),
      color,
      text: "",
      x: 40 + Math.random() * maxX,
      y: 30 + Math.random() * maxY,
    };
    setNotes((prev) => [...prev, newNote]);
  }

  function deleteNote(id: string) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  function updateNotePosition(id: string, x: number, y: number) {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, x, y } : n)));
  }

  function updateNoteText(id: string, text: string) {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, text } : n)));
  }

  return <div className="h-screen flex flex-col overflow-hidden ">
      <Navbar onAddNote={addNote} />
      <div ref={boardRef} className="relative flex-1 overflow-hidden">
        {notes.map((note) => (
          <DraggableNote
            key={note.id}
            note={note}
            onDelete={() => deleteNote(note.id)}
            onDragStop={(x : number, y : number) => updateNotePosition(note.id, x, y)}
            onTextChange={(text : string) => updateNoteText(note.id, text)}
          />
        ))}
      </div>
    </div>
}