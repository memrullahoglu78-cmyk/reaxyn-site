"""Draws category banner illustrations in TR and EN: python3 scripts/draw_categories.py"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from illus import start, text, arrow, glow, mol, finish
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'illustrations')

T = {
 'tr': dict(heat='Δ / hν', radicals='2 radikal', polymer='Polimer zinciri', bb='Yapı taşlarından hedef moleküle', coupling='Suzuki · amidleşme · indirgeyici aminasyon',
            pyr='Piridin', ind='İndol', pyz='Pirazol', thio='Tiyofen', imid='İmidazol', fur='Furan', quin='Kinolin', oxa='Oksazol',
            oa='Oksidatif katılma', tm='Transmetalasyon', re='İndirgeyici eliminasyon', pd='Pd(0)L₂', hplc='HPLC kromatogramı', nmr='¹H NMR', purity='Saflık ≥99%', time='dk', ppm='ppm'),
 'en': dict(heat='Δ / hν', radicals='2 radicals', polymer='Polymer chain', bb='From building blocks to target', coupling='Suzuki · amidation · reductive amination',
            pyr='Pyridine', ind='Indole', pyz='Pyrazole', thio='Thiophene', imid='Imidazole', fur='Furan', quin='Quinoline', oxa='Oxazole',
            oa='Oxidative addition', tm='Transmetalation', re='Reductive elimination', pd='Pd(0)L₂', hplc='HPLC chromatogram', nmr='¹H NMR', purity='Purity ≥99%', time='min', ppm='ppm'),
}

def radical(L):
    o = start('Radical initiator: AIBN decomposes into radicals and starts a polymer chain')
    mol(o, 'CC(C)(C#N)N=NC(C)(C)C#N', 640, 40, 300, 160, bond=30)
    arrow(o, 950, 120, 1030, 120); text(o, 990, 105, L['heat'], 16, '#FDBA74')
    for cx, cy in ((1080, 80), (1080, 160)):
        glow(o, cx, cy, 30, '#F97316', .7)
        o.append(f'<circle cx="{cx}" cy="{cy}" r="7" fill="#FFF7ED" filter="url(#g)"/>')
    text(o, 1140, 125, '+ N₂', 18, '#5EEAD4', 700)
    text(o, 1080, 215, L['radicals'], 14, '#94A3B8', 500)
    # growing polymer chain
    x, y = 660, 330; pts = []
    for i in range(16):
        pts.append(f'{x + i*32},{y + (-16 if i % 2 else 16)}')
    o.append(f'<polyline points="{" ".join(pts)}" fill="none" stroke="#E2E8F0" stroke-width="3" stroke-linejoin="round"/>')
    for i in range(1, 16, 2):
        px, py = x + i*32, y - 16
        o.append(f'<line x1="{px}" y1="{py}" x2="{px}" y2="{py-26}" stroke="#94A3B8" stroke-width="2.5"/><circle cx="{px}" cy="{py-30}" r="5" fill="#5EEAD4"/>')
    glow(o, x + 15*32 + 18, y + 16, 26, '#F97316', .8)
    o.append(f'<circle cx="{x + 15*32 + 18}" cy="{y+16}" r="7" fill="#FFF7ED" filter="url(#g)"/>')
    text(o, 900, 395, L['polymer'], 14, '#94A3B8', 500)
    return o

def blocks(L):
    o = start('Building blocks assembled into a target molecule')
    frags = [('O=Cc1ccc(Br)cc1', 640, 30), ('OB(O)c1ccccc1', 640, 230), ('NC1CCOCC1', 870, 40)]
    for s, x, y in frags:
        o.append(f'<rect x="{x}" y="{y+10}" width="190" height="140" rx="16" fill="#0B1F3A" stroke="#1E40AF" stroke-width="1.5"/>')
        mol(o, s, x+5, y+15, 180, 130, bond=26)
    arrow(o, 840, 200, 905, 225); arrow(o, 965, 195, 985, 225)
    glow(o, 1050, 300, 80, '#0EA5E9', .35)
    mol(o, 'O=C(NC1CCOCC1)c1ccc(-c2ccccc2)cc1', 880, 220, 300, 170, bond=24)
    text(o, 1030, 30, L['bb'], 15, '#E2E8F0', 600)
    text(o, 1030, 405, L['coupling'], 13, '#94A3B8', 500)
    return o

def hetero(L):
    o = start('Heterocyclic compounds with highlighted heteroatoms')
    rings = [('c1ccncc1', L['pyr']), ('c1ccc2[nH]ccc2c1', L['ind']), ('c1cn[nH]c1', L['pyz']), ('c1ccsc1', L['thio']),
             ('c1c[nH]cn1', L['imid']), ('c1ccoc1', L['fur']), ('c1ccc2ncccc2c1', L['quin']), ('c1cocn1', L['oxa'])]
    from rdkit import Chem
    for i, (s, name) in enumerate(rings):
        col, row = i % 4, i // 4
        x, y = 650 + col * 135, 40 + row * 190
        m = Chem.MolFromSmiles(s)
        het = [a.GetIdx() for a in m.GetAtoms() if a.GetSymbol() != 'C']
        o.append(f'<rect x="{x}" y="{y}" width="120" height="150" rx="14" fill="#0B1F3A" stroke="#1E40AF" stroke-width="1.5"/>')
        mol(o, s, x+5, y+5, 110, 110, bond=24)
        text(o, x+60, y+138, name, 13, '#CBD5E1', 600)
    return o

def catalyst(L):
    o = start('Palladium catalytic cycle')
    cx, cy, r = 960, 215, 130
    o.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="#334155" stroke-width="3" stroke-dasharray="6 8"/>')
    for a0 in (-80, 40, 160):
        a1 = a0 + 95
        x0, y0 = cx + r*math.cos(math.radians(a0)), cy + r*math.sin(math.radians(a0))
        x1, y1 = cx + r*math.cos(math.radians(a1)), cy + r*math.sin(math.radians(a1))
        o.append(f'<path d="M{x0:.1f},{y0:.1f} A{r},{r} 0 0 1 {x1:.1f},{y1:.1f}" fill="none" stroke="#FDBA74" stroke-width="4" marker-end="url(#ah)"/>')
    glow(o, cx, cy, 55, '#F59E0B', .5)
    o.append(f'<circle cx="{cx}" cy="{cy}" r="44" fill="#0B1F3A" stroke="#FDBA74" stroke-width="3"/>')
    text(o, cx, cy+7, L['pd'], 20, '#FDE68A', 700)
    labels = [(L['oa'], 1185, 50, 'end'), (L['tm'], 1185, 395, 'end'), (L['re'], 650, 50, 'start')]
    for t, x, y, an in labels:
        text(o, x, y, t, 14, '#E2E8F0', 600, an)
    mol(o, 'c1ccc(P(c2ccccc2)c2ccccc2)cc1', 640, 230, 170, 150, bond=20)
    text(o, 725, 395, 'PPh₃', 14, '#94A3B8', 600)
    return o

def analytical(L):
    o = start('Analytical standards: HPLC chromatogram and NMR spectrum')
    # HPLC
    x0, y0, w, h = 640, 40, 520, 150
    o.append(f'<line x1="{x0}" y1="{y0+h}" x2="{x0+w}" y2="{y0+h}" stroke="#475569" stroke-width="2"/>')
    peaks = [(0.18, 10, 6), (0.52, 130, 9), (0.74, 8, 5)]
    d = f'M{x0},{y0+h}'
    for i in range(0, 261):
        t = i / 260; yv = 0
        for c, a, s in peaks:
            yv += a * math.exp(-((t - c) * w) ** 2 / (2 * s * s))
        d += f' L{x0 + t*w:.1f},{y0 + h - yv:.1f}'
    glow(o, x0 + .52*w, y0 + h - 70, 40, '#22D3EE', .35)
    o.append(f'<path d="{d}" fill="none" stroke="#22D3EE" stroke-width="3" filter="url(#g)"/>')
    text(o, x0, y0 - 8, L['hplc'], 14, '#CBD5E1', 600, 'start')
    text(o, x0 + .52*w + 14, y0 + 30, L['purity'], 14, '#5EEAD4', 700, 'start')
    text(o, x0 + w, y0 + h + 22, L['time'], 12, '#94A3B8', 500, 'end')
    # NMR (sticks)
    y1 = 380
    o.append(f'<line x1="{x0}" y1="{y1}" x2="{x0+w}" y2="{y1}" stroke="#475569" stroke-width="2"/>')
    sticks = [(0.08, 40), (0.10, 70), (0.12, 40), (0.30, 55), (0.32, 55), (0.62, 100), (0.64, 100), (0.86, 30), (0.88, 90), (0.90, 90), (0.92, 30)]
    for p, hgt in sticks:
        x = x0 + p * w
        o.append(f'<line x1="{x:.1f}" y1="{y1}" x2="{x:.1f}" y2="{y1-hgt}" stroke="#FDBA74" stroke-width="2.5"/>')
    text(o, x0, 250, L['nmr'], 14, '#CBD5E1', 600, 'start')
    text(o, x0 + w, y1 + 22, L['ppm'], 12, '#94A3B8', 500, 'end')
    return o

for lang, L in T.items():
    for name, fn in [('radical-initiators', radical), ('building-blocks', blocks), ('heterocycles', hetero), ('catalysts-ligands', catalyst), ('analytical-standards', analytical)]:
        finish(fn(L), os.path.join(OUT, f'{name}-{lang}.svg'))
print('ok')
