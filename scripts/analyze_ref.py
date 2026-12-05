"""Measure exact element positions in the YouTube Music reference screenshot."""
from PIL import Image
import numpy as np

img = Image.open('/home/z/my-project/upload/pasted_image_1796450826680.jpg').convert('RGB')
a = np.asarray(img).astype(int)
H, W = a.shape[:2]
print(f"size: {W}x{H}")

# Row stats: brightness and colorfulness (max channel diff)
row_max = a.max(axis=2).mean(axis=1)
row_color = (a.max(axis=2) - a.min(axis=2)).mean(axis=1)

for y in range(0, H, 20):
    br = row_max[y:y+20].mean()
    sa = row_color[y:y+20].mean()
    bar = '#' * int(br / 8)
    print(f"y={y:4d} bright={br:6.1f} sat={sa:6.1f} {bar}")
