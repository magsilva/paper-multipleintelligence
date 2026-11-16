import openpyxl, os, re
from difflib import SequenceMatcher

def clean_text(s):
    if not s: return ''
    s = s.lower()
    s = re.sub(r'[^a-z0-9]', ' ', s)
    return ' '.join(s.split())

wb = openpyxl.load_workbook('srl_protocol.xlsx', data_only=True)
ws = wb['Página1']

xlsx_rows = []
for r in range(3, ws.max_row + 1):
    id_db = ws.cell(r, 1).value
    id_art = ws.cell(r, 2).value
    doi = ws.cell(r, 3).value
    title = ws.cell(r, 4).value
    if id_art is not None:
        xlsx_rows.append({
            'row': r,
            'id_db': id_db,
            'id_art': int(id_art),
            'doi': str(doi or ''),
            'title': str(title or '').strip()
        })

files = os.listdir('artigos')
pdf_files = [f for f in files if f.endswith('.pdf')]
artigos_list = []
for f in pdf_files:
    m = re.match(r'^(\d+)\s*(.*)\.pdf$', f, re.IGNORECASE)
    if m:
        artigos_list.append({
            'id_pdf': int(m.group(1)),
            'title_pdf': m.group(2).strip(),
            'filename': f
        })

print(f"Total xlsx rows: {len(xlsx_rows)}")
print(f"Total pdfs: {len(artigos_list)}")

matched_by_same_id = []
same_id_mismatched_title = []
unmatched_by_same_id = []

for x in xlsx_rows:
    matching_pdfs = [p for p in artigos_list if p['id_pdf'] == x['id_art']]
    if matching_pdfs:
        t1 = clean_text(x['title'])
        t2 = clean_text(matching_pdfs[0]['title_pdf'])
        ratio = SequenceMatcher(None, t1, t2).ratio()
        # Also check word overlap
        w1 = set(t1.split())
        w2 = set(t2.split())
        overlap = len(w1 & w2) / max(len(w1), 1)
        if ratio > 0.4 or overlap > 0.35 or t1 in t2 or t2 in t1:
            matched_by_same_id.append((x, matching_pdfs[0], ratio, overlap))
        else:
            same_id_mismatched_title.append((x, matching_pdfs[0], ratio, overlap))
    else:
        unmatched_by_same_id.append(x)

print(f"Matched by same ID & similar title: {len(matched_by_same_id)}")
print(f"Same ID but different title: {len(same_id_mismatched_title)}")
print(f"No PDF with same ID: {len(unmatched_by_same_id)}")

if same_id_mismatched_title:
    print("\n--- SAME ID BUT DIFFERENT TITLE ---")
    for x, p, ratio, ov in same_id_mismatched_title:
        print(f"ID {x['id_art']}: XLSX='{x['title']}' | PDF='{p['filename']}' (ratio: {ratio:.2f}, overlap: {ov:.2f})")

print("\n--- NO PDF WITH SAME ID ---")
for x in unmatched_by_same_id:
    print(f"ID {x['id_art']}: XLSX='{x['title']}'")
