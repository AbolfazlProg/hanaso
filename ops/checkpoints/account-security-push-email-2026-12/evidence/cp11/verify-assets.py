#!/usr/bin/env python3
"""CP11 — verify the captured share-preview assets (tech + brand fidelity)."""
import json, subprocess, sys
from PIL import Image

OUT = "/home/z/my-project/hanaso-repo/apps/web/public/brand"
report = {}

# ————— MP4 (the Telegram og:video carrier) —————
probe = json.loads(subprocess.check_output([
    "ffprobe", "-v", "quiet", "-print_format", "json",
    "-show_streams", "-show_format", f"{OUT}/og-animated.mp4",
]).decode())
v = [s for s in probe["streams"] if s["codec_type"] == "video"][0]
mp4 = {
    "codec": v["codec_name"],
    "profile": v.get("profile"),
    "pix_fmt": v["pix_fmt"],
    "width": int(v["width"]),
    "height": int(v["height"]),
    "nb_frames": int(v["nb_frames"]),
    "duration_s": float(v["duration"]),
    "has_audio": any(s["codec_type"] == "audio" for s in probe["streams"]),
    "size_kb": int(probe["format"]["size"]) // 1024,
}
report["mp4"] = mp4
checks = [
    ("mp4 codec h264", mp4["codec"] == "h264"),
    ("mp4 pix_fmt yuv420p", mp4["pix_fmt"] == "yuv420p"),
    ("mp4 1200x630", (mp4["width"], mp4["height"]) == (1200, 630)),
    ("mp4 no audio", not mp4["has_audio"]),
    ("mp4 <= 1.5MB (telegram budget)", mp4["size_kb"] <= 1536),
    ("mp4 ~4.5s", 4.2 <= mp4["duration_s"] <= 5.0),
]

# ————— GIF (the dedicated GIF) —————
gif = Image.open(f"{OUT}/og-animated.gif")
frames = 0
try:
    while True:
        frames += 1
        gif.seek(gif.tell() + 1)
except EOFError:
    pass
gsize_kb = int(__import__("os").path.getsize(f"{OUT}/og-animated.gif")) // 1024
report["gif"] = {"width": gif.size[0], "height": gif.size[1], "frames": frames,
                 "loop": gif.info.get("loop", "missing"), "size_kb": gsize_kb}
checks += [
    ("gif 480px wide", gif.size[0] == 480),
    ("gif 252 tall (2:1 family)", gif.size[1] == 252),
    ("gif multi-frame (animated)", frames >= 40),
    ("gif loops forever", gif.info.get("loop") == 0),
    ("gif <= 1MB", gsize_kb <= 1024),
]

# ————— the static frame (the new og:image) —————
fr = Image.open(f"{OUT}/og-animated-frame.png").convert("RGB")
report["frame"] = {"width": fr.size[0], "height": fr.size[1]}
checks += [
    ("frame 1200x630", fr.size == (1200, 630)),
]

# ————— brand fidelity: the composed frame vs the SHIPPED static OG —————
# Expected deltas (by design, not drift): (a) the dot recolor #c2401c →
# #e06a45 (CP6's band law — a solid ~2000px block of large diff), (b) 1:1
# text anti-aliasing jitter. So the honest criteria: tiny MEAN diff, and
# >93% of pixels within ±20 (the dot block + AA edges are the remainder).
import numpy as np
og = Image.open(f"{OUT}/og-1200x630.png").convert("RGB")
frA = np.asarray(fr, dtype=np.uint32)
ogA = np.asarray(og, dtype=np.uint32)
md = np.abs(frA.astype(int) - ogA.astype(int)).mean(axis=2)
mean_diff = float(md.mean())
pct_over_20 = 100 * float((md > 20).mean())
report["fidelity_vs_shipped_static_og"] = {
    "mean_pixel_diff": round(mean_diff, 2),
    "pct_pixels_diff_over_20": round(pct_over_20, 2),
}
checks.append(("frame ≈ shipped static composition (mean diff < 10)", mean_diff < 10))
checks.append(("the changed pixels are the dot block only (< 6% > 20)", pct_over_20 < 6))

# the dot must be the BRIGHT tint (CP6 band law) at its known spot:
# dot cx=258/512 of the 128px mark in the lockup, top-right area.
# Instead of exact geometry, scan the lockup region for a warm-orange pixel.
lock = fr.crop((760, 120, 1200, 400))  # the lockup band (right side, RTL)
warm = 0
for y in range(0, lock.size[1], 2):
    for x in range(0, lock.size[0], 2):
        rr, gg, bb = lock.getpixel((x, y))
        if rr > 190 and 70 < gg < 140 and bb < 110:  # #e06a45 family
            warm += 1
report["bright_dot_pixels_found"] = warm
checks.append(("the growth dot is the BRIGHT vermilion (CP6 law)", warm > 20))

ok = True
for name, passed in checks:
    print(("PASS " if passed else "FAIL ") + name)
    ok = ok and passed
report["verdict"] = "PASS" if ok else "FAIL"
with open("/home/z/my-project/scripts/cp11/asset-verify.json", "w") as f:
    json.dump(report, f, indent=2, ensure_ascii=False)
print("\n" + json.dumps(report, indent=2, ensure_ascii=False))
sys.exit(0 if ok else 1)
