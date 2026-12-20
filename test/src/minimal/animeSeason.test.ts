import { expect } from 'chai';
import { animeSeason } from '../../../src/_minimal/utils/animeSeason';

describe('Anime premiere season', () => {
  const fall = { season: 'fall', year: 2026 };

  it('marks each season from its first through its last month', () => {
    ['Winter', 'Spring', 'Summer', 'Fall'].forEach((season, index) => {
      for (let month = 0; month < 12; month += 1) {
        const date = new Date(2026, month, 1);
        expect(animeSeason({ season: season.toUpperCase(), year: 2026 }, date)).to.deep.equal({
          label: `${season} 2026`,
          current: Math.floor(month / 3) === index,
        });
      }
    });
  });

  it('distinguishes an earlier year and rolls over at New Year', () => {
    expect(animeSeason(fall, new Date(2026, 11, 31))?.current).to.equal(true);
    expect(animeSeason(fall, new Date(2027, 0, 1))?.current).to.equal(false);
    expect(animeSeason(fall, new Date(2027, 11, 1))?.current).to.equal(false);
  });

  it('omits missing and invalid seasons', () => {
    expect(animeSeason(undefined)).to.equal(null);
    expect(animeSeason(null)).to.equal(null);
    expect(animeSeason({ ...fall, season: 'unknown' })).to.equal(null);
    expect(animeSeason({ ...fall, year: 0 })).to.equal(null);
  });
});
