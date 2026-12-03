/* ============================================================
   ARTICLES  -  mekema wenas karanna (index.html / script.js ona na)
   Hama article ekakatama mehema ekak danna:
     title : article eke nama
     desc  : short summary (line 1-2)
     tag   : category, e.g. 'Marketing' / 'Video Editing' / 'Design'
     date  : e.g. 'Nov 2026'
     read  : e.g. '4 min read' (optional)
     link  : article eke link eka (LinkedIn / Medium / Facebook / blog) - aluth tab ekaka open wenawa
     thumb : (optional) cover photo, e.g. 'articles/a1.jpg'
     body  : the full article (opens in a scrollable pop-up on the site, no new tab). List of paragraphs:
             'normal paragraph' | '## heading' | '> quote' | '- bullet point'
     link  : (optional) original article link. If given, a "Read the original" button shows inside the pop-up.
   Article ekak add karanna: { ... }, ekak copy karala list ekata dammanna.
   List eka hisma ({ } nathuwa) unoth Articles section eka site eke penne naha.
   ============================================================ */
var ARTICLES = [
  { title: 'Your first article title goes here', desc: 'A short summary of what the article is about, in one or two lines.', tag: 'Marketing', date: 'Nov 2026', read: '5 min read', link: '#', thumb: 'articles/a1.jpg', body: ['## This is sample text', 'Replace this with your own article. Each line in this list is one paragraph, so you can write as long as you like and visitors can scroll through it inside the pop-up.', 'Start a line with ## for a heading, > for a quote and - for a bullet point.', '> A short quote or key idea looks like this.', '## Another heading', 'Keep paragraphs short and clear so they are easy to read on a phone.', '- First point', '- Second point', '- Third point', 'Finish with a short closing paragraph and, if you want, add the original link above.'] },
  { title: 'Your second article title goes here', desc: 'A short summary of what the article is about, in one or two lines.', tag: 'Video Editing', date: 'Oct 2026', read: '4 min read', link: '#', thumb: 'articles/a2.jpg', body: ['## This is sample text', 'Replace this with your own article. Each line in this list is one paragraph, so you can write as long as you like and visitors can scroll through it inside the pop-up.', 'Start a line with ## for a heading, > for a quote and - for a bullet point.', '> A short quote or key idea looks like this.', '## Another heading', 'Keep paragraphs short and clear so they are easy to read on a phone.', '- First point', '- Second point', '- Third point', 'Finish with a short closing paragraph and, if you want, add the original link above.'] },
  { title: 'Your third article title goes here', desc: 'A short summary of what the article is about, in one or two lines.', tag: 'Design', date: 'Sep 2026', read: '3 min read', link: '#', thumb: 'articles/a3.jpg', body: ['## This is sample text', 'Replace this with your own article. Each line in this list is one paragraph, so you can write as long as you like and visitors can scroll through it inside the pop-up.', 'Start a line with ## for a heading, > for a quote and - for a bullet point.', '> A short quote or key idea looks like this.', '## Another heading', 'Keep paragraphs short and clear so they are easy to read on a phone.', '- First point', '- Second point', '- Third point', 'Finish with a short closing paragraph and, if you want, add the original link above.'] }
];
