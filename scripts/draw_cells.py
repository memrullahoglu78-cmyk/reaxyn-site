"""Draws the fluorescent live-cell illustration used on the Fluorescent dyes category (public/illustrations/fluorescent-cells.svg)."""
import math, os, random, sys
SEED = int(sys.argv[1]) if len(sys.argv) > 1 else 7
NAME = sys.argv[2] if len(sys.argv) > 2 else "fluorescent-cells.svg"
random.seed(SEED)
W, H = 1200, 420
out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="Fluorescent live-cell illustration">',
 '<defs><filter id="g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>',
 '<filter id="g2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>',
 '<radialGradient id="nuc"><stop offset="0" stop-color="#60A5FA" stop-opacity=".95"/><stop offset=".7" stop-color="#2563EB" stop-opacity=".75"/><stop offset="1" stop-color="#1E3A8A" stop-opacity="0"/></radialGradient></defs>',
 f'<rect width="{W}" height="{H}" fill="#03070F"/>']
def blob(cx, cy, r, n=14, j=0.18):
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n
        rr = r * (1 + random.uniform(-j, j))
        pts.append((cx + rr * math.cos(a), cy + rr * 0.8 * math.sin(a)))
    d = f'M{(pts[0][0]+pts[-1][0])/2:.1f},{(pts[0][1]+pts[-1][1])/2:.1f}'
    for i in range(n):
        p, q = pts[i], pts[(i + 1) % n]
        d += f' Q{p[0]:.1f},{p[1]:.1f} {(p[0]+q[0])/2:.1f},{(p[1]+q[1])/2:.1f}'
    return d + 'Z'
cells = [(170, 210, 150), (470, 150, 135), (520, 330, 110), (800, 230, 160), (1080, 150, 130), (1090, 360, 100)]
if SEED != 7:
    cells = [(120, 120, 120), (330, 300, 140), (600, 140, 150), (640, 370, 90), (900, 280, 150), (1130, 110, 120), (1150, 380, 90)]
for cx, cy, r in cells:
    out.append(f'<path d="{blob(cx, cy, r)}" fill="#0B1530" stroke="#C026D3" stroke-opacity=".55" stroke-width="3" filter="url(#g)"/>')
for cx, cy, r in cells:
    # mitochondria
    for _ in range(int(r / 9)):
        a = random.uniform(0, 2 * math.pi); dist = random.uniform(0.45, 0.85) * r
        x, y = cx + dist * math.cos(a), cy + dist * 0.8 * math.sin(a)
        L = random.uniform(10, 26); t = a + math.pi / 2 + random.uniform(-.6, .6)
        x2, y2 = x + L * math.cos(t), y + L * math.sin(t)
        mx, my = (x + x2) / 2 + random.uniform(-6, 6), (y + y2) / 2 + random.uniform(-6, 6)
        out.append(f'<path d="M{x:.1f},{y:.1f} Q{mx:.1f},{my:.1f} {x2:.1f},{y2:.1f}" stroke="#4ADE80" stroke-width="4" stroke-linecap="round" fill="none" filter="url(#g)" opacity=".9"/>')
    # lysosomes
    for _ in range(int(r / 18)):
        a = random.uniform(0, 2 * math.pi); dist = random.uniform(0.35, 0.8) * r
        out.append(f'<circle cx="{cx + dist*math.cos(a):.1f}" cy="{cy + dist*0.8*math.sin(a):.1f}" r="{random.uniform(2.5,4.5):.1f}" fill="#F87171" filter="url(#g)"/>')
    # nucleus
    nr = r * 0.36
    out.append(f'<path d="{blob(cx + random.uniform(-8,8), cy + random.uniform(-6,6), nr, 10, .1)}" fill="url(#nuc)" filter="url(#g)"/>')
out.append('</svg>')
p = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public/illustrations', NAME)
open(p, 'w').write('\n'.join(out))
print(p, os.path.getsize(p))
