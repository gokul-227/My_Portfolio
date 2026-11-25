"""Render faithful display previews; keep original PDF downloads unchanged.

Optional developer tool: python -m pip install pypdfium2==5.15.2 Pillow
The website and CI use the checked-in previews and need no Python dependency.
"""
from pathlib import Path
import pypdfium2 as pdfium

root = Path(__file__).resolve().parent.parent
originals = root / "public" / "certifications"
previews = originals / "previews"
previews.mkdir(exist_ok=True)
for source in sorted(originals.glob("*.pdf")):
    document = pdfium.PdfDocument(str(source))
    if len(document) != 1:
        raise ValueError(f"Review all pages before rendering {source.name}")
    page = document[0]
    image = page.render(scale=2.5).to_pil()
    target = previews / f"{source.stem}.webp"
    image.save(target, "WEBP", quality=95)
    print(f"{source.name}: {image.width} x {image.height} -> {target.name}")
    page.close()
    document.close()
