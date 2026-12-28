import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import {
  ArrowLeft,
  Send,
  CalendarClock,
  CheckCircle2,
  Sparkles,
  Clock,
  Wallet,
  Briefcase,
} from 'lucide-react';
import Footer from '../Footer';

const WORK_TYPES = [
  'AI / RAG System',
  'Web Application',
  'Mobile App (Android)',
  'AI Automation / API',
  'Collaboration / Consulting',
];

const BUDGET_OPTIONS = [
  'Under $250',
  '$250 – $500',
  '$500 – $1,500',
  '$1,500+',
  "Let's Discuss",
];

const TIMELINE_OPTIONS = [
  'Urgent (1–2 weeks)',
  '2–4 weeks',
  '1–2 months',
  'Flexible',
];

const MEETING_SLOTS = [
  'Morning (10 AM – 12 PM IST)',
  'Afternoon (2 PM – 5 PM IST)',
  'Evening (6 PM – 9 PM IST)',
  'Weekend Slot',
];

/**
 * Dedicated /start-project page for freelance project orders,
 * collaborations, and live meeting slot requests.
 */
const StartProject = () => {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type');
  const initialRef = searchParams.get('ref');
  const initialMeeting = searchParams.get('meeting') === 'true';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [workType, setWorkType] = useState(
    WORK_TYPES.includes(initialType) ? initialType : 'AI / RAG System'
  );
  const [budget, setBudget] = useState('$250 – $500');
  const [timeline, setTimeline] = useState('2–4 weeks');
  const [problemStatement, setProblemStatement] = useState(
    initialRef ? `Interested in a project similar to ${initialRef}.\n\n` : ''
  );
  const [wantsMeeting, setWantsMeeting] = useState(initialMeeting);
  const [meetingSlot, setMeetingSlot] = useState(MEETING_SLOTS[2]);
  const [preferredDate, setPreferredDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    const formattedMessage = [
      `Project / Inquiry Type: ${workType}`,
      initialRef ? `Reference Work: ${initialRef}` : null,
      `Budget Range: ${budget}`,
      `Timeline: ${timeline}`,
      wantsMeeting
        ? `Live Meeting Requested: Yes (${meetingSlot}${preferredDate ? `, Date: ${preferredDate}` : ''})`
        : 'Live Meeting Requested: No',
      '',
      'Problem Statement / Project Details:',
      problemStatement,
    ]
      .filter((line) => line !== null)
      .join('\n');

    try {
      await emailjs.send(
        'service_egkocln',
        'template_7yfltxj',
        {
          user_name: name,
          user_email: email,
          project_type: workType,
          message: formattedMessage,
        },
        'ehHOs4mjasVtnI70X'
      );

      setSubmittedData({
        name,
        email,
        workType,
        budget,
        timeline,
        wantsMeeting,
        meetingSlot,
        preferredDate,
      });
    } catch (err) {
      setErrorMsg('Could not send your request right now. Please try again or email subhankarchand66@gmail.com directly.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white relative overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 right-0 w-96 h-96 bg-cyan-500/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 -left-24 w-96 h-96 bg-violet-500/10 blur-[140px] rounded-full" />
      </div>

      {/* Sticky Top Header Bar */}
      <header className="sticky top-0 z-40 bg-[#0b1329]/85 backdrop-blur-md border-b border-slate-800/70">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link
            to="/works"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft size={18} />
            <span>Back to Live Works</span>
          </Link>

          <Link
            to="/"
            className="text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors"
          >
            Portfolio Home
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex-grow max-w-4xl w-full mx-auto px-6 py-12">
        {submittedData ? (
          /* Instant Auto-Notification Confirmation State */
          <div className="bg-slate-900/85 border border-emerald-500/35 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6 text-center">
            <div className="inline-flex p-4 rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              <CheckCircle2 size={36} />
            </div>

            <div className="space-y-2">
              <span className="inline-block text-xs font-mono uppercase tracking-wider text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full">
                Auto-Notification Sent
              </span>
              <h1 className="text-3xl font-bold text-white">
                Thank you, {submittedData.name}!
              </h1>
              <p className="text-slate-300 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
                Your project request has been received. Subhankar has been notified via email and will contact you shortly at{' '}
                <span className="text-cyan-300 font-medium">{submittedData.email}</span>.
              </p>
            </div>

            <div className="bg-[#0b1329] border border-slate-800 rounded-2xl p-5 text-left max-w-lg mx-auto space-y-2 text-sm">
              <p><span className="text-slate-400">Work Type:</span> <span className="text-white font-semibold">{submittedData.workType}</span></p>
              <p><span className="text-slate-400">Budget:</span> <span className="text-white font-semibold">{submittedData.budget}</span></p>
              <p><span className="text-slate-400">Timeline:</span> <span className="text-white font-semibold">{submittedData.timeline}</span></p>
              {submittedData.wantsMeeting && (
                <p>
                  <span className="text-slate-400">Requested Meeting Slot:</span>{' '}
                  <span className="text-violet-300 font-semibold">
                    {submittedData.meetingSlot}
                    {submittedData.preferredDate ? ` (${submittedData.preferredDate})` : ''}
                  </span>
                </p>
              )}
            </div>

            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => setSubmittedData(null)}
                className="px-6 py-3 rounded-full text-sm font-semibold border border-slate-700 text-slate-200 hover:border-cyan-400 hover:text-cyan-300 transition-colors"
              >
                Submit Another Request
              </button>
              <Link
                to="/works"
                className="px-6 py-3 rounded-full text-sm font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:opacity-95 transition-opacity"
              >
                Return to Live Works
              </Link>
            </div>
          </div>
        ) : (
          /* Structured Project Order & Meeting Request Form */
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-500/25">
                <Sparkles size={14} />
                Freelance & Collaboration Request
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Start a Project or{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                  Book a Call
                </span>
              </h1>
              <p className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
                Share your problem statement, timeline, and budget below. You will receive an immediate confirmation and I will follow up shortly.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-7"
            >
              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-200 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="w-full bg-[#0b1329] border border-slate-700 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-200 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full bg-[#0b1329] border border-slate-700 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>
              </div>

              {/* Type of Work Needed */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-200 mb-3">
                  <Briefcase size={16} className="text-cyan-400" />
                  Type of Work Needed
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {WORK_TYPES.map((type) => {
                    const active = workType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setWorkType(type)}
                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                          active
                            ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-sm shadow-cyan-500/20'
                            : 'bg-[#0b1329] border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Budget & Timeline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-200 mb-2">
                    <Wallet size={16} className="text-emerald-400" />
                    Estimated Budget
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-[#0b1329] border border-slate-700 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-cyan-400 transition-all"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-200 mb-2">
                    <Clock size={16} className="text-violet-400" />
                    Time You Have (Timeline)
                  </label>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full bg-[#0b1329] border border-slate-700 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-cyan-400 transition-all"
                  >
                    {TIMELINE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Problem Statement */}
              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-2">
                  Problem Statement & Project Requirements
                </label>
                <textarea
                  required
                  rows={5}
                  value={problemStatement}
                  onChange={(e) => setProblemStatement(e.target.value)}
                  placeholder="Describe the problem you want solved, key features, or collaboration idea..."
                  className="w-full bg-[#0b1329] border border-slate-700 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-y"
                />
              </div>

              {/* Optional Live Meeting Request */}
              <div className="bg-[#0b1329]/90 border border-violet-500/25 rounded-2xl p-5 space-y-4">
                <label className="flex items-center justify-between gap-4 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-violet-500/15 text-violet-300 border border-violet-500/30">
                      <CalendarClock size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">
                        Request a Live Discovery Meeting
                      </p>
                      <p className="text-xs text-slate-400">
                        Pick a preferred time slot to discuss your project live.
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={wantsMeeting}
                    onChange={(e) => setWantsMeeting(e.target.checked)}
                    className="h-5 w-5 accent-violet-500 rounded cursor-pointer"
                  />
                </label>

                {wantsMeeting && (
                  <div className="pt-3 border-t border-slate-800 space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {MEETING_SLOTS.map((slot) => {
                        const selected = meetingSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setMeetingSlot(slot)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-mono border transition-all ${
                              selected
                                ? 'bg-violet-500/20 border-violet-400 text-violet-200'
                                : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1.5">
                        Preferred Date (Optional)
                      </label>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-violet-400"
                      />
                    </div>
                  </div>
                )}
              </div>

              {errorMsg && (
                <p className="text-sm text-rose-400 bg-rose-500/10 border border-rose-500/25 rounded-xl px-4 py-3">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl font-bold text-base text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:opacity-95 shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Send size={18} />
                {isSubmitting ? 'Sending Request...' : 'Submit Project Request'}
              </button>
            </form>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default StartProject;
