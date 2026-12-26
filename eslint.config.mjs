import tseslint from 'typescript-eslint';
import hooks from 'eslint-plugin-react-hooks';
export default [
  {ignores:['.next/**','.next-dev/**','out/**','node_modules/**','next-env.d.ts']},
  ...tseslint.configs.recommended,
  hooks.configs.flat.recommended,
];
