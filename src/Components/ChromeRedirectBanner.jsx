import { useEffect, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { getChromeIntentUrl, getEnvironmentInfo } from "../utils/pwa";

const ChromeRedirectBanner = () => {
  const [visible, setVisible] = useState(() => {
    const env = getEnvironmentInfo();
    return !env.isStandalone && env.isAndroid && env.isInAppBrowser;
  });

  useEffect(() => {
    if (visible) {
      window.location.href = getChromeIntentUrl();
    }
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div className="flex items-center justify-between gap-3 border-b border-amber-300 bg-amber-100 px-4 py-2.5 text-xs text-slate-900 sm:px-8 sm:text-sm">
      <p className="font-medium">
        Open in Chrome to download and run Expense Tracker like a mobile app.
      </p>
      <div className="flex shrink-0 items-center gap-2">
        <a
          href={getChromeIntentUrl()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
        >
          <ExternalLink size={14} />
          <span>Open Chrome</span>
        </a>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss banner"
          className="rounded-lg p-1 text-slate-700 hover:bg-amber-200"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default ChromeRedirectBanner;
