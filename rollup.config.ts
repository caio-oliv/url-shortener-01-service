import { readFileSync } from 'node:fs';
import typescript from '@rollup/plugin-typescript';
import type { RollupOptions } from 'rollup';
// import { default as packageJson } from './package.json' assert { type: 'json' };

interface PackageJson {
	type: 'module';
	source: string;
	main: string;
	module: string;
}

const packageJson = JSON.parse(readFileSync('package.json', { encoding: 'utf-8' })) as PackageJson;

const options: RollupOptions = {
	input: packageJson.source,
	plugins: [typescript({ include: ['src/**/*.ts'] })],
	output: {
		file: packageJson.module,
		sourcemap: true,
		format: 'es',
	},
};

export default options;
