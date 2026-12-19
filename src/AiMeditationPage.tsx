import { Link } from 'react-router-dom';

export default function AiMeditationPage() {
  return <main className="sanctuary-page">
    <header className="sanctuary-nav"><Link to="/ai-meditation" className="sanctuary-brand">AURELIA</Link><nav><Link to="/ai-meditation/create">Sessions</Link><Link to="/ai-meditation/create">Library</Link><span>About</span></nav><Link className="sanctuary-nav-cta" to="/ai-meditation/create">Begin listening →</Link></header>
    <section className="sanctuary-landing"><div className="sanctuary-copy"><p className="sanctuary-kicker">A QUIET PLACE TO RETURN</p><h1>Sound for the<br className="desktop-only" /> space between.</h1><p>Guided meditation and resonant soundscapes for the moments that ask you to slow down.</p><Link className="sanctuary-cta" to="/ai-meditation/create">Enter the sanctuary →</Link></div><div className="sanctuary-orbit" aria-label="Image slot: 4:3, dusk light, centered crop"><span>IMAGE SLOT · 4:3 · DUSK LIGHT</span><i/><i/><i/></div></section>
    <section className="sanctuary-library-intro"><p className="sanctuary-kicker">THE LIBRARY</p><h2>Choose a room to enter.</h2><p>Short practices for the shape of your day.</p><div className="sanctuary-session-grid">{[['IDLE','A softer landing','For an overfull mind','▶ 12:40 / 20:00'],['PLAYING','After the noise','A return to the senses','◼'],['LOCKED','Room for change','For uncertain seasons','◇']].map(x=><article key={x[1]}><small>{x[0]}</small><h3>{x[1]}</h3><p>{x[2]}</p><b>{x[3]}</b></article>)}</div></section>
    <footer className="sanctuary-footer"><span>AURELIA · SOUND AS A SANCTUARY</span><span>Quietly made for the in-between.</span></footer>
  </main>;
}
