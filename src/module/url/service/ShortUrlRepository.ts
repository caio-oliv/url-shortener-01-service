import { uniqueConstraintViolationMessage } from '@/exception/Message';
import { ShortUrl, ShortUrlState } from '@/module/url/entity/ShortUrl';
import { Injectable, Optional, Provider } from '@nestjs/common';

export interface ShortUrlRepository {
	insert(shortUrl: ShortUrl): Promise<void>;
	incrementAccess(slug: string, access: number): Promise<ShortUrl | null>;
	find(slug: string): Promise<ShortUrl | null>;
}

export const SHORT_URL_REPOSITORY_PROVIDER = 'URL/SHORT_URL_REPOSITORY_PROVIDER';

@Injectable()
export class ShortUrlMemRepository implements ShortUrlRepository {
	protected readonly shortUrls: Map<string, ShortUrlState>;

	public constructor(@Optional() shortUrls: Map<string, ShortUrlState> = new Map()) {
		this.shortUrls = shortUrls;
	}

	public async insert(shortUrl: ShortUrl): Promise<void> {
		if (this.shortUrls.get(shortUrl.id)) {
			throw new Error(ShortUrlMemRepository.UNIQUE_ID_MESSAGE);
		}

		this.shortUrls.set(shortUrl.id, shortUrl.internalState());
	}

	public async incrementAccess(slug: string, increment: number): Promise<ShortUrl | null> {
		const state = this.shortUrls.get(slug);
		if (!state) {
			return null;
		}

		state.access += increment;
		return ShortUrl.restore(slug, structuredClone(state));
	}

	public async find(slug: string): Promise<ShortUrl | null> {
		const state = this.shortUrls.get(slug);
		if (!state) return null;

		return ShortUrl.restore(slug, structuredClone(state));
	}

	private static readonly UNIQUE_ID_MESSAGE = uniqueConstraintViolationMessage('unique_id');
}

export const ShortUrlRepositoryProvider: Provider<ShortUrlRepository> = {
	provide: SHORT_URL_REPOSITORY_PROVIDER,
	useClass: ShortUrlMemRepository,
};
