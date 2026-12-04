# /about, redrawn lean (4 Dec 2026). Will: "Let's do the about page now", after
# /pricing taught the pass two things: the copy was doing too much ("there's
# just too much words going on"), and a bare page reads as plain ("It just looks
# very plain"), which ticks, short facts and the product itself fixed. The first
# About sheet (2026-12-04-about-skeleton) still carried the live page's
# paragraphs and was never picked. Three options, each the whole page at 1440
# drawn at 43%, words from the live page and the site's own facts, cut down.
# Writes the .html beside this file; render with headless Chrome at 2000 wide.
from pathlib import Path
from html import escape as e

OUT = Path(__file__).with_suffix('.html')
POSTER = '../../public/video/finance-os-demo-poster.jpg'

H1 = 'Will Herbert builds the software small businesses run on.'
LINE = 'Herbert AI is built in Adelaide by Will Herbert, who builds every system himself, from the first audit to the day it goes live.'
FACTS = [
    ('You deal with the builder', 'No sales rep and no account manager. The person you meet is the person who builds it.'),
    ('Nothing from a template', 'Each system works with the software you already use and takes over the part done by hand.'),
    ('No lock-in', 'Your data is yours, the licence to the code never ends, and every build comes with a written guide.'),
]
TICKS = [
    'Builds every system himself',
    'Based in Adelaide, working across Australia',
    'You deal with him from the audit to go-live',
    'Hosted in Australia',
    'No lock-in: your data and a licence to the code',
]
WORK = [
    ('Finance', 'An operations hub for a finance brokerage', 'Every client file on one board, documents chased automatically, every email drafted for a person to approve.'),
    ('Hospitality', 'A booking platform for a barbershop', 'Online bookings with deposits, an owner dashboard, SMS reminders and review collection.'),
]

LOGO = '<svg viewBox="0 0 32 32" width="24" height="24"><rect width="32" height="32" rx="7" fill="#0A0A0A"/><text x="50%" y="24" font-family="Geist" font-weight="700" font-size="22" letter-spacing="-1" fill="#F5F0E5" text-anchor="middle">h</text><circle cx="24.5" cy="8.5" r="2.4" fill="#00FF88"/></svg>'
HEADER = f'<header><div class="in"><div class="logo">{LOGO}<span>Herbert AI</span></div><nav><span>How It Works</span><span>Pricing</span><span>About</span></nav><span class="btn">Free AI Audit →</span></div></header>'
CLOSE = '<section class="close"><div class="sec2"><div><p class="label dark">Book the Audit</p><h2 class="closeh">Got a job eating your time and money?</h2></div><div class="form"><div class="f"></div><div class="f"></div><div class="f"></div><div class="f"></div><span class="fbtn">Book a free AI audit →</span></div></div></section>'
PHOTO = '<div class="photo"><span>Will’s photo</span></div>'
VIDEO = f'<div class="video"><img src="{POSTER}"/><span class="play">▶ Play demo <i>1:46</i></span></div>'
TICK = '<svg viewBox="0 0 16 16" width="16" height="16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'


def sec(inner, first=False, cls=''):
    return f'<section class="s{" first" if first else ""} {cls}"><div class="sec">{inner}</div></section>'


def facts_band():
    return '<div class="facts3">' + ''.join(f'<div><h3>{e(t)}</h3><p class="body">{e(b)}</p></div>' for t, b in FACTS) + '</div>'


def ticks():
    return '<ul class="ticks">' + ''.join(f'<li>{TICK}<span>{e(t)}</span></li>' for t in TICKS) + '</ul>'


def work_cards(video_first=True):
    a, b = WORK
    big = f'<div class="wcard big">{VIDEO}<p class="tag">{e(a[0])}</p><h3>{e(a[1])}</h3><p class="body">{e(a[2])}</p></div>'
    small = f'<div class="wcard"><p class="tag">{e(b[0])}</p><h3>{e(b[1])}</h3><p class="body">{e(b[2])}</p></div>'
    return f'<div class="work">{big}{small}</div>'


def option_a():
    intro = (f'<div class="introgrid"><div><p class="label">About</p><h1>{e(H1)}</h1><p class="lead">{e(LINE)}</p></div>{PHOTO}</div>')
    return (sec(intro, True) + sec(facts_band(), cls='tight')
            + sec(f'<p class="label">Recent Work</p>{work_cards()}') + CLOSE)


def option_b():
    top = (f'<p class="label">About</p><h1>{e(H1)}</h1><p class="lead">{e(LINE)}</p>'
           f'<div class="videoc">{VIDEO}<p class="cap">An operations hub for a finance brokerage</p></div>')
    who = f'<div class="introgrid flip">{PHOTO}<div>{facts_band().replace("facts3", "facts1")}</div></div>'
    return sec(top, True) + sec(who) + CLOSE


def option_c():
    card = (f'<div class="founder"><div class="fphoto">{PHOTO}</div><div><p class="label">About</p>'
            f'<h1 class="sm">Will Herbert</h1><p class="role">Founder, Herbert AI · Adelaide</p>{ticks()}'
            f'<p class="mail">hello@herbert-aisolutions.com</p></div></div>')
    return sec(card, True) + sec(f'<p class="label">Recent Work</p>{work_cards()}') + CLOSE


OPTIONS = [
    ('A. The person, then the proof', 'The heading and one line with your photo beside them; the three reasons as a band of short facts (the idiom of Pricing’s promises); Recent Work led by the product demo, with the barbershop beside it.', option_a(), True),
    ('B. The proof first', 'The heading, one line, then the product demo large on the first screen; your photo with the three facts below; the form. The home page already opens on the same video.', option_b(), False),
    ('C. A founder card', 'One card: your photo, your name, "Founder, Herbert AI · Adelaide", five ticks and your email. Then Recent Work and the form. The shortest page.', option_c(), False),
]

CSS = '''
*{box-sizing:border-box}
body{margin:0;background:#e9e8e3;font-family:Geist,system-ui,sans-serif;color:#111;width:2000px;padding:44px 50px 60px}
.intro h1{font-size:30px;letter-spacing:-.03em;margin:0 0 10px;max-width:none}
.intro p{font-size:16.5px;line-height:1.5;color:#3a3a3a;margin:0 0 6px;max-width:1700px}
.row{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:28px;align-items:start}
.oname{font-size:20px;font-weight:700;margin:0 0 4px;display:flex;gap:10px;align-items:center;letter-spacing:-.02em}
.oname em{font-style:normal;font-size:12px;font-weight:600;background:#111;color:#fff;border-radius:6px;padding:2px 7px}
.odesc{font-size:15px;color:#555;margin:0 0 12px;line-height:1.4;min-height:84px}
.frame{border:1px solid #1111111a;border-radius:8px;overflow:hidden;background:#FAFAF8}
.page{width:1440px;zoom:.4318}
header .in{max-width:1280px;margin:0 auto;height:76px;padding:0 48px;display:flex;align-items:center}
.logo{display:flex;align-items:center;gap:10px}.logo span{font-size:17px;font-weight:600;letter-spacing:-.02em}
nav{display:flex;gap:32px;margin-left:44px;font-size:14px;font-weight:500}
.btn{margin-left:auto;background:#111;color:#fff;padding:8px 16px;border-radius:8px;font-size:13px;font-weight:500}
.s{border-top:1px solid #1111111a}.s.first{border-top:0}
.sec{max-width:1280px;margin:0 auto;padding:96px 48px}
.s.first .sec{padding-top:80px}
.s.tight .sec{padding:64px 48px}
.label{font-size:16px;font-weight:500;color:#555;margin:0 0 16px}
.label.dark{color:#ffffff99}
h1{font-size:63px;font-weight:700;letter-spacing:-.045em;line-height:.95;margin:0;max-width:16ch;text-wrap:balance}
h1.sm{font-size:56px}
h3{font-size:21px;font-weight:600;letter-spacing:-.02em;margin:8px 0 6px}
.body{font-size:16px;line-height:1.5;color:#555;margin:0}
.lead{margin:28px 0 0;max-width:56ch;font-size:18px;line-height:1.55;color:#555}
.introgrid{display:grid;grid-template-columns:1fr 360px;gap:64px;align-items:center}
.introgrid.flip{grid-template-columns:360px 1fr}
.photo{height:420px;border-radius:16px;background:repeating-linear-gradient(135deg,#e7e5df 0 14px,#efede8 14px 28px);border:1px dashed #11111140;display:flex;align-items:center;justify-content:center}
.photo span{font-size:16px;font-weight:600;color:#666;background:#FAFAF8;padding:6px 10px;border-radius:6px}
.facts3{display:grid;grid-template-columns:repeat(3,1fr);gap:40px}
.facts3>div,.facts1>div{border-top:2px solid #111;padding-top:14px}
.facts1{display:grid;gap:28px}
.facts3 h3,.facts1 h3{margin-top:0}
.video{position:relative;border:1px solid #1111111f;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 30px 80px -40px rgba(0,0,0,.35)}
.video img{display:block;width:100%}
.play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#111;color:#fff;border-radius:10px;padding:14px 20px;font-size:16px;font-weight:500}
.play i{font-style:normal;color:#ffffff99;font-family:monospace;font-size:13px;margin-left:8px}
.videoc{margin-top:48px}
.cap{font-size:15px;color:#555;margin:14px 0 0}
.work{display:grid;grid-template-columns:1.6fr 1fr;gap:32px;align-items:start}
.wcard .tag{margin-top:18px}
.wcard:not(.big){background:#fff;border:1px solid #1111111a;border-radius:16px;padding:28px}
.wcard:not(.big) .tag{margin-top:0}
.tag{font-size:14px;color:#777;margin:0}
.founder{display:grid;grid-template-columns:400px 1fr;gap:56px;align-items:center;background:#fff;border:1px solid #1111111a;border-radius:20px;padding:40px}
.founder .photo{height:440px}
.role{font-size:20px;color:#555;margin:12px 0 0}
.ticks{list-style:none;margin:28px 0 0;padding:0;display:grid;gap:12px}
.ticks li{display:flex;gap:10px;font-size:17px;color:#333;align-items:flex-start}
.ticks svg{margin-top:3px;flex-shrink:0}
.mail{margin:28px 0 0;font-size:16px;font-weight:500;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#1111114d}
.close{background:#111;color:#fff}
.sec2{max-width:1280px;margin:0 auto;padding:96px 48px 112px;display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
.closeh{color:#fff;font-size:68px;max-width:14ch;line-height:.98;font-weight:700;letter-spacing:-.04em;margin:0}
.form{background:#FAFAF8;border-radius:16px;padding:28px;display:grid;grid-template-columns:1fr 1fr;gap:16px}
.f{height:48px;border:1px solid #1111111f;border-radius:8px;background:#fff}
.fbtn{grid-column:1/-1;justify-self:start;background:#111;color:#fff;border-radius:10px;padding:13px 18px;font-size:15px;font-weight:500}
'''

INTRO = '''<div class="intro">
<h1>/about, redrawn lean</h1>
<p>About is the page someone opens after an email, a LinkedIn message or a referral, to check the person and the work are real. Today it is three sections of paragraphs. Redrawn with what Pricing taught: few words, and the page made of short facts and the product, not prose. Every line is from the live page or the site's own facts.</p>
<p>All three need a photo of you; until there is one, the page runs without it. Each option is the whole page, drawn at 43%.</p>
</div>'''

parts = ['<!doctype html><html><head><meta charset="utf-8">',
         '<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap" rel="stylesheet">',
         f'<style>{CSS}</style></head><body>', INTRO, '<div class="row">']
for name, desc, body, rec in OPTIONS:
    tag = '<em>Recommended</em>' if rec else ''
    parts.append(f'<div><p class="oname">{e(name)}{tag}</p><p class="odesc">{e(desc)}</p><div class="frame"><div class="page">{HEADER}{body}</div></div></div>')
parts.append('</div></body></html>')
OUT.write_text('\n'.join(parts), encoding='utf-8')
print(OUT)
