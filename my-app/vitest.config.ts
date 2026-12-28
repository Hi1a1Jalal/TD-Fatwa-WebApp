import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [react(), tsconfigPaths],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./setupTests.ts"], // Point to your existing setup file
    css: true, // Handles CSS imports natively without moduleNameMapper stubs
  },
});
