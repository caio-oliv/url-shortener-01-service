import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { HeaderValue, Request } from '@/http/types';

function requestHeaderFactory(headerKey: string, ctx: ExecutionContext): HeaderValue {
	const request = ctx.switchToHttp().getRequest<Request>();
	return request.headers[headerKey];
}

export const ReqHeader = createParamDecorator<string, HeaderValue>(requestHeaderFactory);
