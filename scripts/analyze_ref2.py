"""Fine-grained measurements of the reference screenshot."""
from PIL import Image
import numpy as np

img = Image.open('/home/z/my-project/upload/pasted_image_1796450826680.jpg').convert('RGB')
a = np.asarray(img).astype(int)
H, W = a.shape[:2]

def rowstats(y0, y1, label):
    print(f"--- {label} (y {y0}-{y1}) ---")
    prev = None
    for y in range(y0, y1, 4):
        br = a[y].max()
        sa = (a[y].max(axis=1) - a[y].min(axis=1)).mean()
        tag = None
        if br > 200: tag = "WHITE"
        elif br > 120: tag = "bright"
        elif br < 45: tag = "dark"
        if tag != prev:
            print(f"  y={y:4d} max={br:3d} sat={sa:5.1f} {tag or ''}")
            prev = tag

# 1) Artwork boundaries: first/last colorful rows
sat = (a.max(axis=2) - a.min(axis=2)).mean(axis=1)
art_rows = [y for y in range(H) if sat[y] > 33]
# artwork is the big contiguous colorful block
blocks = []
start = None
for y in range(H):
    if sat[y] > 33 and start is None: start = y
    elif sat[y] <= 33 and start is not None:
        if y - start > 100: blocks.append((start, y))
        start = None
if start is not None and H - start > 100: blocks.append((start, H))
print("colorful blocks (artwork candidates):", blocks)

# artwork left/right edges at artwork middle row
if blocks:
    ty, by = blocks[0]
    mid = (ty + by) // 2
    row = a[mid]
    colored = [x for x in range(W) if row[x].max() - row[x].min() > 25]
    print(f"artwork rows: {ty}..{by}  height={by-ty}")
    print(f"artwork at mid row: left={colored[0]}, right={colored[-1]}, width={colored[-1]-colored[0]}")
    print(f"artwork/width = {(colored[-1]-colored[0])/W:.3f}, radius guess (16/538 style):")

# 2) Play button: find the big white circle — scan lower area
rowstats(1120, 1280, "bottom: timeline/controls/handle/label")
rowstats(700, 1010, "gap/title/artist/gap")
rowstats(100, 200, "nav->artwork transition")
