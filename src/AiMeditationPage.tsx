import { Link } from 'react-router-dom';

export default function AiMeditationPage() {
  return <main className="sanctuary-page">
    <header className="sanctuary-nav"><Link to="/ai-meditation" className="sanctuary-brand">晶域心語</Link><nav><Link to="/ai-meditation/create">開始冥想</Link><Link to="/ai-meditation/create">冥想 library</Link><span>關於我們</span></nav><Link className="sanctuary-nav-cta" to="/ai-meditation/create">開始聆聽 →</Link></header>
    <section className="sanctuary-landing"><div className="sanctuary-copy"><p className="sanctuary-kicker">給自己一個安靜的回來</p><h1>為心裡的<br className="desktop-only" /> 留白，留一段聲音。</h1><p>以冥想引導與共鳴聲景，陪你在需要慢下來的時候，回到自己身邊。</p><Link className="sanctuary-cta" to="/ai-meditation/create">進入靜心空間 →</Link></div><div className="sanctuary-orbit" aria-label="圖片位置：4:3、黃昏光線、中央裁切"><span>圖片位置 · 4:3 · 黃昏光線</span><i/><i/><i/></div></section>
    <section className="sanctuary-library-intro"><p className="sanctuary-kicker">冥想收藏</p><h2>選一個房間，安靜地進入。</h2><p>為一天不同的時刻，準備一段短練習。</p><div className="sanctuary-session-grid">{[['未播放','柔軟地落地','給過度疲憊的心','▶ 12:40 / 20:00'],['播放中','穿過喧鬧之後','回到身體的感覺','◼'],['已鎖定','為變化留一點空間','陪你走過不確定的季節','◇']].map(x=><article key={x[1]}><small>{x[0]}</small><h3>{x[1]}</h3><p>{x[2]}</p><b>{x[3]}</b></article>)}</div></section>
    <footer className="sanctuary-footer"><span>晶域心語 · 讓聲音成為一座安靜的居所</span><span>為那些需要慢下來的時刻而做。</span></footer>
  </main>;
}
