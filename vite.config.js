import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The React plugin enables the automatic JSX runtime, so no
// "React is not defined" errors and no `import React` needed.
export default defineConfig({ plugins: [react()] });
