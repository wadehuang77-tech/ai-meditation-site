import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE } from './api';

const feelings = ['焦慮緊張', '心情低落', '壓力很大', '生氣煩躁', '思緒停不下來', '感到疲憊', '缺乏信心', '想放鬆', '其他'];
const goals = ['放鬆身體', '安定情緒', '整理思緒', '找回信心', '練習放下', '睡前放鬆', '讓 AI 協助選擇'];

export default function AiMeditationCreatePage() {
  const nav = useNavigate();
  const [selected, setSelected] = useState<string[]>([]); const [note, setNote] = useState('');
  const [goal, setGoal] = useState('讓 AI 協助選擇'); const [duration, setDuration] = useState(5);
  const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  const submit = async (event: React.FormEvent) => { event.preventDefault(); if (!selected.length) { setError('請至少選擇一種感受。'); return; } setBusy(true); setError(''); try { const response = await fetch(`${API_BASE}/api/ai-meditation`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify({ feelings: selected, note, goal, durationMinutes: duration }) }); const result = await response.json(); if (!response.ok) throw new Error(result.error || '生成失敗'); nav(`/ai-meditation/session/${result.id}`); } catch (cause) { setError(cause instanceof Error ? cause.message : '生成失敗，請稍後重試。'); } finally { setBusy(false); } };
  return <main className="create-page"><form className="create-form" onSubmit={submit}>
    <header className="create-top"><a href="/ai-meditation">← 冥想</a><span>靜心工作室</span></header>
    <div className="create-intro"><p className="create-kicker">AI MEDITATION</p><h1>先照顧此刻的自己</h1><p>選擇你現在想整理的狀態，我們會依你的回答準備一段冥想引導。</p></div>
    <div className="progress" aria-label="建立冥想進度"><span className="progress-active">01 感受</span><i /> <span>02 補充</span><i /> <span>03 方向</span><i /> <span>04 長度</span></div>
    <section className="create-section"><div className="section-title"><span>01</span><div><h2>你現在感覺如何？</h2><p>可複選最貼近你的項目。</p></div></div><div className="choice-list">{feelings.map(item => <button type="button" key={item} aria-pressed={selected.includes(item)} className={selected.includes(item) ? 'choice selected' : 'choice'} onClick={() => setSelected(value => value.includes(item) ? value.filter(x => x !== item) : [...value, item])}>{item}</button>)}</div></section>
    <section className="create-section"><div className="section-title"><span>02</span><div><h2>願意多說一點嗎？</h2><p>這一欄可以留白，寫下幾句就好。</p></div></div><textarea className="quiet-textarea" value={note} onChange={event => setNote(event.target.value)} maxLength={1200} rows={5} placeholder="例如：最近工作很多，晚上很難真正休息。" /></section>
    <section className="create-section"><div className="section-title"><span>03</span><div><h2>你想要什麼？</h2><p>選擇一個方向，或讓內容自然發展。</p></div></div><select className="quiet-select" value={goal} onChange={event => setGoal(event.target.value)}>{goals.map(item => <option key={item}>{item}</option>)}</select></section>
    <section className="create-section"><div className="section-title"><span>04</span><div><h2>留多少時間給自己？</h2></div></div><div className="duration-list">{[3, 5, 10].map(item => <button type="button" key={item} aria-pressed={duration === item} className={duration === item ? 'duration selected' : 'duration'} onClick={() => setDuration(item)}>{item}<small>分鐘</small></button>)}</div></section>
    <div className="create-footer">{error && <p className="create-error" role="alert">{error}</p>}<button className="submit-button" disabled={busy}>{busy ? <><span className="breathing-dot" />正在準備你的引導…</> : '開始撰寫'}</button></div>
  </form></main>;
}
