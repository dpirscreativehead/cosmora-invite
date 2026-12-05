"""Measure my recreation's layout precisely and compare to reference targets."""
from PIL import Image
import numpy as np

def measure(path, label):
    img = Image.open(path).convert('RGB')
    a = np.asarray(img).astype(int)
    H, W = a.shape[:2]
    print(f"=== {label}: {W}x{H} ===")
    lum = a.mean(axis=2)

    # artwork placeholder panel: rows/cols where a lighter panel with border exists.
    # The placeholder bg is slightly lighter than page bg + has border.
    # Detect via row luminance bumps in the middle band of the page.
    # Simpler: scan for the border: pixels notably lighter than bg (bg ~ 10-20).
    # Panel bg ~ +8 lum over page bg; border +15. Use threshold relative to row bg.

    # Take a vertical strip at x = W//2 and print luminance profile
    col = lum[:, W // 2]
    prev = None
    print("vertical profile at center x (transitions):")
    for y in range(0, H, 2):
        v = col[y]
        tag = 'D' if v < 18 else ('m' if v < 40 else ('L' if v < 90 else 'B'))
        if tag != prev:
            print(f"  y={y:4d} lum={v:6.1f} {tag}")
            prev = tag

measure('/tmp/shot_390_v2.png', 'my app 390x844')
