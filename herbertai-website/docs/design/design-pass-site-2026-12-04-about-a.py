# /about, option A reviewed (4 Dec 2026). Will picked A (a photo and a note in
# his own words, then a card for every build) and asked for a review: a clean
# mock-up image per build "like how we did that demo generation of the hub",
# similar builds merged, the copy saying these are some of what he has built and
# not all of it, and his university work and resume gone through for more.
#
# Sources: C:/Files/Will/cv (resume), the 2026 university folders, the home
# page's own product drawings (Herbert Reach, the industry systems, captured
# from the running site), /pilot/sample-audit and the product demo's poster.
# The five drawn mock-ups (receptionist, booking, Mind, Clutch, motion capture)
# are example screens in the site's idiom, each labelled as an example.
# The page is drawn at its real 1440 width. Writes the .html beside this file.
from pathlib import Path
from html import escape as e

OUT = Path(__file__).with_suffix('.html')
A = 'assets-2026-12-04/'
POSTER = '../../public/video/finance-os-demo-poster.jpg'

LOGO = '<svg viewBox="0 0 32 32" width="24" height="24"><rect width="32" height="32" rx="7" fill="#0A0A0A"/><text x="50%" y="24" font-family="Geist" font-weight="700" font-size="22" letter-spacing="-1" fill="#F5F0E5" text-anchor="middle">h</text><circle cx="24.5" cy="8.5" r="2.4" fill="#00FF88"/></svg>'
HEADER = f'<header><div class="in"><div class="logo">{LOGO}<span>Herbert AI</span></div><nav><span>How It Works</span><span>Pricing</span><span>About</span></nav><span class="btn">Free AI Audit →</span></div></header>'
CLOSE = '<section class="close"><div class="sec2"><div><p class="label dark">Book the Audit</p><h2 class="closeh">Got a job eating your time and money?</h2></div><div class="form"><div class="f"></div><div class="f"></div><div class="f"></div><div class="f"></div><span class="fbtn">Book a free AI audit →</span></div></div></section>'


def bar(t, r=''):
    return f'<div class="mbar"><span>{e(t)}</span><span>{e(r)}</span></div>'


M_RECEPTION = bar('Receptionist · an example clinic', 'Tue 7:42pm') + '''<div class="chat">
<p class="in">Hi, do you have anything Thursday afternoon?</p>
<p class="out">Yes, 2:30 or 4:15 with Dr Patel. Which suits?</p>
<p class="in">4:15 please</p>
<p class="state"><i></i>Booked, Thu 4:15pm · reminder set for Wednesday</p></div>'''

M_BOOKING = bar('Bookings · an example barbershop', 'Sat 14 Jun') + '''<div class="book"><div class="svc">
<p class="h">Service</p><div class="r on"><b>Skin fade</b><span>45 min · $45</span></div><div class="r"><b>Cut and beard</b><span>60 min · $60</span></div><div class="r"><b>Beard trim</b><span>20 min · $25</span></div></div>
<div class="times"><p class="h">Saturday</p><div class="g"><span>9:00</span><span>9:45</span><span class="x">10:30</span><span class="on">11:15</span><span>12:00</span><span class="x">12:45</span><span>1:30</span><span>2:15</span><span>3:00</span></div>
<span class="pay">Pay $10 deposit</span></div></div>'''

M_MIND = bar('Mind · memory graph', '15,000 notes') + '''<div class="mind"><div class="notes">
<div class="n"><b>Decision</b><span>Pricing page: one line per price</span><em>today</em></div>
<div class="n"><b>Shipped</b><span>Tool links live on the hub</span><em>today</em></div>
<div class="n"><b>Next</b><span>Confirm Monday's send</span><em>today</em></div>
<div class="n"><b>Decision</b><span>The audit is a meeting</span><em>1 day</em></div>
</div>
<svg viewBox="0 0 220 240" class="graph"><g stroke="#11111133" stroke-width="1.2"><line x1="110" y1="120" x2="50" y2="50"/><line x1="110" y1="120" x2="180" y2="60"/><line x1="110" y1="120" x2="40" y2="170"/><line x1="110" y1="120" x2="170" y2="190"/><line x1="50" y1="50" x2="120" y2="30"/><line x1="180" y1="60" x2="200" y2="130"/><line x1="40" y1="170" x2="90" y2="215"/></g>
<g fill="#111"><circle cx="110" cy="120" r="11"/><circle cx="50" cy="50" r="7"/><circle cx="180" cy="60" r="7"/><circle cx="40" cy="170" r="7"/><circle cx="170" cy="190" r="7"/></g><g fill="#fff" stroke="#111" stroke-width="1.4"><circle cx="120" cy="30" r="5"/><circle cx="200" cy="130" r="5"/><circle cx="90" cy="215" r="5"/></g></svg></div>'''

M_CLUTCH = bar('Clutch · study planner', 'Week 9') + '''<div class="clutch"><div class="plan">
<div class="d"><b>Mon</b><span class="blk a">Algorithms · revise trees</span></div>
<div class="d"><b>Tue</b><span class="blk b">Cloud · lab report</span></div>
<div class="d"><b>Wed</b><span class="blk a">Algorithms · quiz set</span></div>
<div class="d"><b>Thu</b><span class="blk c">Architecture · essay draft</span></div></div>
<div class="card2"><p class="h">Flashcard 4 of 12</p><p class="q">What makes an AVL tree rebalance?</p><span class="flip">Show answer</span></div></div>'''

M_MOCAP = bar('Motion capture · visualiser', 'Frame 248 of 1,200') + '''<div class="mocap"><div class="cams">
<div class="cam"><i>Camera 1</i><svg viewBox="0 0 100 70"><g stroke="#12B76A" stroke-width="2" fill="none" stroke-linecap="round"><circle cx="50" cy="14" r="5"/><path d="M50 19v20M50 25l-13 9M50 25l12 7M50 39l-9 20M50 39l10 19"/></g></svg></div>
<div class="cam"><i>Camera 2</i><svg viewBox="0 0 100 70"><g stroke="#12B76A" stroke-width="2" fill="none" stroke-linecap="round"><circle cx="46" cy="14" r="5"/><path d="M46 19l2 20M47 25l-9 11M47 25l14 5M48 39l-6 20M48 39l12 17"/></g></svg></div></div>
<div class="scene"><svg viewBox="0 0 240 200"><g stroke="#11111122" stroke-width="1"><path d="M20 170L120 130L220 170L120 195Z" fill="#11111108"/><path d="M70 150l100 32M45 160l100 30M95 140l100 34M120 130L20 170M150 141L50 182M185 156L85 189"/></g>
<g stroke="#111" stroke-width="3" fill="none" stroke-linecap="round"><circle cx="120" cy="38" r="9"/><path d="M120 47v52M120 60l-26 22M120 60l28 16M120 99l-16 54M120 99l20 52"/></g><g fill="#12B76A"><circle cx="120" cy="60" r="3.5"/><circle cx="94" cy="82" r="3.5"/><circle cx="148" cy="76" r="3.5"/><circle cx="120" cy="99" r="3.5"/><circle cx="104" cy="153" r="3.5"/><circle cx="140" cy="151" r="3.5"/></g></svg></div></div>'''


def img(src, scale=170):
    return f'<div class="shot mock"><div class="mwin"><img src="{src}" style="width:{scale}%"/></div></div>'


def mock(html):
    return f'<div class="shot mock"><div class="mwin">{html}</div></div>'


BUILDS = [
    ('Herbert Reach', 'A small business’s marketing department: writes ads, runs ads, answers leads, books jobs.', 'In development', img(A + 'reach.png', 200)),
    ('AI receptionist', 'Answers calls and messages, and books the appointment.', 'Demo', mock(M_RECEPTION)),
    ('Systems for five industries', 'Example systems for health, property, trades, hospitality and finance offices.', 'Demo', img(A + 'os.png', 240)),
    ('Booking platform for a barbershop', 'Bookings with deposits, reminders and a dashboard for the owner.', 'Ran live', mock(M_BOOKING)),
    ('Herbert Audit', 'The free AI audit as software: what each repeat job costs, written up.', 'In development', img(A + 'audit.png', 125)),
    ('Mind', 'A memory for AI assistants: every decision noted and loaded into the next session.', 'Running', mock(M_MIND)),
    ('Clutch', 'An AI study app for university students, built and shipped in about three weeks.', 'Retired', mock(M_CLUTCH)),
    ('Motion capture visualiser', 'Camera video, detected poses and a 3D scene together. A university project, with a team of five.', 'University', mock(M_MOCAP)),
]
FEATURE = ('Operations hub for a finance brokerage', 'Every client file on one board, documents chased, emails drafted for a person to approve, and financial documents read into a table.', 'Live')


def status(s):
    k = {'Live': 'live', 'Running': 'live', 'In development': 'dev'}.get(s, '')
    return f'<span class="tag {k}">{e(s)}</span>'


def card(n, d, s, visual, big=False):
    return f'<div class="card{" big" if big else ""}">{visual}<div class="cb"><div class="ch"><h3>{e(n)}</h3>{status(s)}</div><p>{e(d)}</p></div></div>'


feature = card(*FEATURE, f'<div class="shot"><img src="{POSTER}"/><span class="play">▶ Play demo <i>1:46</i></span></div>', big=True)
grid = feature + ''.join(card(n, d, s, v) for n, d, s, v in BUILDS)

PAGE = f'''{HEADER}
<section class="s first"><div class="sec"><div class="lv"><img class="round" src="{A}will.jpg"/><div class="lvtext">
<p class="hi">Hi, I’m Will.</p>
<p>I build software and AI for small businesses from Adelaide, and I build every system myself, so you deal with me from the first meeting to the day it goes live.</p>
<p>Below is some of what I’ve built: for clients, for my own business, and at university.</p>
<p class="mail">hello@herbert-aisolutions.com</p></div></div></div></section>
<section class="s"><div class="sec"><p class="label">Some of What I’ve Built</p><div class="grid">{grid}</div>
<p class="more">And more: a model that predicts how ASX announcements move a share price, a codebase visualiser, a lead and outreach engine, and university work in C++, .NET and Python.</p></div></section>
{CLOSE}'''

CSS = '''
*{box-sizing:border-box}
body{margin:0;background:#e9e8e3;font-family:Geist,system-ui,sans-serif;color:#111;width:1440px;padding:36px 0 50px}
.top{padding:0 60px 22px}
.top h1{font-size:28px;letter-spacing:-.03em;margin:0 0 10px}
.top p,.top li{font-size:16px;line-height:1.5;color:#3a3a3a;margin:0 0 5px;max-width:1280px}
.top ul{margin:4px 0 0;padding-left:20px}
.page{background:#FAFAF8;border-top:1px solid #1111111a;border-bottom:1px solid #1111111a}
header .in{max-width:1280px;margin:0 auto;height:76px;padding:0 48px;display:flex;align-items:center}
.logo{display:flex;align-items:center;gap:10px}.logo span{font-size:17px;font-weight:600;letter-spacing:-.02em}
nav{display:flex;gap:32px;margin-left:44px;font-size:14px;font-weight:500}
.btn{margin-left:auto;background:#111;color:#fff;padding:8px 16px;border-radius:8px;font-size:13px;font-weight:500}
.s{border-top:1px solid #1111111a}.s.first{border-top:0}
.sec{max-width:1280px;margin:0 auto;padding:88px 48px}
.s.first .sec{padding:72px 48px 88px}
.label{font-size:16px;font-weight:500;color:#555;margin:0 0 18px}
.label.dark{color:#ffffff99}
.lv{display:grid;grid-template-columns:300px 1fr;gap:64px;align-items:center;max-width:980px;margin:0 auto}
.round{width:300px;height:300px;border-radius:50%;object-fit:cover;display:block}
.lvtext p{font-size:19px;line-height:1.55;color:#333;margin:0 0 16px;max-width:54ch}
.lvtext .hi{font-size:44px;font-weight:700;letter-spacing:-.04em;color:#111;line-height:1;margin-bottom:22px}
.mail{font-size:16px!important;font-weight:500;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#1111114d;margin-bottom:0!important}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.card{background:#fff;border:1px solid #1111111a;border-radius:14px;overflow:hidden;display:flex;flex-direction:column}
.card.big{grid-column:span 2;grid-row:span 2}
.shot{position:relative;aspect-ratio:16/10;overflow:hidden;border-bottom:1px solid #11111114;background:#F1F0EC}
.card.big .shot{aspect-ratio:auto;flex:1;min-height:440px}
.shot>img{width:100%;height:100%;object-fit:cover;object-position:top left;display:block}
.mwin img{display:block;max-width:none}
.play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#111;color:#fff;border-radius:10px;padding:13px 19px;font-size:16px;font-weight:500}
.play i{font-style:normal;color:#ffffff99;font-family:monospace;font-size:13px;margin-left:8px}
.cb{padding:16px 18px 18px}
.ch{display:flex;justify-content:space-between;gap:12px;align-items:center}
h3{font-size:18px;font-weight:600;letter-spacing:-.015em;margin:0}
.card.big h3{font-size:22px}
.cb p{margin:6px 0 0;font-size:15px;line-height:1.45;color:#555}
.tag{flex-shrink:0;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;border:1px solid #11111126;color:#666;white-space:nowrap}
.tag.live{border-color:#12b76a66;color:#0d7a4a}
.tag.dev{border-color:#f5a62388;color:#9a5d00}
.more{margin:28px 0 0;font-size:17px;line-height:1.55;color:#555;max-width:70ch}
/* drawn mock-ups: one window idiom */
.mock{padding:18px 18px 0}
.mwin{background:#fff;border:1px solid #1111111f;border-bottom:0;border-radius:10px 10px 0 0;height:100%;overflow:hidden;font-size:11.5px;box-shadow:0 14px 40px -24px rgba(0,0,0,.35)}
.mbar{display:flex;justify-content:space-between;padding:8px 12px;border-bottom:1px solid #11111114;font-family:ui-monospace,Consolas,monospace;font-size:9.5px;color:#777}
.h{font-size:9.5px;color:#777;margin:0 0 6px;font-weight:500}
.chat{padding:12px 14px;display:flex;flex-direction:column;gap:7px}
.chat p{margin:0;max-width:78%;padding:7px 10px;border-radius:12px;line-height:1.35}
.chat .in{background:#F1F0EC;align-self:flex-start;border-bottom-left-radius:4px}
.chat .out{background:#111;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}
.chat .state{max-width:none;padding:6px 0 0;color:#0d7a4a;font-size:10.5px;display:flex;align-items:center;gap:6px;border-top:1px solid #11111114;border-radius:0;margin-top:3px}
.state i{width:7px;height:7px;border-radius:50%;background:#12B76A;display:inline-block}
.book{display:grid;grid-template-columns:1fr 1.1fr;gap:14px;padding:12px 14px}
.r{border:1px solid #1111111f;border-radius:8px;padding:7px 9px;margin-bottom:6px;display:flex;flex-direction:column;gap:1px}
.r span{color:#777;font-size:10px}.r.on{border-color:#111;box-shadow:inset 0 0 0 1px #111}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
.g span{border:1px solid #1111111f;border-radius:6px;padding:6px 0;text-align:center;font-size:10.5px}
.g .x{color:#bbb;text-decoration:line-through;background:#F7F6F3}.g .on{background:#111;color:#fff;border-color:#111}
.pay{display:inline-block;margin-top:9px;background:#111;color:#fff;border-radius:7px;padding:6px 10px;font-size:10.5px;font-weight:500}
.mind{display:grid;grid-template-columns:1.5fr 1fr;gap:6px;padding:10px 12px}
.n{display:grid;grid-template-columns:52px 1fr auto;gap:8px;padding:6px 0;border-bottom:1px solid #11111112;align-items:baseline}
.n b{font-size:9.5px;color:#777;font-weight:500}.n em{font-style:normal;font-size:9.5px;color:#999}
.graph{width:100%;height:150px}
.clutch{display:grid;grid-template-columns:1.4fr 1fr;gap:12px;padding:12px 14px}
.d{display:grid;grid-template-columns:30px 1fr;gap:6px;padding:4px 0;align-items:start}
.d b{font-size:10px;color:#777;font-weight:500;padding-top:5px}
.blk{display:block;border-radius:6px;padding:5px 8px;font-size:10.5px;margin-bottom:4px;border:1px solid #1111111f}
.blk.a{background:#F1F0EC}.blk.b{background:#fff}.blk.c{background:#F7F6F3}
.card2{border:1px solid #1111111f;border-radius:10px;padding:10px 12px;align-self:start}
.q{font-size:13px;font-weight:600;line-height:1.3;margin:0 0 10px}
.flip{display:inline-block;border:1px solid #11111133;border-radius:6px;padding:4px 8px;font-size:10px}
.mocap{display:grid;grid-template-columns:.8fr 1.2fr;gap:10px;padding:10px 12px}
.cams{display:grid;gap:8px}
.cam{background:#161616;border-radius:8px;position:relative;padding:4px}
.cam i{position:absolute;left:7px;top:5px;font-style:normal;font-size:8.5px;color:#fff9;font-family:ui-monospace,Consolas,monospace}
.cam svg{display:block;width:100%;height:62px}
.scene{border:1px solid #1111111f;border-radius:8px;background:#FBFBFA}
.scene svg{display:block;width:100%;height:150px}
.close{background:#111;color:#fff}
.sec2{max-width:1280px;margin:0 auto;padding:96px 48px 112px;display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
.closeh{color:#fff;font-size:68px;max-width:14ch;line-height:.98;font-weight:700;letter-spacing:-.04em;margin:0}
.form{background:#FAFAF8;border-radius:16px;padding:28px;display:grid;grid-template-columns:1fr 1fr;gap:16px}
.f{height:48px;border:1px solid #1111111f;border-radius:8px;background:#fff}
.fbtn{grid-column:1/-1;justify-self:start;background:#111;color:#fff;border-radius:10px;padding:13px 18px;font-size:15px;font-weight:500}
'''

TOP = '''<div class="top"><h1>About, option A, reviewed: the page as it would look</h1>
<ul>
<li><b>More builds found</b> in your resume and university folders: Mind, the motion capture visualiser, the ASX prediction model, and older university systems in C++, .NET and Python.</li>
<li><b>Similar ones merged:</b> the property and accounting demos are one card ("Systems for five industries"); the voice and message receptionists are one card; the cold email engine moved to the "And more" line.</li>
<li><b>Every card has a picture in one style:</b> four come from your own site and demo (the hub, Herbert Reach, the industry systems, the audit report) and five are drawn to match (receptionist, booking, Mind, Clutch, motion capture), each labelled as an example.</li>
<li><b>It reads as a selection:</b> "Below is some of what I've built", the label "Some of What I've Built", and "And more" underneath.</li>
<li>The photo is the one on file from your LinkedIn. Drawn at real size.</li>
</ul></div>'''

html = f'''<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>{CSS}</style></head><body>{TOP}<div class="page">{PAGE}</div></body></html>'''
OUT.write_text(html, encoding='utf-8')
print(OUT)
