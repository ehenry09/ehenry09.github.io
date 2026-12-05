import { defineConfig, globalIgnores } from 'eslint/config'
import next from '@next/eslint-plugin-next'
import tseslint from 'typescript-eslint'

export default defineConfig([
  {
    files: ['**/*.{ts,tsx}'],
    extends: [next.configs['core-web-vitals'], tseslint.configs.recommended],
  },
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts']),
])
