import React, { useState } from 'react';
import {
  X,
  Info,
  User,
  ShieldCheck,
  CheckCircle2,
  Mail,
  Send,
  Copy,
  Check,
  BookOpen,
  Sparkles,
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import { AppLanguage, getTranslation } from '../utils/i18n';
import { sound } from '../utils/audio';
import { BaraemLogo } from './BaraemLogo';

interface AppInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  isNightMode?: boolean;
  currentLang: AppLanguage;
}

type TabType = 'designer' | 'verification' | 'policy' | 'feedback';

const DESIGNER_EMAIL = 'learnwithbrotes@gmail.com';

export const AppInfoModal: React.FC<AppInfoModalProps> = ({
  isOpen,
  onClose,
  isNightMode = false,
  currentLang
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('designer');
  const [senderName, setSenderName] = useState('');
  const [messageText, setMessageText] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSent, setIsSent] = useState(false);

  if (!isOpen) return null;

  const isNight = isNightMode;
  const isRTL = currentLang === 'ar';
  const t = (key: string) => getTranslation(currentLang, key);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(DESIGNER_EMAIL);
    setCopiedEmail(true);
    sound.playSound('pop');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSendFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    sound.playSound('fanfare');
    setIsSent(true);

    const subject = encodeURIComponent(
      `ملاحظة / استفسار لتطبيق القرآن الكريم${senderName.trim() ? ` من: ${senderName.trim()}` : ''}`
    );
    const body = encodeURIComponent(
      `الاسم: ${senderName || 'مستخدم التطبيق'}\n\nالرسالة:\n${messageText}\n\n---\nتم الإرسال عبر تطبيق تعليم القرآن الكريم للأطفال`
    );

    // Open mailto link to learnwithbrotes@gmail.com
    window.open(`mailto:${DESIGNER_EMAIL}?subject=${subject}&body=${body}`, '_blank');

    setTimeout(() => {
      setMessageText('');
      setIsSent(false);
    }, 3500);
  };

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    {
      id: 'designer',
      label: t('tabBaraem'),
      icon: <Sparkles className="w-4 h-4" />
    },
    {
      id: 'verification',
      label: t('tabVerification'),
      icon: <ShieldCheck className="w-4 h-4" />
    },
    {
      id: 'policy',
      label: t('tabPolicy'),
      icon: <CheckCircle2 className="w-4 h-4" />
    },
    {
      id: 'feedback',
      label: t('tabFeedback'),
      icon: <MessageSquare className="w-4 h-4" />
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      {/* Backdrop click */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Dialog */}
      <div
        className={`relative w-full max-w-2xl rounded-3xl border-2 shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col transition-colors ${
          isNight
            ? 'bg-slate-900 border-amber-400/60 text-slate-100 shadow-amber-950/20'
            : 'bg-white border-[#D4AF37] text-stone-900 shadow-emerald-950/20'
        }`}
      >
        {/* Header */}
        <div
          className={`p-4 sm:p-5 border-b flex items-center justify-between gap-3 ${
            isNight
              ? 'bg-slate-950/80 border-slate-800'
              : 'bg-gradient-to-r from-[#07382B] via-[#0B4F3E] to-[#07382B] text-white border-amber-400/30'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="p-1 rounded-2xl bg-amber-400/20 border border-amber-400/50 shadow-md">
              <BaraemLogo size="sm" isNightMode={isNight} />
            </div>
            <div>
              <h3 className={`text-base sm:text-lg tracking-wide text-amber-300 flex items-center gap-2 ${
                isRTL ? 'font-serif font-black' : 'font-sans font-bold'
              }`}>
                <span>{t('appInfoTitle')}</span>
              </h3>
              <p className="text-[11px] sm:text-xs text-amber-100/90 font-bold">
                {t('appInfoSubtitle')}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playSound('click');
              onClose();
            }}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-black/20 hover:bg-black/40 text-white flex items-center justify-center cursor-pointer transition-colors"
            title={t('close')}
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div
          className={`flex items-center gap-1.5 p-2 sm:p-2.5 border-b overflow-x-auto scrollbar-none text-xs font-bold ${
            isNight ? 'bg-slate-950/50 border-slate-800' : 'bg-stone-50 border-stone-200'
          }`}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  sound.playSound('click');
                }}
                className={`px-3 py-2 rounded-xl flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? isNight
                      ? 'bg-amber-400 text-stone-950 font-black shadow-xs'
                      : 'bg-[#0B4F3E] text-white font-black shadow-xs'
                    : isNight
                    ? 'text-slate-300 hover:bg-slate-800'
                    : 'text-stone-600 hover:bg-stone-200/70'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Body Content (Scrollable) */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs sm:text-sm leading-relaxed flex-1">
          
          {/* TAB 1: منصة براعم للقرآن الكريم */}
          {activeTab === 'designer' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div
                className={`p-4 sm:p-5 rounded-3xl border-2 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 shadow-sm ${
                  isNight
                    ? 'bg-slate-950/70 border-amber-400/40'
                    : 'bg-emerald-50/70 border-[#D4AF37]/50'
                }`}
              >
                {/* Baraem Logo Emblem Badge */}
                <div className="p-2 rounded-3xl bg-gradient-to-br from-[#07382B] to-[#04231B] border-2 border-amber-400/80 shadow-xl shrink-0 flex items-center justify-center ring-2 ring-amber-400/20">
                  <BaraemLogo size="md" isNightMode={isNight} />
                </div>

                <div className={`space-y-1.5 ${isRTL ? 'text-right' : 'text-left'} flex-1`}>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-700/10 dark:bg-amber-400/20 text-emerald-800 dark:text-amber-300 text-[11px] font-black border border-emerald-600/20 dark:border-amber-400/30">
                    <span>
                      {currentLang === 'fr'
                        ? '🌱 Initiative éducative pour enfants'
                        : currentLang === 'es'
                        ? '🌱 Iniciativa educativa para niños'
                        : currentLang === 'en'
                        ? '🌱 Educational initiative for children'
                        : '🌱 مبادرة تعليمية للأطفال'}
                    </span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-black font-serif text-emerald-950 dark:text-amber-200">
                    مَنْصَّةُ بَرَاعِم (Learn with Brotes)
                  </h4>
                  <p className="text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                    {currentLang === 'fr'
                      ? "Initiative éducative bénévole dédiée au Noble Coran, spécialement conçue pour nos enfants et jeunes pousses afin de faciliter l'apprentissage, la mémorisation et la méditation du Saint Coran de manière interactive et stimulante."
                      : currentLang === 'es'
                      ? "Iniciativa educativa voluntaria para el Noble Corán, diseñada especialmente para nuestros niños y brotes, facilitando el aprendizaje y la memorización del Sagrado Corán de forma interactiva y amena."
                      : currentLang === 'en'
                      ? "A voluntary educational initiative dedicated to the Holy Quran, specially designed for children and young learners to facilitate memorization and understanding in an engaging, interactive way."
                      : "مبادرة تعليمية تطوعية هادفة لخدمة كتاب الله تعالى، مصممة خصيصاً لأطفالنا وبراعمنا الأعزاء لتقريب القرآن الكريم إليهم وتيسير حفظه وتدبره بطريقة تفاعلية وممتعة."}
                  </p>
                  
                  {/* Direct Email Badge */}
                  <div className={`pt-2 flex flex-wrap items-center ${isRTL ? 'justify-start' : 'justify-start'} gap-2`}>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400/20 text-amber-900 dark:text-amber-300 font-mono text-xs font-bold border border-amber-400/40">
                      <Mail className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <span>{DESIGNER_EMAIL}</span>
                    </span>
                    <button
                      onClick={handleCopyEmail}
                      className="px-2.5 py-1.5 rounded-xl bg-stone-200 dark:bg-slate-800 hover:bg-amber-400 hover:text-stone-950 text-stone-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                      title={copiedEmail ? 'Copied' : 'Copy'}
                    >
                      {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>
                        {copiedEmail
                          ? currentLang === 'fr' ? 'Copié !' : currentLang === 'es' ? '¡Copiado!' : currentLang === 'en' ? 'Copied!' : 'تم النسخ!'
                          : currentLang === 'fr' ? 'Copier le courriel' : currentLang === 'es' ? 'Copiar correo' : currentLang === 'en' ? 'Copy Email' : 'نسخ البريد'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Mission and Purpose */}
              <div
                className={`p-4 rounded-2xl border space-y-2 ${
                  isNight ? 'bg-slate-950/40 border-slate-800' : 'bg-stone-50 border-stone-200'
                } ${isRTL ? 'text-right' : 'text-left'}`}
              >
                <div className="flex items-center gap-2 font-black text-xs sm:text-sm text-emerald-900 dark:text-amber-300">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>
                    {currentLang === 'fr'
                      ? "Objectif de l'application"
                      : currentLang === 'es'
                      ? 'Objetivo de la aplicación'
                      : currentLang === 'en'
                      ? 'Purpose of the Application'
                      : 'الهدف من التطبيق'}
                  </span>
                </div>
                <p className="text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                  {currentLang === 'fr'
                    ? "Cette application vise à aider les enfants et les jeunes pousses à apprendre et mémoriser tous les 60 Ahzab du Saint Coran (114 sourates) selon 6 Riwayat authentiques et avec 12 récitateurs certifiés, accompagnés d'un suivi motivant."
                    : currentLang === 'es'
                    ? "Esta aplicación tiene como objetivo ayudar a los niños a aprender y memorizar los 60 Ahzab del Sagrado Corán (114 suras) con 6 Riwayat auténticas y 12 recitadores certificados, junto con un seguimiento motivador."
                    : currentLang === 'en'
                    ? "This app aims to help children and young learners memorize all 60 Ahzab of the Holy Quran (114 surahs) across 6 authentic Riwayat and 12 renowned reciters, supported by an inspiring progress tracker."
                    : "يهدف هذا التطبيق إلى مساعدة البراعم والأطفال على تعلم وحفظ جميع أحزاب القرآن الكريم الستين (من الحزب 1 إلى الحزب 60) مع 6 روايات قرآنية معتمدة و12 مقرئاً مجازاً، من خلال الاستماع التفاعلي، والخط العثماني، وشريط التقدم المحفز."}
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: معلومات خاصة بالتحقيق والضبط */}
          {activeTab === 'verification' && (
            <div className="space-y-3.5 animate-in fade-in duration-200">
              <div
                className={`p-4 rounded-2xl border ${
                  isNight ? 'bg-slate-950/60 border-slate-800' : 'bg-emerald-50/60 border-emerald-200'
                } ${isRTL ? 'text-right' : 'text-left'}`}
              >
                <div className="flex items-center gap-2 mb-2 text-emerald-950 dark:text-amber-300 font-serif font-black text-sm sm:text-base">
                  <BookOpen className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>{t('verifHeader')}</span>
                </div>
                <p className="text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                  {t('verifIntro')}
                </p>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    title: t('verif1Title'),
                    desc: t('verif1Desc')
                  },
                  {
                    title: t('verif2Title'),
                    desc: t('verif2Desc')
                  },
                  {
                    title: t('verif3Title'),
                    desc: t('verif3Desc')
                  },
                  {
                    title: t('verif4Title'),
                    desc: t('verif4Desc')
                  }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-2xl border flex items-start gap-3 ${
                      isNight ? 'bg-slate-950/40 border-slate-800' : 'bg-stone-50 border-stone-200'
                    } ${isRTL ? 'text-right' : 'text-left'}`}
                  >
                    <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      {idx + 1}
                    </div>
                    <div>
                      <h5 className="font-bold text-xs text-emerald-900 dark:text-amber-200">
                        {item.title}
                      </h5>
                      <p className="text-[11px] sm:text-xs text-stone-600 dark:text-slate-400 mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: سياسة المحتوى والخصوصية */}
          {activeTab === 'policy' && (
            <div className="space-y-3.5 animate-in fade-in duration-200">
              <div
                className={`p-4 rounded-2xl border ${
                  isNight ? 'bg-slate-950/60 border-slate-800' : 'bg-emerald-50/60 border-emerald-200'
                } ${isRTL ? 'text-right' : 'text-left'}`}
              >
                <div className="flex items-center gap-2 mb-2 text-emerald-950 dark:text-amber-300 font-serif font-black text-sm sm:text-base">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{t('policyHeader')}</span>
                </div>
                <p className="text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                  {t('policyIntro')}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    title: t('policy1Title'),
                    desc: t('policy1Desc')
                  },
                  {
                    title: t('policy2Title'),
                    desc: t('policy2Desc')
                  },
                  {
                    title: t('policy3Title'),
                    desc: t('policy3Desc')
                  },
                  {
                    title: t('policy4Title'),
                    desc: t('policy4Desc')
                  }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-2xl border space-y-1 ${
                      isNight ? 'bg-slate-950/40 border-slate-800' : 'bg-stone-50 border-stone-200'
                    } ${isRTL ? 'text-right' : 'text-left'}`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-black text-emerald-800 dark:text-amber-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-[11px] text-stone-600 dark:text-slate-400 leading-normal">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: إرشادات وتواصل مباشر */}
          {activeTab === 'feedback' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              
              {/* Usage Guide */}
              <div
                className={`p-3.5 rounded-2xl border space-y-2 ${
                  isNight ? 'bg-slate-950/50 border-slate-800' : 'bg-emerald-50/50 border-emerald-200'
                } ${isRTL ? 'text-right' : 'text-left'}`}
              >
                <div className="flex items-center gap-2 font-black text-xs text-emerald-900 dark:text-amber-300">
                  <HelpCircle className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>{t('guideHeader')}</span>
                </div>
                <ul className="text-[11px] sm:text-xs text-stone-600 dark:text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>{t('guideItem1')}</li>
                  <li>{t('guideItem2')}</li>
                  <li>{t('guideItem3')}</li>
                  <li>{t('guideItem4')}</li>
                  <li>{t('guideItem5')}</li>
                  <li>{t('guideItem6')}</li>
                </ul>
              </div>

              {/* Direct Feedback Form to learnwithbrotes@gmail.com */}
              <div
                className={`p-4 sm:p-5 rounded-2xl border space-y-3 ${
                  isNight
                    ? 'bg-slate-950/80 border-amber-400/40 text-slate-100'
                    : 'bg-white border-[#D4AF37] text-stone-900 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between gap-2 border-b pb-2.5 dark:border-slate-800 border-stone-200">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="font-black text-xs sm:text-sm text-emerald-950 dark:text-amber-200">
                      {t('feedbackTitle')}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400 font-bold">
                    {DESIGNER_EMAIL}
                  </span>
                </div>

                {isSent ? (
                  <div className="py-6 text-center space-y-2 animate-in zoom-in-95">
                    <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-md">
                      <Check className="w-6 h-6 stroke-[3]" />
                    </div>
                    <h5 className="font-black text-sm text-emerald-700 dark:text-amber-300">
                      {t('feedbackSentTitle')}
                    </h5>
                    <p className="text-xs text-stone-500 dark:text-slate-400">
                      {t('feedbackSentDesc')}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSendFeedback} className="space-y-3">
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <label className="block text-[11px] font-bold text-stone-600 dark:text-slate-300 mb-1">
                        {t('senderNameLabel')}
                      </label>
                      <input
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder={t('senderNamePlaceholder')}
                        className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-none transition-colors ${
                          isNight
                            ? 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                            : 'bg-stone-50 border-stone-300 text-stone-900 focus:border-emerald-600'
                        }`}
                      />
                    </div>

                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <label className="block text-[11px] font-bold text-stone-600 dark:text-slate-300 mb-1">
                        {t('feedbackMessageLabel')}
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        placeholder={t('feedbackPlaceholder')}
                        className={`w-full px-3 py-2.5 rounded-xl border text-xs focus:outline-none transition-colors resize-none ${
                          isNight
                            ? 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                            : 'bg-stone-50 border-stone-300 text-stone-900 focus:border-emerald-600'
                        }`}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <button
                        type="submit"
                        disabled={!messageText.trim()}
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-[#0B4F3E] hover:brightness-110 active:scale-95 text-white font-black text-xs flex items-center gap-2 cursor-pointer transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-md"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{t('feedbackSubmitBtn').replace('{email}', DESIGNER_EMAIL)}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-stone-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border border-stone-200 dark:border-slate-700"
                      >
                        {copiedEmail ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedEmail ? t('emailCopied') : t('copyEmailOnly')}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>

            </div>
          )}

        </div>

        {/* Footer */}
        <div
          className={`p-3 px-5 border-t flex items-center justify-between text-xs ${
            isNight ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-stone-50 border-stone-200 text-stone-500'
          }`}
        >
          <span className="font-bold flex items-center gap-1.5">
            <span>{t('directEmailLabel')}</span>
            <span className="font-mono text-amber-600 dark:text-amber-400">{DESIGNER_EMAIL}</span>
          </span>
          <button
            onClick={() => {
              sound.playSound('click');
              onClose();
            }}
            className="px-4 py-1.5 rounded-xl bg-stone-200 dark:bg-slate-800 hover:bg-stone-300 dark:hover:bg-slate-700 font-bold cursor-pointer transition-colors"
          >
            {t('close')}
          </button>
        </div>
      </div>
    </div>
  );
};
