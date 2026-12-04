# /pricing section 1, the prices: the details pass (4 Dec 2026), straight after
# B was built (Will: "B, start then follow"). Three details, three ways each,
# drawn from the built section's sizes with the live words. Writes the .html
# beside this file; render with headless Chrome at 2000 wide.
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


def facts(lines, small=False):
    return f'<ul class="facts{" small" if small else ""}">' + ''.join(f'<li>{e(l)}</li>' for l in lines) + '</ul>'


def block(title1='Free AI audit', numbers='two', align='today', head_only=False):
    """The built section: two panels, then the two later steps."""
    panels = ''
    for i, (t, p, f) in enumerate(STEPS[:2]):
        t = title1 if i == 0 else t
        step = f'<p class="step">Step {i + 1}</p>' if numbers in ('two', 'four') else ''
        body = '' if head_only else f'<div class="pf">{facts(f)}</div>'
        panels += f'<div class="panel">{step}<h2>{e(t)}</h2><p class="price big">{e(p)}</p>{body}</div>'
    if head_only:
        return f'<div class="panels one">{panels.split("</div>", 1)[0]}</div></div>'
    later = ''
    for j, (t, p, f) in enumerate(STEPS[2:]):
        step = f'<p class="step">Step {j + 3}</p>' if numbers == 'four' else ''
        later += f'<div class="li">{step}<div class="lh"><h3>{e(t)}</h3><p class="price">{e(p)}</p></div>{facts(f, True)}</div>'
    return (f'<p class="sub">Where you start</p><div class="panels">{panels}</div>'
            f'<p class="sub later-label">What can follow, priced after the audit</p><div class="later {align}">{later}</div>')


DETAILS = [
    ('1. "Free" twice in the first panel',
     'The panel says "Free AI audit" and then "Free" in large type under it, so the one fact is said twice, side by side.',
     [('1. Today', 'The product\'s name as the site uses it ("Free AI Audit" in the header), then the price.', block(head_only=True), False),
      ('2. "AI audit", then "Free"', 'The title names the step and the price says it is free, once. Matches the second panel: a name, then its price.', block(title1='AI audit', head_only=True), True),
      ('3. "The audit", then "Free"', 'Plainer still, in the heading\'s own words ("The audit is free").', block(title1='The audit', head_only=True), False)]),
    ('2. Step numbers',
     'The two panels say Step 1 and Step 2, the two below have none, and the line under the heading says "Four steps, taken in order".',
     [('1. Today', 'Step 1 and Step 2 on the panels, none below.', block(), False),
      ('2. Number all four', 'Step 3 and Step 4 above the two below, matching "Four steps".', block(numbers='four'), False),
      ('3. No numbers', '"Where you start" and "What can follow" already say the order; the panels open on their names.', block(numbers='none'), True)]),
    ('3. Where the two below line up',
     'The panels split the width with a 24px gap; the two below split it with a 56px gap, so the second column starts 15px to the right of the second panel. The red lines mark the edges.',
     [('1. Today', 'Their own columns, 56px apart.', block(), False),
      ('2. On the panels\' edges', 'The same split as the panels, so each later step sits under its panel\'s edge.', block(align='edges'), True),
      ('3. On the panels\' text', 'Indented 32px, so each later step\'s words line up with the words inside the panel above it.', block(align='text'), False)]),
]

CSS = '''
*{box-sizing:border-box}
body{margin:0;background:#e9e8e3;font-family:Geist,system-ui,sans-serif;color:#111;width:2000px;padding:44px 60px 60px}
.top h1{font-size:30px;letter-spacing:-.03em;margin:0 0 10px}
.top p{font-size:17px;line-height:1.5;color:#3a3a3a;margin:0 0 6px;max-width:1500px}
.detail{margin-top:44px}
.detail h4{font-size:24px;letter-spacing:-.02em;margin:0 0 6px}
.detail>p{font-size:17px;color:#444;margin:0 0 16px;max-width:1500px;line-height:1.45}
.row{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.opt{min-width:0}
.oname{font-size:17px;font-weight:600;margin:0 0 4px;display:flex;gap:10px;align-items:center}
.oname em{font-style:normal;font-size:12px;font-weight:600;background:#111;color:#fff;border-radius:6px;padding:2px 7px}
.odesc{font-size:15px;color:#555;margin:0 0 10px;line-height:1.4;min-height:42px}
.frame{background:#FAFAF8;border:1px solid #1111111a;border-radius:8px;overflow:hidden}
.scale{width:1184px;zoom:.5;padding:40px 0 48px;margin:0 auto}
.scale.big{zoom:.52}
.wrap{padding:0 48px;position:relative}
.sub{font-size:16px;font-weight:500;color:#555;margin:0 0 16px}
.later-label{margin-top:48px}
.panels{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.panels.one{grid-template-columns:1fr}
.panel{background:#fff;border:1px solid #1111111a;border-radius:16px;padding:32px}
.step{font-size:15px;font-weight:500;color:#777;margin:0 0 4px}
h2{margin:0;font-size:32px;font-weight:600;letter-spacing:-.025em;line-height:1.1}
.price{margin:8px 0 0;font-size:20px;font-weight:600;letter-spacing:-.01em}
.price.big{font-size:40px;letter-spacing:-.03em;margin-top:10px;line-height:1.1}
.pf{margin-top:24px;border-top:1px solid #1111111a;padding-top:20px}
.facts{list-style:none;margin:0;padding:0}
.facts li{border-top:1px solid #1111111a;padding:12px 0;font-size:16px;line-height:1.55;color:#555}
.facts li:first-child{border-top:0;padding-top:0}.facts li:last-child{padding-bottom:0}
.facts.small li{font-size:15px;padding:10px 0}.facts.small li:first-child{padding-top:0}
.later{display:grid;grid-template-columns:1fr 1fr;column-gap:56px;border-top:1px solid #1111111f;padding-top:24px}
.later.edges{column-gap:24px}
.later.text{column-gap:24px}.later.text .li{padding:0 32px}
.lh{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:14px}
h3{margin:0;font-size:22px;font-weight:600;letter-spacing:-.02em}
.lh .price{margin:0;font-size:18px}
.guide{position:absolute;top:-20px;bottom:-20px;border-left:2px dashed #d33}
'''

GUIDES = '''<script>
document.fonts.ready.then(() => {
  document.querySelectorAll('.guides .wrap').forEach((w) => {
    const p = w.querySelectorAll('.panel')[1]
    if (!p) return
    const g = document.createElement('div')
    g.className = 'guide'
    g.style.left = p.offsetLeft + 'px'
    w.appendChild(g)
  })
})
</script>'''

parts = ['<!doctype html><html><head><meta charset="utf-8">',
         '<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap" rel="stylesheet">',
         f'<style>{CSS}</style></head><body>',
         '<div class="top"><h1>/pricing, section 1: the details</h1>'
         '<p>B is built: the audit and the first AI employee as two large panels under "Where you start", the operating system and the retainer below under "What can follow, priced after the audit". Three details are left, three ways each, drawn at half size with the live words. Answer with three numbers, for example 2, 3, 2.</p></div>']
for i, (name, why, opts) in enumerate(DETAILS):
    cls = 'guides' if i == 2 else ''
    cells = ''
    for oname, odesc, body, rec in opts:
        tag = '<em>Recommended</em>' if rec else ''
        cells += f'<div class="opt"><p class="oname">{e(oname)}{tag}</p><p class="odesc">{e(odesc)}</p><div class="frame {cls}"><div class="scale"><div class="wrap">{body}</div></div></div></div>'
    parts.append(f'<div class="detail"><h4>{e(name)}</h4><p>{e(why)}</p><div class="row">{cells}</div></div>')
parts.append(GUIDES + '</body></html>')
OUT.write_text('\n'.join(parts), encoding='utf-8')
print(OUT)
