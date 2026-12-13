"""Shared helpers for the category illustrations (dark banners, artwork on the right ~45%)."""
import math, re
from rdkit import Chem
from rdkit.Chem import AllChem
from rdkit.Chem.Draw import rdMolDraw2D

W, H = 1200, 420
BG = '#061226'

def start(label):
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="{label}">',
         '<defs><filter id="g" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>',
         '<filter id="soft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14"/></filter>',
         '<marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#CBD5E1"/></marker></defs>',
         f'<rect width="{W}" height="{H}" fill="{BG}"/>']
    for row in range(9):
        for col in range(28):
            cx = col * 52 + (26 if row % 2 else 0); cy = row * 45 + 10
            pts = ' '.join(f'{cx+18*math.cos(math.pi/6+k*math.pi/3):.1f},{cy+18*math.sin(math.pi/6+k*math.pi/3):.1f}' for k in range(6))
            o.append(f'<polygon points="{pts}" fill="none" stroke="#1E3A5F" stroke-width="1" opacity=".4"/>')
    return o

def text(o, x, y, t, size=16, color='#E2E8F0', weight=600, anchor='middle'):
    o.append(f'<text x="{x}" y="{y}" fill="{color}" font-family="Inter,Arial,sans-serif" font-size="{size}" font-weight="{weight}" text-anchor="{anchor}">{t}</text>')

def arrow(o, x1, y1, x2, y2, color='#CBD5E1'):
    o.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="3" marker-end="url(#ah)"/>')

def glow(o, cx, cy, r, color, op=.55):
    o.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{color}" opacity="{op}" filter="url(#soft)"/>')

PALETTE = {-1: (0.89, 0.91, 0.94), 6: (0.89, 0.91, 0.94), 7: (0.37, 0.92, 0.83), 8: (0.99, 0.65, 0.65),
           9: (0.75, 0.95, 0.6), 15: (0.99, 0.73, 0.45), 16: (0.99, 0.88, 0.45), 17: (0.6, 0.95, 0.6), 35: (0.99, 0.6, 0.4),
           46: (0.99, 0.73, 0.45), 5: (0.99, 0.75, 0.85)}

def mol(o, smiles, x, y, w, h, bond=34, line=2.4, highlight=None, hl_color=(0.37, 0.92, 0.83)):
    m = Chem.MolFromSmiles(smiles)
    AllChem.Compute2DCoords(m)
    d = rdMolDraw2D.MolDraw2DSVG(int(w), int(h))
    op = d.drawOptions()
    op.clearBackground = False
    op.bondLineWidth = line
    op.fixedBondLength = bond
    op.padding = 0.05
    op.updateAtomPalette(PALETTE)
    op.highlightRadius = .45
    if highlight:
        d.DrawMolecule(m, highlightAtoms=highlight, highlightAtomColors={i: hl_color for i in highlight}, highlightBonds=[])
    else:
        d.DrawMolecule(m)
    d.FinishDrawing()
    svg = d.GetDrawingText()
    inner = re.sub(r'^.*?<svg[^>]*>', '', svg, flags=re.S).replace('</svg>', '')
    inner = re.sub(r"<rect[^>]*style='opacity:1.0;fill:#FFFFFF[^>]*>\s*</rect>", '', inner)
    o.append(f'<g transform="translate({x},{y})">{inner}</g>')

def finish(o, path):
    o.append('</svg>')
    open(path, 'w').write('\n'.join(o))
