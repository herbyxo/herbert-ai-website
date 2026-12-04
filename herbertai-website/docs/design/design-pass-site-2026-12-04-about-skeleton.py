# /about: brief and three skeletons (4 Dec 2026), the second page of Will's own
# pass ("I need to do a design pass of the pricing and about page"). Each option
# is the whole page at 1440, drawn at 42% so the three sit side by side. Writes
# the .html beside this file; render with headless Chrome at 2000 wide.
from pathlib import Path
from html import escape as e

OUT = Path(__file__).with_suffix('.html')
POSTER = '../../public/video/finance-os-demo-poster.jpg'

H1 = 'Will Herbert builds the software small businesses run on.'
P1 = ('Herbert AI is custom software and AI for small businesses, built in Adelaide by Will Herbert. He builds the systems an '
      'office runs on: the AI employee that chases documents or follows up quotes, and the one system a whole team works out of '
      'once a few of those are running. You deal with him from the first audit to the day it goes live.')
P2 = ('It started with AI receptionists for tradies. The same patterns turned out to fit a barbershop, a finance brokerage and '
      'anywhere else a repetitive job is eating someone’s week, so that is what he builds now.')
WHY = [
    'There is no sales rep, no account manager and no junior who escalates to a senior. Will runs the audit, does the build and gives the walkthrough with your team.',
    'Nothing is built from a template. Each system works with the software you already use and takes over the part that was being done by hand.',
    'There is no lock-in. Your data is yours, and you get a licence to the code that never ends. Every build comes with a written guide another developer could run it from. Retainers are month to month, and nothing switches off without being handed over to you first.',
]
FACTS = [
    ('You deal with the builder', 'No sales rep and no account manager. Will runs the audit, does the build and gives the walkthrough with your team.'),
    ('Nothing from a template', 'Each system works with the software you already use and takes over the part done by hand.'),
    ('No lock-in', 'Your data is yours, a licence to the code that never ends, and a written guide another developer could run it from.'),
]
WORK = [
    ('Finance', 'An operations hub for a finance brokerage', 'Every client file on one board, documents chased automatically, every email drafted for a person to approve. The system a whole office works out of.'),
    ('Hospitality', 'A booking platform for a barbershop', 'Custom site, online bookings with deposits and tipping, an owner dashboard, SMS reminders and automated review collection. Built and run live for months by one person.'),
]

LOGO = '<svg viewBox="0 0 32 32" width="24" height="24"><rect width="32" height="32" rx="7" fill="#0A0A0A"/><text x="50%" y="24" font-family="Geist" font-weight="700" font-size="22" letter-spacing="-1" fill="#F5F0E5" text-anchor="middle">h</text><circle cx="24.5" cy="8.5" r="2.4" fill="#00FF88"/></svg>'
HEADER = f'<header><div class="in"><div class="logo">{LOGO}<span>Herbert AI</span></div><nav><span>How It Works</span><span>Pricing</span><span>About</span></nav><span class="btn">Free AI Audit →</span></div></header>'
CLOSE = '<section class="close"><div class="sec2"><div><p class="label dark">Book the Audit</p><h2 class="closeh">Got a job eating your time and money?</h2></div><div class="form"><div class="f"></div><div class="f"></div><div class="f"></div><div class="f"></div><span class="fbtn">Book a free AI audit →</span></div></div></section>'
PHOTO = '<div class="photo"><span>Will’s photo</span></div>'
VIDEO = f'<div class="video"><img src="{POSTER}"/><span class="play">▶ Play demo <i>1:46</i></span></div>'


def sec(inner, first=False):
    return f'<section class="s{" first" if first else ""}"><div class="sec">{inner}</div></section>'


def work_rows():
    return '<div class="work">' + ''.join(f'<div class="wr"><p class="tag">{e(t)}</p><h3>{e(n)}</h3><p class="body">{e(b)}</p></div>' for t, n, b in WORK) + '</div>'


def facts_row():
    return '<div class="facts3">' + ''.join(f'<div><h3>{e(t)}</h3><p class="body">{e(b)}</p></div>' for t, b in FACTS) + '</div>'


def option_a():
    intro = f'<p class="label">About</p><h1 class="wide">{e(H1)}</h1><div class="paras"><p class="body l">{e(P1)}</p><p class="body l">{e(P2)}</p></div><p class="mail">hello@herbert-aisolutions.com</p>'
    why = '<div class="two"><div><p class="label">Why One Builder</p><h2>You deal with the person building it.</h2></div><div class="paras">' + ''.join(f'<p class="body l">{e(p)}</p>' for p in WHY) + '</div></div>'
    work = f'<p class="label">Recent Work</p><h2>The kind of thing that gets built.</h2>{work_rows()}'
    return sec(intro, True) + sec(why) + sec(work) + CLOSE


def option_b():
    intro = (f'<div class="introgrid"><div><p class="label">About</p><h1 class="wide">{e(H1)}</h1><div class="paras"><p class="body l">{e(P1)}</p><p class="body l">{e(P2)}</p></div>'
             f'<p class="mail">hello@herbert-aisolutions.com</p></div>{PHOTO}</div>{facts_row()}')
    work = (f'<p class="label">Recent Work</p><h2>The kind of thing that gets built.</h2>'
            f'<div class="workb"><div>{VIDEO}<p class="tag">Finance</p><h3>{e(WORK[0][1])}</h3><p class="body">{e(WORK[0][2])}</p></div>'
            f'<div class="wr side"><p class="tag">{e(WORK[1][0])}</p><h3>{e(WORK[1][1])}</h3><p class="body">{e(WORK[1][2])}</p></div></div>')
    return sec(intro, True) + sec(work) + CLOSE


def option_c():
    top = (f'<p class="label">About</p><h1 class="wide">{e(H1)}</h1><p class="body l one">{e(P1.split(". ")[0])}.</p>'
           f'<div class="videoc">{VIDEO}<p class="cap">An operations hub for a finance brokerage, the largest build so far.</p></div>')
    who = (f'<div class="introgrid">{PHOTO}<div><p class="label">Who Builds It</p><h2>You deal with the person building it.</h2>'
           f'<div class="paras"><p class="body l">{e(P1.split(". ", 1)[1])}</p><p class="body l">{e(P2)}</p></div></div></div>{facts_row()}')
    also = (f'<p class="label">Also Built</p><div class="wr half"><p class="tag">{e(WORK[1][0])}</p>'
            f'<h3>{e(WORK[1][1])}</h3><p class="body">{e(WORK[1][2])}</p></div>')
    return sec(top, True) + sec(who) + sec(also) + CLOSE


OPTIONS = [
    ('A. Today', 'Four sections of text: the introduction, why one builder in three paragraphs, two rows of recent work, the form. No photo, nothing that shows the work running.', option_a(), False),
    ('B. The person, then the proof', 'The introduction with Will’s photo beside it and the three reasons as three short facts under it, then Recent Work led by the product demo playing, with the barbershop beside it. Two sections and the form.', option_b(), True),
    ('C. The work first', 'The heading, one line, then the product demo large on the first screen; who builds it with the photo below; the three facts; the form. The home page already opens on the same video.', option_c(), False),
]

CSS = '''
*{box-sizing:border-box}
body{margin:0;background:#e9e8e3;font-family:Geist,system-ui,sans-serif;color:#111;width:2000px;padding:44px 50px 60px}
.intro{max-width:1880px}
.intro h1{font-size:30px;letter-spacing:-.03em;margin:0 0 12px;max-width:none}
.intro h4{font-size:18px;margin:18px 0 6px}
.intro p,.intro li{font-size:16.5px;line-height:1.5;color:#3a3a3a;margin:0 0 5px;max-width:1700px}
.intro ul{margin:0;padding-left:20px}
.row{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:30px;align-items:start}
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
.label{font-size:16px;font-weight:500;color:#555;margin:0 0 16px}
.label.dark{color:#ffffff99}
h1{font-size:63px;font-weight:700;letter-spacing:-.045em;line-height:.95;margin:0;max-width:18ch;text-wrap:balance}
h2{font-size:52px;font-weight:700;letter-spacing:-.04em;line-height:1;margin:0;max-width:18ch;text-wrap:balance}
h3{font-size:20px;font-weight:600;letter-spacing:-.015em;margin:8px 0 6px}
.body{font-size:16px;line-height:1.5;color:#555;margin:0}
.body.l{font-size:17px;line-height:1.6}
.paras{margin-top:32px;max-width:60ch;display:grid;gap:20px}
.mail{margin:32px 0 0;font-size:16px;font-weight:500;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#1111114d}
.two{display:grid;grid-template-columns:.8fr 1.2fr;gap:56px}
.two .paras{margin-top:0}
.work{margin-top:48px;display:grid;grid-template-columns:1fr 1fr;gap:48px}
.wr{border-top:1px solid #11111126;padding-top:16px}
.tag{font-size:14px;color:#777;margin:0}
.introgrid{display:grid;grid-template-columns:1fr 360px;gap:64px;align-items:start}
.photo{height:440px;border-radius:16px;background:repeating-linear-gradient(135deg,#e7e5df 0 14px,#efede8 14px 28px);border:1px dashed #11111140;display:flex;align-items:center;justify-content:center}
.photo span{font-size:16px;font-weight:600;color:#666;background:#FAFAF8;padding:6px 10px;border-radius:6px}
.facts3{margin-top:64px;display:grid;grid-template-columns:repeat(3,1fr);gap:40px}
.facts3>div{border-top:1px solid #11111126;padding-top:16px}
.facts3 h3{margin-top:0}
.video{position:relative;border:1px solid #1111111f;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 30px 80px -40px rgba(0,0,0,.35)}
.video img{display:block;width:100%}
.play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#111;color:#fff;border-radius:10px;padding:14px 20px;font-size:16px;font-weight:500}
.play i{font-style:normal;color:#ffffff99;font-family:monospace;font-size:13px;margin-left:8px}
.workb{margin-top:48px;display:grid;grid-template-columns:1.6fr 1fr;gap:48px;align-items:start}
.workb .tag{margin-top:24px}
.wr.side{margin-top:0}
.wr.half{max-width:50%}
.videoc{margin-top:48px}
.cap{font-size:15px;color:#555;margin:14px 0 0}
.one{margin-top:24px;max-width:60ch}
.close{background:#111;color:#fff}
.sec2{max-width:1280px;margin:0 auto;padding:96px 48px 112px;display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
.closeh{color:#fff;font-size:68px;max-width:14ch;line-height:.98}
.form{background:#FAFAF8;border-radius:16px;padding:28px;display:grid;grid-template-columns:1fr 1fr;gap:16px}
.f{height:48px;border:1px solid #1111111f;border-radius:8px;background:#fff}
.fbtn{grid-column:1/-1;justify-self:start;background:#111;color:#fff;border-radius:10px;padding:13px 18px;font-size:15px;font-weight:500}
'''

INTRO = '''<div class="intro">
<h1>/about: what the page is made of</h1>
<h4>What this page is</h4>
<p>The page someone opens after an email, a LinkedIn message or a referral, to check the person is real and the work is real before booking the audit. It is reached from the header and the home page's Who Builds It. Today it is three sections of text and the form: who Will is, why one builder, and two rows of recent work.</p>
<h4>What is known</h4>
<ul>
<li>The charter allows one photo on the whole site, a founder photo here, and none has been supplied, so the page shows no face. A placeholder marks where it would go; the layouts work without one until it arrives.</li>
<li>The product demo (1:46, the finance system) is the strongest proof there is that the work is real. It plays on the home page and on /demo, and not here.</li>
<li>The page speaks of Will in the third person (Will, 30 Oct 2026). Clients are never named; the work is described by its class.</li>
</ul>
<h4>The question</h4>
<p>What the page is made of and in what order, so a reader checking up on Herbert AI sees the person and the working system, not three sections of grey text. The words are the live page's, rearranged; nothing new is claimed.</p>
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
