/** Pending-text markers show in development, or in a build made with VITE_SHOW_PENDING=1. */
export const SHOW_PENDING = import.meta.env.DEV || import.meta.env.VITE_SHOW_PENDING === "1";
