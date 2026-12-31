"""Builds assets/og-innovation-school.png (1200 x 630) from the page's own SVG assets.
Needs: pip install pillow resvg-py   ·   Run: python build_og.py   (Windows fonts: Segoe UI)"""
import io, os
import resvg_py
from PIL import Image, ImageDraw, ImageFont

R = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "")
INK, RED, REDINK, YEL, CREAM = (23, 23, 23), (249, 63, 81), (60, 82, 214), (254, 215, 0), (250, 250, 247)


def rast(path, w):
    return Image.open(io.BytesIO(bytes(resvg_py.svg_to_bytes(svg_path=R + path, width=w)))).convert("RGBA")


W, H = 1200, 630
og = Image.new("RGB", (W, H), CREAM)
d = ImageDraw.Draw(og)
for x in range(0, W, 22):
    for y in range(0, H, 22):
        d.ellipse((x, y, x + 2, y + 2), fill=(232, 226, 214))
# white bar with the official logo
d.rectangle((0, 0, W, 92), fill=(255, 255, 255))
d.rectangle((0, 91, W, 92), fill=INK)
logo = rast("brand/innovation-school-logo-2026.svg", 400)
og.paste(logo, (64, (92 - logo.height) // 2), logo)
d.rectangle((0, H - 14, W, H), fill=RED)
# characters
kids = rast("journey2/walker.svg", 190)
og.paste(kids, (900, 140), kids)
F = lambda n, s: ImageFont.truetype("C:/Windows/Fonts/" + n, s)
big = F("seguibl.ttf", 64)
d.text((64, 140), "TURN CURIOSITY", font=big, fill=INK)
d.text((64, 214), "INTO SOMETHING", font=big, fill=REDINK)
tw = d.textlength("REAL.", font=big)
d.rectangle((60, 318, 70 + tw, 352), fill=YEL)
d.text((64, 288), "REAL.", font=big, fill=INK)
sm = F("segoeuib.ttf", 26)
d.text((64, 404), "10+ hands-on projects · Hardware kit", font=sm, fill=(93, 93, 110))
d.text((64, 442), "1:1 mentoring · Tinkering → Innovation → InnoFest", font=sm, fill=(93, 93, 110))
d.rectangle((70, 514, 330, 570), fill=YEL)
d.rounded_rectangle((64, 508, 324, 564), radius=10, fill=(211, 40, 58), outline=INK, width=3)
d.text((92, 520), "BOOK A DEMO →", font=F("seguibl.ttf", 24), fill=(255, 255, 255))
og.save(R + "og-innovation-school.png", optimize=True)
print("ok", og.size)
