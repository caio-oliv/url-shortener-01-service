import { ShortUrl } from '../entity/ShortUrl';

export interface ShortUrlResource {
	readonly slug: string;
	readonly long_url: string;
	readonly active: boolean;
	readonly expires: Date | null;
	readonly access: number;
	readonly created: Date;
	readonly updated: Date;
}

export function makeShortUrlResource(entity: ShortUrl): ShortUrlResource {
	return {
		slug: entity.id,
		long_url: entity.longUrl,
		active: entity.active,
		expires: entity.expires,
		access: entity.access,
		created: entity.created,
		updated: entity.updated,
	};
}
