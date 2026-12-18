import { useEffect, useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import toast from "react-hot-toast";
import { getChromeIntentUrl, getEnvironmentInfo } from "../utils/pwa";

const InstallAppButton = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [env, setEnv] = useState(getEnvironmentInfo);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setEnv((prev) => ({ ...prev, isStandalone: true }));
      toast.success("App installed! You can open it from your home screen.");
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  if (env.isStandalone) {
    return null;
  }

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setDeferredPrompt(null);
      }
      return;
    }

    if (env.isAndroid) {
      if (env.isInAppBrowser || !env.isChromeAndroid) {
        window.location.href = getChromeIntentUrl();
        return;
      }
      toast("Open Chrome menu (⋮) and tap 'Install app' or 'Add to Home screen'.", {
        duration: 4500,
      });
      return;
    }

    if (env.isIOS) {
      toast("Tap Share (□↑) in Safari, then choose 'Add to Home Screen'.", {
        duration: 5000,
      });
      return;
    }

    toast("Use your browser's address bar or menu to install this app.", {
      duration: 4000,
    });
  };

  const showChromeRedirect =
    env.isAndroid && (env.isInAppBrowser || !env.isChromeAndroid);

  if (showChromeRedirect && !deferredPrompt) {
    return (
      <a
        href={getChromeIntentUrl()}
        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-slate-800 active:scale-95 sm:text-sm"
      >
        <ExternalLink size={16} />
        <span>Open in Chrome</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={handleInstallClick}
      className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-slate-800 active:scale-95 sm:text-sm"
    >
      <Download size={16} />
      <span>Install App</span>
    </button>
  );
};

export default InstallAppButton;
