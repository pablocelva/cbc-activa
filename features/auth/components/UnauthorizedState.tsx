import Link from "next/link";
import { Card } from "@/components/ui/Card";

export function UnauthorizedState({
  message,
  backHref = "/",
  backLabel = "Volver al inicio",
}: {
  message: string;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="max-w-md p-8 text-center">
        <h1 className="text-2xl font-bold text-ink">Acceso no autorizado</h1>
        <p className="mt-3 text-ink-muted">{message}</p>
        <Link
          href={backHref}
          className="mt-6 inline-block font-semibold text-brand underline hover:text-brand-hover"
        >
          {backLabel}
        </Link>
      </Card>
    </div>
  );
}
