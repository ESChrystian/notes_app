import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import EmptyState from "@/components/empty-state";
import { Button } from "./ui/button";
import { formatDate } from "@/lib/storage";
import { Note } from "@/lib/type";
import { Trash } from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";

interface NotesSidebarProps {
    notes: Note[];
    onSelectNote: (note: Note) => void;
    createNewNote: () => void;
    onDeleteNote: (id: string) => void;
    activateNote?: string;
}
export default function NotesSidebar({ notes, onSelectNote, createNewNote, onDeleteNote, activateNote }: NotesSidebarProps) {

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>My Note</CardTitle>
                <CardDescription>Card Description</CardDescription>
                <CardAction>Card Action</CardAction>
            </CardHeader>
            <CardContent>

                {notes.length === 0 ? (
                    <EmptyState
                        message="Ainda não há notas"
                        buttonText="Criar sua primeira nota"
                        onButtonClick={createNewNote} />
                ) : (
                    <ScrollArea className="h-[calc(100vh-250px)] ">
                        <div>
                            {notes.map((note) => (
                                <div
                                    key={note.id} /* Busca por ID */
                                    onClick={() => onSelectNote(note)} /* Nota selecionada */
                                    className={`p-3 rounded-md cursor-pointer hover:bg-accent transition-colors ${activateNote === note.id ? "bg-accent" : ""}`}
                                    >
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <h3 className="font-medium">
                                                {note.title.substring(0, 20) || "Nota sem título"}
                                                {note.title.length > 20 ? "..." : ""}
                                            </h3>
                                            <p className="text-sm text-muted-foreground">
                                                {note.content.substring(0, 30) || "Sem conteúdo"}
                                                {note.content.length > 30 ? "..." : ""}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {formatDate(note.createdAt)}
                                            </p>
                                        </div>
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            className="h-8 w-8 cursor-pointer text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onDeleteNote(note.id);
                                            }
                                            }
                                        >
                                            <Trash className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                )}
            </CardContent>
            <CardFooter>

            </CardFooter>
        </Card>
    )
}