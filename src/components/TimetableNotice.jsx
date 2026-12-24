import React, { useState } from 'react';
import { GraduationCap, Info, Languages, MapPin, MessageCircle, MonitorPlay, Phone, School, User } from 'lucide-react';
import ClassEnquiryDialog from './enquiry/ClassEnquiryDialog';

const DETAIL_ICONS = {
  name: User,
  grade: GraduationCap,
  medium: Languages,
  type: MonitorPlay,
  school: School,
  area: MapPin,
};

/**
 * "Important Notice" under the timetable: not every class is listed, so it says
 * what to send on WhatsApp to be matched with one. The WhatsApp button opens a
 * form that writes that message. It stays for every grade filter. "Contact us"
 * goes to the contact section, the footer.
 */
export default function TimetableNotice({ notice, lang }) {
  const [formOpen, setFormOpen] = useState(false);
  if (!notice) return null;

  return (
    <aside
      aria-labelledby="timetable-notice-title"
      className="glass-surface mt-3 rounded-3xl border-white/10 p-4 sm:mt-6 sm:p-8"
    >
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-2 lg:gap-10">
        <div>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10 text-amber-300"
            >
              <Info className="h-5 w-5" />
            </span>
            <h3 id="timetable-notice-title" className="text-xl font-bold text-white">
              {notice.title}
            </h3>
          </div>
          <p style={{ textWrap: 'pretty' }} className="mt-3 text-sm leading-body text-slate-300 sm:mt-4 sm:text-base">
            {notice.intro}
          </p>
        </div>

        <ul className="grid grid-cols-2 content-center gap-x-4 gap-y-3 sm:gap-x-6 sm:gap-y-3.5">
          {notice.details.map(({ key, label, hint }) => {
            const Icon = DETAIL_ICONS[key];
            return (
              <li key={key} className="flex items-start gap-2 text-sm sm:gap-2.5">
                <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                <div className="min-w-0">
                  <div className="font-semibold text-slate-100">{label}</div>
                  {hint && (
                    <div style={{ textWrap: 'pretty' }} className="mt-0.5 text-slate-400">
                      {hint}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-4 flex flex-col gap-4 border-t border-white/10 pt-4 sm:pt-5 sm:mt-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <p style={{ textWrap: 'pretty' }} className="text-sm leading-body text-slate-300 lg:max-w-md">
          {notice.closing}
        </p>
        <div className="flex flex-col gap-2.5 min-[480px]:flex-row min-[480px]:flex-wrap lg:shrink-0">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setFormOpen(true)}
            className="btn-specular bg-gradient-whatsapp cursor-pointer inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-white"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>{notice.whatsappBtn}</span>
          </button>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/8 px-4 text-sm font-semibold text-slate-100 transition-colors hover:bg-white/15 motion-safe:active:scale-[0.96]"
          >
            <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-300" />
            <span>{notice.contactBtn}</span>
          </a>
        </div>
      </div>

      <ClassEnquiryDialog isOpen={formOpen} onClose={() => setFormOpen(false)} lang={lang} />
    </aside>
  );
}
