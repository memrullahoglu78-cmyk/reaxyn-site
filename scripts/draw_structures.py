"""Draws 2D structure SVGs for every product with a SMILES in data/products.csv.
Usage: python3 scripts/draw_structures.py   (needs: pip install rdkit)
Output: public/structures/<code>.svg. Also checks formula and mol. weight against the CSV."""
import csv, os, sys
from rdkit import Chem
from rdkit.Chem import Descriptors, rdMolDescriptors, AllChem
from rdkit.Chem.Draw import rdMolDraw2D

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(root, 'public', 'structures')
os.makedirs(out, exist_ok=True)
ok = True
for r in csv.DictReader(open(os.path.join(root, 'data', 'products.csv'), encoding='utf-8')):
    smi = r.get('smiles', '').strip()
    if not smi:
        continue
    m = Chem.MolFromSmiles(smi)
    if m is None:
        print('BAD SMILES', r['code'], smi); ok = False; continue
    formula = rdMolDescriptors.CalcMolFormula(m)
    mw = Descriptors.MolWt(m)
    flag = '' if r['mw'] and abs(mw - float(r['mw'])) < 0.05 else '  <-- MW CHECK'
    print(f"{r['code']:9} {formula:16} {mw:8.2f}  csv: {r['formula']} {r['mw']}{flag}")
    AllChem.Compute2DCoords(m)
    d = rdMolDraw2D.MolDraw2DSVG(360, 240)
    o = d.drawOptions()
    o.clearBackground = False
    o.bondLineWidth = 2
    o.padding = 0.08
    o.fixedBondLength = 34
    o.updateAtomPalette({6: (0.04, 0.12, 0.2)})
    d.DrawMolecule(m)
    d.FinishDrawing()
    svg = d.GetDrawingText().replace("<?xml version='1.0' encoding='iso-8859-1'?>\n", '')
    open(os.path.join(out, r['code'].lower() + '.svg'), 'w').write(svg)
sys.exit(0 if ok else 1)
