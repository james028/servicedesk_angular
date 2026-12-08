import { ApiPage } from '../../app/shared/models/api-page.model';

export function paginate<T>(
  items: T[],
  page: number,
  pageSize: number
): ApiPage<T> {
  const totalCount = items.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  return {
    items: items.slice(start, end),
    page,
    pageSize,
    totalCount,
    totalPages
  };
}
