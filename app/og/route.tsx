import { tr } from "../../lib/i18n";
import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { clientIp, consume } from "../../lib/rateLimit";
import { BRAND } from "../../lib/i18n/brand";

/**
 * Per-page Open Graph card.
 *
 * The site used to point every og:image at /og-image.svg. Facebook, LinkedIn,
 * WhatsApp, Slack and X all refuse SVG, so every share unfurled with no image
 * at all. This renders a real 1200x630 PNG per page.
 *
 * Lives at /og rather than /api/og on purpose: robots.txt disallows /api/, and
 * a disallowed og:image cannot be fetched by the crawlers that do honour it.
 */
export const runtime = "edge";

const TEAL = "#0D9488";
const INK = "#0F172A";
const MUTED = "#94A3B8";

/** Cheap guard against someone using this endpoint to render arbitrary text. */
function clamp(value: string | null, max: number): string {
  if (!value) return "";
  const trimmed = value.trim().slice(0, max);
  return trimmed.length < (value.trim().length ?? 0) ? `${trimmed}…` : trimmed;
}

export async function GET(req: NextRequest) {
  if (consume({ scope: "og", limit: 60, windowMs: 60_000 }, clientIp(req)).limited) {
    return new Response(tr("app.og.route.too-many-requests"), { status: 429 });
  }

  const { searchParams } = new URL(req.url);

  const title = clamp(searchParams.get("title"), 90) || tr("app.og.route.bijbelstudie-online");
  const subtitle = clamp(searchParams.get("subtitle"), 150);
  const eyebrow = clamp(searchParams.get("eyebrow"), 40) || BRAND.name;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F8FAFC",
          backgroundImage:
            "radial-gradient(circle at 88% 12%, rgba(13,148,136,0.18), transparent 45%), radial-gradient(circle at 4% 96%, rgba(13,148,136,0.12), transparent 42%)",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* The brand mark (public/images/logo-pad.svg), drawn rather than fetched
              so the card never depends on a network round-trip. */}
          <div style={{ width: 56, height: 56, borderRadius: 13, overflow: "hidden", display: "flex" }}>
            <svg width="56" height="56" viewBox="0 0 1024 1024">
              <rect width="1024" height="1024" fill="#0D9488" />
              <circle cx="512" cy="430" r="300" fill="#5FD0C2" opacity=".35" />
              <path d="M0 676 C170 604 340 562 514 562 C688 562 854 604 1024 676 L1024 1024 L0 1024Z" fill="#0F766E" />
              <path d="M330 1024 C370 900 700 860 640 740 C606 684 485 684 485 556 L543 556 C543 648 762 654 780 772 C800 880 640 930 640 1024Z" fill="#FBF3E4" />
              <path fill="#FFFFFF" d="M485 562V244a12 12 0 0 1 12-12h34a12 12 0 0 1 12 12v318z" />
              <rect fill="#FFFFFF" x="411.0" y="316" width="206" height="58" rx="12" />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 30, fontWeight: 700, color: INK }}>{tr("app.og.route.bijbelstudie")}</span>
            <span style={{ fontSize: 19, color: MUTED, letterSpacing: 0.4 }}>
              {eyebrow}
            </span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: title.length > 52 ? 60 : 74,
              fontWeight: 800,
              color: INK,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              maxWidth: 1000,
              display: "flex",
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              style={{
                fontSize: 28,
                color: "#475569",
                lineHeight: 1.4,
                maxWidth: 940,
                display: "flex",
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>

        {/* Footer rule + domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #E2E8F0",
            paddingTop: 26,
          }}
        >
          <span style={{ fontSize: 26, fontWeight: 600, color: TEAL }}>{BRAND.origin.replace("https://", "")}</span>
          <span style={{ fontSize: 24, color: MUTED }}>{tr("app.og.route.gratis-beginnen-nederlandstalig")}</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        // Cards are pure functions of the query string, so they can be cached
        // hard at the edge and by the social crawlers.
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    }
  );
}
