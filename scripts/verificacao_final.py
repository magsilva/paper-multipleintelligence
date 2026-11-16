import openpyxl, os, re

# Load xlsx rows
wb = openpyxl.load_workbook('srl_protocol.xlsx', data_only=True)
ws = wb['Página1']

xlsx = {}
for r in range(3, ws.max_row+1):
    id_art = ws.cell(r, 2).value
    if id_art is not None:
        xlsx[int(id_art)] = {
            'row': r,
            'id_db': ws.cell(r, 1).value,
            'id_art': int(id_art),
            'doi': str(ws.cell(r, 3).value or '').strip(),
            'title': str(ws.cell(r, 4).value or '').strip()
        }

# Known mappings for renumbered/special files:
# XLSX ID -> PDF filename prefix
special_mappings = {
    59: 117,
    63: 114,
    64: 115,
    68: 113,
    70: 108,
    71: 110,
    72: 111,
    101: 107,
}

# Now for each of 1..106:
# Target PDF ID is either special_mappings[id] or id itself.
# Let's check for each xlsx ID if the file exists in artigos/
files = os.listdir('artigos')

pdf_by_num = {}
for f in files:
    m = re.match(r'^(\d+)\s*(.*)\.pdf$', f, re.IGNORECASE)
    if m:
        num = int(m.group(1))
        if num not in pdf_by_num:
            pdf_by_num[num] = []
        pdf_by_num[num].append(f)

present = []
missing = []

for id_art in range(1, 107):
    x = xlsx[id_art]
    target_num = special_mappings.get(id_art, id_art)
    if target_num in pdf_by_num:
        present.append((id_art, target_num, pdf_by_num[target_num], x))
    else:
        missing.append((id_art, target_num, x))

print(f"Total Present: {len(present)}")
print(f"Total Missing: {len(missing)}")

print("\n" + "="*80)
print("MISSING ARTICLES IN SRL_PROTOCOL.XLSX:")
print("="*80)
for id_art, target_num, x in missing:
    print(f"XLSX ID: {id_art:3d} (expected PDF prefix {target_num:3d}) | ID_DB: {str(x['id_db']):5s} | DOI: {x['doi']}")
    print(f"   Title: {x['title']}")

print("\n" + "="*80)
print("CHECKING IF ANY PDF WAS LEFT UNMATCHED:")
print("="*80)
matched_pdf_nums = {target_num for id_art, target_num, _, _ in present}
all_pdf_nums = set(pdf_by_num.keys())
unmatched_pdfs = all_pdf_nums - matched_pdf_nums
print(f"Unmatched PDF numbers: {sorted(list(unmatched_pdfs))}")
for u in sorted(list(unmatched_pdfs)):
    print(f"  PDF {u}: {pdf_by_num[u]}")
