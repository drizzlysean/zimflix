'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, BookOpen, Clapperboard, Headphones, Music2, ShoppingBag, Sparkles, Users, Play, Globe2, ShieldCheck, Zap } from 'lucide-react';
import { WaitlistForm } from '@/components/waitlist-form';
import { BrandMark } from '@/components/brand-mark';

const fade={hidden:{opacity:0,y:26},show:{opacity:1,y:0,transition:{duration:.65,ease:[.2,.7,.2,1] as const}}};
const divisions=[
 {n:'Zimflix Play',k:'WATCH',d:'Zimbabwean stories, films, series and comedy—one good watch away.',c:'#d71920',ic:Clapperboard,tag:'Stories worth pressing play for'},
 {n:'Zimflix Music',k:'LISTEN',d:'A home for the sounds shaping Zimbabwe and the next generation of artists.',c:'#ffd21f',ic:Music2,tag:'The sound of what’s next'},
 {n:'Zimflix Voices',k:'TUNE IN',d:'Podcasts, conversations and perspectives that bring us closer.',c:'#319208',ic:Headphones,tag:'Hear it from here'},
 {n:'Zimflix Study',k:'LEARN',d:'Learning experiences designed around local pathways and real ambitions.',c:'#75f044',ic:BookOpen,tag:'Your next chapter starts here'},
 {n:'Zimflix Market',k:'DISCOVER',d:'Meet local brands, makers and the people building something of their own.',c:'#d4af37',ic:ShoppingBag,tag:'Made here. Found here.'},
];
const audiences=[['Creators','A stage for original voices, new talent and stories that deserve a bigger audience.','/creators'],['Learners','A more connected way to explore lessons, revision and lifelong learning.','/study'],['Culture lovers','A place to discover the films, sounds and ideas that feel like home.','/platform']];
export default function Home(){
 return <main>
  <section className="hero noise">
   <div className="hero-glow"/><div className="container hero-inner">
    <motion.div className="hero-copy" initial="hidden" animate="show" variants={{show:{transition:{staggerChildren:.12}}}}>
     <motion.div variants={fade} className="eyebrow"><span className="dot"/> A new digital home for Zimbabwe</motion.div>
     <motion.h1 variants={fade} className="display">Our stories.<br/><span className="gradient-text">Our sound.</span><br/>Our next.</motion.h1>
     <motion.p variants={fade} className="hero-lede">A world of Zimbabwean entertainment, music, learning and creativity—coming together in one place.</motion.p>
     <motion.div variants={fade} className="hero-actions"><Link className="btn btn-primary" href="#waitlist">Get early access <ArrowRight size={16}/></Link><Link className="btn btn-secondary" href="/preview"><Play size={15} fill="currentColor"/> Preview what’s coming</Link></motion.div>
     <motion.div variants={fade} className="hero-proof"><span className="proof-avatars"><i>🇿🇼</i><i>✳</i><i>▶</i></span><span>Built around the stories that connect us.</span></motion.div>
    </motion.div>
    <motion.div className="hero-art" initial={{opacity:0,scale:.9,rotate:2}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1,ease:[.2,.7,.2,1]}}>
     <div className="art-orbit orbit"/><div className="art-glass art-card-top"><span className="tiny-label">CULTURE / 01</span><b>Made of<br/>many stories.</b><small>Zimbabwe, in every frame.</small></div>
     <div className="art-main"><div className="art-flag flag-rule"/><Image src="/brand/02-symbol/png/zimflix-play-symbol-on-forest.png" alt="Approved Zimflix gold Zimbabwe Bird playmark" width={360} height={400} priority/><div className="art-word">ZIM<span>FLIX</span></div></div>
     <div className="art-glass art-card-bottom"><span className="status-dot"/> THE NEXT CHAPTER IS LOADING <b>Be part of it <ArrowUpRight size={14}/></b></div>
     <div className="art-pill pill-one">▶ Watch</div><div className="art-pill pill-two">♫ Listen</div><div className="art-pill pill-three">✦ Learn</div>
    </motion.div>
   </div>
   <div className="hero-bottom container"><span>ONE PLATFORM. MANY WAYS TO PRESS PLAY.</span><span>HARARE · BULAWAYO · EVERYWHERE</span></div>
  </section>

  <section className="ticker-wrap"><div className="ticker"><span>WATCH LOCAL</span><b>✳</b><span>LISTEN CLOSER</span><b>✳</b><span>LEARN LIMITLESSLY</span><b>✳</b><span>DISCOVER MORE</span><b>✳</b><span>WATCH LOCAL</span><b>✳</b><span>LISTEN CLOSER</span><b>✳</b></div></section>

  <section className="section-pad container" id="platform">
   <motion.div className="section-heading" initial="hidden" whileInView="show" viewport={{once:true,amount:.3}} variants={fade}><div><div className="eyebrow">01 / THE ECOSYSTEM</div><h2 className="display">Five worlds.<br/><span className="muted-italic">One home.</span></h2></div><p>Not just another app. A connected space for the things we watch, hear, learn and make—built with Zimbabwe at its heart.</p></motion.div>
   <div className="division-grid">{divisions.map((d,i)=>{const Icon=d.ic;return <motion.article className="division-card" key={d.n} initial="hidden" whileInView="show" viewport={{once:true,amount:.16}} variants={fade} transition={{delay:i*.06}}><div className="division-visual" style={{'--tile':d.c} as React.CSSProperties}><span className="division-code">{d.k} / 0{i+1}</span><span className="division-round"><Icon size={28}/></span><span className="division-scribble">{['01','02','03','04','05'][i]}</span><span className="division-caption">{d.tag}</span></div><div className="division-info"><div><h3>{d.n}</h3><p>{d.d}</p></div><span className="round-arrow"><ArrowUpRight size={17}/></span></div></motion.article>})}</div>
  </section>

  <section className="story-section section-pad"><div className="container story-grid"><motion.div className="story-visual" initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.7}}><div className="story-window"><div className="window-bar"><span/><span/><span/><small>THE ZIMFLIX UNIVERSE</small></div><div className="window-body"><div className="window-title">A little closer<br/>to <em>home.</em></div><div className="window-cards"><div className="window-card wc-red"><Clapperboard/><b>Stories</b><small>Watch something real.</small></div><div className="window-card wc-yellow"><Headphones/><b>Sounds</b><small>Hear what moves us.</small></div><div className="window-card wc-green"><BookOpen/><b>Knowledge</b><small>Grow from here.</small></div></div><div className="window-footer"><BrandMark size={26}/><span>YOUR WORLD. YOUR WAY.</span><span>● ● ●</span></div></div></div><div className="floating-note"> <span>🇿🇼</span><b>Rooted here.<br/>Open to everywhere.</b></div></motion.div>
   <motion.div className="story-copy" initial="hidden" whileInView="show" viewport={{once:true}} variants={{show:{transition:{staggerChildren:.13}}}}><motion.div variants={fade} className="eyebrow">02 / WHY ZIMFLIX</motion.div><motion.h2 variants={fade} className="display">The internet is global.<br/><span className="gradient-text">Your culture is personal.</span></motion.h2><motion.p variants={fade}>We believe Zimbabwean creativity deserves more than a corner of the internet. It deserves a connected home—one that celebrates our voices, backs our talent and makes room for what comes next.</motion.p><motion.div variants={fade} className="value-list"><div><span>01</span><b>Culture, in context</b><small>Made with local stories and perspectives at the centre.</small></div><div><span>02</span><b>Room to grow</b><small>Space for creators, learners and businesses to thrive.</small></div><div><span>03</span><b>One connected experience</b><small>Explore more of what matters without starting over.</small></div></motion.div></motion.div>
  </div></section>

  <section className="section-pad container audience-section"><div className="section-heading"><div><div className="eyebrow">03 / MADE FOR THE MANY</div><h2 className="display">Find your place<br/><span className="muted-italic">in the story.</span></h2></div><p>Whether you create, learn or simply love discovering something new, there’s a place for you here.</p></div><div className="audience-grid">{audiences.map(([title,desc,href],i)=><Link href={href} className="audience-card" key={title}><span>0{i+1} / YOU BELONG HERE</span><h3>{title}</h3><p>{desc}</p><b>Discover your place <ArrowUpRight size={15}/></b><i className="audience-watermark">{['✳','◌','↗'][i]}</i></Link>)}</div></section>

  <section className="waitlist-section section-pad" id="waitlist"><div className="container waitlist-grid"><div className="waitlist-copy"><div className="eyebrow"><span className="dot"/> THE FIRST TO KNOW</div><h2 className="display">Be there<br/>from <span className="gradient-text">the beginning.</span></h2><p>We’re getting Zimflix ready for its first chapter. Join the early list for launch news, product previews and a first look at what we’re building.</p><div className="waitlist-perks"><span><ShieldCheck size={16}/> No spam. Just meaningful updates.</span><span><Zap size={16}/> Early previews and launch access.</span></div></div><div className="waitlist-panel"><div className="waitlist-panel-top"><BrandMark size={36}/><div><b>Join the Zimflix waitlist</b><small>Be part of what’s next.</small></div><span className="waitlist-count">EARLY ACCESS</span></div><WaitlistForm/><div className="flag-rule" style={{marginTop:22}}/><p className="privacy-note">By joining, you agree to receive Zimflix launch updates. Unsubscribe whenever you like.</p></div></div></section>

  <section className="closing container"><div className="closing-mark"><BrandMark size={54}/></div><div><div className="eyebrow">THE FUTURE IS OURS TO SHAPE</div><h2 className="display">A new chapter<br/>is <span className="gradient-text">within reach.</span></h2></div><Link href="#waitlist" className="btn btn-primary">Count me in <ArrowRight size={16}/></Link></section>
 </main>
}
