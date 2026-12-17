import { useEffect } from "react";

const SCRIPT_ID = "hilltopads-multitag";
const CONSENT_KEY = "adConsent";

// Supplied HilltopAds MultiTag script — do not modify.
const HILLTOPADS_MULTITAG = `(function(glsayqd){
var d = document,
    s = d.createElement('script'),
    l = d.currentScript || d.scripts[d.scripts.length - 1];
s.settings = glsayqd || {};
s.src = "\\/\\/massivesalad.com\\/bMXXV\\/s.dZGRla0qYhW_cq\\/FeEm\\/9QuzZsU\\/lQknPETXci3UNxDYM\\/1\\/NiDBkGtHNozAc\\/0KMRzfUT1iMQw-";
s.async = true;
s.referrerPolicy = 'no-referrer-when-downgrade';
l.parentNode.insertBefore(s, l);
})({})`;

/**
 * Mounts the HilltopAds MultiTag Video Slider once per session.
 * Renders nothing; excluded from admin routes by the caller.
 * Ad networks with consent requirements (GDPR/CCPA) should set
 * localStorage "adConsent" to "denied" from a consent banner to suppress it.
 */
export const HilltopAdsSlider: React.FC = () => {
  useEffect(() => {
    try {
      if (localStorage.getItem(CONSENT_KEY) === "denied") return;
    } catch {}

    if (document.getElementById(SCRIPT_ID)) return;

    const el = document.createElement("script");
    el.id = SCRIPT_ID;
    el.textContent = HILLTOPADS_MULTITAG;
    document.body.appendChild(el);
  }, []);

  return null;
};
