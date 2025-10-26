import { HttpStatus } from '@nestjs/common';
import { AppError, HttpErrorObject } from '@/exception/AppError';
import { ResourceLocation } from '@/common/type';

export type ResourceErrorType = 'CONFLICT' | 'NOT_FOUND';

export class ResourceError extends AppError {
	public readonly error: ResourceErrorType;
	public readonly resources: ResourceLocation[];

	constructor(error: ResourceErrorType, message: string, resources: ResourceLocation[] = []) {
		super(message);
		this.error = error;
		this.resources = resources;
	}

	public statusCode(): number {
		switch (this.error) {
			case 'CONFLICT':
				return HttpStatus.CONFLICT;
			case 'NOT_FOUND':
				return HttpStatus.NOT_FOUND;
			default:
				return HttpStatus.BAD_REQUEST;
		}
	}

	public override httpErrorObject(): HttpErrorObject {
		return {
			status: this.statusCode(),
			error: this.error,
			message: this.message,
			resources: this.resources,
		};
	}
}
