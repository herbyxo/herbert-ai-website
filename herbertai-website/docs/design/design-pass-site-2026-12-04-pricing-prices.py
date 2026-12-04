# /pricing section 1, the prices: brief and three options (4 Dec 2026), the
# first section of Will's own pass of /pricing. Writes the .html beside this
# file; render it with headless Chrome at 1440 wide (see the ledger entry).
# The words are the live page's, so only the layout differs between options.
from pathlib import Path
from html import escape as e

OUT = Path(__file__).with_suffix('.html')

STEPS = [
    ('Free AI audit', 'Free', [
        'A meeting auditing how your business runs.',
        'A written report within two business days: the three jobs eating the most hours, what each costs you a year in your own figures, which one to hand over first, and the next jobs worth handing over, in order.',
        'Yours to keep whether or not you go further.',
    ]),
    ('Your first AI employee', '$3,500, fixed', [
        'One AI employee built for one job, working on your actual clients in 14 days, or it is free.',
        'The full $3,500 comes off a bigger build signed within 60 days.',
        'The first 30 days of hosting, support and AI running costs are included. After that: go ahead with the build, keep it running for $200 a month, or have it moved onto your own accounts with a written guide. If no choice is made by day 30 it is paused and your data is sent to you.',
    ]),
    ('AI operating system', 'From $25,000', [
        'The system your AI employees work in: files, messages, follow-ups and reports in one place your team works out of every day.',
        'Priced after the audit, as one fixed number with a written list of what is included and a delivery date.',
        'If the audit shows the saving would not comfortably cover the price, you are told so.',
    ]),
    ('Retainer', 'From $1,000 a month', [
        'Hosting, fixes when something breaks, a set number of small changes a month, and a limit on AI usage.',
        'Every month you get a short report: what the system handled, hours it saved, anything it got wrong, one improvement made and one proposed for next month.',
        'Month to month. Nothing switches off without being handed over to you first.',
    ]),
]

LOGO = '<svg viewBox="0 0 32 32" width="24" height="24"><rect width="32" height="32" rx="7" fill="#0A0A0A"/><text x="50%" y="24" font-family="Geist" font-weight="700" font-size="22" letter-spacing="-1" fill="#F5F0E5" text-anchor="middle">h</text><circle cx="24.5" cy="8.5" r="2.4" fill="#00FF88"/></svg>'
HEADER = f'<header><div class="in"><div class="logo">{LOGO}<span>Herbert AI</span></div><nav><span>How It Works</span><span>Pricing</span><span>About</span></nav><span class="btn">Free AI Audit →</span></div></header>'
TOP = '<p class="label">Pricing</p><h1>The audit is free. The rest is fixed.</h1><p class="lead">Four steps, taken in order, each priced before you take it. No hourly billing, and nothing to pay before you have seen what it would save you.</p>'


def facts(lines, cls='facts'):
    return f'<ul class="{cls}">' + ''.join(f'<li>{e(l)}</li>' for l in lines) + '</ul>'


def option_a():
    rows = ''.join(
        f'<li class="row"><div><p class="step">Step {i + 1}</p><h2>{e(t)}</h2><p class="price">{e(p)}</p></div>{facts(f)}</li>'
        for i, (t, p, f) in enumerate(STEPS))
    return f'{TOP}<ol class="rows">{rows}</ol>'


def option_b():
    big = ''.join(
        f'<div class="panel"><p class="step">Step {i + 1}</p><h2>{e(t)}</h2><p class="price big">{e(p)}</p>{facts(f)}</div>'
        for i, (t, p, f) in enumerate(STEPS[:2]))
    small = ''.join(
        f'<div class="later-item"><div class="later-head"><h3>{e(t)}</h3><p class="price">{e(p)}</p></div>{facts(f, "facts small")}</div>'
        for t, p, f in STEPS[2:])
    return (f'{TOP}<p class="sub">Where you start</p><div class="panels">{big}</div>'
            f'<p class="sub later-label">What can follow, priced after the audit</p><div class="later">{small}</div>')


def option_c():
    stops = [
        ('One meeting', 'Free AI audit', 'Free'),
        ('Two business days', 'Your written report', 'Included'),
        ('Day 14', 'Your first AI employee, live', '$3,500, fixed'),
        ('After', 'AI operating system', 'From $25,000'),
        ('Ongoing', 'Retainer', 'From $1,000 a month'),
    ]
    line = ''.join(f'<div class="stop"><span class="dot"></span><p class="when">{e(w)}</p><h3>{e(t)}</h3><p class="price">{e(p)}</p></div>' for w, t, p in stops)
    cols = ''.join(f'<div><p class="colhead">{e(t)}</p>{facts(f, "facts small")}</div>' for t, p, f in STEPS)
    return f'{TOP}<div class="timeline"><div class="track"></div>{line}</div><div class="cols4">{cols}</div>'


OPTIONS = [
    ('A. Four steps in rows', 'What ships today. Each step is a row: its name and price on the left, its three facts on the right, the home page\'s How It Works idiom. Every price gets the same weight, so $25,000 reads as loudly as $3,500.', option_a(), False),
    ('B. Where you start, then what can follow', 'The audit and the first AI employee as two large panels, the two things an owner actually signs up for. The operating system and the retainer sit below, smaller, under "What can follow, priced after the audit". The $25,000 is still there, but it reads as a later step, not the ask.', option_b(), True),
    ('C. One line in time', 'The /pilot timeline\'s idiom: five stops on one line, from the meeting to the retainer, each with its price, and the facts for each step in four columns underneath. Shows the order as time, but the facts sit away from their prices.', option_c(), False),
]

CSS = '''
*{box-sizing:border-box}
body{margin:0;background:#e9e8e3;font-family:Geist,system-ui,sans-serif;color:#111;width:1440px;padding:44px 0 60px}
.intro{padding:0 80px;max-width:1300px}
.intro h1{font-size:30px;letter-spacing:-.03em;margin:0 0 14px}
.intro h4{font-size:17px;margin:20px 0 6px;font-weight:600}
.intro p,.intro li{font-size:16px;line-height:1.5;color:#3a3a3a;margin:0 0 6px}
.intro ul{margin:0;padding-left:20px}
.opt{margin-top:46px}
.optname{padding:0 80px;margin-bottom:12px;display:flex;gap:14px;align-items:baseline}
.optname b{font-size:23px;letter-spacing:-.02em;white-space:nowrap}
.optname em{font-style:normal;font-size:13px;font-weight:600;background:#111;color:#fff;border-radius:6px;padding:3px 8px;white-space:nowrap}
.optname span{font-size:16px;color:#555;line-height:1.45}
.page{background:#FAFAF8;border-top:1px solid #1111111a;border-bottom:1px solid #1111111a}
header .in{max-width:1280px;margin:0 auto;height:76px;padding:0 48px;display:flex;align-items:center}
.logo{display:flex;align-items:center;gap:10px}.logo span{font-size:17px;font-weight:600;letter-spacing:-.02em}
nav{display:flex;gap:32px;margin-left:44px;font-size:14px;font-weight:500}
.btn{margin-left:auto;background:#111;color:#fff;padding:8px 16px;border-radius:8px;font-size:13px;font-weight:500}
.sec{max-width:1280px;margin:0 auto;padding:80px 48px 96px}
.label{font-size:16px;font-weight:500;color:#555;margin:0 0 16px}
.sec h1{font-size:63px;font-weight:700;letter-spacing:-.045em;line-height:.95;max-width:14ch;margin:0;text-wrap:balance}
.lead{margin:28px 0 0;max-width:60ch;font-size:18px;line-height:1.55;color:#555}
.step{font-size:15px;font-weight:500;color:#777;margin:0}
h2{margin:4px 0 0;font-size:32px;font-weight:600;letter-spacing:-.025em;line-height:1.1}
.price{margin:8px 0 0;font-size:20px;font-weight:600;letter-spacing:-.01em}
.price.big{font-size:40px;letter-spacing:-.03em;margin-top:10px}
.facts{list-style:none;margin:0;padding:0}
.facts li{border-top:1px solid #1111111a;padding:12px 0;font-size:16px;line-height:1.55;color:#555}
.facts li:first-child{border-top:0;padding-top:0}.facts li:last-child{padding-bottom:0}
.facts.small li{font-size:15px;padding:9px 0}
.facts.small li:first-child{padding-top:0}
.rows{list-style:none;margin:56px 0 0;padding:0;border-bottom:1px solid #1111111f}
.row{display:grid;grid-template-columns:.8fr 1.2fr;column-gap:56px;border-top:1px solid #1111111f;padding:40px 0}
.sub{font-size:16px;font-weight:500;color:#555;margin:56px 0 16px}
.panels{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.panel{background:#fff;border:1px solid #1111111a;border-radius:16px;padding:32px 32px 30px}
.panel .facts{margin-top:24px;border-top:1px solid #1111111a;padding-top:20px}
.later-label{margin-top:48px}
.later{display:grid;grid-template-columns:1fr 1fr;column-gap:56px;border-top:1px solid #1111111f;padding-top:24px}
.later-head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:14px}
h3{margin:0;font-size:22px;font-weight:600;letter-spacing:-.02em}
.later-head .price{margin:0;font-size:18px}
.timeline{position:relative;display:grid;grid-template-columns:repeat(5,1fr);gap:24px;margin-top:64px}
.track{position:absolute;left:0;right:0;top:5px;border-top:2px solid #111}
.stop{position:relative;padding-top:28px}
.dot{position:absolute;top:0;left:0;width:12px;height:12px;border-radius:50%;background:#111}
.when{margin:0;font-size:14px;color:#777;font-weight:500}
.stop h3{margin-top:6px;font-size:21px}
.stop .price{font-size:18px;margin-top:6px}
.cols4{display:grid;grid-template-columns:repeat(4,1fr);gap:32px;margin-top:48px;border-top:1px solid #1111111f;padding-top:24px}
.colhead{margin:0 0 10px;font-size:15px;font-weight:600}
'''

INTRO = '''<div class="intro">
<h1>/pricing, section 1: how the four prices are shown</h1>
<h4>What this page is</h4>
<p>The page an owner opens to see what it costs before giving an hour to the audit. They reach it from the header, from the home page's "See how it's priced" and from the questions on How It Works. It shows the four prices in order, then the money questions, then the audit form.</p>
<h4>Who reads it, and what is known</h4>
<ul>
<li>An owner or office manager of a 3 to 20 person business, finance firms first under the 100 day plan, arriving with two questions: what will this cost me, and what is the catch.</li>
<li>The $25,000 floor put a clinic owner off on the 29 Oct call; the $3,500 did not. The 16 Sep decision still stands: publish the prices, smallest first.</li>
<li>What they actually say yes to first is the free audit and then the $3,500 AI employee. The operating system is priced after the audit, and the owner is told if the saving would not cover it.</li>
</ul>
<h4>The question</h4>
<p>How the four prices sit, so an owner sees the first step is free and the second is $3,500 fixed, and reads the $25,000 as a later step rather than the ask. The words are the live page's in all three, so only the layout differs.</p>
</div>'''


def page(body):
    return f'<div class="page">{HEADER}<div class="sec">{body}</div></div>'


html = ['<!doctype html><html><head><meta charset="utf-8">',
        '<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap" rel="stylesheet">',
        f'<style>{CSS}</style></head><body>', INTRO]
for name, desc, body, rec in OPTIONS:
    tag = '<em>Recommended</em>' if rec else ''
    html.append(f'<div class="opt"><div class="optname"><b>{e(name)}</b>{tag}<span>{e(desc)}</span></div>{page(body)}</div>')
html.append('</body></html>')
OUT.write_text('\n'.join(html), encoding='utf-8')
print(OUT)
