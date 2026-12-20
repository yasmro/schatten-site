// The season the site opens in. Base.astro inlines seasonScript() in <head>;
// SeasonStage.tsx writes the visitor's choice under SEASON_KEY.
import { getCurrentSeason } from '@yasmro/schatten/themes/seasonal'

/** sessionStorage key: the choice lasts until the tab closes. */
export const SEASON_KEY = 'schatten-site-season'
/** Stored when the visitor picks "no season". */
export const NO_SEASON = 'none'

/**
 * Inline script that sets `data-theme` before first paint: the visitor's choice
 * in this tab, else today's season. A theme already on <html> (ThemeProvider's
 * stored `special`) wins. A stored value the library no longer ships is ignored.
 *
 * A function, so that importing the keys above does not pull this into the
 * browser bundle.
 */
export function seasonScript(): string {
  // The days on which the season changes, asked of the library for each day of
  // a leap year, so the script holds no dates of its own.
  const turns: [number, string][] = []
  for (let day = new Date(2024, 0, 1); day.getFullYear() === 2024; day.setDate(day.getDate() + 1)) {
    const id = `season--${getCurrentSeason(day)}`
    if (turns.at(-1)?.[1] !== id) turns.push([(day.getMonth() + 1) * 100 + day.getDate(), id])
  }
  return `(function(){var r=document.documentElement;if(r.hasAttribute('data-theme'))return;var t=${JSON.stringify(turns)},s=null,n=new Date(),k=(n.getMonth()+1)*100+n.getDate(),id;try{s=sessionStorage.getItem('${SEASON_KEY}')}catch(e){}if(s==='${NO_SEASON}')return;t.forEach(function(x){if(x[0]<=k)id=x[1]});if(t.some(function(x){return x[1]===s}))id=s;r.setAttribute('data-theme',id)})();`
}
