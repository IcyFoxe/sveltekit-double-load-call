import { error } from "@sveltejs/kit";

// If you delete this file, +layout.server.ts is no longer called twice on page refresh (when Chrome dev tools are open)
export const load = () => {
  error(404);
};
