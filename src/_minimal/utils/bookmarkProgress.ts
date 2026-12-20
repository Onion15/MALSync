import { status } from '../../_provider/definitions';
import type { listElement } from '../../_provider/listAbstract';

export function bookmarkEpisode(
  item: Pick<listElement, 'type' | 'status' | 'watchedEp'>,
  airing: boolean,
  episode: number | null,
) {
  if (!episode) return undefined;
  if (airing) return episode;

  // A finished broadcast can still have unwatched episodes.
  if (item.type === 'anime' && item.status === status.Watching && episode > item.watchedEp) {
    return episode;
  }
  return undefined;
}
