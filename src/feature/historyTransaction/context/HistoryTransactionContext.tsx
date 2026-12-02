// scan/context/NoteContext.tsx
import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useGetNoteHook } from "../hooks/getNoteHook";
import type { Transaction } from "../types";

type NoteHookType = ReturnType<typeof useGetNoteHook>;

type NoteContextType = NoteHookType & {
  chooseNote: number | null;         
  setChosenote: (id: number | null) => void;
  selected: Transaction | null;
};

const NoteContext = createContext<NoteContextType | undefined>(undefined);

export function NoteProvider({ children }: { children: ReactNode }) {
  const note = useGetNoteHook();
  const [pickedId, setChosenote] = useState<number | null>(null);

  const lowestId = note.notes.length
    ? Math.min(...note.notes.map((t) => t.id))
    : null;
  const chooseNote = pickedId ?? lowestId;

  const selected = useMemo(
    () => note.notes.find((t) => t.id === chooseNote) ?? null,
    [note.notes, chooseNote]
  );

  const value = useMemo(
    () => ({ ...note, chooseNote, setChosenote, selected }),
    [note.notes, note.noteLoading, note.noteError, chooseNote, selected]
  );

  return <NoteContext.Provider value={value}>{children}</NoteContext.Provider>;
}

export function useNoteContext() {
  const ctx = useContext(NoteContext);
  if (!ctx) throw new Error("useNoteContext harus dipakai di dalam NoteProvider");
  return ctx;
}