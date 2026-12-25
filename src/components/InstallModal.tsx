import React, { useState, useEffect } from 'react';
import { Download, X, Smartphone, CheckCircle, Share, PlusSquare, Monitor, Sparkles } from 'lucide-react';
import { sound } from '../utils/audio';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InstallModal: React.FC<InstallModalProps> = ({ isOpen, onClose }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);
  const [activeDeviceTab, setActiveDeviceTab] = useState<'android' | 'ios' | 'pc'>('android');
  const [copied, setCopied] = useState<boolean>(false);
  const appUrl = typeof window !== 'undefined' ? window.location.href : 'https://ais-pre-cgq4scrs6ca6yrlvmibjpv-715225865113.europe-west2.run.app';

  const handleCopyLink = () => {
    sound.playSound('click');
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(appUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  useEffect(() => {
    // Check if app is already running standalone
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  if (!isOpen) return null;

  const handleNativeInstall = async () => {
    sound.playSound('click');
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
        sound.playSound('fanfare');
        onClose();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border-2 border-amber-300 overflow-hidden relative animate-in fade-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white shrink-0">
              <Download className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black">
                تَثْبِيتُ التَّطْبِيقِ عَلَى جِهَازِكَ
              </h3>
              <div className="text-xs text-amber-100 font-bold">
                Instalar App en tu dispositivo (Android / iOS / PC)
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playSound('click');
              onClose();
            }}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* App Card Info */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white font-black text-2xl shadow-sm shrink-0">
              ض
            </div>
            <div>
              <div className="text-base font-black text-slate-800">
                بَرَاعِمُ العَرَبِيَّةِ (Aprender Árabe)
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                تطبيق ويب تقدمي (PWA) يعمل كأي تطبيق هاتف أصلي بدون إعلانات
              </div>
            </div>
          </div>

          {/* Shareable Link Box with One-Click Copy */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-600">
              <span>رابط التطبيق لفتحه على الهاتف (Enlace del App):</span>
              {copied && <span className="text-emerald-600 font-black">تم النسخ! ¡Copiado! ✓</span>}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={appUrl}
                className="flex-1 bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono text-slate-700 select-all"
              />
              <button
                onClick={handleCopyLink}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-black shrink-0 transition-colors cursor-pointer flex items-center gap-1"
              >
                <span>{copied ? 'تم!' : 'نسخ الرابط'}</span>
              </button>
            </div>
          </div>

          {/* Quick Direct Install Button if supported */}
          {deferredPrompt && (
            <button
              onClick={handleNativeInstall}
              className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-95 transition-all cursor-pointer"
            >
              <Download className="w-5 h-5" />
              <span>تَثْبِيتُ التَّطْبِيقِ الآنَ بِنَقْرَةٍ وَاحِدَةٍ (Instalar Ahora)</span>
            </button>
          )}

          {/* Device Tabs */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-500">اخْتَرْ نَوْعَ جِهَازِكَ لِرُؤْيَةِ طَرِيقَةِ التَّثْبِيتِ:</div>
            
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setActiveDeviceTab('android')}
                className={`py-2.5 px-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                  activeDeviceTab === 'android'
                    ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Android (أندرويد)</span>
              </button>

              <button
                onClick={() => setActiveDeviceTab('ios')}
                className={`py-2.5 px-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                  activeDeviceTab === 'ios'
                    ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>iPhone / iPad</span>
              </button>

              <button
                onClick={() => setActiveDeviceTab('pc')}
                className={`py-2.5 px-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                  activeDeviceTab === 'pc'
                    ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>الكمبيوتر (PC)</span>
              </button>
            </div>

            {/* Android Instructions */}
            {activeDeviceTab === 'android' && (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs text-slate-700">
                <div className="font-black text-slate-900 text-sm flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-emerald-600" />
                  <span>طريقة التثبيت على هواتف أندرويد (Chrome):</span>
                </div>
                <ol className="list-decimal list-inside space-y-2 leading-relaxed">
                  <li>اضغط على زر القائمة (<strong>ثلاث نقاط ⋮</strong>) في أعلى يمين المتصفح.</li>
                  <li>اختر <strong>«تثبيت التطبيق»</strong> أو <strong>«إضافة إلى الشاشة الرئيسية»</strong> (Instalar aplicación / Añadir a pantalla de inicio).</li>
                  <li>اضغط <strong>«تثبيت»</strong> وسينزل التطبيق فوراً كأيقونة على شاشة هاتفك مثل تطبيقات متجر جوجل!</li>
                </ol>
              </div>
            )}

            {/* iOS Instructions */}
            {activeDeviceTab === 'ios' && (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs text-slate-700">
                <div className="font-black text-slate-900 text-sm flex items-center gap-1.5">
                  <Share className="w-4 h-4 text-blue-600" />
                  <span>طريقة التثبيت على iPhone و iPad (متصفح Safari):</span>
                </div>
                <ol className="list-decimal list-inside space-y-2 leading-relaxed">
                  <li>افتح رابط التطبيق في متصفح <strong>Safari</strong>.</li>
                  <li>اضغط على زر <strong>المشاركة</strong> (المربع الذي يخرج منه سهم للأعلى ⎋ في أسفل الشاشة).</li>
                  <li>مرر للأسفل واضغط على <strong>«إضافة إلى الشاشة الرئيسية»</strong> (Añadir a pantalla de inicio ⊞).</li>
                  <li>اضغط <strong>«إضافة» (Añadir)</strong> في الزاوية، وسيظهر التطبيق على شاشة هاتفك كأي تطبيق رسمي!</li>
                </ol>
              </div>
            )}

            {/* PC Instructions */}
            {activeDeviceTab === 'pc' && (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs text-slate-700">
                <div className="font-black text-slate-900 text-sm flex items-center gap-1.5">
                  <Monitor className="w-4 h-4 text-purple-600" />
                  <span>طريقة التثبيت على الكمبيوتر (Chrome أو Edge):</span>
                </div>
                <ol className="list-decimal list-inside space-y-2 leading-relaxed">
                  <li>انظر إلى نهاية <strong>شريط العنوان (URL bar)</strong> في المتصفح.</li>
                  <li>ستجد أيقونة تثبيت صغيرة 💻 (Instalar aplicación).</li>
                  <li>اضغط عليها ثم اختر <strong>«تثبيت»</strong> وسيفتح التطبيق في نافذة مستقلة وسريعة على جهازك!</li>
                </ol>
              </div>
            )}
          </div>

          {/* Advantages note */}
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2.5 text-xs text-emerald-800">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed font-medium">
              <strong>ميزة التطبيق المثبت:</strong> يفتح بملء الشاشة، بدون شريط المتصفح، سريع جداً، ولا يستهلك مساحة التخزين!
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={() => {
              sound.playSound('click');
              onClose();
            }}
            className="px-5 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold cursor-pointer transition-colors"
          >
            حَسَناً، فَهِمْتُ (Entendido)
          </button>
        </div>

      </div>
    </div>
  );
};
