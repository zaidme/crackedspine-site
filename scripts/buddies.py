"""Draws the reading buddies as SVGs, from the same shapes the app uses
(BuddyPainter in the app). Run: python3 scripts/buddies.py"""
import math, pathlib

INK = "#2A241C"
FUR = {"fox": "#E8823A", "cat": "#8C8F99", "owl": "#9A6B45"}
LIGHT = {"fox": "#FBF4E8", "cat": "#FBF4E8", "owl": "#F1E2C6"}

def mix(a, b, f):
    a = [int(a[i:i+2], 16) for i in (1, 3, 5)]; b = [int(b[i:i+2], 16) for i in (1, 3, 5)]
    return "#" + "".join(f"{round(x + (y - x) * f):02X}" for x, y in zip(a, b))

def S(v): return f"{v*100:.2f}"

def buddy(species, mood):
    fur, light = FUR[species], LIGHT[species]
    out = []
    st = f'stroke="{INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
    def path(d, fill): out.append(f'<path d="{d}" fill="{fill}" {st}/>')
    def ell(x, y, w, h, fill, stroke=True):
        out.append(f'<ellipse cx="{S(x+w/2)}" cy="{S(y+h/2)}" rx="{S(w/2)}" ry="{S(h/2)}" fill="{fill}" {st if stroke else ""}/>')
    sleeping = mood == "sleeping"
    lift = -0.05 if mood == "cheering" else 0
    sink = 0.06 if sleeping else 0
    if species != "owl":
        y0 = 0.86 + sink + lift
        if species == "fox":
            path(f"M{S(.62)} {S(y0)} Q{S(.98)} {S(.9+sink+lift)} {S(.92)} {S(.52+sink+lift)} Q{S(.76)} {S(.56+sink+lift)} {S(.66)} {S(.74+sink+lift)} Z", fur)
            ell(.85, .5 + sink + lift, .09, .08, light)
        else:
            d = f"M{S(.62)} {S(y0)} Q{S(.96)} {S(.86+sink+lift)} {S(.88)} {S(.5+sink+lift)}"
            out.append(f'<path d="{d}" fill="none" stroke="{fur}" stroke-width="7" stroke-linecap="round"/>')
            out.append(f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="0.1 6"/>')
    if not sleeping:
        for x in (.38, .6):
            ell(x - .06, .86, .12, .07, "#F0B13C" if species == "owl" else mix(fur, INK, .25))
    ell(.27, .5 + sink + lift, .46, .42 - sink, fur)
    ell(.37, .6 + sink + lift, .26, .28 - sink, light, stroke=False)
    hy = .38 + sink * 1.3 + lift
    tilt = .03 if mood == "reading" else (.025 if mood == "sulking" else 0)
    if species in ("fox", "cat"):
        pointy = .2 if species == "fox" else .14
        for side in (-1, 1):
            bx = .5 + side * .12
            path(f"M{S(bx-.08)} {S(hy-.08)} L{S(bx+side*.04)} {S(hy-pointy-.08)} L{S(bx+.08)} {S(hy-.1)} Z", fur)
            inner = INK if species == "fox" else "#E7A9A0"
            out.append(f'<path d="M{S(bx-.035)} {S(hy-.1)} L{S(bx+side*.03)} {S(hy-pointy-.03)} L{S(bx+.035)} {S(hy-.11)} Z" fill="{inner}" fill-opacity=".8"/>')
    else:
        for side in (-1, 1):
            path(f"M{S(.5+side*.06)} {S(hy-.15)} L{S(.5+side*.2)} {S(hy-.27)} L{S(.5+side*.17)} {S(hy-.11)} Z", fur)
    ell(.29, hy - .17 + tilt, .42, .34, fur)
    eyeY = hy - .01 + tilt + (.025 if mood == "reading" else 0)
    if species == "fox":
        t = tilt
        out.append(f'<path d="M{S(.3)} {S(hy+.02+t)} Q{S(.36)} {S(hy+.15+t)} {S(.5)} {S(hy+.16+t)} Q{S(.64)} {S(hy+.15+t)} {S(.7)} {S(hy+.02+t)} Q{S(.5)} {S(hy+.08+t)} {S(.3)} {S(hy+.02+t)} Z" fill="{light}"/>')
    elif species == "owl":
        for side in (-1, 1): ell(.5 + side * .1 - .085, eyeY - .085, .17, .17, light)
    else:
        for side in (-1, 1):
            for k in (-.02, .02):
                out.append(f'<path d="M{S(.5+side*.09)} {S(hy+.07+tilt+k)} L{S(.5+side*.24)} {S(hy+.05+tilt+k*2)}" stroke="{INK}" stroke-width="1.5" stroke-linecap="round"/>')
    closed = sleeping or mood == "cheering"
    for side in (-1, 1):
        cx, cy = .5 + side * .1 + (.018 if mood == "sulking" else 0), eyeY
        if mood == "sulking":
            r = .04 if species == "owl" else .03
            w, h = r * 2, r * 2.3
            out.append(f'<path d="M{S(cx-w/2)} {S(cy)} A{S(w/2)} {S(h/2)} 0 0 0 {S(cx+w/2)} {S(cy)} Z" fill="{INK}"/>')
            out.append(f'<path d="M{S(cx-w*.75)} {S(cy-side*.008)} L{S(cx+w*.75)} {S(cy+side*.008)}" {st} fill="none"/>')
        elif closed:
            up = -1 if mood == "cheering" else 1
            out.append(f'<path d="M{S(cx-.04)} {S(cy)} Q{S(cx)} {S(cy+up*.04)} {S(cx+.04)} {S(cy)}" fill="none" {st}/>')
        else:
            r = .04 if species == "owl" else .028
            out.append(f'<ellipse cx="{S(cx)}" cy="{S(cy)}" rx="{S(r)}" ry="{S(r*1.15)}" fill="{INK}"/>')
    ny = hy + .07 + tilt
    if species == "owl":
        out.append(f'<path d="M{S(.47)} {S(ny-.02)} L{S(.53)} {S(ny-.02)} L{S(.5)} {S(ny+.04)} Z" fill="#F0B13C" {st}/>')
    else:
        ell(.475, ny - .015, .05, .035, INK, stroke=False)
    if mood == "sulking":
        out.append(f'<path d="M{S(.46)} {S(ny+.06)} Q{S(.5)} {S(ny+.03)} {S(.54)} {S(ny+.06)}" fill="none" {st}/>')
    elif mood in ("cheering", "idle"):
        out.append(f'<path d="M{S(.46)} {S(ny+.035)} Q{S(.5)} {S(ny+.07)} {S(.54)} {S(ny+.035)}" fill="none" {st}/>')
    if mood == "reading":
        path(f"M{S(.32)} {S(.66)} L{S(.5)} {S(.7)} L{S(.68)} {S(.66)} L{S(.68)} {S(.8)} L{S(.5)} {S(.84)} L{S(.32)} {S(.8)} Z", "#FFFFFF")
        out.append(f'<path d="M{S(.5)} {S(.7)} L{S(.5)} {S(.84)}" {st}/>')
    if sleeping:
        out.append(f'<text x="74" y="22" font-family="Georgia,serif" font-size="13" fill="{INK}">z</text><text x="83" y="12" font-family="Georgia,serif" font-size="9" fill="{INK}">z</text>')
    label = {"idle": "awake", "reading": "reading", "sleeping": "napping", "cheering": "cheering", "sulking": "sulking"}[mood]
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 108 108" role="img" aria-label="A {species}, {label}">'
            + "".join(out) + "</svg>")

d = pathlib.Path(__file__).resolve().parent.parent / "public" / "buddies"
for sp in FUR:
    for mood in ("idle", "reading", "sleeping", "cheering", "sulking"):
        (d / f"{sp}-{mood}.svg").write_text(buddy(sp, mood))
print("ok")
