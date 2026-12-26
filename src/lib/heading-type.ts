// Heading typography setting: fluid heading sizes and Japanese proportional
// punctuation (`palt`). Off by default, so the site looks as before until the
// visitor turns it on from the header.
//
// The setting is `data-heading-type="on"` on <html>. Base.astro inlines
// headingTypeInitScript() in <head> (applied before first paint) and
// HEADING_TYPE_TOGGLE_SCRIPT at the end of <body>. The CSS lives in Base.astro.

/** localStorage key: a site-owned key, separate from the library's `schatten-theme`. */
export const HEADING_TYPE_KEY = 'schatten-site-heading-type'

/** Sets `data-heading-type="on"` before first paint when the visitor turned it on. */
export const HEADING_TYPE_INIT_SCRIPT = `(function(){try{if(localStorage.getItem('${HEADING_TYPE_KEY}')==='on')document.documentElement.setAttribute('data-heading-type','on')}catch(e){}})();`

/** Flips the attribute from the header button, keeps `aria-pressed` in step, and stores the choice. */
export const HEADING_TYPE_TOGGLE_SCRIPT = `(function(){var root=document.documentElement;function sync(){document.querySelectorAll('[data-heading-type-toggle]').forEach(function(b){b.setAttribute('aria-pressed',root.getAttribute('data-heading-type')==='on'?'true':'false')})}sync();document.addEventListener('click',function(e){var b=e.target.closest('[data-heading-type-toggle]');if(!b)return;var on=root.getAttribute('data-heading-type')!=='on';if(on)root.setAttribute('data-heading-type','on');else root.removeAttribute('data-heading-type');sync();try{if(on)localStorage.setItem('${HEADING_TYPE_KEY}','on');else localStorage.removeItem('${HEADING_TYPE_KEY}')}catch(err){}})})();`
