import { APP_FILTER, RouterModule } from '@nestjs/core';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { createGlobalConfigOptions } from '@/config/ConfigOptions';
import { HttpExceptionFilter } from '@/exception/HttpExceptionFilter';
import { UrlModule } from '@/module/url/UrlModule';

@Module({
	imports: [
		ConfigModule.forRoot(createGlobalConfigOptions()),
		UrlModule,
		RouterModule.register([{ path: 'short_url', module: UrlModule }]),
	],
	providers: [{ provide: APP_FILTER, useClass: HttpExceptionFilter }],
})
export class AppModule {}
