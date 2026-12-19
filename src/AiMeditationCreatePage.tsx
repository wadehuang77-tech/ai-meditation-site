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
  const submit = async (event: React.FormEvent) => { event.preventDefault(); if (!selected.length) { setError('請至少選擇一種感受。'); return; } setBusy(true); setError(''); try { const response = await fetch(`${API_BASE}/api/ai-meditation`, { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include', body:JSON.stringify({ feelings:selected, note, goal, durationMinutes:duration }) }); const result = await response.json(); if (!response.ok) throw new Error(result.error || '生成失敗'); nav(`/ai-meditation/session/${result.id}`); } catch (cause) { setError(cause instanceof Error ? cause.message : '生成失敗，請稍後重試。'); } finally { setBusy(false); } };
  return <main className="pro-create"><form className="pro-form" onSubmit={submit}>
    <header className="pro-nav"><a href="/ai-meditation" className="brand-mark"><span className="brand-symbol">◒</span><span>晶域心語 <em>/</em> 靜心工作室</span></a><span className="nav-note">文字冥想創作</span></header>
    <div className="pro-hero"><div><p className="overline">A QUIET MOMENT FOR YOU</p><h1>從現在的感受開始。</h1><p className="hero-copy">告訴我們你此刻想整理的狀態，留下幾句話，或只是選一個最接近的方向。</p></div><div className="hero-index">01<span>/</span>04</div></div>
    <div className="stepbar"><div className="step is-current"><b>01</b><span>感受</span></div><div className="step-line"/><div className="step"><b>02</b><span>補充</span></div><div className="step-line"/><div className="step"><b>03</b><span>方向</span></div><div className="step-line"/><div className="step"><b>04</b><span>長度</span></div></div>
    <section className="pro-section"><div className="section-meta"><span>01</span><div><h2>你現在感覺如何？</h2><p>選擇所有貼近你的狀態。</p></div></div><div className="pro-choices">{feelings.map(item => <button type="button" key={item} aria-pressed={selected.includes(item)} className={selected.includes(item) ? 'pro-choice is-selected' : 'pro-choice'} onClick={() => setSelected(value => value.includes(item) ? value.filter(x => x !== item) : [...value, item])}><span className="choice-dot" />{item}<span className="choice-check">✓</span></button>)}</div></section>
    <section className="pro-section pro-section-note"><div className="section-meta"><span>02</span><div><h2>願意多說一點嗎？</h2><p>選填。幾句真實的描述，會讓引導更貼近你。</p></div><span className="optional">選填</span></div><textarea className="pro-textarea" value={note} onChange={event => setNote(event.target.value)} maxLength={1200} rows={4} placeholder="例如：最近工作很多，晚上很難真正休息。" /></section>
    <section className="pro-section"><div className="section-meta"><span>03</span><div><h2>這段時間想靠近什麼？</h2><p>選擇一個方向，讓冥想有清楚的重心。</p></div></div><div className="pro-select-wrap"><select className="pro-select" value={goal} onChange={event => setGoal(event.target.value)}>{goals.map(item => <option key={item}>{item}</option>)}</select><span>⌄</span></div></section>
    <section className="pro-section pro-duration"><div className="section-meta"><span>04</span><div><h2>留多少時間給自己？</h2><p>不需要多，從你現在能給的時間開始。</p></div></div><div className="duration-grid">{[3,5,10].map(item => <button type="button" key={item} className={duration === item ? 'duration-card is-selected' : 'duration-card'} onClick={() => setDuration(item)}><strong>{item}</strong><span>分鐘</span></button>)}</div></section>
    <footer className="pro-footer">{error && <p className="pro-error" role="alert">{error}</p>}<div className="footer-inner"><p>你可以隨時停止或重新開始。</p><button className="pro-submit" disabled={busy}>{busy ? <><span className="pulse-ring"/>正在整理你的引導</> : <>開始撰寫 <span>→</span></>}</button></div></footer>
  </form></main>;
}
