"""Draws the app logo and writes every Android launcher icon and splash image.
Run from valuation-report-app/mobile:  python3 tools/make_assets.py
"""
import os
from PIL import Image, ImageDraw, ImageFont

RES = "android/app/src/main/res"
TEAL, TEAL_DARK, WHITE = (13, 122, 100, 255), (9, 92, 76, 255), (255, 255, 255, 255)
DENS = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}
FONT_DIR = "/usr/share/fonts/opentype/inter"
SS = 4  # supersampling for smooth edges


def mark(draw, box, width, color=WHITE):
    """House outline with a check mark inside, drawn in a 24-unit grid inside box (x0, y0, size)."""
    x0, y0, size = box
    k = size / 24
    P = lambda x, y: (x0 + x * k, y0 + y * k)
    w = max(1, int(width))
    for pts in ([(4, 11.5), (12, 5), (20, 11.5)], [(6, 10), (6, 19), (18, 19), (18, 10)], [(9.3, 14.4), (11.5, 16.6), (15.2, 12.4)]):
        pts = [P(*p) for p in pts]
        draw.line(pts, fill=color, width=w, joint="curve")
        for p in pts:
            draw.ellipse([p[0] - w / 2, p[1] - w / 2, p[0] + w / 2, p[1] + w / 2], fill=color)


def tile(size, shape):
    """Full icon: teal tile (rounded square or circle) with a soft diagonal shade and the white mark."""
    W = size * SS
    im = Image.new("RGBA", (W, W), (0, 0, 0, 0))
    grad = Image.new("RGBA", (W, W))
    gd = ImageDraw.Draw(grad)
    for i in range(W):
        t = i / W
        c = tuple(int(TEAL[j] * (1 - t * 0.45) + TEAL_DARK[j] * t * 0.45) for j in range(3)) + (255,)
        gd.line([(0, i), (W, i)], fill=c)
    m = Image.new("L", (W, W), 0)
    md = ImageDraw.Draw(m)
    if shape == "circle":
        md.ellipse([0, 0, W - 1, W - 1], fill=255)
    else:
        md.rounded_rectangle([0, 0, W - 1, W - 1], radius=int(W * 0.23), fill=255)
    im.paste(grad, (0, 0), m)
    d = ImageDraw.Draw(im)
    s = W * 0.62
    mark(d, ((W - s) / 2, (W - s) / 2 - W * 0.01, s), W * 0.052)
    return im.resize((size, size), Image.LANCZOS)


def foreground(size, content=0.5):
    """Transparent canvas with only the white mark, sized to `content` of the canvas (adaptive icon / splash icon)."""
    W = size * SS
    im = Image.new("RGBA", (W, W), (0, 0, 0, 0))
    s = W * content
    mark(ImageDraw.Draw(im), ((W - s) / 2, (W - s) / 2, s), W * content * 0.085)
    return im.resize((size, size), Image.LANCZOS)


def splash_logo(scale):
    """Mark + app name + credit on transparent background, for the pre-Android-12 splash."""
    w, h = int(300 * scale), int(250 * scale)
    W, H = w * SS, h * SS
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    s = 96 * scale * SS
    mark(d, ((W - s) / 2, 0, s), s * 0.085)
    f1 = ImageFont.truetype(f"{FONT_DIR}/Inter-Bold.otf", int(22 * scale * SS))
    f2 = ImageFont.truetype(f"{FONT_DIR}/Inter-Medium.otf", int(14 * scale * SS))
    for text, font, y, col in (("Valuation Report Generator", f1, 128, WHITE), ("by Rana Usama Developer", f2, 162, (255, 255, 255, 200))):
        tw = d.textlength(text, font=font)
        d.text(((W - tw) / 2, y * scale * SS), text, font=font, fill=col)
    return im.resize((w, h), Image.LANCZOS)


def save(img, *parts):
    path = os.path.join(RES, *parts)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path)


for name, k in DENS.items():
    save(tile(int(48 * k), "square"), f"mipmap-{name}", "ic_launcher.png")
    save(tile(int(48 * k), "circle"), f"mipmap-{name}", "ic_launcher_round.png")
    save(foreground(int(108 * k), 0.46), f"mipmap-{name}", "ic_launcher_foreground.png")
    save(foreground(int(288 * k), 0.40), f"drawable-{name}", "splash_icon.png")
    save(splash_logo(k), f"drawable-{name}", "splash_logo.png")

# Logo files for reference / sharing
os.makedirs("logo", exist_ok=True)
tile(1024, "square").save("logo/logo-1024.png")
canvas = Image.new("RGBA", (1080, 1920), TEAL)
lg = splash_logo(3)
canvas.paste(lg, ((1080 - lg.width) // 2, (1920 - lg.height) // 2), lg)
canvas.save("logo/splash-preview.png")
print("assets written")
