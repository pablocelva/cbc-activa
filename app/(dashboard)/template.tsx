import { ViewTransition } from "react";

export default function DashboardTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ViewTransition
      enter="cbc-page-enter"
      exit="cbc-page-exit"
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
