import {
	Body,
	Controller,
	Get,
	HttpStatus,
	Inject,
	NotFoundException,
	Param,
	Post,
	Res,
} from '@nestjs/common';
import { ShortUrlResource, makeShortUrlResource } from '@/module/url/dto/Resource';
import { CreateShortUrlData, ShortUrl } from '@/module/url/entity/ShortUrl';
import {
	SLUG_GENERATION_SERVICE,
	SlugGenerationService,
} from '@/module/url/service/SlugGenerationService';
import {
	SHORT_URL_REPOSITORY_PROVIDER,
	ShortUrlRepository,
} from '@/module/url/service/ShortUrlRepository';
import { ResourceError } from '@/exception/ResourceError';
import { SchemaPipe } from '@/validation/SchemaPipe';
import { CreateShortUrlSchema, SlugSchema } from '@/module/url/validation/Schema';
import { Response } from '@/http/types';

@Controller('url')
export class ShortUrlController {
	constructor(
		@Inject(SLUG_GENERATION_SERVICE)
		private readonly slugService: SlugGenerationService,
		@Inject(SHORT_URL_REPOSITORY_PROVIDER)
		private readonly shortUrlRepository: ShortUrlRepository
	) {}

	@Post()
	public async create(
		@Body(new SchemaPipe(CreateShortUrlSchema)) data: CreateShortUrlData
	): Promise<ShortUrlResource> {
		const shortUrl = await ShortUrl.create(data, this.slugService);

		await this.shortUrlRepository.insert(shortUrl);

		return makeShortUrlResource(shortUrl);
	}

	@Get(':slug')
	public async getShortUrl(
		@Param('slug', new SchemaPipe(SlugSchema)) slug: string
	): Promise<ShortUrlResource | void> {
		const shortUrl = await this.shortUrlRepository.find(slug);
		if (!shortUrl) {
			throw new ResourceError('NOT_FOUND', 'Resource not found', [
				{
					key: 'id:' + slug,
					path: null,
					resource_type: 'SHORT_URL',
				},
			]);
		}

		return makeShortUrlResource(shortUrl);
	}

	@Get('location/:slug')
	public async getShortUrlLocation(
		@Param('slug', new SchemaPipe(SlugSchema)) slug: string,
		@Res() res: Response
	): Promise<ShortUrlResource | void> {
		const shortUrl = await this.shortUrlRepository.incrementAccess(slug, 1);
		if (!shortUrl) {
			throw new NotFoundException();
		}

		if (!shortUrl.canRedirect()) {
			res.status(HttpStatus.NOT_FOUND).send();
		}

		res.status(HttpStatus.FOUND).redirect(shortUrl.longUrl);
	}
}
