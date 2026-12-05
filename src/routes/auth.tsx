import { createFileRoute, redirect } from "@tanstack/react-router";

// Old sign-in path kept as a permanent pointer to /login.
export const Route = createFileRoute("/auth")({
  beforeLoad: () => { throw redirect({ to: "/login", replace: true }); },
});
