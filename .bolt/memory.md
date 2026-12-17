# Project memory

## Product intent & audience

- Public-facing multi-page site (Vite + React) that monetizes via third-party ads; inferred pages include home, value list, calculator, trade ads, privacy, terms, plus an admin dashboard.
- Audience split: general public visitors (ad-supported) and an admin (ad-excluded).
- Third-party site-verification meta tag exists in `index.html` (platform unknown), implying planned deployment/public claiming.

## Brand personality & voice

- No project-specific brand direction recorded; global quality expectations live in `.bolt/prompt`.

## Visual design & UX direction

- Tailwind utility styling, lucide-react icons, React hooks; no extra UI/icon packages unless requested.
- Ads must never obstruct navigation, buttons, or trading controls; floating ad position is handled by the ad vendor (bottom-right, desktop and mobile).
- Preserve existing page designs and functionality when adding cross-cutting features.

## Decisions, constraints & rationale

- HilltopAds MultiTag Video Slider integrated via a dedicated ad component that injects the supplied script verbatim (never modify it), guarded so it loads exactly once across React navigation.
- Slider enabled on all public routes; completely excluded from admin routes (anything under /admin).
- Component renders nothing itself — zero impact on existing layout/design; vendor handles slider behavior and positioning.
- Consent mechanism: component checks a local `adConsent` flag and hides ads when set to "denied"; a future cookie-consent banner can flip this flag. No consent banner implemented yet.
- No additional ad formats or custom video players to be added.
- Do not remove/alter the site-verification meta tag in `index.html`.

## Open questions & assumptions

- Blank-page issue previously reported remains undiagnosed/unconfirmed.
- Which platform the verification tag targets is unknown; assume public deployment.
- Consent UX (cookie banner) not yet built — current gating relies on the `adConsent` flag only; GDPR/ePrivacy compliance may require a real opt-in flow.
- Assumes public routes list stays in sync if new pages are added; admin exclusion is path-based (/admin).