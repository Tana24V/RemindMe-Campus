from pathlib import Path
from PIL import Image

BASE_DIR = Path(__file__).resolve().parent
ICONS_DIR = BASE_DIR / "assets" / "icons"
SOURCE = ICONS_DIR / "Desain tanpa judul.png"

RESAMPLE = getattr(Image, "Resampling", Image).LANCZOS


def make_square_icon(img: Image.Image, size: int, scale: float, bg_color=(255, 255, 255, 255)) -> Image.Image:
    """Trim transparent margin if present and center logo on a square opaque canvas."""
    src = img.convert("RGBA")
    bbox = src.getbbox()
    if bbox:
        src = src.crop(bbox)

    canvas = Image.new("RGBA", (size, size), bg_color)
    target = max(1, round(size * scale))

    w, h = src.size
    ratio = min(target / w, target / h)
    new_size = (max(1, round(w * ratio)), max(1, round(h * ratio)))
    resized = src.resize(new_size, RESAMPLE)

    offset_x = (size - new_size[0]) // 2
    offset_y = (size - new_size[1]) // 2
    canvas.alpha_composite(resized, (offset_x, offset_y))
    return canvas.convert("RGB")


def main() -> None:
    if not SOURCE.exists():
        raise FileNotFoundError(f"Source image not found: {SOURCE}")

    with Image.open(SOURCE) as img:
        outputs = {
            "icon-192.png": (192, 0.88),
            "icon-512.png": (512, 0.88),
            "icon-maskable-192.png": (192, 0.72),
            "icon-maskable-512.png": (512, 0.72),
            "apple-touch-icon.png": (180, 0.86),
        }
        for filename, (size, scale) in outputs.items():
            out_path = ICONS_DIR / filename
            result = make_square_icon(img, size, scale)
            result.save(out_path, format="PNG", optimize=True)
            print(f"Generated {out_path} ({size}x{size}, scale={scale})")


if __name__ == "__main__":
    main()
