"use client";

import { useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Textarea } from "@/components/ui/Textarea";
import { useDemoPortal } from "../hooks/useDemoPortal";
import { LIFE_PROJECT_SECTIONS } from "../mock-data";

export function LifeProjectNotebook() {
  const { state, saveLifeProject, resetDemo } = useDemoPortal();
  const [draft, setDraft] = useState<Record<string, string> | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const notes = draft ?? state.lifeProjectNotes;

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveLifeProject(notes);
    setDraft(null);
    setSavedNotice(true);
  }

  function handleReset() {
    resetDemo();
    setDraft(null);
    setSavedNotice(false);
  }

  return (
    <form onSubmit={handleSave} className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="brand">Cuaderno privado</Badge>
        <span className="text-sm text-ink-muted">
          Se guarda localmente en este navegador (no se comparte con terceros).
        </span>
      </div>

      {savedNotice && (
        <Alert variant="success" role="status">
          Borrador guardado en este navegador. Puedes cambiar de sección o
          recargar y tus notas permanecerán aquí (en Etapa 1B se guardarán en tu
          cuenta privada).
        </Alert>
      )}

      <div className="grid gap-5 @xl:grid-cols-2">
        {LIFE_PROJECT_SECTIONS.map((section) => (
          <Card key={section.id} className="p-5">
            <Textarea
              id={`life-${section.id}`}
              name={section.id}
              label={section.title}
              rows={3}
              placeholder={section.placeholder}
              value={notes[section.id] ?? ""}
              onChange={(event) => {
                setSavedNotice(false);
                setDraft({
                  ...notes,
                  [section.id]: event.target.value,
                });
              }}
            />
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" size="lg">
          Guardar borrador
        </Button>
        <Button type="button" variant="secondary" size="lg" onClick={handleReset}>
          Restaurar ejemplo
        </Button>
      </div>
    </form>
  );
}
