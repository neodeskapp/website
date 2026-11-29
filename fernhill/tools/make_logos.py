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

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, '..', 'site')
INK = '#14211a'

TOOTH = ('M8 3C5.5 3 4 4.8 4 7.2c0 2 .8 3.2 1.3 5.2.5 2.2.6 5.6 2 7.6.8 1 1.9.4 2.1-.8l.6-3.6c.2-1.2 1.8-1.2 2 0l.6 3.6'
         'c.2 1.2 1.3 1.8 2.1.8 1.4-2 1.5-5.4 2-7.6.5-2 1.3-3.2 1.3-5.2C20 4.8 18.5 3 16 3c-1.6 0-2.6.9-4 .9S9.6 3 8 3z')


def font(name):
    return TTFont(os.path.join(HERE, 'fonts', name))


def outline(ttfont, text, size, x, baseline, tracking=0.0):
    """Return (path data, x after the last letter) for text set at size px."""
    glyphs = ttfont.getGlyphSet()
    cmap = ttfont.getBestCmap()
    scale = size / ttfont['head'].unitsPerEm
    parts = []
    for ch in text:
        name = cmap[ord(ch)]
        pen = SVGPathPen(glyphs, ntos=lambda v: ('%.2f' % v).rstrip('0').rstrip('.'))
        glyphs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, x, baseline)))
        if pen.getCommands():
            parts.append(pen.getCommands())
        x += glyphs[name].width * scale + tracking * size
    return ''.join(parts), x - tracking * size


def n(v):
    return ('%.1f' % v).rstrip('0').rstrip('.')


def elmbrook():
    d1, x = outline(font('logo-elmbrook.woff2'), 'Elmbrook', 27, 46, 26.5)
    d2, x = outline(font('logo-elmbrook-italic.woff2'), 'Dental Clinic', 18.5, x + 8, 26.5)
    body = ('<circle class="badge" cx="17" cy="17" r="17"/>'
            '<path class="knock" transform="translate(8.1 7.6) scale(.74)" d="%s"/>'
            '<path class="ink" d="%s"/><path class="ink soft" d="%s"/>' % (TOOTH, d1, d2))
    return x + 1, 34, body


def kestrel():
    d1, x1 = outline(font('logo-kestrel.woff2'), 'KESTREL', 30, 56, 21.5, 0.01)
    d2, x2 = outline(font('logo-kestrel.woff2'), 'FREIGHT', 11.5, 56.5, 33.5, 0.5)
    body = ('<rect class="badge" x="0" y="4" width="46" height="26" rx="2.5"/>'
            '<path class="rib" d="M7.5 10v14M13.7 10v14M19.9 10v14M26.1 10v14M32.3 10v14M38.5 10v14"/>'
            '<path class="ink" d="%s"/><path class="badge" d="%s"/>' % (d1, d2))
    return max(x1, x2) + 2, 34, body


def mossgate():
    d1, x = outline(font('logo-mossgate.woff2'), 'mossgate', 19, 37, 22.5, -0.04)
    d2, x = outline(font('logo-mossgate-regular.woff2'), '.labs', 19, x + 19 * -0.04, 22.5, -0.04)
    body = ('<path class="line" d="M3 28V14a10.5 10.5 0 0 1 21 0v14"/><path class="line" d="M13.5 28v-8"/>'
            '<path class="ink" d="%s"/><path class="ink soft" d="%s"/>' % (d1, d2))
    return x + 1, 30, body


LOGOS = {
    'elmbrook': ('Elmbrook Dental Clinic', '#1d7f8c', elmbrook),
    'kestrel': ('Kestrel Freight', '#c8581d', kestrel),
    'mossgate': ('Mossgate Labs', '#6a8a2c', mossgate),
}

STYLE = ('.badge{fill:%(brand)s}.knock{fill:#fff}.rib{stroke:#fff;stroke-width:2;stroke-linecap:round;fill:none}'
         '.line{stroke:%(brand)s;stroke-width:3;stroke-linecap:round;fill:none}.ink{fill:%(ink)s}.soft{opacity:.72}')


def main():
    index_path = os.path.join(SITE, 'index.html')
    index = io.open(index_path, encoding='utf-8').read()
    os.makedirs(os.path.join(SITE, 'assets', 'logos'), exist_ok=True)
    for key, (title, brand, draw) in LOGOS.items():
        width, height, body = draw()
        box = '0 0 %s %s' % (n(width), height)
        alone = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s" width="%s" height="%s" role="img" aria-label="%s">'
                 '<style>%s</style>%s</svg>\n' % (box, n(width), height, title, STYLE % {'brand': brand, 'ink': INK}, body))
        io.open(os.path.join(SITE, 'assets', 'logos', key + '.svg'), 'w', encoding='utf-8', newline='\n').write(alone)
        inline = ('<span class="logo %s"><svg viewBox="%s" style="aspect-ratio:%s/%s" aria-hidden="true">%s</svg></span>'
                  % (key, box, n(width), height, body))
        pattern = r'<span class="logo %s">.*?(?:</span></span>|</svg></span>)' % key
        index, count = re.subn(pattern, lambda m: inline, index, flags=re.S)
        print(key, box, 'placed', count, 'times')
    io.open(index_path, 'w', encoding='utf-8', newline='\n').write(index)


if __name__ == '__main__':
    main()
