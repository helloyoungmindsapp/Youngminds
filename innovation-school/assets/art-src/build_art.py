"""
Innovation School landing page: original flat illustrations (SVG).

Run:  python build_art.py     (writes into ../journey, ../grades, ../dt, ../kit)

The same two characters (a girl and a boy, Grades 3-9 age range) are drawn by
ONE function in every journey scene, so faces, proportions and colours stay
identical; only expression, pose, props and setting change. Every file is an
independent, transparent-free SVG that can be replaced by approved artwork with
the same file name (or a new path in config.js) without touching the layout.
"""
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)

INK = "#1b1a1f"
RED = "#f93f51"
YEL = "#fed700"
CREAM = "#fff8f2"
MAROON = "#2a1417"
PINK = "#fee8ea"
SKY = "#cfe6f7"
TEAL = "#2bb3a3"
BLUE = "#4a6cf7"
WHITE = "#ffffff"
SKIN_G = "#a8683f"
SKIN_B = "#83502f"
HAIR = "#1d1714"
MOUTH = "#6b1f24"

ANIM = ("@keyframes g{0%,100%{opacity:.15}50%{opacity:.5}}.glow{animation:g 2.4s ease-in-out infinite}"
        "@keyframes f{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}.float,.pulse,.twinkle{animation:f 3s ease-in-out infinite}.float2{animation:f 3.6s ease-in-out infinite}"
        "@media (prefers-reduced-motion: reduce){*{animation:none!important}}")

S = f'stroke="{INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'


def _dedupe(tag):
    # later attributes win (e.g. f'{S} stroke-width="2"' overrides S's default width)
    attrs = re.findall(r'([\w:-]+)="([^"]*)"', tag)
    seen = {}
    for k, v in attrs:
        seen[k] = v
    if len(seen) == len(attrs):
        return tag
    name = re.match(r'<\s*([\w:-]+)', tag).group(1)
    end = "/>" if tag.rstrip().endswith("/>") else ">"
    return "<" + name + "".join(f' {k}="{v}"' for k, v in seen.items()) + end


def svg(w, h, body, title):
    body = re.sub(r'<[a-zA-Z][^<>]*>', lambda m: _dedupe(m.group(0)), body)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{body}</svg>\n')


# ---------------------------------------------------------------- characters
def arm(sh, el, hand, sleeve, skin):
    (a, b), (c, d), (e, f) = sh, el, hand
    return (f'<path d="M{a} {b} L{c} {d} L{e} {f}" fill="none" stroke="{INK}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M{a} {b} L{c} {d}" fill="none" stroke="{sleeve}" stroke-width="13" stroke-linecap="round"/>'
            f'<path d="M{c} {d} L{e} {f}" fill="none" stroke="{skin}" stroke-width="12" stroke-linecap="round"/>'
            f'<circle cx="{e}" cy="{f}" r="9" fill="{skin}" {S}/>')


def face(x, y, expr, glasses=False):
    o = []
    # brows
    if expr == "curious":
        o.append(f'<path d="M{x-17} {y-9} Q{x-11} {y-16} {x-5} {y-10} M{x+5} {y-10} Q{x+11} {y-16} {x+17} {y-9}" fill="none" {S} stroke-width="2.6"/>')
    elif expr == "focus":
        o.append(f'<path d="M{x-17} {y-11} L{x-6} {y-8} M{x+6} {y-8} L{x+17} {y-11}" fill="none" {S} stroke-width="2.6"/>')
    else:
        o.append(f'<path d="M{x-17} {y-9} Q{x-11} {y-13} {x-5} {y-10} M{x+5} {y-10} Q{x+11} {y-13} {x+17} {y-9}" fill="none" {S} stroke-width="2.6"/>')
    # eyes
    if expr in ("happy", "proud"):
        o.append(f'<path d="M{x-15} {y+3} Q{x-11} {y-2} {x-7} {y+3} M{x+7} {y+3} Q{x+11} {y-2} {x+15} {y+3}" fill="none" {S} stroke-width="2.8"/>')
    else:
        o.append(f'<circle cx="{x-11}" cy="{y+2}" r="3.4" fill="{INK}"/><circle cx="{x+11}" cy="{y+2}" r="3.4" fill="{INK}"/>')
        o.append(f'<circle cx="{x-10}" cy="{y+1}" r="1.1" fill="{WHITE}"/><circle cx="{x+12}" cy="{y+1}" r="1.1" fill="{WHITE}"/>')
    if glasses:
        o.append(f'<g fill="none" stroke="{INK}" stroke-width="2.4"><circle cx="{x-11}" cy="{y+2}" r="9"/><circle cx="{x+11}" cy="{y+2}" r="9"/><path d="M{x-2} {y+1} L{x+2} {y+1}"/></g>')
    # cheeks
    o.append(f'<circle cx="{x-18}" cy="{y+13}" r="5" fill="#f06a6a" opacity=".32"/><circle cx="{x+18}" cy="{y+13}" r="5" fill="#f06a6a" opacity=".32"/>')
    # mouth
    if expr == "curious":
        o.append(f'<ellipse cx="{x}" cy="{y+18}" rx="3.6" ry="4.6" fill="{MOUTH}"/>')
    elif expr == "focus":
        o.append(f'<path d="M{x-6} {y+18} Q{x} {y+16} {x+6} {y+17}" fill="none" {S} stroke-width="2.6"/>')
    elif expr == "happy":
        o.append(f'<path d="M{x-9} {y+14} Q{x} {y+24} {x+9} {y+14}" fill="none" {S} stroke-width="2.8"/>')
    else:  # proud
        o.append(f'<path d="M{x-11} {y+13} Q{x} {y+30} {x+11} {y+13} Z" fill="{MOUTH}" {S} stroke-width="2.4"/>'
                 f'<path d="M{x-8} {y+15} L{x+8} {y+15}" stroke="{WHITE}" stroke-width="3" stroke-linecap="round"/>')
    return "".join(o)


def kid(who, x, y, expr, arms, extra_top="", badge=False, goggles=False):
    """who: 'girl' | 'boy'. (x, y) = centre of the head. arms = [(shoulder, elbow, hand), ...]
    in absolute coordinates; drawn last so hands can hold props."""
    skin = SKIN_G if who == "girl" else SKIN_B
    shirt = RED if who == "girl" else YEL
    o = []
    if who == "girl":  # hair behind the head + ponytail
        o.append(f'<ellipse cx="{x+33}" cy="{y+14}" rx="12" ry="21" transform="rotate(-18 {x+33} {y+14})" fill="{HAIR}" {S}/>')
        o.append(f'<ellipse cx="{x}" cy="{y-3}" rx="34" ry="35" fill="{HAIR}" {S}/>')
    # torso
    o.append(f'<path d="M{x-47} {y+180} L{x-47} {y+100} Q{x-47} {y+66} {x-14} {y+63} L{x+14} {y+63} Q{x+47} {y+66} {x+47} {y+100} L{x+47} {y+180} Z" fill="{shirt}" {S}/>')
    if who == "girl":
        o.append(f'<path d="M{x-13} {y+63} L{x} {y+80} L{x+13} {y+63}" fill="{WHITE}" {S} stroke-width="2.4"/>')
    else:
        o.append(f'<path d="M{x-13} {y+63} Q{x} {y+75} {x+13} {y+63}" fill="none" {S} stroke-width="2.4"/>'
                 f'<path d="M{x+22} {y+92} L{x+34} {y+92}" {S} stroke-width="2.4"/>')
    if badge:  # InnoFest lanyard
        o.append(f'<path d="M{x-12} {y+64} L{x-4} {y+108} M{x+12} {y+64} L{x+4} {y+108}" stroke="{INK}" stroke-width="3"/>'
                 f'<rect x="{x-13}" y="{y+104}" width="26" height="20" rx="4" fill="{WHITE}" {S} stroke-width="2.4"/>'
                 f'<rect x="{x-8}" y="{y+109}" width="16" height="4" rx="2" fill="{RED}"/>')
    # neck, ears, head
    o.append(f'<rect x="{x-9}" y="{y+24}" width="18" height="18" fill="{skin}" {S} stroke-width="2.6"/>')
    o.append(f'<circle cx="{x-29}" cy="{y+4}" r="6.5" fill="{skin}" {S}/><circle cx="{x+29}" cy="{y+4}" r="6.5" fill="{skin}" {S}/>')
    o.append(f'<ellipse cx="{x}" cy="{y}" rx="29" ry="31" fill="{skin}" {S}/>')
    if who == "girl":
        o.append(f'<path d="M{x-31} {y+2} Q{x-32} {y-35} {x} {y-35} Q{x+32} {y-35} {x+31} {y+2} Q{x+20} {y-18} {x+2} {y-19} Q{x-16} {y-17} {x-31} {y+2} Z" fill="{HAIR}" {S}/>')
        o.append(f'<rect x="{x+11}" y="{y-27}" width="13" height="7" rx="3" fill="{YEL}" {S} stroke-width="2"/>')
    else:
        o.append(f'<path d="M{x-31} {y-1} Q{x-33} {y-37} {x} {y-37} Q{x+33} {y-37} {x+31} {y-3} Q{x+26} {y-17} {x+10} {y-20} Q{x-10} {y-13} {x-31} {y-1} Z" fill="{HAIR}" {S}/>'
                 f'<path d="M{x-8} {y-36} q7 -12 17 -3" fill="none" {S}/>')
        if goggles:
            o.append(f'<rect x="{x-27}" y="{y-30}" width="54" height="14" rx="7" fill="{TEAL}" {S} stroke-width="2.4"/>'
                     f'<rect x="{x-21}" y="{y-27}" width="17" height="8" rx="4" fill="#bdf0ea"/><rect x="{x+4}" y="{y-27}" width="17" height="8" rx="4" fill="#bdf0ea"/>')
    o.append(face(x, y, expr, glasses=(who == "boy")))
    o.append(extra_top)
    for sh, el, hd in arms:
        o.append(arm(sh, el, hd, shirt, skin))
    return "".join(o)


# ---------------------------------------------------------------- small props
def sparkle(x, y, s=1, c=YEL):
    return (f'<path d="M{x} {y-10*s} L{x+3*s} {y-3*s} L{x+10*s} {y} L{x+3*s} {y+3*s} L{x} {y+10*s} L{x-3*s} {y+3*s} '
            f'L{x-10*s} {y} L{x-3*s} {y-3*s} Z" fill="{c}" stroke="{INK}" stroke-width="2" stroke-linejoin="round"/>')


def led(x, y, c, glow=True):
    g = f'<circle class="glow" cx="{x}" cy="{y}" r="14" fill="{c}" opacity=".28"/>' if glow else ""
    return (g + f'<path d="M{x-6} {y+8} L{x-6} {y-2} A6 6 0 0 1 {x+6} {y-2} L{x+6} {y+8} Z" fill="{c}" {S} stroke-width="2.4"/>'
            f'<path d="M{x-3} {y+8} L{x-3} {y+18} M{x+3} {y+8} L{x+3} {y+16}" stroke="{INK}" stroke-width="2.2"/>')


def table(y=262, w=480, color="#e9c9a3"):
    return (f'<rect x="-10" y="{y}" width="{w+20}" height="120" fill="{color}" {S}/>'
            f'<rect x="-10" y="{y}" width="{w+20}" height="12" fill="#d9b48a" {S}/>')


def board(x, y, w=200):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="70" rx="8" fill="#2f8f5b" {S}/>'
            f'<rect x="{x+14}" y="{y+16}" width="34" height="26" rx="3" fill="{INK}"/>'
            + "".join(f'<rect x="{x+60+i*12}" y="{y+8}" width="6" height="8" fill="{YEL}"/>' for i in range((w-80)//12))
            + f'<circle cx="{x+w-20}" cy="{y+50}" r="6" fill="{WHITE}" {S} stroke-width="2"/>')


def breadboard(x, y, w=150, h=56):
    dots = "".join(f'<circle cx="{x+12+i*11}" cy="{y+12+j*11}" r="1.8" fill="#9a958c"/>'
                   for i in range((w-16)//11) for j in range((h-16)//11))
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="#f3efe6" {S}/>' + dots


# ---------------------------------------------------------------- journey scenes
W, H = 480, 360
GX, BX, HY = 168, 312, 128   # girl x, boy x, head y — identical in every scene


def scene_curious():
    bg = (f'<rect width="{W}" height="{H}" fill="{CREAM}"/>'
          f'<rect x="34" y="34" width="120" height="96" rx="10" fill="{SKY}" {S}/><path d="M94 34 V130 M34 82 H154" {S}/>'
          f'<rect x="330" y="58" width="120" height="10" fill="#d9b48a" {S} stroke-width="2.4"/>'
          f'<rect x="340" y="30" width="16" height="28" fill="{RED}" {S} stroke-width="2"/><rect x="358" y="36" width="14" height="22" fill="{TEAL}" {S} stroke-width="2"/>'
          f'<rect x="374" y="26" width="16" height="32" fill="{YEL}" {S} stroke-width="2"/><rect x="398" y="40" width="24" height="18" rx="4" fill="{BLUE}" {S} stroke-width="2"/>')
    thought = (f'<g class="float"><circle cx="240" cy="62" r="26" fill="{WHITE}" {S}/>'
               f'<path d="M232 54 Q232 44 241 44 Q250 44 250 53 Q250 60 242 63 L242 69" fill="none" {S} stroke-width="3.4"/><circle cx="242" cy="78" r="2.6" fill="{INK}"/></g>'
               f'<circle cx="214" cy="96" r="6" fill="{WHITE}" {S} stroke-width="2.4"/><circle cx="202" cy="108" r="3.5" fill="{WHITE}" {S} stroke-width="2"/>'
               f'<g class="float2"><path d="M392 108 a20 20 0 1 1 22 0 v10 h-22 z" fill="{YEL}" stroke="{INK}" stroke-width="3" stroke-dasharray="5 5"/>'
               f'<rect x="393" y="120" width="20" height="8" rx="2" fill="{WHITE}" {S} stroke-width="2"/></g>')
    girl = kid("girl", GX, HY, "curious", [((206, 212), (224, 246), (196, 176)), ((130, 212), (120, 246), (150, 268))])
    boy = kid("boy", BX, HY, "curious", [((350, 212), (378, 176), (392, 140)), ((274, 212), (262, 248), (288, 270))])
    tbl = table()
    props = (f'<g transform="rotate(-4 120 290)"><rect x="70" y="276" width="110" height="38" rx="3" fill="{WHITE}" {S}/><path d="M125 276 V314" {S} stroke-width="2"/>'
             f'<path d="M80 288 H116 M80 298 H110 M134 288 H170 M134 298 H160" stroke="#b9b2a6" stroke-width="2.4"/></g>'
             f'<path d="M200 300 L262 286" stroke="{YEL}" stroke-width="7" stroke-linecap="round"/><path d="M200 300 L262 286" fill="none" stroke="{INK}" stroke-width="2" stroke-dasharray="0"/>'
             f'<path d="M370 304 L392 322" {S} stroke-width="8"/><circle cx="360" cy="294" r="15" fill="#d7f1ee" {S}/><path d="M352 288 q6 -6 12 -2" fill="none" stroke="{WHITE}" stroke-width="3"/>'
             f'<rect x="398" y="282" width="34" height="26" rx="5" fill="{RED}" {S}/><path d="M405 290 h20 M405 298 h12" stroke="{WHITE}" stroke-width="2.4"/>')
    return svg(W, H, bg + thought + girl + boy + tbl + props,
               "Illustration: a curious girl and boy at a table with a notebook, wondering how things work")


def scene_tinkering():
    peg = "".join(f'<circle cx="{30+i*24}" cy="{24+j*24}" r="2" fill="#d8c3aa"/>' for i in range(19) for j in range(5))
    bg = (f'<rect width="{W}" height="{H}" fill="#fbefe3"/><rect x="14" y="10" width="452" height="122" rx="10" fill="#f4e2cf" {S} stroke-width="2.4"/>{peg}'
          f'<g fill="none" {S} stroke-width="3"><path d="M60 40 l0 60 M50 40 h20"/><circle cx="60" cy="104" r="8" fill="{RED}"/>'
          f'<path d="M110 36 q14 30 0 66 M128 36 q-14 30 0 66"/><path d="M400 38 v36 l-10 14 h20 l-10 -14" fill="{TEAL}"/>'
          f'<rect x="420" y="40" width="30" height="50" rx="6" fill="{YEL}"/><circle cx="435" cy="58" r="6" fill="{WHITE}"/></g>')
    girl = kid("girl", GX, HY, "focus", [((130, 212), (112, 246), (128, 272)), ((206, 212), (230, 240), (238, 262))])
    boy = kid("boy", BX, HY, "happy", [((350, 212), (380, 228), (364, 178)), ((274, 212), (262, 248), (282, 270))], goggles=True)
    tbl = table()
    car = (f'<g class="wiggle"><rect x="208" y="262" width="74" height="30" rx="8" fill="{BLUE}" {S}/>'
           f'<rect x="222" y="252" width="40" height="14" rx="4" fill="{WHITE}" {S} stroke-width="2.4"/>'
           f'<circle cx="224" cy="294" r="11" fill="{INK}"/><circle cx="266" cy="294" r="11" fill="{INK}"/>'
           f'<circle cx="224" cy="294" r="4" fill="{YEL}"/><circle cx="266" cy="294" r="4" fill="{YEL}"/></g>'
           f'<path d="M238 262 L246 252" {S} stroke-width="5"/><path d="M246 252 l6 -8" stroke="{YEL}" stroke-width="5" stroke-linecap="round"/>')
    bb = breadboard(40, 282, 140, 50)
    wires = (f'<path d="M60 294 q20 -28 44 0" fill="none" stroke="{RED}" stroke-width="4"/><path d="M84 306 q24 -30 56 -4" fill="none" stroke="{BLUE}" stroke-width="4"/>'
             f'<path d="M120 296 q18 -20 40 6" fill="none" stroke="{YEL}" stroke-width="4"/>')
    leds = led(70, 268, RED) + led(98, 268, YEL) + led(126, 268, "#3bd16f")
    held = led(364, 160, YEL) + sparkle(392, 150, .9) + sparkle(336, 132, .6, WHITE)
    battery = f'<rect x="330" y="286" width="70" height="30" rx="5" fill="{INK}"/><rect x="336" y="292" width="26" height="18" rx="3" fill="{RED}"/><rect x="366" y="292" width="26" height="18" rx="3" fill="{RED}"/>'
    return svg(W, H, bg + girl + boy + tbl + bb + wires + leds + car + battery + held,
               "Illustration: the same girl and boy at a workbench, building a circuit with LEDs, wires and a small robot car")


def scene_innovating():
    notes = ""
    cols = [YEL, "#ffb3bd", "#bfe3ff", YEL, "#c9f2d9", "#ffb3bd"]
    for i, (nx, ny) in enumerate([(44, 34), (92, 30), (140, 38), (52, 84), (100, 86), (148, 82)]):
        notes += (f'<rect x="{nx}" y="{ny}" width="40" height="40" fill="{cols[i]}" {S} stroke-width="2" transform="rotate({(-1)**i*4} {nx+20} {ny+20})"/>'
                  f'<path d="M{nx+7} {ny+14} h24 M{nx+7} {ny+23} h18" stroke="{INK}" stroke-width="1.8" opacity=".6"/>')
    bg = (f'<rect width="{W}" height="{H}" fill="{CREAM}"/><rect x="24" y="16" width="432" height="134" rx="10" fill="{WHITE}" {S}/>'
          f'{notes}<path d="M200 70 h40" {S}/><path d="M232 62 l10 8 l-10 8" fill="none" {S}/>'
          f'<g fill="none" stroke="{INK}" stroke-width="2.4" stroke-dasharray="4 4"><rect x="260" y="36" width="86" height="76" rx="8"/></g>'
          f'<circle cx="290" cy="64" r="11" fill="none" {S} stroke-width="2.4"/><path d="M308 56 q8 8 0 16 M316 50 q14 14 0 28" fill="none" {S} stroke-width="2.4"/>'
          f'<path d="M282 96 h46" {S} stroke-width="2.4"/><text x="366" y="60" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="{RED}">v1 → v2</text>'
          f'<path d="M372 76 l12 12 l26 -26" fill="none" stroke="#2fa36b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>')
    girl = kid("girl", GX, HY, "happy", [((130, 212), (104, 176), (100, 128)), ((206, 212), (226, 248), (204, 272))])
    boy = kid("boy", BX, HY, "focus", [((274, 212), (262, 246), (290, 262)), ((350, 212), (368, 248), (344, 266))])
    tbl = table()
    proto = (f'<rect x="60" y="262" width="96" height="60" rx="4" fill="#d79c5b" {S}/><path d="M60 278 h96" stroke="{INK}" stroke-width="2" opacity=".5"/>'
             f'<circle cx="86" cy="300" r="10" fill="{INK}"/><circle cx="86" cy="300" r="4" fill="#666"/>'
             + led(116, 292, "#3bd16f", False) + led(134, 292, YEL, False))
    clip = (f'<rect x="282" y="236" width="70" height="86" rx="6" fill="{WHITE}" {S}/><rect x="304" y="230" width="26" height="12" rx="3" fill="{TEAL}" {S} stroke-width="2"/>'
            f'<path d="M292 262 l5 5 l9 -9 M292 282 l5 5 l9 -9 M292 302 l5 5 l9 -9" fill="none" stroke="#2fa36b" stroke-width="3"/>'
            f'<path d="M314 263 h28 M314 283 h24 M314 303 h28" stroke="{INK}" stroke-width="2" opacity=".6"/>')
    laptop = (f'<path d="M380 316 L470 316 L462 302 L388 302 Z" fill="#9aa0ad" {S}/><rect x="392" y="246" width="66" height="56" rx="4" fill="{INK}" {S}/>'
              f'<rect x="402" y="280" width="8" height="14" fill="{RED}"/><rect x="414" y="270" width="8" height="24" fill="{YEL}"/><rect x="426" y="262" width="8" height="32" fill="#3bd16f"/><rect x="438" y="274" width="8" height="20" fill="{BLUE}"/>')
    return svg(W, H, bg + girl + boy + tbl + proto + clip + laptop,
               "Illustration: the same girl and boy researching a real problem with sticky notes, sketches, a cardboard prototype and a test checklist")


def scene_presenting():
    beams = (f'<path d="M110 0 L40 300 L220 300 Z" fill="{YEL}" opacity=".13"/><path d="M370 0 L260 300 L440 300 Z" fill="{YEL}" opacity=".13"/>')
    bg = (f'<rect width="{W}" height="{H}" fill="{MAROON}"/>{beams}'
          f'<rect x="150" y="18" width="180" height="44" rx="10" fill="{RED}" {S}/>'
          f'<text x="240" y="48" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="800" fill="{WHITE}">Inno<tspan fill="{YEL}">Fest</tspan></text>'
          f'<g class="twinkle">{sparkle(60, 60, .8)}{sparkle(420, 80, .7)}{sparkle(380, 30, .5, WHITE)}{sparkle(100, 120, .5, WHITE)}</g>')
    girl = kid("girl", GX, HY, "proud", [((130, 212), (112, 184), (150, 156)), ((206, 212), (224, 246), (210, 270))], badge=True)
    mic = f'<rect x="146" y="150" width="10" height="22" rx="4" fill="{INK}" transform="rotate(30 151 161)"/><circle cx="158" cy="148" r="8" fill="#555" {S} stroke-width="2"/>'
    boy = kid("boy", BX, HY, "proud", [((274, 212), (262, 248), (282, 268)), ((350, 212), (390, 216), (412, 190))], badge=True)
    stage = (f'<rect x="-10" y="262" width="500" height="110" fill="#5a2a2f" {S}/><rect x="-10" y="262" width="500" height="10" fill="#7a3a40" {S}/>')
    device = (f'<rect x="196" y="236" width="88" height="34" rx="6" fill="{WHITE}" {S}/>'
              + led(222, 246, "#3bd16f") + led(242, 246, YEL, False) + led(262, 246, RED, False)
              + f'<rect x="372" y="200" width="70" height="62" rx="4" fill="{WHITE}" {S}/><path d="M382 214 h50 M382 226 h40 M382 238 h46" stroke="{INK}" stroke-width="2" opacity=".55"/>'
              f'<path d="M386 262 L380 290 M428 262 L434 290" {S}/>')
    crowd = ""
    for i, cx in enumerate(range(20, 480, 52)):
        cy = 330 + (i % 2) * 8
        crowd += f'<circle cx="{cx}" cy="{cy-26}" r="16" fill="#140a0b"/><path d="M{cx-28} 372 Q{cx-28} {cy-8} {cx} {cy-8} Q{cx+28} {cy-8} {cx+28} 372 Z" fill="#140a0b"/>'
    return svg(W, H, bg + girl + boy + mic + stage + device + crowd,
               "Illustration: the same girl and boy on the InnoFest stage, confidently demonstrating their working invention to an audience")


# ---------------------------------------------------------------- grade project art (320 x 220)
def panel(body, title, tint):
    return svg(320, 220, f'<rect width="320" height="220" rx="0" fill="{tint}"/>' + body, title)


def g3():
    b = (f'<path d="M60 60 h70 v26 h-30 v20 h-14 v-20 h-26 z" fill="#b8c2cc" {S}/><rect x="52" y="52" width="20" height="40" rx="5" fill="#8d98a5" {S}/>'
         f'<path class="drip" d="M93 120 q-10 16 0 22 q10 -6 0 -22 z" fill="{BLUE}" {S} stroke-width="2.4"/>'
         f'<path d="M60 150 h70 l-8 50 h-54 z" fill="{TEAL}" {S}/>'
         f'<rect x="178" y="58" width="92" height="132" rx="12" fill="{WHITE}" {S}/>'
         + led(224, 90, "#3bd16f") + led(224, 126, YEL, False) + led(224, 162, RED, False)
         + f'<path d="M150 120 q14 -8 26 0" fill="none" {S} stroke-dasharray="4 5"/>')
    return panel(b, "Illustration: a tap with a sensor and a three-light water-use indicator", "#e7f3fb")


def g4():
    b = (f'<path d="M70 70 q0 -26 40 -26 q40 0 40 26" fill="none" {S} stroke-width="6"/><rect x="50" y="68" width="120" height="130" rx="22" fill="{RED}" {S}/>'
         f'<rect x="70" y="120" width="80" height="50" rx="10" fill="#d9283c" {S}/><rect x="120" y="96" width="30" height="16" rx="4" fill="{YEL}" {S} stroke-width="2.4"/>'
         f'<rect x="196" y="56" width="74" height="124" rx="14" fill="{INK}"/><rect x="204" y="70" width="58" height="92" rx="6" fill="{WHITE}"/>'
         f'<circle cx="233" cy="100" r="14" fill="{YEL}" {S} stroke-width="2.4"/><path d="M233 92 v10 M233 107 v1" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>'
         f'<path d="M214 128 h38 M214 140 h28" stroke="{INK}" stroke-width="2.4" opacity=".6"/><path class="pulse" d="M176 104 q8 -10 0 -20 M184 110 q14 -16 0 -32" fill="none" {S}/>')
    return panel(b, "Illustration: a school bag with a tag sensor sending a reminder to a phone", "#fdeef0")


def g5():
    litter = f'<rect x="40" y="168" width="16" height="10" fill="{YEL}" {S} stroke-width="2" transform="rotate(-15 48 173)"/><circle cx="270" cy="176" r="7" fill="{RED}" {S} stroke-width="2"/><path d="M286 172 l14 6 l-10 6 z" fill="{TEAL}" {S} stroke-width="2"/>'
    b = (f'<rect width="320" height="60" y="160" fill="#f1dcae"/>{litter}'
         f'<rect x="92" y="96" width="130" height="62" rx="12" fill="{BLUE}" {S}/><rect x="114" y="70" width="58" height="30" rx="6" fill="{WHITE}" {S}/>'
         f'<circle cx="132" cy="85" r="5" fill="{INK}"/><circle cx="154" cy="85" r="5" fill="{INK}"/>'
         f'<path d="M222 140 l34 16 l-6 12 l-32 -10" fill="#8d98a5" {S}/><rect x="182" y="102" width="30" height="34" rx="4" fill="#3bd16f" {S} stroke-width="2.4"/>'
         f'<circle cx="114" cy="162" r="16" fill="{INK}"/><circle cx="200" cy="162" r="16" fill="{INK}"/><circle cx="114" cy="162" r="6" fill="{YEL}"/><circle cx="200" cy="162" r="6" fill="{YEL}"/>')
    return panel(b, "Illustration: a small robot that collects litter into a bin", "#e9f6ee")


def g6():
    b = (f'<path d="M40 120 q0 -30 30 -30 q6 -24 34 -20 q20 -16 40 6 q26 0 26 26 q0 18 -18 18 h-96 q-16 0 -16 0 z" fill="#d8dde3" {S}/>'
         f'<rect x="168" y="50" width="112" height="140" rx="14" fill="{WHITE}" {S}/>'
         f'<path d="M190 128 A34 34 0 0 1 258 128" fill="none" stroke="#3bd16f" stroke-width="10"/><path d="M224 94 A34 34 0 0 1 258 128" fill="none" stroke="{RED}" stroke-width="10"/>'
         f'<path class="needle" d="M224 128 L246 106" stroke="{INK}" stroke-width="4" stroke-linecap="round"/><circle cx="224" cy="128" r="6" fill="{INK}"/>'
         f'<rect x="190" y="150" width="68" height="22" rx="5" fill="{INK}"/><text x="224" y="166" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="{YEL}">AQI</text>')
    return panel(b, "Illustration: an air-quality monitor with a gauge and display", "#eef1f5")


def g7():
    b = (f'<rect x="100" y="24" width="120" height="180" rx="18" fill="{INK}"/><rect x="110" y="40" width="100" height="148" rx="8" fill="{WHITE}"/>'
         f'<rect x="118" y="50" width="84" height="16" rx="4" fill="{RED}"/>'
         + "".join(f'<rect x="118" y="{76+i*36}" width="84" height="28" rx="6" fill="#fff3e2" {S} stroke-width="2"/><circle cx="132" cy="{90+i*36}" r="8" fill="{YEL}" {S} stroke-width="2"/><path d="M146 {86+i*36} h44 M146 {95+i*36} h30" stroke="{INK}" stroke-width="2" opacity=".55"/>' for i in range(3))
         + f'<ellipse cx="262" cy="150" rx="34" ry="12" fill="{WHITE}" {S}/><path d="M238 146 q24 -40 48 0" fill="{YEL}" {S}/>'
         f'<path class="pulse" d="M60 92 c-10 -14 -30 -4 -20 12 l20 18 l20 -18 c10 -16 -10 -26 -20 -12 z" fill="{RED}" {S}/>')
    return panel(b, "Illustration: a phone app that connects people with extra food to people who need it", "#fff4e8")


def g8():
    rays = "".join(f'<path class="ray" d="M{230+46*__import__("math").cos(a)} {104+46*__import__("math").sin(a)} L{230+66*__import__("math").cos(a)} {104+66*__import__("math").sin(a)}" stroke="{YEL}" stroke-width="5" stroke-linecap="round"/>'
                   for a in [i*0.7854 for i in range(8)])
    b = (f'<rect width="320" height="220" fill="#232033"/>'
         f'<g transform="skewX(-12)"><rect x="56" y="120" width="110" height="64" fill="{BLUE}" {S}/><path d="M92 120 v64 M128 120 v64 M56 141 h110 M56 162 h110" stroke="{WHITE}" stroke-width="2" opacity=".7"/></g>'
         f'{rays}<circle cx="230" cy="104" r="30" fill="{YEL}" {S}/><rect x="212" y="134" width="36" height="46" rx="6" fill="{WHITE}" {S}/>'
         f'<path d="M150 170 q30 20 62 0" fill="none" stroke="{RED}" stroke-width="3"/>')
    return panel(b, "Illustration: a solar panel charging an emergency lamp", "#232033")


def g9():
    b = (f'<rect width="320" height="220" fill="#e4f2e6"/><rect x="40" y="20" width="44" height="200" fill="#8a5a36" {S}/>'
         f'<rect x="70" y="80" width="62" height="54" rx="8" fill="{INK}"/><circle cx="101" cy="107" r="17" fill="#3d4352" {S} stroke-width="2"/><circle cx="101" cy="107" r="8" fill="{BLUE}"/>'
         f'<circle cx="124" cy="88" r="3" fill="{RED}"/>'
         f'<g transform="translate(196 92)"><path d="M0 40 q20 -30 60 -14 q14 -20 22 -4 q-8 6 -12 14 l0 36 h-8 l-2 -24 h-40 l-4 24 h-8 l-2 -24 q-8 -4 -6 -8 z" fill="#b5793f" {S}/></g>'
         f'<rect class="pulse" x="184" y="70" width="116" height="104" fill="none" stroke="#2fa36b" stroke-width="3.5" stroke-dasharray="10 6"/>'
         f'<rect x="184" y="52" width="70" height="20" fill="#2fa36b"/><text x="219" y="67" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="{WHITE}">AI: deer</text>')
    return panel(b, "Illustration: a camera on a tree whose AI labels an animal it detects", "#e4f2e6")


# ---------------------------------------------------------------- design-thinking stages (480 x 300)
def dt(body, title):
    return svg(480, 300, f'<rect width="480" height="300" fill="{CREAM}"/>' + body, title)


def avatar(x, y, c, skin=SKIN_B):
    return (f'<path d="M{x-30} {y+70} Q{x-30} {y+30} {x} {y+30} Q{x+30} {y+30} {x+30} {y+70} Z" fill="{c}" {S}/>'
            f'<circle cx="{x}" cy="{y}" r="22" fill="{skin}" {S}/><path d="M{x-22} {y-2} q0 -24 22 -24 q22 0 22 22 q-14 -10 -44 2z" fill="{HAIR}" {S} stroke-width="2.4"/>'
            f'<circle cx="{x-8}" cy="{y+2}" r="2.6" fill="{INK}"/><circle cx="{x+8}" cy="{y+2}" r="2.6" fill="{INK}"/>')


def bubble(x, y, w, text, c=WHITE):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="40" rx="12" fill="{c}" {S}/><path d="M{x+20} {y+40} l-6 14 l18 -14" fill="{c}" {S}/>'
            f'<text x="{x+w/2}" y="{y+25}" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="{INK}">{text}</text>')


def dt_empathise():
    b = (avatar(90, 190, TEAL) + avatar(240, 200, RED, SKIN_G) + avatar(390, 190, BLUE)
         + bubble(20, 100, 150, "Can't hear in groups") + bubble(170, 60, 140, "Too loud after lunch") + bubble(320, 100, 150, "Hard to focus")
         + f'<g transform="translate(206 250)"><rect width="68" height="44" rx="4" fill="{YEL}" {S}/><path d="M10 14 h46 M10 26 h34" stroke="{INK}" stroke-width="2"/></g>')
    return dt(b, "Illustration: classmates sharing when classroom noise bothers them")


def dt_define():
    notes = "".join(f'<rect x="{40+(i%2)*62}" y="{50+(i//2)*62}" width="52" height="52" fill="{c}" {S} stroke-width="2" transform="rotate({(-1)**i*5} {66+(i%2)*62} {76+(i//2)*62})"/>'
                    for i, c in enumerate([YEL, "#ffb3bd", "#bfe3ff", YEL, "#c9f2d9", "#ffb3bd"]))
    b = (notes + f'<path d="M184 150 h50" {S} stroke-width="4"/><path d="M226 140 l12 10 l-12 10" fill="none" {S} stroke-width="4"/>'
         f'<rect x="252" y="80" width="200" height="140" rx="14" fill="{WHITE}" {S}/><rect x="252" y="80" width="200" height="34" rx="14" fill="{RED}" {S}/>'
         f'<text x="352" y="103" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="800" fill="{WHITE}">PROBLEM</text>'
         f'<text font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="{INK}"><tspan x="268" y="142">When noise gets too</tspan><tspan x="268" y="164">high, group work</tspan><tspan x="268" y="186">becomes hard to hear.</tspan></text>')
    return dt(b, "Illustration: observations on sticky notes becoming one clear problem statement")


def sketch(x, y, label, art, pick=False):
    ring = f'<rect x="{x-8}" y="{y-8}" width="112" height="132" rx="16" fill="none" stroke="{RED}" stroke-width="4"/>' if pick else ""
    return (f'<rect x="{x}" y="{y}" width="96" height="116" rx="8" fill="{WHITE}" stroke="{INK}" stroke-width="2.4" stroke-dasharray="6 5"/>{art}'
            f'<text x="{x+48}" y="{y+104}" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="{INK}">{label}</text>' + ring)


def dt_ideate():
    b = (sketch(28, 80, "Light", f'<circle cx="76" cy="124" r="18" fill="{YEL}" {S}/>', True)
         + sketch(140, 80, "Buzzer", f'<path d="M172 112 h14 l14 -12 v40 l-14 -12 h-14 z" fill="none" {S}/>')
         + sketch(252, 80, "Screen", f'<rect x="276" y="104" width="48" height="36" rx="4" fill="none" {S}/><path d="M290 126 q10 -8 20 0" fill="none" {S}/>')
         + sketch(364, 80, "Vibrate", f'<rect x="398" y="102" width="28" height="44" rx="5" fill="none" {S}/><path d="M390 112 l-6 6 l6 6 M434 112 l6 6 l-6 6" fill="none" {S}/>')
         + f'<path d="M46 228 l10 10 l22 -22" fill="none" stroke="#2fa36b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
         f'<text x="90" y="240" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="{INK}">Chosen: a light everyone can see</text>')
    return dt(b, "Illustration: four sketched ideas, with the warning-light idea chosen")


def dt_prototype():
    b = (board(40, 130, 150) + breadboard(230, 140, 120, 56)
         + f'<path d="M190 150 q20 -20 50 2 M190 170 q30 20 60 -6" fill="none" stroke="{RED}" stroke-width="4"/><path d="M190 186 q40 30 80 -8" fill="none" stroke="{BLUE}" stroke-width="4"/>'
         f'<rect x="380" y="130" width="60" height="40" rx="8" fill="{TEAL}" {S}/><circle cx="410" cy="150" r="10" fill="{INK}"/><path d="M350 160 h30" {S}/>'
         + led(270, 118, YEL) + led(300, 118, "#3bd16f", False) + led(330, 118, RED, False)
         + f'<path class="pulse" d="M452 140 q10 10 0 20 M462 132 q18 18 0 36" fill="none" {S}/>'
         f'<text x="240" y="262" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="{INK}">Microcontroller + sound sensor + lights</text>')
    return dt(b, "Illustration: a microcontroller wired to a sound sensor and three warning lights")


def dt_test():
    desks = "".join(f'<rect x="{30+i*80}" y="210" width="60" height="16" rx="3" fill="#d9b48a" {S} stroke-width="2.4"/><circle cx="{60+i*80}" cy="190" r="14" fill="{(SKIN_B, SKIN_G)[i%2]}" {S} stroke-width="2.4"/>' for i in range(5))
    b = (f'<rect x="150" y="30" width="180" height="70" rx="10" fill="{WHITE}" {S}/>' + led(196, 52, "#3bd16f") + led(240, 52, YEL, False) + led(284, 52, RED, False)
         + f'<path d="M60 126 h300" stroke="#d8cfc4" stroke-width="10" stroke-linecap="round"/><path d="M60 126 h190" stroke="{RED}" stroke-width="10" stroke-linecap="round"/>'
         f'<circle class="slide" cx="250" cy="126" r="12" fill="{YEL}" {S}/><text x="374" y="132" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="{INK}">threshold</text>'
         + desks + bubble(330, 150, 120, "Better now!", "#c9f2d9"))
    return dt(b, "Illustration: testing the noise alert in a classroom and adjusting its threshold")


# ---------------------------------------------------------------- hardware kit (640 x 420)
def kit():
    b = (f'<rect width="640" height="420" fill="{CREAM}"/>'
         f'<path d="M60 120 L580 120 L560 380 L80 380 Z" fill="#d79c5b" {S}/><path d="M60 120 L110 60 L530 60 L580 120" fill="#e8b57a" {S}/>'
         f'<rect x="96" y="140" width="448" height="220" rx="10" fill="#f6ead8" {S}/>'
         + board(120, 160, 170)
         + breadboard(320, 160, 200, 70)
         + led(150, 290, RED) + led(176, 290, YEL) + led(202, 290, "#3bd16f")
         + f'<rect x="250" y="270" width="70" height="40" rx="6" fill="{TEAL}" {S}/><circle cx="272" cy="290" r="9" fill="{INK}"/><circle cx="298" cy="290" r="9" fill="{INK}"/>'
         f'<path d="M350 280 q30 -40 60 0 q30 40 60 0" fill="none" stroke="{RED}" stroke-width="5"/><path d="M350 300 q30 -30 60 0 q30 30 60 0" fill="none" stroke="{BLUE}" stroke-width="5"/>'
         f'<rect x="490" y="250" width="40" height="80" rx="6" fill="{INK}"/><rect x="497" y="258" width="26" height="30" rx="3" fill="{RED}"/><rect x="497" y="292" width="26" height="30" rx="3" fill="{RED}"/>'
         f'<circle cx="420" cy="345" r="0"/>')
    return svg(640, 420, b, "Illustration of an open hardware kit with a microcontroller board, breadboard, LEDs, a sensor module, jumper wires and a battery pack")


# ---------------------------------------------------------------- full-body cut-outs for the journey road
# Same kid() drawing as every scene (identical faces, proportions, colours), plus legs and shoes.
# Transparent background, 260 x 360. Start = curious children; end = the same children as young innovators.
def legs(x, y, trousers):
    return (f'<path d="M{x-40} {y+176} L{x-34} {y+272} L{x-6} {y+272} L{x-2} {y+200} L{x+2} {y+200} L{x+6} {y+272} L{x+34} {y+272} L{x+40} {y+176} Z" fill="{trousers}" {S}/>'
            f'<path d="M{x-38} {y+282} q0 -14 16 -12 h16 v14 z M{x+38} {y+282} q0 -14 -16 -12 h-16 v14 z" fill="{INK}" {S} stroke-width="2.4"/>')


def cut(body, title):
    return svg(260, 360, body, title)


def kids_start():
    gx, bx, y = 80, 182, 52
    notebook = (f'<g transform="rotate(-8 80 170)"><rect x="56" y="150" width="50" height="38" rx="3" fill="{WHITE}" {S}/>'
                f'<path d="M64 162 h32 M64 172 h24" stroke="#b9b2a6" stroke-width="2.4"/></g>')
    girl = legs(gx, y, "#3d5a99") + kid("girl", gx, y, "curious", [((42, 134), (40, 184), (62, 176)), ((118, 134), (122, 184), (98, 178))], extra_top=notebook)
    boy = legs(bx, y, "#a5835c") + kid("boy", bx, y, "curious", [((144, 134), (138, 186), (146, 226)), ((220, 134), (230, 166), (200, 94))])
    q = (f'<g class="float"><circle cx="236" cy="22" r="16" fill="{WHITE}" {S}/>'
         f'<path d="M231 17 Q231 10 237 10 Q243 10 243 16 Q243 21 237 23 L237 27" fill="none" {S} stroke-width="2.6"/><circle cx="237" cy="33" r="2" fill="{INK}"/></g>')
    return cut(boy + girl + q, "A curious girl and boy at the start of the journey, holding a notebook")


def kids_end():
    gx, bx, y = 80, 182, 60
    device = (f'<rect x="112" y="6" width="50" height="30" rx="6" fill="{WHITE}" {S}/>'
              + led(126, 16, "#3bd16f") + led(138, 16, YEL, False) + led(150, 16, RED, False))
    girl = legs(gx, y, "#3d5a99") + kid("girl", gx, y, "proud", [((42, 142), (34, 192), (48, 236)), ((118, 142), (144, 104), (134, 42))], extra_top=device, badge=True)
    boy = legs(bx, y, "#a5835c") + kid("boy", bx, y, "proud", [((144, 142), (138, 194), (146, 236)), ((220, 142), (248, 158), (250, 112))], badge=True)
    spark = f'<g class="twinkle">{sparkle(20, 30, .8)}{sparkle(240, 70, .7)}</g>'
    return cut(boy + girl + spark, "The same girl and boy as young innovators, proudly holding up their working invention at InnoFest")


FILES = {
    "journey/kids-start.svg": kids_start,
    "journey/kids-end.svg": kids_end,
    "journey/scene-1-curious.svg": scene_curious,
    "journey/scene-2-tinkering.svg": scene_tinkering,
    "journey/scene-3-innovating.svg": scene_innovating,
    "journey/scene-4-innofest.svg": scene_presenting,
    "grades/grade-3.svg": g3, "grades/grade-4.svg": g4, "grades/grade-5.svg": g5, "grades/grade-6.svg": g6,
    "grades/grade-7.svg": g7, "grades/grade-8.svg": g8, "grades/grade-9.svg": g9,
    "dt/1-empathise.svg": dt_empathise, "dt/2-define.svg": dt_define, "dt/3-ideate.svg": dt_ideate,
    "dt/4-prototype.svg": dt_prototype, "dt/5-test.svg": dt_test,
    "kit/kit-illustration.svg": kit,
}

if __name__ == "__main__":
    for rel, fn in FILES.items():
        p = os.path.join(OUT, rel)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "w", encoding="utf-8") as f:
            f.write(fn())
        print("wrote", rel)
