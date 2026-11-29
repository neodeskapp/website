"""Draw the three client logos as SVG, with the names as outlines.

    python fernhill/tools/make_logos.py

Writes fernhill/site/assets/logos/<client>.svg (fixed colours, for use
anywhere) and puts the same drawings into fernhill/site/index.html, where
the classes let the page set the colours. Needs fontTools and brotli.
The fonts in fonts/ hold only the letters of the names.
"""
import io
import os
import re

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, '..', 'site')
INK = '#14211a'


def font(name, weight=None):
    """Load a font; for a variable font, weight picks the instance."""
    ttfont = TTFont(os.path.join(HERE, 'fonts', name))
    if weight and 'fvar' in ttfont:
        ttfont = instancer.instantiateVariableFont(ttfont, {'wght': weight})
    return ttfont


def n(v):
    return ('%.2f' % v).rstrip('0').rstrip('.')


def measure(ttfont, text, size):
    """Width of text at size px without extra tracking. A space counts as 0.3 em."""
    glyphs = ttfont.getGlyphSet()
    cmap = ttfont.getBestCmap()
    scale = size / ttfont['head'].unitsPerEm
    return sum(0.3 * size if ch == ' ' else glyphs[cmap[ord(ch)]].width * scale for ch in text)


def outline(ttfont, text, size, x, baseline, tracking=0.0):
    """Return (path data, x after the last letter) for text set at size px.

    tracking is extra space after each letter, in em.
    """
    glyphs = ttfont.getGlyphSet()
    cmap = ttfont.getBestCmap()
    scale = size / ttfont['head'].unitsPerEm
    parts = []
    for ch in text:
        if ch == ' ':
            x += 0.3 * size + tracking * size
            continue
        name = cmap[ord(ch)]
        pen = SVGPathPen(glyphs, ntos=n)
        glyphs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, x, baseline)))
        parts.append(pen.getCommands())
        x += glyphs[name].width * scale + tracking * size
    return ''.join(parts), x - tracking * size


def justified(ttfont, text, size, x, baseline, width):
    """Set text so that it is exactly `width` wide, by tracking."""
    tracking = (width - measure(ttfont, text, size)) / (len(text) - 1) / size
    return outline(ttfont, text, size, x, baseline, tracking)


def pineapple():
    # a tooth with a leaf on top and a bite out of its side, the name in a serif,
    # the second line in spaced capitals of the same width
    serif = font('logo-pineapple.woff2')
    x0 = 39
    d1, x1 = outline(serif, 'Pineapple', 31, x0, 25)
    d2, _ = justified(font('logo-pineapple-caps.woff2'), 'DENTAL CLINIC', 8.6, x0 + 1.2, 44.6, x1 - x0 - 2.4)
    tooth = ('M15 12.5C12.6 10.6 10.6 9.6 8.6 9.6 4.8 9.6 2.4 12.6 2.4 16.6c0 2.8 1 4.9 1.7 7.5 1 3.4 1.2 7.5 2.7 10.5'
             '.9 1.9 3.1 1.5 3.5-.6l1.2-5.3c.5-2.5 1.7-3.8 3.5-3.8s3 1.3 3.5 3.8l1.2 5.3c.4 2.1 2.6 2.5 3.5.6'
             ' 1.5-3 1.7-7.1 2.7-10.5.7-2.6 1.7-4.7 1.7-7.5 0-4-2.4-7-6.2-7-2 0-4 1-6.4 2.9Z')
    leaf = 'M15.6 9.2C15.8 5 18.6 1.8 23.8 1.4 24 5.6 21 8.8 15.6 9.2Z'
    # the bite is a mask, so whatever is behind the logo shows through it
    bite = ('<mask id="pineapple-bite" maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="40">'
            '<rect width="40" height="40" fill="#fff"/><circle cx="28.8" cy="19.4" r="7.6" fill="#000"/></mask>')
    body = (bite + '<path class="badge" mask="url(#pineapple-bite)" d="%s"/><path class="badge" d="%s"/>'
            '<path class="ink" d="%s"/><path class="badge" d="%s"/>' % (tooth, leaf, d1, d2))
    # taller than the others: the capitals sit below the descenders of the name
    return x1 + 1, 46, body


def kestrel():
    # a shipping container seen from above its corner, the name in slanted condensed capitals
    ax, ay, bx, by = 0.866, 0.5, -0.866, 0.5
    length, width, height = 30.0, 12.0, 14.0
    ox, oy = -bx * width, 2.0
    A = (ox + ax * length, oy + ay * length)
    B = (ox + bx * width, oy + by * width)
    P = (A[0] + bx * width, A[1] + by * width)

    def pt(p, dy=0.0):
        return '%s %s' % (n(p[0]), n(p[1] + dy))

    top = 'M%s %sL%sL%sL%sZ' % (n(ox), n(oy), pt(A), pt(P), pt(B))
    side = 'M%sL%sL%sL%sZ' % (pt(B), pt(P), pt(P, height), pt(B, height))
    door = 'M%sL%sL%sL%sZ' % (pt(P), pt(A), pt(A, height), pt(P, height))
    ribs = ''
    for i in range(1, 7):
        t = i / 7.0
        q = (B[0] + (P[0] - B[0]) * t, B[1] + (P[1] - B[1]) * t)
        ribs += 'M%sL%s' % (pt(q, 2.6), pt(q, height - 2.6))
    mid = ((P[0] + A[0]) / 2, (P[1] + A[1]) / 2)
    bar = 'M%sL%s' % (pt(mid, 1.6), pt(mid, height - 1.6))
    edges = 'M%sL%sL%sM%sL%s' % (pt(B), pt(P), pt(A), pt(P), pt(P, height))

    sans = font('logo-kestrel.woff2')
    x0 = A[0] + 9
    d1, x1 = outline(sans, 'KESTREL', 31, x0, 24.5, 0.012)
    d2, _ = justified(sans, 'FREIGHT', 10.5, x0 + 0.4, 37.6, x1 - x0 - 4.6)
    body = ('<path class="badge top" d="%s"/><path class="badge" d="%s"/><path class="badge mid" d="%s"/>'
            '<path class="cut" d="%s%s%s"/>'
            '<path class="ink" d="%s"/><path class="badge" d="%s"/>' % (top, side, door, ribs, bar, edges, d1, d2))
    return x1 + 2, 40, body


def mossgate():
    # a hexagon with a gate cut into it, the name in a lowercase geometric sans
    x0 = 43
    d1, x1 = outline(font('logo-mossgate.woff2', 700), 'mossgate', 25, x0, 25.2, -0.02)
    d2, x2 = outline(font('logo-mossgate-regular.woff2', 400), 'labs', 25, x1 + 6.5, 25.2, -0.02)
    body = ('<path class="badge round" d="M9.5 3.5h15L32 17 24.5 30.5h-15L2 17Z"/>'
            '<path class="knock" d="M12.6 33V18.4a4.4 4.4 0 0 1 8.8 0V33Z"/>'
            '<path class="ink" d="%s"/><path class="ink soft" d="%s"/>' % (d1, d2))
    return x2 + 1, 34, body


LOGOS = {
    'pineapple': ('Pineapple Dental Clinic', '#1d7f8c', pineapple),
    'kestrel': ('Kestrel Freight', '#c8581d', kestrel),
    'mossgate': ('Mossgate Labs', '#6a8a2c', mossgate),
}

# scoped by id, so several logo files can sit in one document
STYLE = ('#%(id)s .badge{fill:%(brand)s}#%(id)s .top{opacity:.5}#%(id)s .mid{opacity:.75}'
         '#%(id)s .round{stroke:%(brand)s;stroke-width:3;stroke-linejoin:round}#%(id)s .knock{fill:#fff}'
         '#%(id)s .line{stroke:%(brand)s;stroke-width:2.4;stroke-linejoin:round;fill:none}'
         '#%(id)s .cut{stroke:#fff;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round;fill:none}'
         '#%(id)s .ink{fill:%(ink)s}#%(id)s .soft{opacity:.7}')


def main():
    index_path = os.path.join(SITE, 'index.html')
    index = io.open(index_path, encoding='utf-8').read()
    os.makedirs(os.path.join(SITE, 'assets', 'logos'), exist_ok=True)
    for key, (title, brand, draw) in LOGOS.items():
        width, height, body = draw()
        box = '0 0 %s %s' % (n(width), height)
        ident = 'logo-' + key
        alone = ('<svg xmlns="http://www.w3.org/2000/svg" id="%s" viewBox="%s" width="%s" height="%s" role="img" aria-label="%s">'
                 '<style>%s</style>%s</svg>\n'
                 % (ident, box, n(width), height, title, STYLE % {'id': ident, 'brand': brand, 'ink': INK}, body))
        io.open(os.path.join(SITE, 'assets', 'logos', key + '.svg'), 'w', encoding='utf-8', newline='\n').write(alone)
        inline = ('<span class="logo %s"><svg viewBox="%s" style="aspect-ratio:%s/%s" aria-hidden="true">%s</svg></span>'
                  % (key, box, n(width), height, body))
        pattern = r'<span class="logo %s">.*?(?:</span></span>|</svg></span>)' % key
        index, count = re.subn(pattern, lambda m: inline, index, flags=re.S)
        print(key, box, 'placed', count, 'times')
    io.open(index_path, 'w', encoding='utf-8', newline='\n').write(index)


if __name__ == '__main__':
    main()
