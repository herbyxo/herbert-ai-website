# /pricing, the words (4 Dec 2026). Will: "we're not done on the pricing page.
# There's still the actual text on it." Every line on the page read cold against
# the charter's wording rules (CHARTER.md, "The wording: plain facts") and the
# Lines register for the headings. Each change is a numbered row, today against
# proposed, with its reason; what stays is listed with its reason. Facts checked
# against business/sales/engagement-process.md (day 30, the usage cap) and the
# pilot run sheet. Writes the .html beside this file; render at 1440 wide.
from pathlib import Path
from html import escape as e

OUT = Path(__file__).with_suffix('.html')

CHANGES = [
    ('Line under the heading',
     'Four steps, taken in order, each priced before you take it. No hourly billing, and nothing to pay before you have seen what it would save you.',
     'No hourly billing, and nothing to pay until you have seen what it would save you.',
     'The panels now show the steps and their order, and "taken in order" no longer matches "What can follow". "Priced before you take it" is the heading\'s "The rest is fixed", said again.'),
    ('AI audit, second row',
     'A written report within two business days: the three jobs eating the most hours, what each costs you a year in your own figures, which one to hand over first, and the next jobs worth handing over, in order.',
     'A written report within two business days.\nThe three jobs eating the most hours, what each costs you a year in your own figures, and which to hand over first.',
     'One row carried five things. Split in two; "the next jobs worth handing over" goes, since the three jobs and which comes first already say what the report is for.'),
    ('AI employee, first row',
     'One AI employee built for one job, working on your actual clients in 14 days, or it is free.',
     'Software built for one office job, working on your actual clients in 14 days, or it is free.',
     'Nothing on the page says what an AI employee is (the charter\'s rule 8: a coined term in plain words the first time).'),
    ('AI employee, after day 30',
     'The first 30 days of hosting, support and AI running costs are included. After that: go ahead with the build, keep it running for $200 a month, or have it moved onto your own accounts with a written guide. If no choice is made by day 30 it is paused and your data is sent to you.',
     'The first 30 days of hosting, support and AI running costs are included.\nAfter that, $200 a month to keep it running, or it is moved onto your own accounts with a written guide. Nothing is charged unless you choose.',
     'Three sentences in one row, split in two. The pause clause said as what it means for the owner: no choice, no charge (true: no answer by day 30 means paused, never a free extension, engagement-process.md). "Go ahead with the build" is the row below it.'),
    ('AI employee, row order',
     'The full $3,500 comes off a bigger build signed within 60 days. (second row)',
     'The same words, moved to the last row.',
     'Reads in order: what it is, the first 30 days, after that, then the credit toward a bigger build.'),
    ('Label over the two below',
     'What can follow, priced after the audit',
     'What can follow',
     'The operating system\'s own row says "Priced after the audit", so the label said it twice, and the retainer is not priced by the audit.'),
    ('Retainer, first row',
     'Hosting, fixes when something breaks, a set number of small changes a month, and a limit on AI usage.',
     'Hosting, fixes when something breaks, a set number of small changes a month, and AI running costs up to a set limit.',
     '"A limit on AI usage" reads as a restriction. What it means is the AI running costs are included up to a cap (engagement-process.md).'),
    ('Retainer, second row',
     'Every month you get a short report: what the system handled, hours it saved, anything it got wrong, one improvement made and one proposed for next month.',
     'A short report every month: what the system handled, the hours it saved, anything it got wrong, one improvement made and one proposed.',
     'One grammar with the rows beside it, which open on the thing, not on "you get" (rule 2).'),
    ('Questions',
     'Seven money questions, in runs of four and three.',
     'Eight: "What happens if Herbert AI stops?" added from the shared list.',
     'The two runs end level, as /pilot\'s were set to (21 Nov), and it is the question an owner asks before paying a one-person business.'),
]

KEPT = [
    ('Pricing', 'The label.'),
    ('The audit is free. The rest is fixed.', 'Two plain beats, said the way an owner would. The one doubt was "fixed", which on a pricing page reads as a fixed price. The clearer "The audit is free. Every price after it is fixed." was weighed and is longer for the same meaning.'),
    ('Where you start', 'Says what the two panels are.'),
    ('A meeting auditing how your business runs. / Yours to keep whether or not you go further.', 'The audit\'s other two rows, plain facts.'),
    ('The full $3,500 comes off a bigger build signed within 60 days.', 'Moved, not changed (row 5).'),
    ('The operating system\'s three rows', 'Each says one thing, and "If the audit shows the saving would not comfortably cover the price, you are told so" is the line that makes the $25,000 safe to read.'),
    ('Month to month. Nothing switches off without being handed over to you first.', 'The retainer\'s last row.'),
    ('Questions / What you pay, and when.', 'The questions\' label and heading.'),
    ('Book the Audit / Got a job eating your time and money?', 'The close on every page, your own line (20 Oct).'),
]

CSS = '''
*{box-sizing:border-box}
body{margin:0;background:#e9e8e3;font-family:Geist,system-ui,sans-serif;color:#111;width:1440px;padding:44px 60px 60px}
h1{font-size:30px;letter-spacing:-.03em;margin:0 0 10px}
.top p{font-size:17px;line-height:1.5;color:#3a3a3a;margin:0 0 6px;max-width:1250px}
h2{font-size:22px;letter-spacing:-.02em;margin:34px 0 12px}
table{width:100%;border-collapse:collapse;background:#FAFAF8;border:1px solid #1111111a;border-radius:10px;overflow:hidden}
th{text-align:left;font-size:13px;font-weight:600;color:#666;padding:10px 14px;border-bottom:1px solid #1111111f;background:#f1f0ec}
td{vertical-align:top;padding:14px;border-bottom:1px solid #11111114;font-size:15px;line-height:1.5}
td.n{font-weight:700;font-size:17px;width:44px}
td.w{width:150px;font-weight:600}
td.t{width:390px;color:#7a7a7a}
td.p{width:390px;color:#111;font-weight:500}
td.p span{display:block}
td.p span+span{margin-top:8px;padding-top:8px;border-top:1px dashed #11111126}
td.r{color:#555}
.kept td{font-size:14.5px}
.kept td.t{color:#111;width:520px}
'''

rows = ''
for i, (where, today, new, why) in enumerate(CHANGES, 1):
    newh = ''.join(f'<span>{e(x)}</span>' for x in new.split('\n'))
    rows += f'<tr><td class="n">{i}</td><td class="w">{e(where)}</td><td class="t">{e(today)}</td><td class="p">{newh}</td><td class="r">{e(why)}</td></tr>'
kept = ''.join(f'<tr><td class="t">{e(a)}</td><td class="r">{e(b)}</td></tr>' for a, b in KEPT)

html = f'''<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>{CSS}</style></head><body>
<div class="top"><h1>/pricing: the words</h1>
<p>Every line on the page read cold, as an owner who knows nothing about the business, against the site's wording rules (plain facts, one grammar per list, a coined term said plainly the first time, nothing said twice). Nine changes, each numbered; a dashed rule inside a proposed cell marks where one row becomes two. Answer "all", or the numbers to leave as they are.</p></div>
<h2>Changes</h2>
<table><tr><th>#</th><th>Where</th><th>Today</th><th>Proposed</th><th>Why</th></tr>{rows}</table>
<h2>Kept as they are</h2>
<table class="kept"><tr><th>Line</th><th>Why it stays</th></tr>{kept}</table>
</body></html>'''
OUT.write_text(html, encoding='utf-8')
print(OUT)
