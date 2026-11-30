"""Cut the 4x4 brand grid (assets/brand-logo-grid.png) into one transparent PNG per brand.

Usage:  python scripts/cut-brand-logos.py

The grid is 1536x1024 with 384x256 cells. Each cell is cropped to its opaque
bounding box, padded, and written to public/images/brands/<id>.png.
Monochrome dark wordmarks are recoloured white so they stay visible on the
site's dark background. The brand strip shows logos greyscale at 36px high,
so colour fidelity matters less than contrast.
"""
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "assets" / "brand-logo-grid.png"
OUT = ROOT / "public" / "images" / "brands"

COLS, ROWS = 4, 4
# Row-major order of the grid.
IDS = [
    "loreal", "maybelline", "nyx", "alpen-gold",
    "milka", "ferrero", "nutella", "pepsi",
    "nesquik", "lipton", "coca-cola", "sprite",
    "actimel", "activia", "rastishka", "danone",
]
# Dark pixels of these logos become white (dark wordmarks on a dark page).
LIGHTEN = {"loreal", "maybelline", "nyx", "nutella"}
ALPHA_CUTOFF = 24   # pixels below this are treated as transparent (removes glow halo)
PAD = 8
# Logos that spill over their grid cell: (y0, y1) overrides in grid pixels.
ROW_BOUNDS = {"alpen-gold": (0, 300), "pepsi": (300, 512)}
MAX_HEIGHT = 160    # plenty for a 36px strip at 4x density


def cut(grid: np.ndarray, r: int, c: int, brand_id: str) -> np.ndarray:
    ch, cw = grid.shape[0] // ROWS, grid.shape[1] // COLS
    y0, y1 = ROW_BOUNDS.get(brand_id, (r * ch, (r + 1) * ch))
    return grid[y0:y1, c * cw:(c + 1) * cw].copy()


def process(cell: np.ndarray, brand_id: str) -> Image.Image:
    alpha = cell[..., 3]
    alpha[alpha < ALPHA_CUTOFF] = 0
    if brand_id in LIGHTEN:
        rgb = cell[..., :3].astype(np.int32)
        dark = (alpha > 0) & (rgb.max(axis=2) < 110)
        cell[dark, :3] = 255
    ys, xs = np.nonzero(alpha)
    y0, y1 = max(ys.min() - PAD, 0), min(ys.max() + PAD + 1, cell.shape[0])
    x0, x1 = max(xs.min() - PAD, 0), min(xs.max() + PAD + 1, cell.shape[1])
    img = Image.fromarray(cell[y0:y1, x0:x1])
    if img.height > MAX_HEIGHT:
        scale = MAX_HEIGHT / img.height
        img = img.resize((round(img.width * scale), MAX_HEIGHT), Image.LANCZOS)
    return img


def main() -> None:
    grid = np.array(Image.open(SOURCE).convert("RGBA"))
    OUT.mkdir(parents=True, exist_ok=True)
    for i, brand_id in enumerate(IDS):
        img = process(cut(grid, i // COLS, i % COLS, brand_id), brand_id)
        img.save(OUT / f"{brand_id}.png", optimize=True)
        print(f"{brand_id:12s} {img.width}x{img.height}")


if __name__ == "__main__":
    main()
