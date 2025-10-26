import { default as z } from 'zod';
import { InvalidTypeMessage, RequiredValueMessage } from '@/exception/Message';

export type NodeEnv = 'development' | 'test' | 'production';

export interface EnvVariables {
	/**
	 * Current NodeJS runtime enviornment
	 */
	NODE_ENV: NodeEnv;
	/**
	 * Service port listening the incoming connections.
	 */
	PORT: number;
}

const NodeEnvironmentSchema = z.enum(['development', 'test', 'production']).default('development');

const ServerPortSchema = z
	.number({
		invalid_type_error: InvalidTypeMessage,
		required_error: RequiredValueMessage,
		coerce: true,
	})
	.int({ message: 'PORT environment must be a integer' });

const EnvVariablesSchema = z
	.object({ PORT: ServerPortSchema, NODE_ENV: NodeEnvironmentSchema })
	.passthrough();

export function validateEnvVariables(env: Record<string, unknown>): EnvVariables {
	return EnvVariablesSchema.parse(env);
}
