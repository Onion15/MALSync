import { expect } from 'chai';
import { status } from '../../../src/_provider/definitions';
import { bookmarkEpisode } from '../../../src/_minimal/utils/bookmarkProgress';

describe('Bookmark episode badge', () => {
  const item = { type: 'anime' as const, status: status.Watching, watchedEp: 11 };

  it('shows unwatched episodes after the broadcast ends', () => {
    expect(bookmarkEpisode(item, false, 12)).to.equal(12);
    expect(bookmarkEpisode({ ...item, watchedEp: 7 }, false, 13)).to.equal(13);
  });

  it('hides the badge after catching up to a finished series', () => {
    expect(bookmarkEpisode({ ...item, watchedEp: 12 }, false, 12)).to.equal(undefined);
  });

  it('retains the current episode for ongoing series, even when caught up', () => {
    expect(bookmarkEpisode(item, true, 11)).to.equal(11);
    expect(bookmarkEpisode(item, true, 12)).to.equal(12);
  });

  it('does not infer releases from a missing estimate', () => {
    expect(bookmarkEpisode(item, false, null)).to.equal(undefined);
    expect(bookmarkEpisode(item, true, null)).to.equal(undefined);
  });

  it('leaves other lists and finished manga unchanged', () => {
    const planned = { ...item, status: status.PlanToWatch, watchedEp: 0 };
    expect(bookmarkEpisode(planned, false, 12)).to.equal(undefined);
    expect(bookmarkEpisode({ ...item, type: 'manga' }, false, 12)).to.equal(undefined);
  });
});
