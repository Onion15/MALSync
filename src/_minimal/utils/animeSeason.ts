import type { listElement } from '../../_provider/listAbstract';

const seasons = ['Winter', 'Spring', 'Summer', 'Fall'];

export function animeSeason(premiere: listElement['premiere'], today = new Date()) {
  if (!premiere?.season || !Number.isInteger(premiere.year) || premiere.year < 1) return null;
  const index = seasons.findIndex(name => name.toLowerCase() === premiere.season.toLowerCase());
  if (index < 0) return null;

  return {
    label: `${seasons[index]} ${premiere.year}`,
    current: premiere.year === today.getFullYear() && index === Math.floor(today.getMonth() / 3),
  };
}
