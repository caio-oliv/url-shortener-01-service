import { isAfter } from 'date-fns';
import { Entity, EntityID } from '@/module/base/Entity';
import { SlugGenerationService } from '@/module/url/service/SlugGenerationService';

export interface ShortUrlState {
	/**
	 * Url that the short url points to.
	 */
	longUrl: string;
	/**
	 * Short url is actively redirecting.
	 */
	active: boolean;
	/**
	 * Expiration date
	 */
	expires: Date | null;
	/**
	 * Number of access the short url has received.
	 */
	access: number;
	/**
	 * Short url creation time
	 */
	created: Date;
	/**
	 * Short url last updated time
	 */
	updated: Date;
	/**
	 * Short url version
	 */
	version: number;
}

export interface CreateShortUrlData {
	long_url: string;
	expires: Date | null;
}

export class ShortUrl extends Entity<ShortUrlState> {
	public static async create(
		data: CreateShortUrlData,
		slugService: SlugGenerationService
	): Promise<ShortUrl> {
		const slug = await slugService.generate(data.long_url);
		const now = new Date();

		return new ShortUrl(slug, {
			longUrl: data.long_url,
			active: true,
			expires: data.expires,
			access: 0,
			created: now,
			updated: now,
			version: 1,
		});
	}

	public static restore(id: EntityID, state: ShortUrlState): ShortUrl {
		return new ShortUrl(id, state);
	}

	/**
	 * Verify if the ShortUrl is expired.
	 */
	public expired(): boolean {
		if (this.state.expires) {
			return isAfter(new Date(), this.state.expires);
		}
		return false;
	}

	/**
	 * Verify if the ShortUrl can be redirected.
	 */
	public canRedirect(): boolean {
		return this.state.active && !this.expired();
	}

	public incrementAccess(increment = 1): number {
		this.state.access += increment;
		return this.state.access;
	}

	public get longUrl() {
		return this.state.longUrl;
	}
	public get active() {
		return this.state.active;
	}
	public get expires() {
		return this.state.expires;
	}
	public get access() {
		return this.state.access;
	}
	public get created() {
		return this.state.created;
	}
	public get updated() {
		return this.state.updated;
	}
}
