import { isBefore } from 'date-fns';
import { z } from 'zod';

const SLUG_REGEX = /^[\da-zA-Z-_]{1,56}$/;

export const SlugSchema = z.string().min(1).max(56).regex(SLUG_REGEX);

export const CreateShortUrlSchema = z.object({
	long_url: z.string().url(),
	expires: z
		.date()
		.refine(date => isBefore(new Date(), date), {
			path: [],
			message: 'Expiration time already reached',
		})
		.nullable(),
});
