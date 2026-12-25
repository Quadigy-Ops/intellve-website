import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    rules: {
      '@typescript-eslint/ban-ts-comment': 'warn',
      '@typescript-eslint/no-empty-object-type': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          args: 'after-used',
          ignoreRestSiblings: false,
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^(_|ignore)',
        },
      ],
    },
  },
  {
    // One set of buttons and one set of animations: see "Components" and "Motion" in DESIGN.md.
    files: ['src/app/(frontend)/**/*.tsx', 'src/components/**/*.tsx'],
    ignores: ['src/components/ui/**', 'src/components/home/filter-pills.tsx'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: '@/components/ui/button', message: 'Use the CTAs in @/components/ui/intellve-ui.' },
            { name: 'lucide-react', importNames: ['ArrowUpRight'], message: 'Site links point right. Use ActionLinkCta or TitleLink from @/components/ui/intellve-ui.' },
          ],
        },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: "JSXOpeningElement[name.name=/^(a|button|Link)$/] JSXAttribute[name.name='className'] Literal[value=/rounded-(full|\\[12px\\])/]",
          message: 'Hand-rolled button. Use a primitive from @/components/ui/intellve-ui.',
        },
        {
          selector: "Property[key.name='type'] > Literal[value='spring']",
          message: 'Use `spring` from @/lib/motion-presets.',
        },
        {
          selector: "Property[key.name='ease'] > ArrayExpression",
          message: 'Use `ease` or a preset from @/lib/motion-presets.',
        },
      ],
    },
  },
  {
    ignores: ['.next/', 'docs/seo/', 'src/payload-types.ts', 'src/payload-generated-schema.ts'],
  },
]

export default eslintConfig
