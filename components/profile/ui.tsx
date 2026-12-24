/**
 * What the profile cards share, and the few styles only this page needs
 * (`pr-*`); everything else comes from the `bs-` classes in app/globals.css.
 *
 * The page takes the full width of the shell, like every other screen. From
 * 1800 px the cards on the right stand in two columns (`pr-side`), from 2100 px
 * the activity rows do too (`pr-feed`).
 */

export const PROFILE_CSS = `
.pr-grid{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:22px;align-items:start}
.pr-col{display:flex;flex-direction:column;gap:14px;min-width:0}
.pr-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
@media (max-width:1180px){.pr-grid{grid-template-columns:minmax(0,1fr)}}
@media (min-width:1800px){.pr-grid{grid-template-columns:minmax(0,1fr) auto}.pr-side{display:grid;grid-template-columns:repeat(2,clamp(360px,17vw,520px));gap:22px;align-items:start}}
@media (min-width:2100px){.pr-feed:has(> :nth-child(2)){columns:2;column-gap:0;column-rule:1px solid var(--line);margin-top:-1px}.pr-feed > *{break-inside:avoid}.pr-feed:has(> :nth-child(2)) > :first-child{border-top:1px solid var(--line)}}
@media (max-width:1180px),(max-width:640px){.pr-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
.pr-medals{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px 12px;list-style:none;margin:0;padding:0}
@media (max-width:640px){.pr-medals{grid-template-columns:repeat(3,minmax(0,1fr))}}
.pr-medal{position:relative;display:flex;align-items:center;justify-content:center;flex:none;border-radius:999px;background:#FBEBC0;border:3px solid #F4C95D;box-shadow:0 4px 0 #DFAA38;margin-bottom:4px}
.dark .pr-medal{background:#453C24;border-color:#DFAA38;box-shadow:0 4px 0 #8A6A25}
.pr-medal.pr-off,.pr-medal.pr-more,.dark .pr-medal.pr-off,.dark .pr-medal.pr-more{background:var(--line-soft);border-color:var(--line);box-shadow:0 4px 0 var(--line)}
.pr-menu{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:8px;box-shadow:var(--pop)}
.pr-tile.bs-tile{padding:16px 18px;width:100%;text-align:left}
`;

export function ProfileStyles() {
  return <style dangerouslySetInnerHTML={{ __html: PROFILE_CSS }} />;
}
