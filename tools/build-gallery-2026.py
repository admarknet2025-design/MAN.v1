#!/usr/bin/env python3
"""Rebuilds the photo gallery on /dmc-2026 from assets/gallery26/manifest.json.

    python3 tools/build-gallery-2026.py && python3 tools/stamp-assets.py

The first photo in the manifest is the large feature; the others fill a 3-column grid (keep their number a multiple of 3).
No photographer credits are printed: Koin Photography's images carry his own watermark, and Focus24 also contributed photos."""
import html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = json.load(open(os.path.join(ROOT, 'assets/gallery26/manifest.json'), encoding='utf-8'))['photos']
e = lambda t: html.escape(t, quote=True)
feat, rest = M[0], M[1:]
if len(rest) % 3:
    print('note: %d grid photos is not a multiple of 3, so the last row will be short' % len(rest))
f = '      <a class="gall-item gall-feat sr" href="/assets/gallery26/%s-full.webp" data-cap="%s"><img src="/assets/gallery26/%s-full.webp" alt="%s" width="%d" height="%d" loading="lazy" decoding="async" style="object-position:50%% 55%%"><span class="gall-cap">%s</span></a>\n' % (
    feat['slug'], e(feat['caption']), feat['slug'], e(feat['alt']), feat['fullW'], feat['fullH'], e(feat['caption']))
cells = ''.join('        <a class="gall-item sr" href="/assets/gallery26/%s-full.webp" data-cap="%s"><img src="/assets/gallery26/%s-thumb.webp" alt="%s" width="%d" height="%d" loading="lazy" decoding="async"><span class="gall-cap">%s</span></a>\n' % (
    p['slug'], e(p['caption']), p['slug'], e(p['alt']), p['thumbW'], p['thumbH'], e(p['caption'])) for p in rest)
sec = '''<section class="gall25" id="gallery" aria-labelledby="gallery-h">
  <div class="c">
    <span class="sl sr" style="color:rgba(201,162,74,.80)">Gallery</span>
    <h2 class="sr" id="gallery-h">DMC 2026: In photos</h2>
    <!-- Generated from assets/gallery26/manifest.json by tools/build-gallery-2026.py. No photographer credits: Koin Photography's images carry his own watermark, and Focus24 also contributed photos. Posed photo-wall portraits are deliberately left out. -->
    <div class="gall-wrap" id="gall-wrap">
''' + f + '''      <div class="gall-grid">
''' + cells + '''      </div>
    </div>
  </div>
</section>'''
p = os.path.join(ROOT, 'dmc-2026.html')
s = open(p, encoding='utf-8').read()
a = s.index('<section class="gall25" id="gallery"'); b = s.index('</section>', a) + len('</section>')
open(p, 'w', encoding='utf-8').write(s[:a] + sec + s[b:])
print('gallery: 1 feature + %d photos' % len(rest))
