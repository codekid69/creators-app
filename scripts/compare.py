# Usage: python3 scripts/compare.py <figma.png> <ours.png> <out_side_by_side.png>
# Writes figma | ours | diff side by side and prints the mean pixel difference.
import sys
from PIL import Image, ImageChops
a = Image.open(sys.argv[1]).convert("RGB"); b = Image.open(sys.argv[2]).convert("RGB")
b = b.resize(a.size)
d = ImageChops.difference(a, b)
w, h = a.size
out = Image.new("RGB", (w * 3, h), "white"); out.paste(a, (0, 0)); out.paste(b, (w, 0)); out.paste(d, (w * 2, 0))
out = out.resize((w * 3 // 2, h // 2)); out.save(sys.argv[3])
px = list(d.getdata()); print("mean diff", round(sum(sum(p) for p in px) / (len(px) * 3), 2))
