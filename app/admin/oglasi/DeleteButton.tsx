"use client";

import { Trash2 } from "lucide-react";
import { deleteOglas } from "./actions";

export function DeleteButton({ id }: { id: string }) {
  return (
    <form action={deleteOglas}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        title="Obriši"
        className="p-2 rounded-lg text-muted-foreground hover:text-red-400 transition-colors"
        onClick={(e) => {
          if (!confirm("Sigurno želiš obrisati ovaj oglas?"))
            e.preventDefault();
        }}
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </form>
  );
}
