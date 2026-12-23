/**
 * The teal banner of a study: its photo on the right running out under the
 * teal, and a darker edge below, like the nodes on the path. Shared by the
 * banner above the path, the book being followed and "Waar je gebleven was" on
 * the dashboard; the app's study_banner_surface.dart. The edge is drawn below
 * the box, inside its margin.
 */
export const BANNER =
  'relative mb-[5px] block w-full flex-none overflow-hidden rounded-[18px] bg-[#0F766E] text-left text-white no-underline shadow-[0_5px_0_#0a4f49] outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2';
/** The shadow is the edge below the card, so it may not be clipped off. */
export const BANNER_CLIP = { clipPath: 'inset(0 0 -5px 0 round 18px)' };

export function BannerPhoto({ image }: { image: string }) {
  return (
    <>
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="absolute right-0 top-0 h-full w-[60%] object-cover" />
      ) : null}
      <span className="absolute inset-0 bg-[linear-gradient(90deg,#0F766E_42%,rgba(15,118,110,.55)_75%,rgba(15,118,110,.2))]" />
    </>
  );
}
