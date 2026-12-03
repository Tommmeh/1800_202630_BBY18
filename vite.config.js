import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        login: resolve(__dirname, "login.html"),
        homepage: resolve(__dirname, "homepage.html"),
        gameslist: resolve(__dirname, "gameslist.html"),
        accessibility: resolve(__dirname, "accessibility.html"),
        account: resolve(__dirname, "account.html"),
        phishingplease: resolve(__dirname, "phishingplease.html"),
        profile: resolve(__dirname, "profile.html"),
        quiz: resolve(__dirname, "quiz.html"),
        signup: resolve(__dirname, "signup.html"),
        thisorthat: resolve(__dirname, "thisorthat.html"),
        whackaphish: resolve(__dirname, "whackaphish.html"),
      },
    },
  },
});