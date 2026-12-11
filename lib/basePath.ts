// GitHub Pages serves the app from https://<user>.github.io/--/ ; dev runs at the root.
// Shared by next.config.ts and places Next doesn't prefix automatically (manifest URLs).
export const basePath = process.env.NODE_ENV === "production" ? "/--" : "";
