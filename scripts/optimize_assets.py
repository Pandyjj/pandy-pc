from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1]
src = root / "assets-original"
out = root / "public" / "assets"
out.mkdir(parents=True, exist_ok=True)

def webp(source, target, max_size, quality=86):
    image = Image.open(src / source).convert("RGB")
    image.thumbnail(max_size, Image.Resampling.LANCZOS)
    image.save(out / target, "WEBP", quality=quality, method=6)

def transparent_logo(source):
    image = Image.open(src / source).convert("RGBA")
    pixels = []
    for r, g, b, _ in image.get_flattened_data():
        brightness = max(r, g, b)
        alpha = 0 if brightness < 12 else min(255, max(0, (brightness - 8) * 8))
        pixels.append((r, g, b, alpha))
    image.putdata(pixels)
    image.thumbnail((280, 280), Image.Resampling.LANCZOS)
    image.save(out / "pandy-logo.webp", "WEBP", lossless=True, method=6)

def favicons(source):
    image = Image.open(src / source).convert("RGB")
    for size, name in [(16, "favicon-16.png"), (32, "favicon-32.png"), (180, "apple-touch-icon.png")]:
        image.resize((size, size), Image.Resampling.LANCZOS).save(out / name, "PNG", optimize=True)

webp("Hero I.png", "hero-pc.webp", (1700, 1200), 88)
webp("PANDY START II.png", "pandy-start.webp", (860, 860), 84)
webp("PANDY GAMING II.png", "pandy-gaming.webp", (860, 860), 84)
webp("PANDY PRO II.png", "pandy-pro.webp", (860, 860), 84)
transparent_logo("Логотип II (1) Main.png")
favicons("Логотип II (2) FAVICON.png")
