"""Generate placeholder email JPGs per brand so the scene templates can be built
and reviewed before the real Figma frames arrive. 600px wide, varied heights."""
import json, os, random
from PIL import Image, ImageDraw, ImageFont

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "emails")
FONT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "fonts")
os.makedirs(OUT, exist_ok=True)

BOLD = os.path.join(FONT_DIR, "HaasGrotDisp-75Bold.otf")
MED = os.path.join(FONT_DIR, "HaasGrotDisp-65Medium.otf")
ROM = os.path.join(FONT_DIR, "HaasGrotDisp-55Roman.otf")

BRANDS = {
    "shaktimat": {"name": "ShaktiMat", "count": 3, "bg": "#FFF7F2", "ink": "#2B1B3D", "tone": "#E8734A", "tone2": "#6B3FA0"},
    "henri-lloyd": {"name": "Henri-Lloyd", "count": 3, "bg": "#FFFFFF", "ink": "#0B1F3A", "tone": "#0B1F3A", "tone2": "#C9D6E3"},
    "helly-hansen": {"name": "Helly Hansen", "count": 5, "bg": "#FFFFFF", "ink": "#111111", "tone": "#D0021B", "tone2": "#1B2A4A"},
}

random.seed(7)
W = 600
manifest = []

def font(path, size):
    return ImageFont.truetype(path, size)

for slug, b in BRANDS.items():
    for i in range(b["count"]):
        sections = []
        y = 0
        H = random.choice([1700, 1900, 2100, 2300])
        img = Image.new("RGB", (W, H), b["bg"])
        d = ImageDraw.Draw(img)
        # header
        d.rectangle([0, 0, W, 72], fill=b["bg"])
        d.text((24, 22), b["name"].upper(), font=font(MED, 22), fill=b["ink"])
        d.text((W - 24, 24), "Shop   Journal   Help", font=font(ROM, 16), fill=b["ink"], anchor="ra")
        d.line([(0, 72), (W, 72)], fill=b["tone2"], width=2)
        y = 72
        # hero
        hero_h = random.choice([520, 600, 680])
        d.rectangle([0, y, W, y + hero_h], fill=b["tone"] if i % 2 == 0 else b["tone2"])
        # diagonal stripe
        for k in range(0, W + hero_h, 60):
            d.line([(k, y), (k - hero_h, y + hero_h)], fill=b["bg"], width=6)
        d.rectangle([40, y + hero_h - 190, 40 + 380, y + hero_h - 60], fill=b["bg"])
        d.text((60, y + hero_h - 172), f"Hero headline {i+1}", font=font(BOLD, 36), fill=b["ink"])
        d.text((60, y + hero_h - 122), "Placeholder for the Figma frame", font=font(ROM, 18), fill=b["ink"])
        y += hero_h + 40
        # headline + body
        d.text((40, y), random.choice(["New season. New routine.", "Built for the water.", "Made to work harder.", "Press reset.", "Layer up, ship out."]), font=font(BOLD, 34), fill=b["ink"])
        y += 56
        for line in range(3):
            d.rectangle([40, y, 40 + random.randint(380, 520), y + 10], fill="#D9D9D9")
            y += 22
        y += 24
        # CTA
        d.rectangle([40, y, 40 + 220, y + 56], fill=b["ink"])
        d.text((40 + 110, y + 28), "SHOP NOW", font=font(MED, 18), fill=b["bg"], anchor="mm")
        y += 56 + 48
        # product grid 2x2 (or 2x3)
        rows = random.choice([2, 3])
        tile = (W - 40 * 2 - 24) // 2
        for r in range(rows):
            for c in range(2):
                x0 = 40 + c * (tile + 24)
                y0 = y + r * (tile + 90)
                d.rectangle([x0, y0, x0 + tile, y0 + tile], fill="#EFEFEF")
                d.ellipse([x0 + 40, y0 + 40, x0 + tile - 40, y0 + tile - 40], fill=b["tone2"] if (r + c) % 2 else b["tone"])
                d.text((x0, y0 + tile + 12), f"Product {r*2+c+1}", font=font(MED, 18), fill=b["ink"])
                d.text((x0, y0 + tile + 38), "£120", font=font(ROM, 16), fill="#777777")
        y += rows * (tile + 90) + 24
        # banner
        d.rectangle([0, y, W, y + 160], fill=b["tone2"] if i % 2 == 0 else b["tone"])
        d.text((W // 2, y + 80), "Free delivery over £75", font=font(BOLD, 28), fill=b["bg"], anchor="mm")
        y += 160 + 40
        # footer
        d.rectangle([0, H - 140, W, H], fill="#F2F2F2")
        d.text((W // 2, H - 95), b["name"] + "  ·  Unsubscribe  ·  Preferences", font=font(ROM, 14), fill="#888888", anchor="mm")
        d.text((W // 2, H - 60), "PLACEHOLDER EMAIL", font=font(MED, 14), fill="#BBBBBB", anchor="mm")
        name = f"{slug}-{i+1}.jpg"
        img.save(os.path.join(OUT, name), quality=88)
        manifest.append({"id": f"{slug}-{i+1}", "brand": slug, "brandName": b["name"], "src": f"emails/{name}", "width": W, "height": H, "accent": b["tone"]})

json.dump(manifest, open(os.path.join(OUT, "manifest.json"), "w"), indent=1)
print(json.dumps(manifest, indent=1))
