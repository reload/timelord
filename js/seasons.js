import { christmas } from './season-christmas.js';

// Seasonal decorations. Each season is a module, js/season-<name>.js, that
// exports:
//
// - name: used for the "season-<name>" class on <html>, and in templates
//   through $scope.season.
// - active(date): whether the season is on at the date.
// - decorate(): adds the decorations to the page.
//
// Its styles go in css/season-<name>.css, scoped to the .season-<name> class.
// index.php loads those automatically.
//
// The first active season wins.
const SEASONS = [christmas];

// The season on now, or null. "?season=<name>" in the URL forces a season,
// to see it out of season.
export function currentSeason(date = new Date()) {
  const forced = new URLSearchParams(window.location.search).get('season');
  if (forced) {
    return SEASONS.find((season) => season.name === forced) || null;
  }
  return SEASONS.find((season) => season.active(date)) || null;
}

// Mark the page with the season and decorate it.
export function decorate(season) {
  if (!season) {
    return;
  }
  document.documentElement.classList.add(`season-${season.name}`);
  season.decorate();
}
