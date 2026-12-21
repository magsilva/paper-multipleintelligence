import openpyxl, os, re
import pypdf

wb = openpyxl.load_workbook('srl_protocol.xlsx', data_only=True)
ws = wb['Página1']

def get_xlsx_info(target_ids):
    res = {}
    for r in range(3, ws.max_row+1):
        id_art = ws.cell(r, 2).value
        if id_art in target_ids:
            res[id_art] = {
                'row': r,
                'id_db': ws.cell(r, 1).value,
                'id_art': id_art,
                'doi': str(ws.cell(r, 3).value or '').strip(),
                'title': str(ws.cell(r, 4).value or '').strip()
            }
    return res

# Check specific cases
targets = [4, 18, 21, 22, 36, 39, 40, 42, 45, 47, 50, 52, 56, 58, 59, 63, 64, 66, 68, 70, 71, 72, 74, 83, 97, 101]
xlsx_targets = get_xlsx_info(targets)

for target_id in targets:
    x = xlsx_targets.get(target_id)
    if not x:
        print(f"XLSX {target_id}: NOT FOUND IN XLSX")
        continue
    
    print(f"\n==================== XLSX ID {target_id} ====================")
    print(f"Row {x['row']} | ID_DB: {x['id_db']} | DOI: {x['doi']}")
    print(f"Title in XLSX: '{x['title']}'")
    
    # Check if a PDF with same ID exists
    pdf_same = [f for f in os.listdir('artigos') if re.match(rf'^{target_id}\s', f)]
    if pdf_same:
        print(f"PDF with same ID ({target_id}): '{pdf_same[0]}'")
        try:
            reader = pypdf.PdfReader('artigos/' + pdf_same[0])
            t = reader.pages[0].extract_text() or ''
            first_lines = [l.strip() for l in t.split('\n') if l.strip()][:5]
            print(f"   PDF content preview: {' // '.join(first_lines)[:120]}")
        except Exception as e:
            print(f"   Error reading PDF: {e}")
    else:
        print(f"PDF with same ID ({target_id}): NONE")
