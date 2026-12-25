// Birim testleri: npm test
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    setupFiles: ["tests/hazirlik.ts"],
    // API testi kendi portunda çalışır, açık olan npm run api ile çakışmaz
    env: { API_PORT: "3977" },
    silent: true
  }
});
