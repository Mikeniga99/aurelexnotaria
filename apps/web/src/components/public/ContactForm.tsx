'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations, useLocale } from 'next-intl';
import { ContactMessageCreateSchema, type ContactMessageCreateInput } from '@notaria/contracts';
import { Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export function ContactForm() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const isEn = locale === 'en';
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactMessageCreateInput>({
    resolver: zodResolver(ContactMessageCreateSchema),
  });

  const onSubmit = async (data: ContactMessageCreateInput) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/v1/contacts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error?.message ||
            (isEn ? 'Error sending your message.' : 'Erreur lors de l’envoi de votre message.')
        );
      }

      setIsSubmitted(true);
      reset();
    } catch (err: any) {
      setErrorMessage(
        err.message ||
          (isEn ? 'Unable to send your message.' : 'Impossible d’envoyer votre message.')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="font-serif text-3xl font-bold text-slate-900">{t('successTitle')}</h3>
        <p className="text-base text-slate-600 max-w-lg mx-auto">{t('successMessage')}</p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="btn-liquid-primary inline-flex"
        >
          {isEn ? 'Send another message' : 'Envoyer un autre message'}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-slate-200 shadow-xl space-y-6"
    >
      {errorMessage && (
        <div className="p-4 rounded-xl bg-red-50 border-2 border-red-200 text-red-800 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
          <span className="font-medium">{errorMessage}</span>
        </div>
      )}

      <div>
        <label htmlFor="contact-fullName" className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
          {t('fullName')} *
        </label>
        <input
          id="contact-fullName"
          type="text"
          autoComplete="name"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? 'contact-fullName-err' : undefined}
          placeholder="Fleury ACHILLE"
          {...register('fullName')}
          className={`w-full px-4 py-3.5 rounded-xl border-2 bg-white text-slate-950 placeholder-slate-400 text-sm font-medium transition-all outline-none focus:ring-4 focus:ring-blue-100 ${
            errors.fullName ? 'border-red-500' : 'border-slate-300 focus:border-blue-700'
          }`}
        />
        {errors.fullName && <p id="contact-fullName-err" role="alert" className="text-xs text-red-600 font-semibold mt-1">{errors.fullName.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">Email *</label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-err' : undefined}
            placeholder="fleury.achille@exemple.fr"
            {...register('email')}
            className={`w-full px-4 py-3.5 rounded-xl border-2 bg-white text-slate-950 placeholder-slate-400 text-sm font-medium transition-all outline-none focus:ring-4 focus:ring-blue-100 ${
              errors.email ? 'border-red-500' : 'border-slate-300 focus:border-blue-700'
            }`}
          />
          {errors.email && <p id="contact-email-err" role="alert" className="text-xs text-red-600 font-semibold mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
            {isEn ? 'Phone (optional)' : 'Téléphone (facultatif)'}
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="01 42 68 00 00"
            {...register('phone')}
            className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-300 bg-white text-slate-950 placeholder-slate-400 text-sm font-medium transition-all outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-700"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">{t('subject')} *</label>
        <input
          id="contact-subject"
          type="text"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'contact-subject-err' : undefined}
          placeholder={
            isEn
              ? 'e.g., Inquiry — Estate settlement'
              : 'Ex : Demande de renseignements - Succession'
          }
          {...register('subject')}
          className={`w-full px-4 py-3.5 rounded-xl border-2 bg-white text-slate-950 placeholder-slate-400 text-sm font-medium transition-all outline-none focus:ring-4 focus:ring-blue-100 ${
            errors.subject ? 'border-red-500' : 'border-slate-300 focus:border-blue-700'
          }`}
        />
        {errors.subject && <p id="contact-subject-err" role="alert" className="text-xs text-red-600 font-semibold mt-1">{errors.subject.message}</p>}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">{t('message')} *</label>
        <textarea
          id="contact-message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-err' : undefined}
          placeholder={
            isEn
              ? 'Your message to our notaries...'
              : "Votre message à l'attention de nos notaires..."
          }
          {...register('message')}
          className={`w-full px-4 py-3.5 rounded-xl border-2 bg-white text-slate-950 placeholder-slate-400 text-sm font-medium transition-all outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-700 resize-none ${
            errors.message ? 'border-red-500' : 'border-slate-300'
          }`}
        />
        {errors.message && <p id="contact-message-err" role="alert" className="text-xs text-red-600 font-semibold mt-1">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold uppercase tracking-wider py-4 rounded-xl shadow-lg shadow-blue-700/25 transition-all disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin text-white" />
            <span>{isEn ? 'Sending...' : 'Envoi en cours...'}</span>
          </>
        ) : (
          <>
            <Mail className="w-5 h-5 text-white" />
            <span>{t('send')}</span>
          </>
        )}
      </button>
    </form>
  );
}
