import openpyxl, os, re
import pypdf

# 1. Load xlsx
wb = openpyxl.load_workbook('srl_protocol.xlsx', data_only=True)
ws = wb['Página1']

xlsx_rows = {}
for r in range(3, ws.max_row + 1):
    id_db = ws.cell(r, 1).value
    id_art = ws.cell(r, 2).value
    doi = ws.cell(r, 3).value
    title = ws.cell(r, 4).value
    if id_art is not None:
        raw_doi = str(doi or '').strip()
        m = re.search(r'10\.\d{4,9}/[^\s"<>]+', raw_doi)
        clean_doi = m.group(0).lower().rstrip('.,;:)') if m else raw_doi.lower()
        xlsx_rows[int(id_art)] = {
            'row': r,
            'id_db': id_db,
            'id_art': int(id_art),
            'raw_doi': raw_doi,
            'clean_doi': clean_doi,
            'title': str(title or '').strip()
        }

# 2. Load all PDFs
files = sorted(os.listdir('artigos'))
pdf_files = [f for f in files if f.endswith('.pdf')]

print(f"Total PDFs in artigos: {len(pdf_files)}")
print(f"Total rows in xlsx: {len(xlsx_rows)}")

def get_pdf_info(filename):
    path = os.path.join('artigos', filename)
    m = re.match(r'^(\d+)\s*(.*)\.pdf$', filename, re.IGNORECASE)
    pdf_id = int(m.group(1)) if m else None
    
    # Read text
    text = ""
    try:
        reader = pypdf.PdfReader(path)
        for i in range(min(3, len(reader.pages))):
            t = reader.pages[i].extract_text()
            if t: text += "\n" + t
    except Exception as e:
        text = ""

    # Find DOIs
    dois = []
    for d in re.findall(r'10\.\d{4,9}/[^\s"<>]+', text):
        dois.append(d.lower().rstrip('.,;:)'))

    first_lines = [l.strip() for l in text.split('\n') if l.strip()][:15]
    return {
        'filename': filename,
        'pdf_id': pdf_id,
        'dois': set(dois),
        'text': text,
        'first_lines': first_lines
    }

pdf_records = [get_pdf_info(f) for f in pdf_files]

# Now let's print information for PDFs with ID > 100 or special PDFs
print("\n--- PDFs with ID >= 100 ---")
for p in pdf_records:
    if p['pdf_id'] and p['pdf_id'] >= 100:
        print(f"PDF {p['pdf_id']}: {p['filename']}")
        print(f"   DOIs found: {list(p['dois'])[:3]}")
        print(f"   First lines: {' // '.join(p['first_lines'][:3])[:100]}")
