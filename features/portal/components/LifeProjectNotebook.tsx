"use client";

import { useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Textarea } from "@/components/ui/Textarea";
import { LIFE_PROJECT_SECTIONS } from "../mock-data";

export function LifeProjectNotebook() {
  const [notes, setNotes] = useState<Record<string, string>>({
    historia:
      "Nací y crecí en el norte. Me encanta caminar cerca del mar y compartir mate en la tarde.",
    fortalezas: "Paciencia, buena memoria para las recetas y ganas de aprender.",
  });
  const [savedNotice, setSavedNotice] = useState(false);

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSavedNotice(true);
  }

  return (
    <form onSubmit={handleSave} className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="brand">Cuaderno privado</Badge>
        <span className="text-sm text-ink-muted">
          No se comparte automáticamente con familiares ni terceros.
        </span>
      </div>

      {savedNotice && (
        <Alert variant="success" role="status">
          Borrador guardado en esta sesión de demostración *(en Etapa 1B se
          guardará cifrado y privado en tu cuenta)*.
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
                setNotes((prev) => ({
                  ...prev,
                  [section.id]: event.target.value,
                }));
              }}
            />
          </Card>
        ))}
      </div>

      <Button type="submit" size="lg">
        Guardar borrador (prototipo)
      </Button>
    </form>
  );
}
