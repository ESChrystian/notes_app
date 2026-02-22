import React from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Note } from "@/lib/type";
import { formatDate } from "@/lib/storage";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";

interface NoteViewProps {
    note: Note;
    onEdit: () => void;
}

export default function NoteView({ note, onEdit }: NoteViewProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>{note.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{formatDate(note.createdAt)}</p>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[calc(100vh-350px)]">
                    {note.content}
                </ScrollArea>
            </CardContent>
            <CardFooter>
                <Button onClick={onEdit}>Editar Nota</Button>
            </CardFooter>
        </Card>
    )
}