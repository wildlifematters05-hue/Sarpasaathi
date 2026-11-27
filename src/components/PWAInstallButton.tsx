import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { TRANSLATIONS } from '../i18n/translations';
import type { LanguageCode } from '../types/domain';

export const PWAInstallButton: React.FC<{ compact?: boolean; language?: LanguageCode }> = ({
  compact = false,
  language = 'en',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const pwaT = TRANSLATIONS[language].pwa;

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 rounded-xl bg-[#174B35] px-4 py-2 text-sm font-medium text-white hover:bg-[#103426] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="h-4 w-4" />
        <span>{compact ? pwaT.installShort : pwaT.installFull}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#174B35]/30 bg-white px-3.5 py-2 text-xs font-medium text-[#174B35] hover:bg-[#DCE7DA]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Smartphone className="h-4 w-4" />
          <span>{pwaT.installIOS}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl border border-[#252C28]/10">
              <div className="flex items-center justify-between">
                <h3 className="font-editorial text-lg font-semibold text-[#103426]">
                  {pwaT.iosModalTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={TRANSLATIONS[language].common.cancel}
                  className="p-2 rounded-lg text-[#252C28]/60 hover:bg-[#F6F3E9] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm text-[#252C28]/80 leading-relaxed">
                {pwaT.iosModalDesc}
              </p>
              <ol className="mt-3 space-y-2 text-sm text-[#252C28] list-decimal list-inside">
                <li>{pwaT.iosStep1}</li>
                <li>{pwaT.iosStep2}</li>
                <li>{pwaT.iosStep3}</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-[#174B35] py-2.5 text-sm font-medium text-white hover:bg-[#103426] cursor-pointer"
              >
                {pwaT.gotIt}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
