import type { Linter } from 'eslint';
import { includeIgnoreFile } from '@eslint/compat';
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-plugin-prettier/recommended';

const rootUrl = new URL(import.meta.url);
const gitignoreUrl = new URL('.gitignore', import.meta.url);

const globalIgnore = includeIgnoreFile(gitignoreUrl.pathname);

const jsonConfig: Linter.Config = {
	name: 'url-shortener-service/json-files',
	files: ['**/*.json'],
	rules: {
		'prettier/prettier': 'warn',
		'@typescript-eslint/no-unused-expressions': 'off',
	},
};

const projectConfig: Linter.Config = {
	name: 'url-shortener-service/project',
	plugins: {
		'@typescript-eslint': tseslint.plugin,
	},
	languageOptions: {
		sourceType: 'module',
		ecmaVersion: 2020,
		parser: tseslint.parser,
		parserOptions: {
			projectService: true,
			tsconfigRootDir: rootUrl.pathname,
		},
	},
	files: ['**/*.js', '**/*.ts'],
	rules: {
		'prettier/prettier': 'error',
	},
} as Linter.Config;

const configs: Array<Linter.Config> = [
	globalIgnore,
	eslint.configs.recommended,
	...(tseslint.configs.recommended as Array<Linter.Config>),
	prettier,
	projectConfig,
	jsonConfig,
];

export default configs;
