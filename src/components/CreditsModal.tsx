import React, { useState } from 'react';
import { CreditPackage, SupportedLanguage } from '../types';
import { CREDIT_PACKAGES } from '../lib/supabase';
import { TRANSLATIONS } from '../lib/translations';
import confetti from 'canvas-confetti';
import {
  X,
  Check,
  CreditCard,
  Sparkles,
  ShieldCheck,
  Zap,
  Lock,
  ArrowRight,
  Gift,
  Download,
  AlertTriangle,
  BadgeCheck,
} from 'lucide-react';

interface CreditsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCredits: number;
  freeTriesUsed?: number;
  freeTriesTotal?: number;
  language: SupportedLanguage;
  onAddCredits: (amount: number) => void;
}

export const CreditsModal: React.FC<CreditsModalProps> = ({
  isOpen,
  onClose,
  currentCredits,
  freeTriesUsed = 0,
  freeTriesTotal = 10,
  language,
  onAddCredits,
}) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';

  const [selectedPack, setSelectedPack] = useState<CreditPackage>(CREDIT_PACKAGES[1]); // Default Pro
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'applepay' | 'konnect'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState<string>('');

  if (!isOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'ATS2026' || couponCode.trim().toUpperCase() === 'PROMO10') {
      setCouponApplied(true);
    } else {
      alert(language === 'fr' ? 'Code promo non valide. Essayez ATS2026 !' : 'Invalid coupon code. Try ATS2026 !');
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    const generatedTx = 'TXN-' + Math.random().toString(36).substring(2, 9).toUpperCase();
    setTransactionId(generatedTx);

    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      const bonusCredits = couponApplied ? 5 : 0;
      onAddCredits(selectedPack.credits + bonusCredits);

      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
        });
      } catch (e) {
        // ignore
      }

      setTimeout(() => {
        setPaymentSuccess(false);
        onClose();
      }, 2500);
    }, 1200);
  };

  const priceToPay = couponApplied
    ? Math.max(0, +(selectedPack.price_usd * 0.8).toFixed(2))
    : selectedPack.price_usd;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#18181b] p-6 shadow-2xl border border-zinc-800 text-zinc-100 my-8"
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={isProcessing}
          className="absolute top-4 end-4 rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-5 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400 mb-2.5 border border-indigo-500/30">
            <Sparkles className="h-5 w-5" />
          </div>
          <h3 className="text-xl font-bold text-white">{t.pricingTitle}</h3>
          <p className="text-xs text-zinc-400 mt-1 max-w-md mx-auto">{t.pricingSubtitle}</p>

          {/* Trial Status Pill */}
          <div className="mt-3 flex items-center justify-center gap-2 flex-wrap">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 border border-zinc-800 px-3 py-1 text-xs font-semibold text-zinc-300">
              <span>{t.creditsLabel} :</span>
              <span className="font-bold text-emerald-400">
                {currentCredits} {t.creditsLabel.toLowerCase()}
              </span>
            </div>
            {currentCredits === 0 && (
              <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-950/60 border border-rose-800/60 px-3 py-1 text-xs font-semibold text-rose-300">
                <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
                <span>10 essais gratuits consommés</span>
              </div>
            )}
          </div>
        </div>

        {paymentSuccess ? (
          <div className="py-8 text-center animate-in zoom-in-95 duration-300">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-3 shadow-lg shadow-emerald-950/40">
              <BadgeCheck className="h-10 w-10" />
            </div>
            <h4 className="text-lg font-bold text-white">
              {language === 'fr'
                ? 'Paiement Validé & Compte Rechargé !'
                : language === 'ar'
                ? 'تم تأكيد الدفع وشحن الرصيد بنجاح!'
                : 'Payment Confirmed & Account Topped Up!'}
            </h4>
            <p className="text-xs text-zinc-300 mt-1.5">
              +{selectedPack.credits + (couponApplied ? 5 : 0)} crédits d'analyse ajoutés à votre compte.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs text-zinc-400 border border-zinc-800 font-mono">
              <span>Transaction ID: {transactionId}</span>
            </div>
          </div>
        ) : (
          <div>
            {/* Packages Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
              {CREDIT_PACKAGES.map((pack) => {
                const isSelected = selectedPack.id === pack.id;
                return (
                  <div
                    key={pack.id}
                    onClick={() => setSelectedPack(pack)}
                    className={`relative flex flex-col justify-between rounded-xl border p-3.5 cursor-pointer transition-all ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-950/40 text-white shadow-lg shadow-indigo-950/30 ring-1 ring-indigo-500'
                        : 'border-zinc-800 bg-zinc-950/60 hover:border-zinc-700 text-zinc-300'
                    }`}
                  >
                    {pack.popular && (
                      <span className="absolute -top-2.5 end-3 rounded-full px-2 py-0.5 text-[10px] font-bold bg-indigo-600 text-white shadow-xs">
                        {t.popularBadge}
                      </span>
                    )}

                    <div>
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-bold ${isSelected ? 'text-indigo-300' : 'text-zinc-300'}`}>
                          {pack.name}
                        </span>
                      </div>

                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="text-2xl font-black text-white">${pack.price_usd}</span>
                        <span className="text-[10px] text-zinc-500">({pack.price_tnd} TND)</span>
                      </div>

                      <div className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                        <Zap className="h-3 w-3" />
                        <span>{pack.credits} crédits d'analyse</span>
                      </div>
                    </div>

                    <ul className="mt-3 space-y-1 text-[10px] text-zinc-400 border-t border-zinc-800/80 pt-2.5">
                      {pack.features.slice(0, 3).map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-1.5 truncate">
                          <Check className="h-3 w-3 text-indigo-400 shrink-0" />
                          <span className="truncate">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Payment Options & Mock Form */}
            <form onSubmit={handleCheckout} className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
              {/* Payment Methods tabs */}
              <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                <span className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                  <CreditCard className="h-4 w-4 text-indigo-400" />
                  Moyen de paiement sécurisé
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`rounded px-2 py-1 text-[11px] font-medium transition-colors ${
                      paymentMethod === 'card' ? 'bg-indigo-600 text-white' : 'bg-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    Carte bancaire
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('paypal')}
                    className={`rounded px-2 py-1 text-[11px] font-medium transition-colors ${
                      paymentMethod === 'paypal' ? 'bg-indigo-600 text-white' : 'bg-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    PayPal
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('konnect')}
                    className={`rounded px-2 py-1 text-[11px] font-medium transition-colors ${
                      paymentMethod === 'konnect' ? 'bg-indigo-600 text-white' : 'bg-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    Konnect / MENA
                  </button>
                </div>
              </div>

              {/* Form Fields */}
              {paymentMethod === 'card' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-zinc-400 mb-1">Nom sur la carte</label>
                    <input
                      type="text"
                      placeholder="Alexandre Dupont"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      required
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-hidden"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-zinc-400 mb-1">Numéro de carte</label>
                    <div className="relative">
                      <CreditCard className="absolute start-2.5 top-2 h-4 w-4 text-zinc-500" />
                      <input
                        type="text"
                        placeholder="4532 •••• •••• 8890"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        required
                        className="w-full rounded-lg border border-zinc-700 bg-zinc-950 ps-8 pe-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-hidden"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-400 mb-1">Date d'expiration</label>
                    <input
                      type="text"
                      placeholder="MM/AA"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      required
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-400 mb-1">Code CVC</label>
                    <input
                      type="password"
                      placeholder="123"
                      maxLength={4}
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      required
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-hidden"
                    />
                  </div>
                </div>
              ) : (
                <div className="py-4 text-center text-xs text-zinc-400">
                  <ShieldCheck className="h-6 w-6 text-emerald-400 mx-auto mb-1.5" />
                  <span>Vous serez redirigé vers la passerelle sécurisée {paymentMethod.toUpperCase()} pour finaliser l'achat de ${priceToPay}.</span>
                </div>
              )}

              {/* Promo code bar */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  placeholder="Code promo (ex: ATS2026)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs text-zinc-200 placeholder-zinc-600 focus:border-indigo-500 focus:outline-hidden"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1 text-xs font-semibold text-zinc-200 hover:bg-zinc-700 transition-colors"
                >
                  Appliquer
                </button>
              </div>
              {couponApplied && (
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                  <Gift className="h-3.5 w-3.5" />
                  <span>Code ATS2026 appliqué : -20% de remise + 5 crédits bonus !</span>
                </div>
              )}

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 py-3 px-4 text-xs font-bold text-white shadow-lg shadow-indigo-950/40 transition-all cursor-pointer"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>
                    {isProcessing
                      ? 'Paiement sécurisé en cours...'
                      : `Payer $${priceToPay} et débloquer ${selectedPack.credits + (couponApplied ? 5 : 0)} crédits`}
                  </span>
                  <ArrowRight className={`h-3.5 w-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {/* Trust badges */}
              <div className="flex items-center justify-center gap-4 text-[10px] text-zinc-500 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-emerald-400" />
                  Chiffrement SSL 256-bit
                </span>
                <span>•</span>
                <span>Crédits valables à vie</span>
                <span>•</span>
                <span>Garantie satisfait ou remboursé 14 jours</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
