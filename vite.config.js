import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" keeps asset URLs relative so the build works at
// https://lorelairaras.github.io/Portfolio/ without hardcoding the repo name.
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        resume: "resume.html",
        garden: "garden.html",
        guestbook: "guestbook.html",
        playground: "playground.html",
      },
    },
  },
});
