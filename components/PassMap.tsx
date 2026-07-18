import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Circle, LayoutGrid, ListChecks, Map as MapIcon, Search, Wrench, X, RotateCcw } from 'lucide-react';
import { NWXC_ROOMS, NWXC_STEPS, PassMapStep } from '../data/nwxcPassMap';

type ViewMode = 'flow' | 'map' | 'setup';

const LS_DONE = 'xynaps_passmap_nwxc_done';
const LS_SETUP = 'xynaps_passmap_nwxc_setup';

const loadSet = (key: string): Set<string> => {
  try {
    const raw = localStorage.getItem(key);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
};
const saveSet = (key: string, set: Set<string>) => {
  try {
    localStorage.setItem(key, JSON.stringify([...set]));
  } catch {
    /* ignore quota errors */
  }
};

const roomById = Object.fromEntries(NWXC_ROOMS.map((r) => [r.id, r]));

const Badge: React.FC<{ label: string; color: string }> = ({ label, color }) => (
  <span
    className="text-[10px] font-bold px-2 py-0.5 rounded-md whitespace-nowrap"
    style={{ background: `${color}22`, color, border: `1px solid ${color}55` }}
  >
    {label}
  </span>
);

const StepBadges: React.FC<{ st: PassMapStep }> = ({ st }) => (
  <div className="flex gap-1 flex-wrap justify-end">
    {st.auto && <Badge label="자동" color="#0A84FF" />}
    {st.guide && <Badge label="유도" color="#FF9F0A" />}
    {st.xkit && <Badge label="XKIT" color="#BF5AF2" />}
    {st.exit && <Badge label="탈출" color="#FF453A" />}
  </div>
);

interface PassMapProps {
  currentUser?: { name: string } | null;
}

const PassMap: React.FC<PassMapProps> = () => {
  const [view, setView] = useState<ViewMode>('flow');
  const [done, setDone] = useState<Set<string>>(() => loadSet(LS_DONE));
  const [setup, setSetup] = useState<Set<string>>(() => loadSet(LS_SETUP));
  const [query, setQuery] = useState('');
  const [onlyIncomplete, setOnlyIncomplete] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => saveSet(LS_DONE, done), [done]);
  useEffect(() => saveSet(LS_SETUP, setup), [setup]);

  const doneCount = done.size;
  const total = NWXC_STEPS.length;
  const pct = Math.round((doneCount / total) * 100);
  const currentStep = useMemo(() => NWXC_STEPS.find((s) => !done.has(String(s.s))), [done]);

  const toggleDone = (s: number) => {
    setDone((prev) => {
      const next = new Set(prev);
      const key = String(s);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const toggleSetup = (id: string) => {
    setSetup((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const resetProgress = () => {
    if (confirm('진행 상태(완료 체크)를 모두 초기화할까요?')) {
      setDone(new Set());
    }
  };

  const matchesQuery = (st: PassMapStep) => {
    if (onlyIncomplete && done.has(String(st.s))) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const hay = [st.clue, st.input, st.ans, st.out, st.guide, st.dev, st.raw, roomById[st.r].n]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  };

  const selectedStep = selected != null ? NWXC_STEPS.find((s) => s.s === selected) ?? null : null;
  const selectedIdx = selectedStep ? NWXC_STEPS.findIndex((s) => s.s === selectedStep.s) : -1;

  return (
    <div className="space-y-4 md:space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-2 md:mb-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <h2 className="text-[24px] md:text-[34px] font-bold text-zinc-900 dark:text-white tracking-tight leading-tight">PassMap</h2>
            <span className="text-[11px] font-bold px-2 py-1 rounded-md bg-purple-500/15 text-purple-500 border border-purple-500/30 tracking-wider">NWXC</span>
          </div>
          <p className="text-zinc-500 text-[14px] md:text-[16px] font-medium">침묵의 목격자 · GM 진행 · 현장 대조 콘솔</p>
        </div>

        <div className="flex items-center gap-3 bg-white dark:bg-white/5 rounded-2xl px-4 py-3 shadow-sm border border-black/5 dark:border-white/10 w-full md:w-auto">
          <div className="relative w-11 h-11 shrink-0">
            <svg viewBox="0 0 36 36" className="w-11 h-11 -rotate-90">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="currentColor" strokeWidth="3" className="text-black/5 dark:text-white/10" />
              <circle
                cx="18" cy="18" r="15.5" fill="none" stroke="#30D158" strokeWidth="3" strokeLinecap="round"
                strokeDasharray={`${pct * 0.974} 200`}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-zinc-900 dark:text-white">{pct}%</span>
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-bold text-zinc-900 dark:text-white">
              {doneCount} / {total} 완료
            </p>
            <p className="text-[11.5px] text-zinc-500 truncate">
              {currentStep ? `${roomById[currentStep.r].n} · ${currentStep.s}단계 진행 중` : '🎉 클리어'}
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex gap-1 p-1 rounded-xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/10">
          {([
            { id: 'flow', label: '스텝 플로우', icon: ListChecks },
            { id: 'map', label: '현장 맵', icon: LayoutGrid },
            { id: 'setup', label: '세팅 정리', icon: Wrench },
          ] as { id: ViewMode; label: string; icon: any }[]).map((t) => (
            <button
              key={t.id}
              onClick={() => setView(t.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-semibold transition-colors ${
                view === t.id ? 'bg-primary text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <t.icon size={14} />
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative flex-1 min-w-[160px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="단서 · 정답 · 소품 검색…"
            className="w-full pl-9 pr-3 py-2 text-[13px] rounded-xl bg-black/5 dark:bg-white/5 border-none outline-none placeholder:text-zinc-400"
          />
        </div>

        <label className="flex items-center gap-2 text-[12.5px] font-medium text-zinc-500 px-3 py-2 rounded-xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 cursor-pointer select-none whitespace-nowrap">
          <input type="checkbox" checked={onlyIncomplete} onChange={(e) => setOnlyIncomplete(e.target.checked)} className="accent-primary w-3.5 h-3.5" />
          미완료만
        </label>

        <button
          onClick={resetProgress}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[12.5px] font-semibold text-zinc-500 bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 hover:text-destructive transition-colors whitespace-nowrap"
        >
          <RotateCcw size={13} />
          진행 초기화
        </button>
      </div>

      {/* Legend */}
      <div className="flex gap-4 flex-wrap text-[11px] text-zinc-400 px-0.5">
        <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-sm bg-[#0A84FF] inline-block" />( ) 자동장치</span>
        <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-sm bg-[#FF9F0A] inline-block" />[ ] 행동유도</span>
        <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-sm bg-[#BF5AF2] inline-block" />✔ XKIT 인증</span>
        <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-sm bg-[#FF453A] inline-block" />탈출</span>
      </div>

      {/* Body */}
      {view === 'flow' && (
        <FlowView done={done} query={matchesQuery} currentStep={currentStep} onToggle={toggleDone} onOpen={setSelected} />
      )}
      {view === 'map' && (
        <MapView done={done} query={matchesQuery} currentStep={currentStep} onOpen={setSelected} />
      )}
      {view === 'setup' && <SetupView setup={setup} onToggle={toggleSetup} />}

      {/* Detail Drawer */}
      {selectedStep && (
        <>
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" onClick={() => setSelected(null)} />
          <aside className="fixed right-0 top-0 bottom-0 w-full sm:w-[420px] bg-white dark:bg-[#1c1c1e] z-50 shadow-2xl flex flex-col animate-scale-up">
            <div
              className="p-5 border-b border-black/5 dark:border-white/10 relative"
              style={{ background: `linear-gradient(180deg, ${roomById[selectedStep.r].a}22, transparent)` }}
            >
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider" style={{ color: roomById[selectedStep.r].a }}>
                <span className="w-[18px] h-[18px] rounded-md flex items-center justify-center text-[10px] text-black/70" style={{ background: roomById[selectedStep.r].a }}>
                  {NWXC_ROOMS.indexOf(roomById[selectedStep.r]) + 1}
                </span>
                {roomById[selectedStep.r].n} · {roomById[selectedStep.r].en}
              </div>
              <h2 className="text-[22px] font-bold mt-2 flex items-baseline gap-2.5 text-zinc-900 dark:text-white">
                <span style={{ color: roomById[selectedStep.r].a }} className="text-[15px] font-bold">STEP {selectedStep.s}</span>
                {selectedStep.clue}
              </h2>
              <div className="flex gap-1.5 flex-wrap mt-3">
                <StepBadges st={selectedStep} />
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-lg border border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/5 flex items-center justify-center text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-5 overflow-y-auto flex-1 space-y-4">
              {selectedStep.input && (
                <Field k="IN PUT · 투입 소품" v={selectedStep.input} />
              )}
              <Field k="정답 / 입력" v={selectedStep.ans || (selectedStep.auto ? '자동장치 발동' : '—')} big />
              {selectedStep.guide && (
                <div>
                  <FieldKey k="[ ] 행동유도" />
                  <div className="text-[13px] font-semibold mt-1.5 rounded-xl px-3 py-2.5 bg-[#FF9F0A]/10 border border-[#FF9F0A]/25 text-[#c97a00] dark:text-[#ffce7a]">
                    {selectedStep.guide}
                  </div>
                </div>
              )}
              {selectedStep.dev && (
                <Field k="( ) 자동장치 / 디바이스" v={selectedStep.dev} color="#0A84FF" />
              )}
              {selectedStep.out && <Field k="OUT PUT · 획득 / 개방" v={selectedStep.out} color="#30D158" />}
              <div>
                <FieldKey k="원문 (Flow × PassMap)" />
                <div className="text-[11.5px] text-zinc-400 bg-black/5 dark:bg-white/5 rounded-xl px-3 py-2.5 mt-1.5 leading-relaxed">
                  {selectedStep.raw}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-black/5 dark:border-white/10 flex gap-2.5">
              <button
                disabled={selectedIdx <= 0}
                onClick={() => setSelected(NWXC_STEPS[selectedIdx - 1].s)}
                className="w-12 rounded-xl border border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/5 text-zinc-500 disabled:opacity-30 flex items-center justify-center"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => toggleDone(selectedStep.s)}
                className={`flex-1 rounded-xl font-bold text-[14px] py-3 transition-colors ${
                  done.has(String(selectedStep.s))
                    ? 'bg-black/5 dark:bg-white/10 text-zinc-700 dark:text-zinc-200'
                    : 'bg-secondary text-white'
                }`}
              >
                {done.has(String(selectedStep.s)) ? '완료 취소' : '완료로 표시'}
              </button>
              <button
                disabled={selectedIdx >= NWXC_STEPS.length - 1}
                onClick={() => setSelected(NWXC_STEPS[selectedIdx + 1].s)}
                className="w-12 rounded-xl border border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/5 text-zinc-500 disabled:opacity-30 flex items-center justify-center"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </aside>
        </>
      )}
    </div>
  );
};

const FieldKey: React.FC<{ k: string }> = ({ k }) => (
  <div className="text-[10.5px] font-bold text-zinc-400 uppercase tracking-wider">{k}</div>
);

const Field: React.FC<{ k: string; v: string; big?: boolean; color?: string }> = ({ k, v, big, color }) => (
  <div>
    <FieldKey k={k} />
    <div
      className={`mt-1.5 ${big ? 'text-[17px] font-extrabold' : 'text-[14px] font-semibold'}`}
      style={{ color: color || undefined }}
    >
      {v}
    </div>
  </div>
);

const FlowView: React.FC<{
  done: Set<string>;
  query: (st: PassMapStep) => boolean;
  currentStep?: PassMapStep;
  onToggle: (s: number) => void;
  onOpen: (s: number) => void;
}> = ({ done, query, currentStep, onToggle, onOpen }) => {
  const groups = NWXC_ROOMS.map((room) => ({
    room,
    steps: NWXC_STEPS.filter((s) => s.r === room.id && query(s)),
    all: NWXC_STEPS.filter((s) => s.r === room.id),
  })).filter((g) => g.steps.length > 0);

  if (groups.length === 0) return <Empty />;

  return (
    <div className="space-y-6">
      {groups.map(({ room, steps, all }) => {
        const doneN = all.filter((s) => done.has(String(s.s))).length;
        return (
          <section key={room.id}>
            <div className="flex items-center gap-2.5 mb-3">
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border"
                style={{ background: `${room.a}22`, borderColor: `${room.a}55` }}
              >
                <span className="w-[22px] h-[22px] rounded-md flex items-center justify-center text-[12px] font-extrabold text-black/70" style={{ background: room.a }}>
                  {NWXC_ROOMS.indexOf(room) + 1}
                </span>
                <span className="font-extrabold text-[14px] text-zinc-900 dark:text-white">{room.n}</span>
                <span className="text-[10.5px] font-semibold text-zinc-400 uppercase tracking-wide">{room.en}</span>
              </div>
              <span className="text-[11.5px] text-zinc-400">{doneN}/{all.length}</span>
            </div>

            <div className="flex flex-col gap-2">
              {steps.map((st) => {
                const isDone = done.has(String(st.s));
                const isCurrent = currentStep?.s === st.s;
                return (
                  <div
                    key={st.s}
                    onClick={() => onOpen(st.s)}
                    className={`grid grid-cols-[auto_auto_1fr_auto] gap-3 items-center px-3.5 py-3 rounded-2xl bg-white dark:bg-white/5 border cursor-pointer transition-all hover:translate-x-0.5 ${
                      isDone ? 'opacity-60' : ''
                    }`}
                    style={{
                      borderColor: isCurrent ? `${room.a}aa` : 'var(--glass-border)',
                      boxShadow: isCurrent ? `0 0 0 1px ${room.a}55` : undefined,
                      borderLeftWidth: 3,
                      borderLeftColor: room.a,
                    }}
                  >
                    <button
                      onClick={(e) => { e.stopPropagation(); onToggle(st.s); }}
                      className={`w-6 h-6 rounded-lg border-[1.6px] flex items-center justify-center shrink-0 transition-colors ${
                        isDone ? 'bg-secondary border-secondary' : 'border-black/15 dark:border-white/25'
                      }`}
                    >
                      {isDone && <CheckCircle2 size={15} className="text-white" strokeWidth={2.5} />}
                    </button>
                    <div className="w-7 text-center font-extrabold text-[15px]" style={{ color: room.a }}>{st.s}</div>
                    <div className="min-w-0">
                      <div className={`font-bold text-[14.5px] text-zinc-900 dark:text-white ${isDone ? 'line-through decoration-zinc-400' : ''}`}>
                        {st.clue}
                      </div>
                      <div className="flex items-center gap-1.5 mt-1 text-[12px] text-zinc-500 flex-wrap">
                        <span>{st.input || '—'}</span>
                        <span className="text-zinc-300 dark:text-zinc-600 text-[10px]">▸</span>
                        <span className="font-bold text-zinc-700 dark:text-zinc-200">{st.ans || (st.auto ? '자동장치' : '—')}</span>
                        <span className="text-zinc-300 dark:text-zinc-600 text-[10px]">▸</span>
                        <span className="text-secondary font-semibold">{st.out || '—'}</span>
                      </div>
                    </div>
                    <div className="max-w-[130px]"><StepBadges st={st} /></div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};

const MapView: React.FC<{
  done: Set<string>;
  query: (st: PassMapStep) => boolean;
  currentStep?: PassMapStep;
  onOpen: (s: number) => void;
}> = ({ done, query, currentStep, onOpen }) => {
  const visible = NWXC_ROOMS.map((room) => ({
    room,
    steps: NWXC_STEPS.filter((s) => s.r === room.id),
    shown: NWXC_STEPS.filter((s) => s.r === room.id && query(s)),
  })).filter((g) => g.shown.length > 0);

  if (visible.length === 0) return <Empty />;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {visible.map(({ room, steps, shown }, i) => {
        const doneN = steps.filter((s) => done.has(String(s.s))).length;
        return (
          <div
            key={room.id}
            className="rounded-2xl border overflow-hidden"
            style={{ borderColor: `${room.a}44`, background: `linear-gradient(180deg, ${room.a}14, transparent 60%)` }}
          >
            <div className="flex items-center gap-2.5 px-3.5 py-3 border-b" style={{ borderColor: `${room.a}33` }}>
              <span className="w-6 h-6 rounded-md flex items-center justify-center text-[13px] font-extrabold text-black/70 shrink-0" style={{ background: room.a }}>
                {i + 1}
              </span>
              <div className="min-w-0">
                <div className="font-extrabold text-[14.5px] text-zinc-900 dark:text-white">{room.n}</div>
                <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wide">{room.en}</div>
              </div>
              <span className="ml-auto text-[11px] font-bold text-zinc-400">{doneN}/{steps.length}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 p-3">
              {shown.map((st) => {
                const isDone = done.has(String(st.s));
                const isCurrent = currentStep?.s === st.s;
                return (
                  <button
                    key={st.s}
                    onClick={() => onOpen(st.s)}
                    className={`relative text-left rounded-xl border px-2.5 py-2.5 min-h-[64px] flex flex-col gap-1 transition-transform hover:-translate-y-0.5 ${
                      isDone ? '' : 'bg-white dark:bg-white/5'
                    }`}
                    style={{
                      borderColor: isCurrent ? room.a : 'var(--glass-border)',
                      background: isDone ? `${room.a}22` : undefined,
                      boxShadow: isCurrent ? `0 0 0 2px ${room.a}55` : undefined,
                    }}
                  >
                    {isDone && <CheckCircle2 size={13} style={{ color: room.a }} className="absolute top-2 right-2" />}
                    <div className="flex items-center justify-between text-[11px] font-extrabold" style={{ color: room.a }}>
                      <span>{st.s}</span>
                      <span className="flex gap-0.5">
                        {st.auto && <i className="w-1.5 h-1.5 rounded-sm bg-[#0A84FF] block" />}
                        {st.guide && <i className="w-1.5 h-1.5 rounded-sm bg-[#FF9F0A] block" />}
                        {st.xkit && <i className="w-1.5 h-1.5 rounded-sm bg-[#BF5AF2] block" />}
                        {st.exit && <i className="w-1.5 h-1.5 rounded-sm bg-[#FF453A] block" />}
                      </span>
                    </div>
                    <div className={`font-bold text-[12.5px] leading-tight text-zinc-900 dark:text-white ${isDone ? 'line-through opacity-70 decoration-zinc-400' : ''}`}>
                      {st.clue}
                    </div>
                    <div className="text-[11px] text-zinc-500 font-semibold truncate">{st.ans || st.out || '자동장치'}</div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const SetupView: React.FC<{ setup: Set<string>; onToggle: (id: string) => void }> = ({ setup, onToggle }) => {
  return (
    <div className="space-y-4">
      <p className="text-[12.5px] text-zinc-500 leading-relaxed">
        방별 <b className="text-zinc-700 dark:text-zinc-200">소품(PROP)</b> · <b className="text-primary">자동장치(DEV)</b> 리셋 체크리스트예요.
        게임 종료 후 원위치 · 초기화 확인용이며, 진행 추적과 별개로 저장됩니다.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
        {NWXC_ROOMS.map((room, i) => {
          const steps = NWXC_STEPS.filter((s) => s.r === room.id);
          const items: { id: string; label: string; sub: string; kind: 'prop' | 'dev' }[] = [];
          steps.forEach((st) => {
            if (st.input) items.push({ id: `p${st.s}`, label: st.input, sub: `#${st.s} ${st.clue}`, kind: 'prop' });
            if (st.auto || st.dev) items.push({ id: `d${st.s}`, label: st.dev || `${st.clue} 자동장치`, sub: `#${st.s} ${st.clue}`, kind: 'dev' });
          });
          const checked = items.filter((it) => setup.has(it.id)).length;
          return (
            <div key={room.id} className="rounded-2xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 overflow-hidden">
              <h3 className="flex items-center gap-2 px-3.5 py-3 border-b border-black/5 dark:border-white/10 font-extrabold text-[14px]" style={{ background: `${room.a}18` }}>
                <span className="w-5 h-5 rounded-md flex items-center justify-center text-[11px] font-extrabold text-black/70" style={{ background: room.a }}>{i + 1}</span>
                <span className="text-zinc-900 dark:text-white">{room.n}</span>
                <span className="ml-auto text-[11px] text-zinc-400 font-bold">{checked}/{items.length}</span>
              </h3>
              <ul className="p-1.5">
                {items.map((it) => {
                  const isChecked = setup.has(it.id);
                  return (
                    <li
                      key={it.id}
                      onClick={() => onToggle(it.id)}
                      className="flex items-start gap-2.5 px-2.5 py-2 rounded-xl cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                    >
                      {isChecked ? (
                        <CheckCircle2 size={16} style={{ color: room.a }} className="mt-0.5 shrink-0" />
                      ) : (
                        <Circle size={16} className="mt-0.5 shrink-0 text-zinc-300 dark:text-zinc-600" />
                      )}
                      <div className={`text-[12.5px] leading-tight ${isChecked ? 'line-through text-zinc-400' : 'text-zinc-800 dark:text-zinc-100'}`}>
                        {it.label}
                        <div className="text-[10.5px] text-zinc-400 mt-0.5">{it.sub}</div>
                      </div>
                      <span
                        className={`ml-auto text-[9.5px] font-extrabold uppercase tracking-wide px-1.5 py-0.5 rounded-md shrink-0 ${
                          it.kind === 'dev' ? 'bg-primary/15 text-primary' : 'bg-black/5 dark:bg-white/10 text-zinc-400'
                        }`}
                      >
                        {it.kind}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Empty: React.FC = () => (
  <div className="text-center py-16 text-zinc-400 text-[13px]">검색 결과가 없어요.</div>
);

export default PassMap;
