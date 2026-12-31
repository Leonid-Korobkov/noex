"""Prepare original images and fonts for the static archive."""
from pathlib import Path
from PIL import Image
from fontTools.ttLib import TTFont
import re
import shutil

root = Path(__file__).resolve().parents[2]
src, dst = root / 'src', root / 'dist'
for p in (src / 'img').rglob('*'):
    if not p.is_file():
        continue
    q = dst / p.relative_to(src)
    q.parent.mkdir(parents=True, exist_ok=True)
    if p.suffix.lower() in {'.jpg', '.jpeg'}:
        with Image.open(p) as image:
            im = image.convert('RGB')
            im.thumbnail((1600, 1600))
            im.save(q, 'JPEG', quality=84, optimize=True, progressive=True)
    else:
        shutil.copyfile(p, q)
for p in (src / 'fonts').glob('*.ttf'):
    q = dst / 'fonts' / p.with_suffix('.woff').name
    q.parent.mkdir(exist_ok=True)
    font = TTFont(p)
    font.flavor = 'woff'
    font.save(q)
    font.close()
css = dst / 'css/style.min.css'
s = css.read_text()
s = re.sub(r'url\(["\']?\.\./fonts/[^)]+?\.woff2["\']?\)\s*format\(["\']?woff2["\']?\),\s*', '', s)
s = re.sub(r'url\((["\']?)img/', r'url(\1../img/', s)
css.write_text(s)
print('Image and font assets built.')
