"""Precise measurement of the white play circle and the tab pill."""
from PIL import Image
import numpy as np

img = Image.open('/home/z/my-project/upload/pasted_image_1796450826680.jpg').convert('RGB')
a = np.asarray(img).astype(int)
H, W = a.shape[:2]
lum = a.mean(axis=2)

# --- White play circle: largest contiguous near-white run per row in y 1000-1160 ---
white = (a.min(axis=2) > 200)
best = (0, None, None, None)
for y in range(1000, 1170):
    row = white[y]
    # contiguous runs
    runs = []
    start = None
    for x in range(W):
        if row[x] and start is None: start = x
        elif not row[x] and start is not None:
            runs.append((start, x - 1)); start = None
    if start is not None: runs.append((start, W - 1))
    for s, e in runs:
        if e - s > best[0]:
            best = (e - s, y, s, e)
width, y, s, e = best
print(f"widest white run: {width}px at y={y}, x {s}..{e}")
print(f"circle diameter raw = {width} -> css@390 = {width*0.677:.1f}")
print(f"circle center x = {(s+e)/2:.0f} (screen center {W/2})")

# vertical extent of circle at its center column
cx = (s + e) // 2
col = white[:, cx]
ys = [y for y in range(1000, 1180) if col[y]]
print(f"circle vertical extent at x={cx}: {min(ys)}..{max(ys)} = {max(ys)-min(ys)+1} raw = {(max(ys)-min(ys)+1)*0.677:.1f} css")

# --- Controls row extent: shuffle (leftmost control) to repeat (rightmost) ---
# Non-background luminance bumps in y 1020-1110, columns histogram
band = lum[1020:1115, :]
colmax = band.max(axis=0)
cols = np.where(colmax > 120)[0]
print(f"\ncontrols row spans x {cols.min()}..{cols.max()} -> css {(cols.max()-cols.min())*0.677:.0f} wide")
# gaps between controls (columns where no control)
dark_cols = np.where(colmax <= 120)[0]
# find control clusters
clusters = []
start = cols[0]
for i in range(1, len(cols)):
    if cols[i] - cols[i-1] > 6:
        clusters.append((start, cols[i-1])); start = cols[i]
clusters.append((start, cols[-1]))
print("control clusters (x ranges):", [(int(s), int(e), f"{(e-s)*0.677:.0f}css") for s, e in clusters])
# vertical extent of shuffle/repeat cluster (smaller icons)
if len(clusters) >= 5:
    s0 = clusters[0]
    sub = lum[:, s0[0]:s0[1]+1]
    rows = [y for y in range(1000, 1180) if sub[y].max() > 120]
    print(f"shuffle icon vertical extent: {min(rows)}..{max(rows)} = {(max(rows)-min(rows)+1)*0.677:.1f} css")
    s4 = clusters[4]
    sub = lum[:, s4[0]:s4[1]+1]
    rows = [y for y in range(1000, 1180) if sub[y].max() > 120]
    print(f"repeat icon vertical extent: {min(rows)}..{max(rows)} = {(max(rows)-min(rows)+1)*0.677:.1f} css")

# --- Tab pill: luminance profile around nav center ---
print("\n--- tab pill scan, row y=93 (x 150..430) ---")
row = lum[93]
vals = [(x, row[x]) for x in range(150, 431, 8)]
print(" ".join(f"{x}:{v:.0f}" for x, v in vals))
# find pill left/right: lighter than surrounding page bg (~17)
bg = np.median(lum[130:160, 150:430])
print(f"page bg under nav: {bg:.1f}")
rowlight = np.where(row > bg + 5)[0]
if len(rowlight):
    l, r = rowlight.min(), rowlight.max()
    print(f"pill spans x {l}..{r} width_raw={r-l+1} = {(r-l+1)*0.677:.1f} css")
    # pill vertical extent at center
    cx2 = (l + r) // 2
    colv = lum[:, cx2]
    prows = [y for y in range(50, 150) if colv[y] > bg + 5]
    if prows:
        print(f"pill height: {min(prows)}..{max(prows)} = {(max(prows)-min(prows)+1)*0.677:.1f} css")

# --- Timeline track full width ---
row = lum[985]
tl_cols = [x for x in range(W) if row[x] > bg + 4]
print(f"\ntimeline track-ish at y=985: {tl_cols[:3]}..{tl_cols[-3:] if tl_cols else ''}")

# time labels: white-ish text rows below timeline (y 980-1015)
lab = (a.min(axis=2) > 150)
for y in range(978, 1015):
    r = lab[y]
    if r.sum() > 3:
        cols = np.where(r)[0]
        print(f"label row y={y}: x {cols.min()}..{cols.max()} count={len(cols)}")
