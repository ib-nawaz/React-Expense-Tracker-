export function getEnvironmentInfo() {
  if (typeof window === "undefined") {
    return {
      isStandalone: false,
      isAndroid: false,
      isIOS: false,
      isInAppBrowser: false,
      isChromeAndroid: false,
    };
  }

  const ua = navigator.userAgent || "";
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isInAppBrowser =
    /FBAN|FBAV|Instagram|WhatsApp|Line|Snapchat|Twitter|LinkedInApp|; wv\)/i.test(
      ua
    );
  const isChromeAndroid =
    isAndroid && /Chrome\/\d+/i.test(ua) && !/EdgA|OPR|SamsungBrowser/i.test(ua);

  return { isStandalone, isAndroid, isIOS, isInAppBrowser, isChromeAndroid };
}

export function getChromeIntentUrl() {
  const { host, pathname, search, hash, protocol } = window.location;
  const scheme = protocol.replace(":", "") || "https";
  return `intent://${host}${pathname}${search}${hash}#Intent;scheme=${scheme};package=com.android.chrome;end`;
}
