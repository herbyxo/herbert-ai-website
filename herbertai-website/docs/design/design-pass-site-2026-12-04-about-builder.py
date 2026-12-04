# /about as Will's page with everything he has built: three options from the
# three references Will liked (4 Dec 2026: Marc Lou's cards, then "I like Peter
# Levels one as well", and Lee Robinson's). Each option is the whole page at
# 1440 drawn at 43%. The two that borrow Levels and Lee Robinson speak as Will
# ("I"), as those pages do, which the site has not done since 30 Oct 2026
# (third person); the third keeps the third person. Grey boxes mark the photo
# and the screenshots still to capture. Writes the .html beside this file.
from pathlib import Path
from html import escape as e

OUT = Path(__file__).with_suffix('.html')
A = 'assets-2026-12-04/'
POSTER = '../../public/video/finance-os-demo-poster.jpg'

BUILDS = [
    ('Operations hub for a finance brokerage', 'Every client file on one board, documents chased, emails drafted for approval', 'Live', POSTER),
    ('Herbert Reach', 'A small business’s marketing department: writes ads, runs ads, books jobs', 'In development', None),
    ('Herbert Audit', 'The free AI audit as software', 'In development', None),
    ('Cold email engine', 'Finds businesses, writes to each and sends from five mailboxes', 'Running', None),
    ('AI receptionist', 'Answers enquiries and books appointments, by message or phone', 'Demo', None),
    ('Property manager dashboard', 'Maintenance requests, tenants and owners in one place', 'Demo', A + 'prop.png'),
    ('Accounting practice', 'Chases clients for tax time documents', 'Demo', A + 'acct.png'),
    ('Barbershop booking platform', 'Bookings with deposits, reminders and an owner dashboard', 'Ran live, ended', None),
]
ALSO = [('Clutch', 'An AI study app for university students', 'Retired'), ('Orbit', 'A codebase drawn as a map you can talk to', 'Retired')]

LOGO = '<svg viewBox="0 0 32 32" width="24" height="24"><rect width="32" height="32" rx="7" fill="#0A0A0A"/><text x="50%" y="24" font-family="Geist" font-weight="700" font-size="22" letter-spacing="-1" fill="#F5F0E5" text-anchor="middle">h</text><circle cx="24.5" cy="8.5" r="2.4" fill="#00FF88"/></svg>'
HEADER = f'<header><div class="in"><div class="logo">{LOGO}<span>Herbert AI</span></div><nav><span>How It Works</span><span>Pricing</span><span>About</span></nav><span class="btn">Free AI Audit →</span></div></header>'
CLOSE = '<section class="close"><div class="sec2"><div><p class="label dark">Book the Audit</p><h2 class="closeh">Got a job eating your time and money?</h2></div><div class="form"><div class="f"></div><div class="f"></div><div class="f"></div><div class="f"></div><span class="fbtn">Book a free AI audit →</span></div></div></section>'


def shot(src, label='Screenshot to capture', cls='shot'):
    if src:
        return f'<div class="{cls}"><img src="{src}"/></div>'
    return f'<div class="{cls} empty"><span>{label}</span></div>'


def status(s):
    k = {'Live': 'live', 'Running': 'live', 'In development': 'dev', 'Demo': 'demo'}.get(s, 'ret')
    return f'<span class="tag {k}">{e(s)}</span>'


def cards(first_big=True):
    out = []
    for i, (n, d, s, img) in enumerate(BUILDS):
        big = ' big' if first_big and i == 0 else ''
        out.append(f'<div class="card{big}">{shot(img)}<div class="cb"><div class="ch"><h3>{e(n)}</h3>{status(s)}</div><p>{e(d)}</p></div></div>')
    also = ''.join(f'<li><b>{e(n)}</b> {e(d)} {status(s)}</li>' for n, d, s in ALSO)
    return f'<div class="grid">{"".join(out)}</div><p class="label also">Also Built</p><ul class="alsolist">{also}</ul>'


def sec(inner, first=False):
    return f'<section class="s{" first" if first else ""}"><div class="sec">{inner}</div></section>'


def option_levels():
    intro = ('<div class="lv"><div class="round"><span>Will’s photo</span></div><div class="lvtext">'
             '<p class="hi">Hi, I’m Will.</p>'
             '<p>I build software and AI for small businesses, from Adelaide, and I build every system myself, from the first meeting to the day it goes live.</p>'
             '<p>So far: an operations hub for a finance brokerage, Herbert Reach, Herbert Audit, a cold email engine, AI receptionists and a booking platform for a barbershop.</p>'
             '<p class="mail">hello@herbert-aisolutions.com</p></div></div>')
    return sec(intro, True) + sec(f'<p class="label">What I’ve Built</p>{cards()}') + CLOSE


def option_lee():
    built = ''.join(f'<li><span class="nm">{e(n)}</span><span class="ds">{e(d)}</span>{status(s)}</li>' for n, d, s, _ in BUILDS)
    also = ''.join(f'<li><span class="nm">{e(n)}</span><span class="ds">{e(d)}</span>{status(s)}</li>' for n, d, s in ALSO)
    page = ('<div class="lee"><div><h1 class="name">Will Herbert</h1>'
            '<p class="bio">I build software and AI for small businesses from Adelaide. I run the audit, build the system and hand it over myself, with no account manager in between.</p>'
            '<p class="bio">It started with AI receptionists for tradies. The same patterns fit a barbershop, a finance brokerage and any office where a repetitive job eats someone’s week, so that is what I build now.</p>'
            f'<p class="label lst">Built</p><ul class="list">{built}</ul><p class="label lst">Also Built</p><ul class="list">{also}</ul></div>'
            '<div class="tall"><span>Will’s photo</span></div></div>')
    return sec(page, True) + CLOSE


def option_third():
    intro = ('<div class="introgrid"><div><p class="label">About</p><h1>Will Herbert builds the software small businesses run on.</h1>'
             '<p class="lead">Herbert AI is built in Adelaide by Will Herbert, who builds every system himself, from the first audit to the day it goes live.</p></div>'
             '<div class="photo"><span>Will’s photo</span></div></div>')
    return sec(intro, True) + sec(f'<p class="label">What Will Has Built</p>{cards()}') + CLOSE


OPTIONS = [
    ('A. Levels: you first, in your words', 'A big round photo beside a short note from you that names what you’ve built, then a card for every build (Marc Lou’s idea). Speaks as “I”.', option_levels(), True),
    ('B. Lee Robinson: name, bio, a list', 'Your name as the heading, two short paragraphs, then every build as one line in a list, with a tall photo beside it. No cards. Speaks as “I”.', option_lee(), False),
    ('C. The site’s voice', 'Today’s heading in the third person with the photo beside it, then a card for every build. Keeps the site’s rule since 30 Oct that it never says “I”.', option_third(), False),
]

CSS = '''
*{box-sizing:border-box}
body{margin:0;background:#e9e8e3;font-family:Geist,system-ui,sans-serif;color:#111;width:2000px;padding:44px 50px 60px}
.top h1{font-size:30px;letter-spacing:-.03em;margin:0 0 10px;max-width:none}
.top p{font-size:16.5px;line-height:1.5;color:#3a3a3a;margin:0 0 6px;max-width:1750px}
.row{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:26px;align-items:start}
.oname{font-size:20px;font-weight:700;margin:0 0 4px;display:flex;gap:10px;align-items:center;letter-spacing:-.02em}
.oname em{font-style:normal;font-size:12px;font-weight:600;background:#111;color:#fff;border-radius:6px;padding:2px 7px}
.odesc{font-size:15px;color:#555;margin:0 0 12px;line-height:1.4;min-height:64px}
.frame{border:1px solid #1111111a;border-radius:8px;overflow:hidden;background:#FAFAF8}
.page{width:1440px;zoom:.4318}
header .in{max-width:1280px;margin:0 auto;height:76px;padding:0 48px;display:flex;align-items:center}
.logo{display:flex;align-items:center;gap:10px}.logo span{font-size:17px;font-weight:600;letter-spacing:-.02em}
nav{display:flex;gap:32px;margin-left:44px;font-size:14px;font-weight:500}
.btn{margin-left:auto;background:#111;color:#fff;padding:8px 16px;border-radius:8px;font-size:13px;font-weight:500}
.s{border-top:1px solid #1111111a}.s.first{border-top:0}
.sec{max-width:1280px;margin:0 auto;padding:88px 48px}
.s.first .sec{padding-top:80px}
.label{font-size:16px;font-weight:500;color:#555;margin:0 0 18px}
.label.dark{color:#ffffff99}
h1{font-size:63px;font-weight:700;letter-spacing:-.045em;line-height:.95;margin:0;max-width:16ch;text-wrap:balance}
h3{font-size:19px;font-weight:600;letter-spacing:-.015em;margin:0}
.lead{margin:28px 0 0;max-width:56ch;font-size:18px;line-height:1.55;color:#555}
.introgrid{display:grid;grid-template-columns:1fr 360px;gap:64px;align-items:center}
.photo,.round,.tall,.shot.empty{background:repeating-linear-gradient(135deg,#e7e5df 0 14px,#efede8 14px 28px);border:1px dashed #11111140;display:flex;align-items:center;justify-content:center}
.photo span,.round span,.tall span,.shot.empty span{font-size:15px;font-weight:600;color:#666;background:#FAFAF8;padding:6px 10px;border-radius:6px}
.photo{height:420px;border-radius:16px}
.lv{display:grid;grid-template-columns:340px 1fr;gap:64px;align-items:center;max-width:1000px;margin:0 auto}
.round{width:340px;height:340px;border-radius:50%}
.lvtext p{font-size:19px;line-height:1.55;color:#333;margin:0 0 16px;max-width:52ch}
.lvtext .hi{font-size:30px;font-weight:700;letter-spacing:-.03em;color:#111}
.mail{font-size:16px!important;font-weight:500;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#1111114d}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.card{background:#fff;border:1px solid #1111111a;border-radius:14px;overflow:hidden}
.card.big{grid-column:span 2;grid-row:span 2}
.shot{height:170px;overflow:hidden;border-bottom:1px solid #11111114}
.card.big .shot{height:440px}
.shot img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.shot.empty{border:0;border-bottom:1px dashed #11111140}
.cb{padding:16px 18px 18px}
.ch{display:flex;justify-content:space-between;gap:12px;align-items:center}
.cb p{margin:6px 0 0;font-size:15px;line-height:1.45;color:#555}
.tag{flex-shrink:0;display:inline-block;font-size:12px;font-weight:600;border-radius:999px;padding:2px 9px;border:1px solid #11111126;color:#444;white-space:nowrap}
.tag.live{border-color:#12b76a66;color:#0d7a4a}
.tag.dev{border-color:#f5a62388;color:#9a5d00}
.tag.ret{color:#777}
.also{margin-top:36px}
.alsolist{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.alsolist li{font-size:16px;color:#555;display:flex;gap:10px;align-items:center}
.alsolist b{color:#111}
.lee{display:grid;grid-template-columns:1fr 420px;gap:72px;align-items:start}
.name{font-size:56px;max-width:none}
.bio{font-size:18px;line-height:1.6;color:#333;margin:24px 0 0;max-width:58ch}
.lst{margin-top:44px}
.list{list-style:none;margin:0;padding:0;border-top:1px solid #1111111f}
.list li{display:grid;grid-template-columns:290px 1fr auto;gap:18px;align-items:center;padding:12px 0;border-bottom:1px solid #11111114}
.list .nm{font-size:16px;font-weight:600}
.list .ds{font-size:15px;color:#555}
.tall{height:760px;border-radius:16px;position:sticky;top:20px}
.close{background:#111;color:#fff}
.sec2{max-width:1280px;margin:0 auto;padding:96px 48px 112px;display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
.closeh{color:#fff;font-size:68px;max-width:14ch;line-height:.98;font-weight:700;letter-spacing:-.04em;margin:0}
.form{background:#FAFAF8;border-radius:16px;padding:28px;display:grid;grid-template-columns:1fr 1fr;gap:16px}
.f{height:48px;border:1px solid #1111111f;border-radius:8px;background:#fff}
.fbtn{grid-column:1/-1;justify-self:start;background:#111;color:#fff;border-radius:10px;padding:13px 18px;font-size:15px;font-weight:500}
'''

TOP = '''<div class="top"><h1>About: your page, and everything you've built</h1>
<p>Three options from the three pages you liked: Pieter Levels (a big photo and a short note naming what he built), Lee Robinson (name, bio, a plain list) and Marc Lou (a card for every build). A and B speak as you ("I"), as those pages do; the site has spoken in the third person since 30 Oct, and C keeps that. Grey boxes mark your photo and the screenshots still to capture. Each is the whole page, drawn at 43%.</p></div>'''

parts = ['<!doctype html><html><head><meta charset="utf-8">',
         '<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap" rel="stylesheet">',
         f'<style>{CSS}</style></head><body>', TOP, '<div class="row">']
for name, desc, body, rec in OPTIONS:
    tag = '<em>Recommended</em>' if rec else ''
    parts.append(f'<div><p class="oname">{e(name)}{tag}</p><p class="odesc">{e(desc)}</p><div class="frame"><div class="page">{HEADER}{body}</div></div></div>')
parts.append('</div></body></html>')
OUT.write_text('\n'.join(parts), encoding='utf-8')
print(OUT)
