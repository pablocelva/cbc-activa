import { signOut } from "../actions";

export function SignOutButton() {
  return (
    <form action={signOut} className="mt-4">
      <button
        type="submit"
        className="min-h-10 text-sm text-brand-soft underline hover:text-white"
      >
        Cerrar sesión
      </button>
    </form>
  );
}
