import { useEffect, useState } from 'react';

/** Stylised CCTV-TV camera wall: live tiles, scanning lines, ticking clock. No real footage. */
export function CameraWall() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const stamp = now.toLocaleTimeString('en-GB');

  const tiles = [
    'from-[#1d3b4a] via-[#0f2530] to-[#09161d]',
    'from-[#2a3a2c] via-[#16221a] to-[#0b130e]',
    'from-[#3a2f45] via-[#1f1a28] to-[#110e16]',
    'from-[#2d3b52] via-[#172031] to-[#0b111b]',
  ];

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a1220] p-3 shadow-2xl sm:p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="font-display text-sm font-semibold tracking-wide text-white sm:text-base">CCTV-TV</p>
          <p className="text-[10px] text-[#8fb3c9] sm:text-xs">All {tiles.length} camera feeds live</p>
        </div>
        <span className="rounded-md border border-[#3DD6C4]/40 px-2 py-1 font-mono text-[10px] text-[#3DD6C4]">{stamp}</span>
      </div>
      <div className="grid h-[calc(100%-3rem)] grid-cols-2 gap-2 sm:gap-3">
        {tiles.map((bg, i) => (
          <div key={i} className={`relative overflow-hidden rounded-lg bg-gradient-to-br ${bg}`}>
            <div className="cam-noise absolute inset-0 opacity-40" />
            <div className="cam-scan absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-white/10 to-transparent" style={{ animationDelay: `${i * 0.7}s` }} />
            <span className="absolute left-2 top-2 font-mono text-[9px] text-white/70 sm:text-[10px]">CAM {String(i + 1).padStart(2, '0')}</span>
            <span className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded bg-[#3DD6C4] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#06201c]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#06201c]" /> LIVE
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const TXNS = [
  { sms: 'HDFC: Rs.450.00 debited at SWIGGY', merchant: 'Swiggy', cat: 'Food', amount: 450 },
  { sms: 'ICICI: Rs.1,299 spent on AMAZON', merchant: 'Amazon', cat: 'Shopping', amount: 1299 },
  { sms: 'SBI: Rs.220 paid to UBER via UPI', merchant: 'Uber', cat: 'Travel', amount: 220 },
];

/** SmartExpenses phone: an SMS arrives, gets parsed into a transaction, the total ticks up. */
export function ExpensePhone() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % (TXNS.length + 1)), 2200);
    return () => clearInterval(t);
  }, []);

  const shown = TXNS.slice(0, step);
  const total = shown.reduce((sum, t) => sum + t.amount, 0);
  const incoming = TXNS[step];

  return (
    <div className="relative mx-auto w-[260px] sm:w-[280px]">
      <div className="rounded-[2.4rem] border border-white/15 bg-[#111417] p-3 shadow-[0_30px_80px_-20px_rgba(197,244,103,0.25)]">
        <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/10" />
        <div className="h-[440px] overflow-hidden rounded-[1.9rem] bg-[#0b0d0f] p-4">
          <div className="flex items-center gap-2">
            <img src="/images/builds/smartexpenses-icon.png" alt="" className="h-7 w-7 rounded-lg" />
            <p className="font-display text-sm font-semibold text-white">SmartExpenses</p>
          </div>

          <div className="mt-4 rounded-2xl bg-gradient-to-br from-accent/25 to-accent/5 p-4">
            <p className="text-[11px] text-text-secondary">Spent today</p>
            <p key={total} className="pop-in font-display text-3xl font-semibold text-white">₹{total.toLocaleString('en-IN')}</p>
          </div>

          <div className="mt-4 h-14">
            {incoming && (
              <div key={`sms-${step}`} className="sms-in rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-text-muted">New SMS · parsing…</p>
                <p className="truncate text-xs text-text-secondary">{incoming.sms}</p>
              </div>
            )}
          </div>

          <p className="mt-3 text-[10px] uppercase tracking-wider text-text-muted">Transactions</p>
          <ul className="mt-2 space-y-2">
            {shown
              .slice()
              .reverse()
              .map((t) => (
                <li key={t.merchant} className="txn-in flex items-center justify-between rounded-xl bg-surface-raised px-3 py-2.5">
                  <div>
                    <p className="text-sm text-white">{t.merchant}</p>
                    <p className="text-[10px] text-text-muted">{t.cat}</p>
                  </div>
                  <p className="text-sm font-medium text-white">−₹{t.amount.toLocaleString('en-IN')}</p>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
