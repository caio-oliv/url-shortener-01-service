import { createHash, randomBytes } from 'node:crypto';
import { Injectable, Provider } from '@nestjs/common';

export interface SlugGenerationService {
	generate(long_url: string): Promise<string>;
}

export const SLUG_GENERATION_SERVICE = 'URL/SLUG_GENERATION_SERVICE';

@Injectable()
export class RandomSlugGenerationService implements SlugGenerationService {
	public async generate(long_url: string): Promise<string> {
		const hasher = createHash('sha256');
		const rand = randomBytes(4);
		hasher.update(long_url);
		hasher.update(rand);
		const hash = hasher.digest('base64url');
		return hash;
	}
}

export const SlugGenerationProvider: Provider<SlugGenerationService> = {
	provide: SLUG_GENERATION_SERVICE,
	useClass: RandomSlugGenerationService,
};
