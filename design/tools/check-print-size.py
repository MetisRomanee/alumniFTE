"""ประมาณขนาดตัวอักษร (pt) เมื่อนำภาพไปวางในหน้า A4 ของเล่ม
พื้นที่พิมพ์ (ขอบซ้าย 3.81 ซม. ขวา/บน/ล่าง 2.54 ซม. + เผื่อคำบรรยายภาพ):
  แนวตั้ง กว้าง 14.6 x สูง 21 ซม. | แนวนอน กว้าง 22.5 x สูง 13 ซม.
ใช้: python check-print-size.py <font_px_at_96dpi> <dpi> ไฟล์.png ...
"""
import struct, sys
font, dpi = float(sys.argv[1]), float(sys.argv[2])
fpx = font * dpi / 96
for f in sys.argv[3:]:
    w, h = struct.unpack(">II", open(f, "rb").read(24)[16:24])
    pt = lambda W, H: fpx * min(W / w, H / h) * 28.35
    p, l = pt(14.6, 21), pt(22.5, 13)
    tag = "OK" if p >= 10 else ("ใช้แนวนอน" if l >= 10 else "เล็กเกินไป")
    print(f"{f:45s} {w:5d}x{h:<5d} แนวตั้ง {p:4.1f}pt  แนวนอน {l:4.1f}pt  {tag}")
