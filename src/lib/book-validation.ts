import type { CreateBookRequest, NormalizedCreateBookRequest } from '@/types/book';

const MIN_PUBLISHED_YEAR = 1000;
const MAX_RATING = 5;

type ValidationSuccess = {
  ok: true;
  data: NormalizedCreateBookRequest;
};

type ValidationFailure = {
  ok: false;
  error: string;
};

export type CreateBookValidationResult = ValidationSuccess | ValidationFailure;

type OptionalNumberValidationResult =
  | {
      ok: true;
      value: number | undefined;
    }
  | ValidationFailure;

export function getCurrentYear() {
  return new Date().getFullYear();
}

export function parseBookId(value: string) {
  if (!/^\d+$/.test(value)) {
    return null;
  }

  const parsedValue = Number(value);
  return Number.isSafeInteger(parsedValue) && parsedValue > 0 ? parsedValue : null;
}

export function validateCreateBookRequest(input: unknown): CreateBookValidationResult {
  const payload = isCreateBookRequest(input) ? input : {};
  const title = normalizeRequiredString(payload.title);
  const author = normalizeRequiredString(payload.author);

  if (!title || !author) {
    return {
      ok: false,
      error: 'Title and author are required',
    };
  }

  const maxPublishedYear = getCurrentYear() + 1;
  const publishedYear = validateIntegerInRange(
    payload.publishedYear,
    MIN_PUBLISHED_YEAR,
    maxPublishedYear,
    `Published year must be an integer between ${MIN_PUBLISHED_YEAR} and ${maxPublishedYear}`,
  );

  if (!publishedYear.ok) {
    return publishedYear;
  }

  const pages = validateIntegerInRange(
    payload.pages,
    0,
    Number.MAX_SAFE_INTEGER,
    'Pages must be a non-negative integer',
  );

  if (!pages.ok) {
    return pages;
  }

  const rating = validateNumberInRange(payload.rating, 0, MAX_RATING, 'Rating must be a number between 0 and 5');

  if (!rating.ok) {
    return rating;
  }

  return {
    ok: true,
    data: {
      title,
      author,
      genre: normalizeOptionalString(payload.genre) ?? 'Unknown',
      publishedYear: publishedYear.value ?? getCurrentYear(),
      description: normalizeOptionalString(payload.description) ?? 'No description available.',
      isbn: normalizeOptionalString(payload.isbn) ?? 'N/A',
      pages: pages.value ?? 0,
      rating: rating.value ?? 0,
    },
  };
}

function isCreateBookRequest(input: unknown): input is Partial<CreateBookRequest> {
  return typeof input === 'object' && input !== null;
}

function normalizeRequiredString(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

function normalizeOptionalString(value: unknown) {
  if (typeof value !== 'string') {
    return undefined;
  }

  const trimmedValue = value.trim();
  return trimmedValue.length > 0 ? trimmedValue : undefined;
}

function validateIntegerInRange(
  value: unknown,
  min: number,
  max: number,
  error: string,
): OptionalNumberValidationResult {
  if (value === undefined || value === null || value === '') {
    return {
      ok: true as const,
      value: undefined,
    };
  }

  if (typeof value !== 'number' || !Number.isInteger(value) || value < min || value > max) {
    return {
      ok: false as const,
      error,
    };
  }

  return {
    ok: true as const,
    value,
  };
}

function validateNumberInRange(
  value: unknown,
  min: number,
  max: number,
  error: string,
): OptionalNumberValidationResult {
  if (value === undefined || value === null || value === '') {
    return {
      ok: true as const,
      value: undefined,
    };
  }

  if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max) {
    return {
      ok: false as const,
      error,
    };
  }

  return {
    ok: true as const,
    value,
  };
}
