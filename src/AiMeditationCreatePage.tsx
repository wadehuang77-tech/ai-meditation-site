import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE } from './api';

const intentions = ['卸下緊繃', '深層入睡', '恢復能量', '整理思緒', '安定情緒', '找回方向'];

export default function AiMeditationCreatePage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string[]>([]), [note, setNote] = useState('');
  const [goal, setGoal] = useState('讓 AI 協助選擇'), [duration, setDuration] = useState(5);
  const [busy, setBusy] = useState(false), [error, setError] = useState('');
  const submit = async (event: React.FormEvent) => {
    event.preventDefault(); if (!selected.length && !note.trim()) { setError('請選擇一項意圖，或補充你此刻的狀態。'); return; }
    setBusy(true); setError('');
    try { const response = await fetch(`${API_BASE}/api/ai-meditation`, { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include', body:JSON.stringify({ feelings:selected, note, goal, durationMinutes:duration }) }); const result = await response.json(); if (!response.ok) throw new Error(result.error || '生成失敗'); navigate(`/ai-meditation/session/${result.id}`); }
    catch (cause) { setError(cause instanceof Error ? cause.message : '生成失敗，請稍後重試。'); } finally { setBusy(false); }
  };
  return <main className="meditation-create"><form className="create-shell" onSubmit={submit}>
    <header className="create-header"><a href="/ai-meditation">← 回到冥想</a><span>靜心工作室</span></header>
    <div className="intro"><p className="eyebrow">MEDITATION NOTE</p><h1>為此刻，留一段時間</h1><p>選擇一個方向，也可以寫下正在發生的事。沒有標準答案。</p></div>
    <section className="quiet-section"><div className="section-heading"><span>01</span><div><h2>冥想意圖</h2><p>哪一個方向最貼近你現在的需要？</p></div></div><div className="paper-tags">{intentions.map(item => <button type="button" key={item} className={selected.includes(item) ? 'paper-tag is-selected' : 'paper-tag'} onClick={() => setSelected(value => value.includes(item) ? value.filter(x => x !== item) : [...value, item])}>{item}</button>)}</div><details className="free-note"><summary>想多說一點嗎？</summary><textarea value={note} onChange={event => setNote(event.target.value)} maxLength={1200} placeholder="可以寫下讓你來到這裡的事情，不必完整。" /></details></section>
    <section className="quiet-section"><div className="section-heading"><span>02</span><div><h2>聲景與節奏</h2><p>選擇一個適合此刻的步調。</p></div></div><div className="setting-row"><span>時間</span><div className="line-options">{[5,10,20].map(item => <button type="button" key={item} className={duration === item ? 'line-option is-selected' : 'line-option'} onClick={() => setDuration(item)}>{item} 分鐘</button>)}</div></div><label className="setting-row"><span>引導方向</span><select value={goal} onChange={event => setGoal(event.target.value)}>{['讓 AI 協助選擇','安定情緒','放鬆身體','整理思緒','睡前放鬆'].map(item => <option key={item}>{item}</option>)}</select></label></section>
    <section className="quiet-section control-section"><div className="section-heading"><span>03</span><div><h2>開始創作</h2><p>冥想稿會依照你提供的內容撰寫。</p></div></div>{error && <p className="form-error">{error}</p>}<button className="create-button" disabled={busy}>{busy ? <><span className="breathing-ring" />正在為你整理這段時間…</> : '生成我的冥想'}</button></section>
  </form></main>;
}
