"use client";

import { Note } from "@/lib/type";
import React from "react";
import { useState } from "react";
import { Card, CardHeader, CardContent, CardFooter } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Save, X } from "lucide-react";
import { Button } from "./ui/button";

interface NoteEditorProps {
    note: Note;
    onCancel: () => void;
    onSave: (note: Note ) => void;
}

export default function NoteEditor({ 
    note,
    onCancel,
    onSave,
    }: NoteEditorProps) {
    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);

        const handleSave = () => {
        // Lógica para salvar a nota
            onSave({
                ...note,
                title: title.trim() || "Nota sem título",
                content,
            });
        }

    return (
        <Card>
            <CardHeader>
                <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Titulo da nota"
                    className="text-[2rem] font-bold border-none px-0 focus-visible:ring-0"
                />
            </CardHeader>
            <CardContent>
                <Textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Escreva sua nota aqui..."
                    className="h-[calc(100vh-350px)] border-none resize-none focus-visible:ring-0 p-0"
                />
            </CardContent>

            <CardFooter className="flex justify-end items-center space-x-2">
                <Button
                    variant="outline" onClick={onCancel}>
                    <X className="h-4 w-4 mr-2" />
                    Cancelar
                </Button>
                <Button
                    onClick={handleSave}>
                    <Save className="h-4 w-4 mr-2" />
                    Salvar
                </Button>
            </CardFooter>
        </Card>
    )
}