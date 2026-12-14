import React, { useState } from 'react';
import { Award, Calendar, CheckCircle2, Lock, Mail, User } from 'lucide-react';
import { SKILL_TRACKS } from '../data/tracks';
import { IssuedCertificate } from '../types/certification';

interface AdminPanelViewProps {
  onGenerateCertificate: (cert: IssuedCertificate) => void;
  onExitAdmin: () => void;
}

const ADMIN_PASSCODE = 'bta199';

export const AdminPanelView: React.FC<AdminPanelViewProps> = ({
  onGenerateCertificate,
  onExitAdmin,
}) => {
  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [authError, setAuthError] = useState('');

  const [candidateName, setCandidateName] = useState('');
  const [email, setEmail] = useState('');
  const [trackId, setTrackId] = useState(SKILL_TRACKS[0]?.id ?? '');
  const [score, setScore] = useState<number>(8);
  const [totalQuestions] = useState<number>(10);
  const [issueDate, setIssueDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [affiliation, setAffiliation] = useState('Blood Test Academy Diagnostic Program');
  const [role, setRole] = useState('Medical Lab Technician');

  const handleVerifyPasscode = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE) {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Galat Admin Passcode! Kripya sahi passcode daalein.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateName.trim()) return;

    const selectedTrack =
      SKILL_TRACKS.find((t) => t.id === trackId) ?? SKILL_TRACKS[0];
    const safeScore = Math.min(totalQuestions, Math.max(0, Number(score) || 8));
    const percentage = Math.round((safeScore / totalQuestions) * 100);

    const parsedDate = issueDate ? new Date(`${issueDate}T12:00:00`) : new Date();
    const year = parsedDate.getFullYear();
    const randomSuffix = Math.random().toString(36).substring(2, 7).toUpperCase();
    const certificateId = `BTA-${selectedTrack.code}-${year}-${randomSuffix}`;

    const gradeLabel =
      percentage >= 90
        ? 'Passed with Distinction'
        : percentage >= 75
        ? 'Passed with Merit'
        : 'Passed';

    const formattedDate = parsedDate.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const newCert: IssuedCertificate = {
      certificateId,
      candidateName: candidateName.trim(),
      email: email.trim() || 'student@bloodtestacademy.org',
      affiliation: affiliation.trim() || 'Blood Test Academy Diagnostic Program',
      role: role.trim() || 'Medical Lab Technician',
      skillTitle: selectedTrack.title,
      domainLabel: selectedTrack.domainLabel,
      trackCode: selectedTrack.code,
      score: safeScore,
      totalQuestions,
      percentage,
      gradeLabel,
      issuedAtIso: parsedDate.toISOString(),
      issuedDateFormatted: formattedDate,
    };

    // Admin se banaya gaya certificate turant paid/unlocked mark karein
    localStorage.setItem(`bta_paid_${certificateId}`, 'true');

    onGenerateCertificate(newCert);
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-[calc(100vh-4rem)] bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-lg p-6 max-w-sm w-full">
          <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center mx-auto mb-3">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-center text-slate-900">
            Admin Panel Access
          </h1>
          <form onSubmit={handleVerifyPasscode} className="mt-4 space-y-3">
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter Admin Passcode"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm"
            />
            {authError && <p className="text-xs text-red-600">{authError}</p>}
            <button
              type="submit"
              className="w-full py-2.5 bg-blue-700 text-white font-semibold rounded-lg text-sm hover:bg-blue-800 cursor-pointer"
            >
              Unlock Admin Panel
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 py-10">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-slate-900 text-white px-6 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-emerald-400" />
              <div>
                <h1 className="text-lg sm:text-xl font-bold">
                  Admin Certificate Generator
                </h1>
                <p className="text-xs text-slate-300">
                  Direct unblurred certificate banayein aur PNG / PDF download karein
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onExitAdmin}
              className="text-xs font-semibold bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg cursor-pointer"
            >
              Exit Admin
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                Student Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Student Email *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@gmail.com"
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Certificate Issue Date *
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="date"
                    required
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                Certification Course / Track *
              </label>
              <select
                value={trackId}
                onChange={(e) => setTrackId(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              >
                {SKILL_TRACKS.map((track) => (
                  <option key={track.id} value={track.id}>
                    {track.title} ({track.code})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Score (Out of 10)
                </label>
                <input
                  type="number"
                  min={6}
                  max={10}
                  value={score}
                  onChange={(e) => setScore(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Role / Designation
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Affiliation / Lab
                </label>
                <input
                  type="text"
                  value={affiliation}
                  onChange={(e) => setAffiliation(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Generate &amp; Unlock Certificate Now</span>
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};
