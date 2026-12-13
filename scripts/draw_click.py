"""Draws the click / bioorthogonal chemistry illustration (public/illustrations/click-chemistry.svg)."""
import math, os, sys
LANG = sys.argv[1] if len(sys.argv) > 1 else "tr"
L = {"tr": ("Azit etiketli biyomolekül", "Alkin / DBCO boya", "1,2,3-triazol bağı"), "en": ("Azide-tagged biomolecule", "Alkyne / DBCO dye", "1,2,3-triazole link")}[LANG]
W, H = 1200, 420
o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="Click chemistry illustration: azide-tagged protein reacts with alkyne dye to form a triazole">',
 '<defs><filter id="g" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>',
 '<radialGradient id="dye"><stop offset="0" stop-color="#FDE68A"/><stop offset=".45" stop-color="#F97316"/><stop offset="1" stop-color="#F97316" stop-opacity="0"/></radialGradient>',
 '<marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#CBD5E1"/></marker></defs>',
 f'<rect width="{W}" height="{H}" fill="#061226"/>']
# faint hexagon lattice
for row in range(0, 9):
    for col in range(0, 28):
        cx = col * 52 + (26 if row % 2 else 0); cy = row * 45 + 10
        pts = ' '.join(f'{cx+18*math.cos(math.pi/6+k*math.pi/3):.1f},{cy+18*math.sin(math.pi/6+k*math.pi/3):.1f}' for k in range(6))
        o.append(f'<polygon points="{pts}" fill="none" stroke="#1E3A5F" stroke-width="1" opacity=".45"/>')
def protein(cx, cy, s=1):
    # ribbon-like coil
    d = f'M{cx-70*s},{cy}'
    for i in range(7):
        x = cx - 70*s + (i+1)*20*s
        d += f' q{10*s},{(-28 if i%2 else 28)*s} {20*s},0'
    o.append(f'<ellipse cx="{cx}" cy="{cy}" rx="{95*s}" ry="{58*s}" fill="#312E81" opacity=".85"/>')
    o.append(f'<path d="{d}" fill="none" stroke="#A78BFA" stroke-width="{7*s}" stroke-linecap="round"/>')
    o.append(f'<path d="M{cx-60*s},{cy+30*s} q30,-14 60,0 t60,0" fill="none" stroke="#818CF8" stroke-width="{5*s}" stroke-linecap="round" opacity=".8"/>')
def text(x, y, t, size=18, color="#E2E8F0", weight=600, anchor="middle"):
    o.append(f'<text x="{x}" y="{y}" fill="{color}" font-family="Inter,Arial,sans-serif" font-size="{size}" font-weight="{weight}" text-anchor="{anchor}">{t}</text>')
def dye(cx, cy, r=34):
    o.append(f'<circle cx="{cx}" cy="{cy}" r="{r*1.9}" fill="url(#dye)" opacity=".9"/>')
    # small fused-ring fluorophore
    for dx in (-18, 0, 18):
        pts = ' '.join(f'{cx+dx+11*math.cos(k*math.pi/3):.1f},{cy+11*math.sin(k*math.pi/3):.1f}' for k in range(6))
        o.append(f'<polygon points="{pts}" fill="none" stroke="#FFF7ED" stroke-width="2.5"/>')
def triazole(cx, cy, r=24):
    pts = [(cx + r*math.cos(-math.pi/2 + k*2*math.pi/5), cy + r*math.sin(-math.pi/2 + k*2*math.pi/5)) for k in range(5)]
    o.append(f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x,y in pts)}" fill="#0F766E" fill-opacity=".35" stroke="#5EEAD4" stroke-width="3" filter="url(#g)"/>')
    for k in (0, 1, 2):
        x, y = pts[k]; o.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="9" fill="#061226"/>'); text(x, y+5, 'N', 13, '#5EEAD4', 700)
    return pts
o.append('<g transform="translate(106,19) scale(.91)">')
# --- top row: reactants
px, py = 700, 120
protein(px, py, .8)
o.append(f'<line x1="{px+70}" y1="{py}" x2="{px+120}" y2="{py}" stroke="#CBD5E1" stroke-width="3"/>')
text(px+160, py+7, 'N₃', 24, '#5EEAD4', 700)
text(px, py+80, L[0], 15, '#94A3B8', 500)
text(905, py+8, '+', 34, '#E2E8F0', 400)
dx, dy = 1080, 120
o.append(f'<line x1="{dx-110}" y1="{dy-4}" x2="{dx-45}" y2="{dy-4}" stroke="#FDBA74" stroke-width="3"/><line x1="{dx-110}" y1="{dy+4}" x2="{dx-45}" y2="{dy+4}" stroke="#FDBA74" stroke-width="3"/><line x1="{dx-110}" y1="{dy}" x2="{dx-45}" y2="{dy}" stroke="#FDBA74" stroke-width="3"/>')
dye(dx, dy)
text(dx-30, dy+80, L[1], 15, '#94A3B8', 500)
# arrow
o.append(f'<line x1="900" y1="215" x2="900" y2="262" stroke="#CBD5E1" stroke-width="3" marker-end="url(#ah)"/>')
text(918, 245, 'CuAAC · SPAAC', 15, '#CBD5E1', 600, 'start')
# --- bottom row: product
qx, qy = 720, 330
protein(qx, qy, .8)
tp = [(qx+178 + 24*math.cos(-math.pi/2 + k*2*math.pi/5), qy + 24*math.sin(-math.pi/2 + k*2*math.pi/5)) for k in range(5)]
# 1,4-disubstituted triazole: N1 (k=2) carries the dye, C4 (k=4) carries the biomolecule
o.append(f'<line x1="{qx+70}" y1="{qy}" x2="{tp[4][0]:.1f}" y2="{tp[4][1]:.1f}" stroke="#CBD5E1" stroke-width="3"/>')
o.append(f'<line x1="{tp[2][0]:.1f}" y1="{tp[2][1]:.1f}" x2="{qx+300}" y2="{qy}" stroke="#FDBA74" stroke-width="3"/>')
triazole(qx+178, qy)
dye(qx+340, qy, 38)
text(qx+178, qy+62, L[2], 15, '#5EEAD4', 600)
o.append('</g>')
o.append('</svg>')
p = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public/illustrations', f'click-chemistry-{LANG}.svg')
open(p, 'w').write('\n'.join(o)); print(p)
