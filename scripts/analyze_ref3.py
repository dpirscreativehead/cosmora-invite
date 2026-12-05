"""Measure the white play-button circle, timeline bar, chips, and tab pill in the reference."""
from PIL import Image
import numpy as np

img = Image.open('/home/z/my-project/upload/pasted_image_1796450826680.jpg').convert('RGB')
a = np.asarray(img).astype(int)
H, W = a.shape[:2]

# --- White circle in controls area (y 1000-1160): find rows/cols with big white runs ---
white = (a.min(axis=2) > 215) & (a.max(axis=2) > 235)  # near-white pixels
region = white[1000:1160, :]
rows = region.sum(axis=1)
circle_rows = np.where(rows > 40)[0]  # rows with wide white runs
if len(circle_rows):
    y0, y1 = circle_rows.min(), circle_rows.max()
    print(f"white circle rows: {1000+y0}..{1000+y1} -> diameter_raw={y1-y0+1} css@390={(y1-y0+1)*0.677:.1f}")
    # column extent at center
    cy = (y0 + y1) // 2
    cols = np.where(region[cy])[0]
    print(f"circle cols: {cols.min()}..{cols.max()} width_raw={cols.max()-cols.min()+1} css={(cols.max()-cols.min()+1)*0.677:.1f}")
    print(f"circle center x: {(cols.min()+cols.max())/2} (screen center = {W/2})")

# --- Timeline bar: thin white run in y 940-1000 (progress at 0:21/4:34 = ~7.7%) ---
tl = white[930:1005, :]
rows = tl.sum(axis=1)
for i, r in enumerate(rows):
    if r > 3:
        cols = np.where(tl[i])[0]
        print(f"timeline white row y={930+i}: run {cols.min()}..{cols.max()} (len {cols.max()-cols.min()+1})")

# --- Chips row (y 870-925): find pill boundaries via luminance ---
lum = a.mean(axis=2)
row = lum[900]
# pills are lighter than background
med = np.median(row)
light = np.where(row > med + 6)[0]
print(f"\nchips row y=900: pill pixels from {light.min()} to {light.max()} (may be multiple pills)")
# detect pill segments (gaps > 8px)
segs = []
start = light[0]
for i in range(1, len(light)):
    if light[i] - light[i-1] > 8:
        segs.append((start, light[i-1]))
        start = light[i]
segs.append((start, light[-1]))
print("pill segments:", segs)

# chips height: column scan through a pill center
if segs:
    cx = (segs[0][0] + segs[0][1]) // 2
    col = lum[:, cx]
    bg = np.median(col[700:740])
    chip_rows = [y for y in range(850, 950) if col[y] > bg + 8]
    if chip_rows:
        print(f"first pill height: y {min(chip_rows)}..{max(chip_rows)} = {max(chip_rows)-min(chip_rows)+1} raw = {(max(chip_rows)-min(chip_rows)+1)*0.677:.1f} css")

# --- Tab pill in nav (y 55-130) ---
row = lum[92]
light = np.where(row > np.median(row) + 10)[0]
if len(light):
    print(f"\ntab pill at y=92: x {light.min()}..{light.max()} width_raw={light.max()-light.min()+1} css={(light.max()-light.min()+1)*0.677:.1f}")
    col = lum[:, (light.min()+light.max())//2]
    bg = np.median(col[135:155])
    pill_rows = [y for y in range(55, 140) if col[y] > bg + 6]
    if pill_rows:
        print(f"tab pill height: y {min(pill_rows)}..{max(pill_rows)} = {max(pill_rows)-min(pill_rows)+1} raw = {(max(pill_rows)-min(pill_rows)+1)*0.677:.1f} css")
