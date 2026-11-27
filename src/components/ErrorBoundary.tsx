import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import type { LanguageCode } from '../types/domain';

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode; language?: LanguageCode },
  State
> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || '',
    };
  }

  public render() {
    if (this.state.hasError) {
      let activeLang: LanguageCode = this.props.language || 'en';
      if (!this.props.language && typeof window !== 'undefined') {
        try {
          if (window.localStorage.getItem('sarpasaathi_lang') === 'hi') {
            activeLang = 'hi';
          }
        } catch {
          activeLang = 'en';
        }
      }
      const errT = TRANSLATIONS[activeLang].errorBoundary;
      let friendly = errT.defaultFriendly;
      try {
        const parsed = JSON.parse(this.state.errorMessage) as { error?: string; path?: string };
        if (parsed?.error) {
          friendly =
            activeLang === 'hi'
              ? `डेटाबेस सूचना (${parsed.path || 'रिकॉर्ड'}): ${parsed.error}`
              : `Database access notice (${parsed.path || 'record'}): ${parsed.error}`;
        }
      } catch {
        friendly = this.state.errorMessage || errT.defaultFriendly;
      }

      return (
        <div className="min-h-screen bg-[#F6F3E9] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-white p-6 shadow-sm border border-[#252C28]/10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-800">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-editorial text-xl font-semibold text-[#103426]">
              {errT.title}
            </h2>
            <p className="mt-2 text-sm text-[#252C28]/80 leading-relaxed">{friendly}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#174B35] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#103426] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              {errT.reloadBtn}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
