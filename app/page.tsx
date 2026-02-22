"use client";

import EmptyState from "@/components/empty-state";
import Header from "@/components/header";
import NoteEditor from "@/components/note-editor";
import NoteView from "@/components/note-view";
import NotesSidebar from "@/components/notes-siderbar";
import { loadNotes, saveNotes } from "@/lib/storage";
import { Note } from "@/lib/type";
import { useEffect, useState } from "react";

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activateNote, setActivateNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setNotes(loadNotes());
  }, []);

  const createNewNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: "Nova Nota",
      content: "Escreva sua nota aqui...",
      createdAt: Date.now(),
    };
    setNotes([newNote, ...notes]);
    setActivateNote(newNote);
    setIsEditing(true);
  }
  console.log(notes)


  const selectNote = (note: Note) => {
    setActivateNote(note);
    setIsEditing(false);
  }

  const saveNote = (updatedNote: Note) => {
    setNotes(notes.map(note => (note.id === updatedNote.id ? updatedNote : note)));
    setActivateNote(updatedNote);
    setIsEditing(false);
  }
  const cancelEdit = () => {
    setIsEditing(false);
  }

  const deleteNote = (id: string) => {
    setNotes(notes.filter(note => note.id !== id));
    if (activateNote && activateNote?.id === id) {
      setActivateNote(null);
      setIsEditing(false);
    }
  }

  const renderNoteContent = () => {

    if (!activateNote && notes.length === 0) {
      return (
        <EmptyState
          message="Você ainda não possui notas!"
          buttonText="Criar Nota"
          onButtonClick={createNewNote}
        />
      )
    }

    if (activateNote && isEditing) {
      return <NoteEditor note={activateNote} onSave={saveNote} onCancel={cancelEdit} />;
    }

    if (activateNote) {
      return <NoteView note={activateNote} onEdit={() => setIsEditing(true)} />;
    } return false;
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <Header onNewNote={createNewNote} />

      {/* Conteúdo Principal */}
      <main className="container mx-auto p-4 grid grid-cols-1 md:grid-cols-3 gap-6 flex-1/2">
        <div className="md:col-span-1">
          <NotesSidebar 
          notes={notes} 
          onSelectNote={selectNote} 
          createNewNote={createNewNote} 
          onDeleteNote={deleteNote}
          activateNote={activateNote?.id} 
          />
        </div>
        <div className="md:col-span-2">{renderNoteContent()}</div>
      </main>
    </div>
  );
}
