"""Click / bioorthogonal chemistry illustration on a light background: python3 scripts/draw_click.py tr|en"""
import math, os, sys
LANG = sys.argv[1] if len(sys.argv) > 1 else 'tr'
L = {'tr': ('Azit', 'Alkin', 'Biyomolekül', 'Floresan boya', '1,2,3-Triazol', 'click!'),
     'en': ('Azide', 'Alkyne', 'Biomolecule', 'Fluorescent dye', '1,2,3-Triazole', 'click!')}[LANG]
W, H = 1200, 420
o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="Click chemistry: azide and alkyne join into a triazole that links a biomolecule to a fluorescent dye">',
 '<defs>',
 '<radialGradient id="bgA" cx=".78" cy=".35" r=".55"><stop offset="0" stop-color="#CCFBF1"/><stop offset="1" stop-color="#CCFBF1" stop-opacity="0"/></radialGradient>',
 '<radialGradient id="bgB" cx=".95" cy=".9" r=".45"><stop offset="0" stop-color="#FFEDD5"/><stop offset="1" stop-color="#FFEDD5" stop-opacity="0"/></radialGradient>',
 '<radialGradient id="bgC" cx=".55" cy=".95" r=".4"><stop offset="0" stop-color="#E0E7FF"/><stop offset="1" stop-color="#E0E7FF" stop-opacity="0"/></radialGradient>',
 '<radialGradient id="N" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#93C5FD"/><stop offset=".55" stop-color="#2563EB"/><stop offset="1" stop-color="#1E3A8A"/></radialGradient>',
 '<radialGradient id="C" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#94A3B8"/><stop offset=".55" stop-color="#334155"/><stop offset="1" stop-color="#0F172A"/></radialGradient>',
 '<radialGradient id="dye" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFFBEB"/><stop offset=".35" stop-color="#FDBA74"/><stop offset=".7" stop-color="#F97316" stop-opacity=".55"/><stop offset="1" stop-color="#F97316" stop-opacity="0"/></radialGradient>',
 '<linearGradient id="prot" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#A5B4FC"/><stop offset="1" stop-color="#6366F1"/></linearGradient>',
 '<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#0F172A" flood-opacity=".18"/></filter>',
 '</defs>',
 f'<rect width="{W}" height="{H}" fill="#F8FAFC"/>',
 f'<rect width="{W}" height="{H}" fill="url(#bgA)"/><rect width="{W}" height="{H}" fill="url(#bgB)"/><rect width="{W}" height="{H}" fill="url(#bgC)"/>']
def t(x, y, s, size=16, color='#0F172A', weight=600, anchor='middle', italic=False):
    o.append(f'<text x="{x}" y="{y}" fill="{color}" font-family="Inter,Arial,sans-serif" font-size="{size}" font-weight="{weight}" text-anchor="{anchor}"{" font-style=\"italic\"" if italic else ""}>{s}</text>')
def bond(x1, y1, x2, y2, w=7, color='#475569'):
    o.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{color}" stroke-width="{w}" stroke-linecap="round"/>')
def atom(x, y, r, kind):
    o.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="url(#{kind})" filter="url(#sh)"/>')
    if kind == 'N':
        t(x, y + r * .38, 'N', r * 1.05, '#FFFFFF', 700)
def protein(cx, cy, s=1.0):
    o.append(f'<path d="M{cx-70*s},{cy} C{cx-70*s},{cy-60*s} {cx+10*s},{cy-70*s} {cx+45*s},{cy-35*s} C{cx+80*s},{cy} {cx+60*s},{cy+55*s} {cx+5*s},{cy+55*s} C{cx-40*s},{cy+55*s} {cx-70*s},{cy+40*s} {cx-70*s},{cy}Z" fill="url(#prot)" opacity=".9" filter="url(#sh)"/>')
    d = f'M{cx-48*s},{cy+5*s}'
    for i in range(5):
        d += f' q{9*s},{(-22 if i % 2 else 22)*s} {18*s},0'
    o.append(f'<path d="{d}" fill="none" stroke="#FFFFFF" stroke-width="{5*s}" stroke-linecap="round" opacity=".9"/>')
def dye(cx, cy, r=46):
    o.append(f'<circle cx="{cx}" cy="{cy}" r="{r*1.7}" fill="url(#dye)"/>')
    for dx in (-17, 0, 17):
        pts = ' '.join(f'{cx+dx+10*math.cos(k*math.pi/3+math.pi/6):.1f},{cy+(5 if dx == 0 else 0)+10*math.sin(k*math.pi/3+math.pi/6):.1f}' for k in range(6))
        o.append(f'<polygon points="{pts}" fill="#FFFFFF" fill-opacity=".5" stroke="#9A3412" stroke-width="2.5" stroke-linejoin="round"/>')

# ---- main product: biomolecule – triazole – dye (large, centre right)
cx, cy, R = 905, 235, 52
ang = [-90 + k * 72 for k in range(5)]  # k0 top, k1 upper-right, k2 lower-right, k3 lower-left, k4 upper-left
P = [(cx + R * math.cos(math.radians(a)), cy + R * math.sin(math.radians(a))) for a in ang]
# N1 = k2 (dye side), N2 = k1, N3 = k0, C4 = k4 (biomolecule side), C5 = k3
for i in range(5):
    a, b = P[i], P[(i + 1) % 5]
    bond(*a, *b, 8)
# aromatic inner circle
o.append(f'<circle cx="{cx}" cy="{cy}" r="{R*.5:.1f}" fill="none" stroke="#94A3B8" stroke-width="3" stroke-dasharray="5 5"/>')
# substituents
px, py = 735, 190
bond(P[4][0], P[4][1], px + 55, py + 10, 7, '#6366F1')
dxp, dyp = 1095, 300
bond(P[2][0], P[2][1], dxp - 40, dyp - 10, 7, '#EA580C')
protein(px, py, 1.0)
dye(dxp, dyp)
for k, kind in enumerate(['N', 'N', 'N', 'C', 'C']):
    atom(*P[k], 19 if kind == 'N' else 15, kind)
# click burst
for a in range(-150, -20, 26):
    r1, r2 = R + 34, R + 52
    x1, y1 = cx + r1 * math.cos(math.radians(a)), cy + r1 * math.sin(math.radians(a))
    x2, y2 = cx + r2 * math.cos(math.radians(a)), cy + r2 * math.sin(math.radians(a))
    bond(x1, y1, x2, y2, 4, '#14B8A6')
t(cx + 74, cy - 92, L[5], 22, '#0F766E', 800, 'start', True)
t(cx, cy + R + 44, L[4], 17, '#0F766E', 700)
t(px, py + 85, L[2], 15, '#4338CA', 600)
t(dxp, dyp + 92, L[3], 15, '#C2410C', 600)
# ---- small reactant legend (top right): azide + alkyne
lx, ly = 1010, 70
for i in range(3):
    atom(lx + i * 30, ly, 11, 'N')
    if i: bond(lx + (i - 1) * 30 + 11, ly, lx + i * 30 - 11, ly, 4)
t(lx + 30, ly + 34, L[0], 13, '#1E40AF', 600)
t(lx + 98, ly + 6, '+', 22, '#334155', 500)
ax = lx + 125
atom(ax, ly, 9, 'C'); atom(ax + 40, ly, 9, 'C')
for dy in (-5, 0, 5):
    bond(ax + 9, ly + dy, ax + 31, ly + dy, 2.5, '#334155')
t(ax + 20, ly + 34, L[1], 13, '#334155', 600)
o.append('</svg>')
p = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'illustrations', f'click-chemistry-{LANG}.svg')
open(p, 'w').write('\n'.join(o)); print(p)
