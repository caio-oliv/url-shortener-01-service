import 'reflect-metadata';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { EnvVariables } from '@/config/Environment';
import { AppModule } from '@/module/App';
import { ShutdownSignal } from '@nestjs/common';
import { fastifyInstance } from '@/FastifyInstance';

async function main(): Promise<void> {
	const app = await makeApp();

	const config = app.get<ConfigService<EnvVariables, true>>(ConfigService);
	const port = config.get<number>('PORT');

	app.enableShutdownHooks([ShutdownSignal.SIGTERM, ShutdownSignal.SIGINT]);

	app.listen(port, '::1');
}

async function makeApp(): Promise<NestFastifyApplication> {
	const app = await NestFactory.create<NestFastifyApplication>(
		AppModule,
		new FastifyAdapter(fastifyInstance()),
		{ bodyParser: false }
	);
	return app;
}

await main();
