import { Note } from "./type";

const STORAGE_KEY = "notes";

export function loadNotes(): Note[] {
    if (typeof window === "undefined") return [];

    const notesData = localStorage.getItem(STORAGE_KEY);
    if (!notesData) return [];
    try {
        return JSON.parse(notesData);
    } catch (error) {
        console.error("Erro ao carregar as notas:", error);
        return [];
    }
}

export function saveNotes(notes: Note[]): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

export function formatDate(timestamp: number): string {
    return new Date(timestamp).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

