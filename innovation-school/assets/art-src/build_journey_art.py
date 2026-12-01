"""
Innovation School — journey, beacon, Design Thinking, hero and kit illustrations (SVG).

ONE character, drawn by kid() everywhere so face, hair, age, clothing and proportions never change:
a school-aged girl with two hair buns (coral ties), a YoungMinds-blue hoodie with yellow drawstrings
and a coral backpack. Only expression, pose, props and setting change.

Run:  python build_journey_art.py   → writes ../journey2, ../beacon, ../dt2, ../hero, ../kit
Each file is standalone and can be replaced by approved artwork with the same name.
"""
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)

INK = "#171717"
BLUE = "#3C52D6"
BLUE_L = "#6F80E8"
BLUE_S = "#EEF0FC"
YEL = "#FED700"
YEL_S = "#FFF6CC"
CORAL = "#EF3A5D"  # approved Innovation School red
CORAL_S = "#FFE9EC"
MINT = "#22A06B"
MINT_S = "#E6F6EE"
CREAM = "#FAFAF7"
WHITE = "#FFFFFF"
SKIN = "#9A5B36"
HAIR = "#1D1512"
MOUTH = "#6B1F24"
WOOD = "#E9C9A3"
WOOD_D = "#D6AE80"
S = f'stroke="{INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'

ANIM = ("@keyframes g{0%,100%{opacity:.25}50%{opacity:.75}}.glow{animation:g 2.2s ease-in-out infinite}"
        "@keyframes f{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}.float{animation:f 3s ease-in-out infinite}"
        "@media (prefers-reduced-motion: reduce){*{animation:none!important}}")


def _dedupe(tag):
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
            f'<title>{title}</title><style>{ANIM}</style>{body}</svg>\n')


def T(x, y, s, txt, fill=INK, weight=700, anchor="middle"):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="Arial, Helvetica, sans-serif" '
            f'font-size="{s}" font-weight="{weight}" fill="{fill}">{txt}</text>')


# ------------------------------------------------------------------ the character (local coords: head centre = 0,0)
def arm(sh, el, hand):
    (a, b), (c, d), (e, f) = sh, el, hand
    return (f'<path d="M{a} {b} L{c} {d} L{e} {f}" fill="none" stroke="{INK}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M{a} {b} L{c} {d}" fill="none" stroke="{BLUE}" stroke-width="13" stroke-linecap="round"/>'
            f'<path d="M{c} {d} L{e} {f}" fill="none" stroke="{BLUE}" stroke-width="13" stroke-linecap="round"/>'
            f'<circle cx="{e}" cy="{f}" r="8.5" fill="{SKIN}" {S} stroke-width="2.6"/>')


def face(expr):
    o = []
    if expr == "curious":
        o.append(f'<path d="M-16 -9 Q-10 -16 -4 -10 M4 -10 Q10 -16 16 -9" fill="none" {S} stroke-width="2.6"/>')
    elif expr == "focus":
        o.append(f'<path d="M-16 -11 L-5 -8 M5 -8 L16 -11" fill="none" {S} stroke-width="2.6"/>')
    else:
        o.append(f'<path d="M-16 -9 Q-10 -13 -4 -10 M4 -10 Q10 -13 16 -9" fill="none" {S} stroke-width="2.6"/>')
    if expr in ("happy", "proud"):
        o.append(f'<path d="M-15 2 Q-10 -3 -6 2 M6 2 Q10 -3 15 2" fill="none" {S} stroke-width="2.8"/>')
    else:
        o.append(f'<circle cx="-10" cy="1" r="3.4" fill="{INK}"/><circle cx="10" cy="1" r="3.4" fill="{INK}"/>'
                 f'<circle cx="-9" cy="0" r="1.1" fill="{WHITE}"/><circle cx="11" cy="0" r="1.1" fill="{WHITE}"/>')
    o.append(f'<circle cx="-17" cy="11" r="4.6" fill="#F06A6A" opacity=".33"/><circle cx="17" cy="11" r="4.6" fill="#F06A6A" opacity=".33"/>')
    if expr == "curious":
        o.append(f'<ellipse cx="0" cy="16" rx="3.4" ry="4.4" fill="{MOUTH}"/>')
    elif expr == "focus":
        o.append(f'<path d="M-6 16 Q0 14 6 15" fill="none" {S} stroke-width="2.6"/>')
    elif expr == "happy":
        o.append(f'<path d="M-9 12 Q0 22 9 12" fill="none" {S} stroke-width="2.8"/>')
    else:
        o.append(f'<path d="M-11 11 Q0 28 11 11 Z" fill="{MOUTH}" {S} stroke-width="2.4"/><path d="M-8 13 L8 13" stroke="{WHITE}" stroke-width="3" stroke-linecap="round"/>')
    return "".join(o)


def kid(expr="happy", arms=(((-36, 64), (-44, 110), (-34, 140)), ((36, 64), (44, 110), (34, 140))), pre="", backpack=False, badge=False):
    o = []
    if backpack:  # coral backpack behind the body
        o.append(f'<rect x="-52" y="52" width="104" height="86" rx="22" fill="{CORAL}" {S}/>')
    # buns behind the head
    o.append(f'<circle cx="-23" cy="-31" r="13" fill="{HAIR}" {S}/><circle cx="23" cy="-31" r="13" fill="{HAIR}" {S}/>')
    o.append(f'<rect x="-28" y="-22" width="10" height="6" rx="3" fill="{CORAL}" {S} stroke-width="2"/><rect x="18" y="-22" width="10" height="6" rx="3" fill="{CORAL}" {S} stroke-width="2"/>')
    # hoodie torso + hood
    o.append(f'<path d="M-46 160 L-46 92 Q-46 58 -14 55 L14 55 Q46 58 46 92 L46 160 Z" fill="{BLUE}" {S}/>')
    o.append(f'<path d="M-24 56 Q0 76 24 56 Q20 46 0 46 Q-20 46 -24 56 Z" fill="{BLUE_L}" {S} stroke-width="2.4"/>')
    o.append(f'<path d="M-7 66 L-8 88 M7 66 L8 88" stroke="{YEL}" stroke-width="3.4" stroke-linecap="round"/>'
             f'<circle cx="-8" cy="90" r="3" fill="{YEL}" {S} stroke-width="1.6"/><circle cx="8" cy="90" r="3" fill="{YEL}" {S} stroke-width="1.6"/>')
    o.append(f'<path d="M-26 128 H26" stroke="{INK}" stroke-width="2.4" opacity=".45"/>')
    # coral backpack straps (signature detail, visible in every pose)
    o.append(f'<path d="M-30 58 L-34 120 M30 58 L34 120" stroke="{CORAL}" stroke-width="7" stroke-linecap="round"/>'
             f'<path d="M-30 58 L-34 120 M30 58 L34 120" stroke="{INK}" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>')
    if badge:
        o.append(f'<rect x="10" y="96" width="24" height="18" rx="4" fill="{WHITE}" {S} stroke-width="2.2"/><rect x="14" y="101" width="16" height="4" rx="2" fill="{CORAL}"/>')
    # neck, ears, head, hair cap with side fringe
    o.append(f'<rect x="-8" y="22" width="16" height="18" fill="{SKIN}" {S} stroke-width="2.6"/>')
    o.append(f'<circle cx="-27" cy="3" r="6" fill="{SKIN}" {S}/><circle cx="27" cy="3" r="6" fill="{SKIN}" {S}/>')
    o.append(f'<ellipse cx="0" cy="0" rx="27" ry="29" fill="{SKIN}" {S}/>')
    o.append(f'<path d="M-28 4 Q-31 -31 0 -32 Q31 -31 28 2 Q22 -14 8 -17 Q-4 -10 -14 -16 Q-24 -10 -28 4 Z" fill="{HAIR}" {S}/>')
    o.append(face(expr))
    o.append(pre)
    for sh, el, hd in arms:
        o.append(arm(sh, el, hd))
    return "".join(o)


def place(body, x, y, s):
    return f'<g transform="translate({x} {y}) scale({s})">{body}</g>'


# ------------------------------------------------------------------ small props (absolute coords)
def led(x, y, c, glow=True, s=1):
    g = f'<circle class="glow" cx="{x}" cy="{y}" r="{12*s}" fill="{c}" opacity=".35"/>' if glow else ""
    return (g + f'<path d="M{x-5*s} {y+7*s} L{x-5*s} {y-2*s} A{5*s} {5*s} 0 0 1 {x+5*s} {y-2*s} L{x+5*s} {y+7*s} Z" fill="{c}" {S} stroke-width="2"/>'
            f'<path d="M{x-2.5*s} {y+7*s} V{y+15*s} M{x+2.5*s} {y+7*s} V{y+13*s}" stroke="{INK}" stroke-width="2"/>')


def board(x, y, w=60, h=36):
    pins = "".join(f'<rect x="{x+6+i*7}" y="{y+3}" width="4" height="4" fill="{YEL}"/>' for i in range(int((w-12)//7)))
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="5" fill="#2F8F5B" {S} stroke-width="2.4"/>{pins}'
            f'<rect x="{x+8}" y="{y+12}" width="{w*0.35}" height="{h*0.45}" rx="2" fill="{INK}"/>'
            f'<circle cx="{x+w-10}" cy="{y+h-9}" r="4" fill="{WHITE}" {S} stroke-width="1.6"/>')


def beacon(x, y, c=CORAL, s=1, glow=True, v2=False):
    g = f'<circle class="glow" cx="{x}" cy="{y-8*s}" r="{30*s}" fill="{c}" opacity=".3"/>' if glow else ""
    body = (f'<path d="M{x-20*s} {y} A{20*s} {22*s} 0 0 1 {x+20*s} {y} Z" fill="{c}" {S}/>'
            f'<rect x="{x-26*s}" y="{y}" width="{52*s}" height="{14*s}" rx="{4*s}" fill="{WHITE}" {S}/>'
            f'<path d="M{x-10*s} {y-12*s} q6 -6 12 -2" fill="none" stroke="{WHITE}" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>')
    if v2:
        body += (f'<circle cx="{x-14*s}" cy="{y+7*s}" r="{3*s}" fill="{MINT}"/><circle cx="{x-4*s}" cy="{y+7*s}" r="{3*s}" fill="{YEL}"/>'
                 f'<circle cx="{x+6*s}" cy="{y+7*s}" r="{3*s}" fill="{CORAL}"/>')
    return g + body


def note(x, y, c, rot=0, w=34, lines=2):
    ln = "".join(f'<path d="M{x+6} {y+10+i*8} h{w-12}" stroke="{INK}" stroke-width="1.6" opacity=".55"/>' for i in range(lines))
    return f'<g transform="rotate({rot} {x+w/2} {y+w/2})"><rect x="{x}" y="{y}" width="{w}" height="{w}" fill="{c}" {S} stroke-width="2"/>{ln}</g>'


def bubble(x, y, w, h, inner=""):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="{WHITE}" {S} stroke-width="2.4"/>'
            f'<path d="M{x+16} {y+h} l-4 12 l14 -12" fill="{WHITE}" {S} stroke-width="2.4"/>{inner}')


def spark(x, y, s=1, c=YEL):
    return (f'<path d="M{x} {y-9*s} L{x+3*s} {y-3*s} L{x+9*s} {y} L{x+3*s} {y+3*s} L{x} {y+9*s} L{x-3*s} {y+3*s} '
            f'L{x-9*s} {y} L{x-3*s} {y-3*s} Z" fill="{c}" stroke="{INK}" stroke-width="1.8" stroke-linejoin="round"/>')


def table(y=118, w=220):
    return f'<rect x="-10" y="{y}" width="{w+20}" height="60" fill="{WOOD}" {S}/><rect x="-10" y="{y}" width="{w+20}" height="8" fill="{WOOD_D}" {S} stroke-width="2.4"/>'


# ------------------------------------------------------------------ journey vignettes (200 x 150)
VW, VH = 200, 150
KX, KY, KS = 62, 60, 0.62  # where the character sits in every vignette


def vig(bg, body, title):
    return svg(VW, VH, f'<rect width="{VW}" height="{VH}" fill="{bg}"/>' + body, title)


def K(expr, arms, pre="", **kw):
    return place(kid(expr, arms, pre, **kw), KX, KY, KS)


DOWN_L = ((-36, 64), (-44, 110), (-36, 140))
DOWN_R = ((36, 64), (44, 110), (36, 140))


def v_start():
    nb = f'<g transform="rotate(-8 50 92)"><rect x="24" y="74" width="54" height="40" rx="3" fill="{WHITE}" {S}/><path d="M32 86 h36 M32 96 h26" stroke="#B9B2A6" stroke-width="2.4"/></g>'
    b = (K("curious", [DOWN_L, ((36, 64), (60, 104), (40, 88))], pre=nb, backpack=True)
         + f'<g class="float">{bubble(120, 14, 42, 34, T(141, 38, 22, "?"))}</g>'
         + led(150, 112, CORAL, False) + board(126, 120, 50, 26) + spark(178, 70, .8))
    return vig(YEL_S, b, "The girl at the start of the journey with her backpack and notebook, curious about electronics")


def v_first():
    b = (table() + K("focus", [DOWN_L, ((36, 64), (70, 92), (96, 112))])
         + f'<rect x="120" y="102" width="30" height="20" rx="3" fill="{INK}"/><rect x="124" y="106" width="22" height="12" rx="2" fill="{CORAL}"/>'
         + f'<path d="M150 112 q14 -16 26 -2" fill="none" stroke="{CORAL}" stroke-width="3.4"/><path d="M150 116 q20 10 30 -2" fill="none" stroke="{BLUE}" stroke-width="3.4"/>'
         + led(176, 104, YEL) + spark(176, 70, .8))
    return vig(YEL_S, b, "Her first experiment: connecting a battery, wires and an LED until it lights up")


def v_discover():
    b = (K("curious", [DOWN_L, ((36, 64), (66, 40), (58, -12))])
         + place(board(0, 0, 64, 40), 30, 18, .95)
         + f'<g class="float">{T(150, 52, 13, "if ( )", BLUE)}{T(160, 82, 13, "{ }", CORAL)}{T(146, 112, 13, "01", MINT)}</g>'
         + spark(176, 30, .8))
    return vig(YEL_S, b, "She holds up a microcontroller board, discovering what technology can do")


def v_hardware():
    sensor = (f'<rect x="96" y="92" width="52" height="24" rx="4" fill="{BLUE}" {S} stroke-width="2.4"/>'
              f'<circle cx="110" cy="104" r="8" fill="{WHITE}" {S} stroke-width="2"/><circle cx="134" cy="104" r="8" fill="{WHITE}" {S} stroke-width="2"/>')
    waves = f'<g class="glow"><path d="M154 92 q8 12 0 24 M162 86 q12 18 0 36 M170 80 q16 24 0 48" fill="none" stroke="{CORAL}" stroke-width="2.6" stroke-linecap="round"/></g>'
    b = (table(126) + K("focus", [DOWN_L, ((36, 64), (66, 98), (94, 108))]) + sensor + waves
         + f'<rect x="180" y="96" width="16" height="30" fill="{WOOD_D}" {S} stroke-width="2"/>')
    return vig(YEL_S, b, "Hardware exploration: she tests a distance sensor that measures how far away a box is")


def v_software():
    blocks = (f'<rect x="104" y="70" width="40" height="12" rx="3" fill="{YEL}" {S} stroke-width="1.6"/>'
              f'<rect x="110" y="84" width="46" height="12" rx="3" fill="{BLUE_L}" {S} stroke-width="1.6"/>'
              f'<rect x="110" y="98" width="34" height="12" rx="3" fill="{CORAL}" {S} stroke-width="1.6"/>')
    laptop = (f'<rect x="96" y="58" width="96" height="62" rx="6" fill="{INK}" {S}/><rect x="101" y="63" width="86" height="52" rx="3" fill="{WHITE}"/>'
              + blocks + T(172, 86, 9, "py", MINT) + f'<path d="M86 126 L200 126 L192 118 L94 118 Z" fill="#9AA0AD" {S} stroke-width="2.4"/>')
    b = table(126) + laptop + K("happy", [((-36, 64), (-6, 104), (40, 104)), ((36, 64), (62, 104), (70, 98))])
    return vig(YEL_S, b, "Software exploration: she builds a program with code blocks and simple Python on a laptop")


def v_projects():
    car = (f'<rect x="112" y="98" width="56" height="22" rx="6" fill="{BLUE}" {S} stroke-width="2.4"/><rect x="124" y="88" width="30" height="12" rx="3" fill="{WHITE}" {S} stroke-width="2"/>'
           f'<circle cx="122" cy="122" r="8" fill="{INK}"/><circle cx="158" cy="122" r="8" fill="{INK}"/><circle cx="122" cy="122" r="3" fill="{YEL}"/><circle cx="158" cy="122" r="3" fill="{YEL}"/>')
    cube = f'<path d="M150 40 l16 -8 l16 8 v18 l-16 8 l-16 -8 z" fill="{CORAL_S}" {S} stroke-width="2.2"/><path d="M150 40 l16 8 l16 -8 M166 48 v18" fill="none" {S} stroke-width="2"/>'
    phone = f'<rect x="178" y="70" width="18" height="32" rx="4" fill="{INK}"/><rect x="181" y="75" width="12" height="20" rx="2" fill="{YEL}"/>'
    b = table(130) + K("happy", [DOWN_L, ((36, 64), (72, 96), (100, 104))]) + car + cube + phone
    return vig(YEL_S, b, "She builds many different projects: a robot car, a 3D-designed part and a phone app")


def v_maker():
    pf = (f'<rect x="100" y="26" width="92" height="92" rx="8" fill="{WHITE}" {S}/>' + T(146, 44, 11, "MY BUILDS")
          + "".join(f'<rect x="{108+(i%3)*28}" y="{52+(i//3)*28}" width="22" height="22" rx="4" fill="{c}" {S} stroke-width="1.6"/>'
                    for i, c in enumerate([YEL, CORAL_S, BLUE_S, MINT_S, YEL, CORAL_S])))
    b = (K("proud", [((-36, 64), (-60, 40), (-50, -6)), ((36, 64), (70, 70), (96, 66))]) + pf
         + spark(26, 24, .9) + spark(186, 128, .7))
    return vig(YEL_S, b, "A confident maker: she shows a portfolio full of the projects she has built")


def v_problem():
    door = (f'<rect x="120" y="20" width="62" height="110" rx="4" fill="{WOOD}" {S}/><circle cx="170" cy="78" r="4" fill="{INK}"/>'
            f'<g class="float">{T(150, 60, 20, "!!", CORAL, 800)}</g>')
    glass = f'<circle cx="100" cy="46" r="17" fill="#DDF1FF" {S} stroke-width="3"/><path d="M88 60 L72 80" {S} stroke-width="6"/>'
    b = door + K("curious", [DOWN_L, ((36, 64), (60, 90), (74, 78))]) + glass
    return vig(BLUE_S, b, "Discovering a problem: she notices people keep getting interrupted while studying behind a closed door")


def v_people():
    other = (f'<circle cx="160" cy="58" r="20" fill="#7A4A2E" {S}/><path d="M140 56 q0 -26 20 -24 q22 0 20 22 q-12 -10 -40 2z" fill="{INK}" {S} stroke-width="2"/>'
             f'<path d="M128 150 Q128 86 160 84 Q192 86 192 150 Z" fill="{MINT}" {S}/>')
    b = (other + bubble(100, 2, 64, 24, T(132, 19, 11, "every day")) + K("focus", [DOWN_L, ((36, 64), (66, 100), (82, 92))],
                                                                       pre=f'<rect x="56" y="80" width="40" height="30" rx="3" fill="{WHITE}" {S} stroke-width="2.2"/>'))
    return vig(BLUE_S, b, "Understanding people: she interviews a family member about when interruptions happen and takes notes")


def v_ideas():
    wall = (f'<rect x="96" y="10" width="100" height="100" rx="6" fill="{WHITE}" {S}/>'
            + note(104, 18, YEL, -4) + note(146, 20, CORAL_S, 5) + note(106, 62, BLUE_S, 3) + note(148, 64, MINT_S, -5)
            + f'<circle cx="121" cy="34" r="6" fill="{CORAL}"/>' + T(163, 40, 10, "SIGN"))
    b = wall + K("happy", [DOWN_L, ((36, 64), (74, 40), (98, 28))])
    return vig(BLUE_S, b, "Generating ideas: she covers a board with sticky-note ideas for warning others she is busy")


def v_choose():
    paper = (f'<rect x="100" y="30" width="92" height="88" rx="4" fill="{WHITE}" {S}/>' + beacon(146, 78, CORAL, .9, False)
             + f'<ellipse cx="146" cy="72" rx="38" ry="32" fill="none" stroke="{CORAL}" stroke-width="3"/>'
             + f'<path d="M168 104 l8 8 l18 -20" fill="none" stroke="{MINT}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>')
    b = paper + K("focus", [DOWN_L, ((36, 64), (70, 96), (100, 96))])
    return vig(BLUE_S, b, "Choosing a solution: she circles one sketch, a small light that shows when someone is busy")


def v_build():
    b = (table(122) + board(108, 92, 54, 30) + beacon(178, 106, CORAL, .8)
         + f'<path d="M162 104 q8 -10 6 2" fill="none" stroke="{CORAL}" stroke-width="3"/>'
         + K("focus", [((-36, 64), (-2, 100), (40, 106)), ((36, 64), (70, 104), (104, 100))]))
    return vig(BLUE_S, b, "Building a prototype: she wires a board to a light dome to make the first beacon")


def v_test():
    clip = (f'<rect x="102" y="26" width="52" height="68" rx="5" fill="{WHITE}" {S}/><rect x="116" y="20" width="24" height="10" rx="3" fill="{BLUE}" {S} stroke-width="2"/>'
            f'<path d="M110 46 l4 4 l8 -8 M110 64 l4 4 l8 -8" fill="none" stroke="{MINT}" stroke-width="2.6"/><path d="M126 46 h20 M126 64 h18 M110 82 h34" stroke="{INK}" stroke-width="1.8" opacity=".5"/>'
            + T(128, 110, 12, "v1 → v2", BLUE, 800))
    b = table(126) + beacon(176, 112, MINT, .8, True, True) + clip + K("happy", [DOWN_L, ((36, 64), (66, 84), (100, 62))])
    return vig(BLUE_S, b, "Testing and improving: the improved beacon shows green, amber and red, and she ticks off the test checklist")


def project_poster(x, y, w, h, fs=9, labels=True):
    """Tri-fold project board: the innovation story (problem, solution, tested), not an event logo."""
    cw = w / 3
    o = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4" fill="{WHITE}" {S} stroke-width="2.2"/>'
    o += f'<path d="M{x+cw} {y} V{y+h} M{x+2*cw} {y} V{y+h}" stroke="{INK}" stroke-width="1.6" opacity=".5"/>'
    for i, (t, c) in enumerate([("PROBLEM", CORAL), ("SOLUTION", BLUE), ("TESTED", MINT)]):
        cx = x + cw * i + cw / 2
        o += f'<rect x="{x+cw*i+4}" y="{y+4}" width="{cw-8}" height="{fs+5}" rx="3" fill="{c}"/>' + (T(cx, y + fs + 5, fs * .8, t, WHITE, 800) if labels else "")
        o += "".join(f'<path d="M{x+cw*i+7} {y+fs+16+j*(fs*.9)} h{cw-14-(j%2)*6}" stroke="{INK}" stroke-width="1.4" opacity=".4"/>' for j in range(3))
    # tiny pictograms: interrupted student / beacon / tick
    o += f'<circle cx="{x+cw/2}" cy="{y+h-12}" r="{fs*.55}" fill="{SKIN}" {S} stroke-width="1.4"/><path d="M{x+cw/2+fs*.7} {y+h-18} l{fs*.5} -{fs*.4}" stroke="{CORAL}" stroke-width="1.8"/>'
    o += f'<path d="M{x+1.5*cw-fs*.7} {y+h-8} a{fs*.7} {fs*.8} 0 0 1 {fs*1.4} 0 z" fill="{MINT}" {S} stroke-width="1.4"/>'
    o += f'<path d="M{x+2.5*cw-fs*.6} {y+h-12} l{fs*.4} {fs*.4} l{fs*.8} -{fs*.8}" fill="none" stroke="{MINT}" stroke-width="2.4"/>'
    return o


def adult(x, y, s=1, shirt=BLUE_L, skin="#C98B5E", hair=HAIR, card=False, back=False):
    """Simple judge / visitor (head + shoulders). back=True: seen from behind (audience)."""
    o = f'<path d="M{x-24*s} {y+52*s} Q{x-24*s} {y+20*s} {x} {y+20*s} Q{x+24*s} {y+20*s} {x+24*s} {y+52*s} Z" fill="{shirt}" {S} stroke-width="2.2"/>'
    o += f'<circle cx="{x}" cy="{y}" r="{15*s}" fill="{hair if back else skin}" {S} stroke-width="2.2"/>'
    if not back:
        o += f'<path d="M{x-15*s} {y-2*s} Q{x-14*s} {y-17*s} {x} {y-16*s} Q{x+14*s} {y-17*s} {x+15*s} {y-3*s} Q{x+6*s} {y-10*s} {x-15*s} {y-2*s} Z" fill="{hair}" {S} stroke-width="1.8"/>'
        o += f'<circle cx="{x-5*s}" cy="{y+2*s}" r="{1.8*s}" fill="{INK}"/><circle cx="{x+5*s}" cy="{y+2*s}" r="{1.8*s}" fill="{INK}"/><path d="M{x-4*s} {y+8*s} Q{x} {y+11*s} {x+4*s} {y+8*s}" fill="none" stroke="{INK}" stroke-width="{1.6*s}"/>'
        o += f'<path d="M{x-6*s} {y+21*s} L{x} {y+36*s} L{x+6*s} {y+21*s}" fill="none" stroke="{YEL}" stroke-width="{2.4*s}"/><rect x="{x-5*s}" y="{y+35*s}" width="{10*s}" height="{8*s}" rx="1.5" fill="{WHITE}" stroke="{INK}" stroke-width="1.2"/>'
    if card:  # score sheet
        o += f'<g transform="rotate(-8 {x+18*s} {y+36*s})"><rect x="{x+8*s}" y="{y+26*s}" width="{22*s}" height="{28*s}" rx="2" fill="{WHITE}" {S} stroke-width="1.8"/>' \
             f'<path d="M{x+12*s} {y+34*s} l{2*s} {2*s} l{4*s} -{4*s} M{x+12*s} {y+43*s} l{2*s} {2*s} l{4*s} -{4*s}" fill="none" stroke="{MINT}" stroke-width="1.8"/></g>'
    return o


def v_showcase():
    """Final stop: her working innovation, its story, and the people evaluating it."""
    hall = (f'<rect width="{VW}" height="{VH}" fill="{BLUE_S}"/><rect x="0" y="112" width="{VW}" height="38" fill="#DCE1FA"/>'
            + project_poster(100, 12, 92, 58, 8, labels=False)
            + f'<rect x="104" y="96" width="92" height="12" rx="3" fill="{WOOD_D}" {S} stroke-width="2.2"/><path d="M112 108 V132 M188 108 V132" stroke="{INK}" stroke-width="3"/>'
            + board(112, 80, 30, 16) + f'<path d="M142 88 q8 -8 12 2" fill="none" stroke="{CORAL}" stroke-width="2.2"/>' + beacon(170, 92, MINT, .78, True, True))
    people = adult(150, 128, .62, CORAL_S, "#8A5A3C", card=True, back=True) + adult(184, 132, .58, YEL_S, back=True)
    b = hall + K("happy", [DOWN_L, ((36, 64), (74, 70), (110, 52))], badge=True) + people + spark(92, 18, .7)
    return vig(BLUE_S, b, "Her working beacon on display beside a project board showing the problem, the solution and the test results, while judges listen")


def innovation_stage():
    """Finale, 560 x 300: the student is the hero, the working innovation is the achievement, the stage is the platform."""
    wall = (f'<rect width="560" height="300" fill="{BLUE_S}"/>'
            + "".join(f'<circle cx="{x}" cy="{y}" r="1.6" fill="#C9CFF3"/>' for x in range(14, 560, 24) for y in range(14, 200, 24))
            + "".join(f'<path d="M{20+i*36} 0 l14 18 l14 -18" fill="{c}" {S} stroke-width="1.6"/>' for i, c in enumerate([CORAL, YEL, BLUE_L, MINT] * 4)))
    screen = (f'<rect x="196" y="30" width="190" height="104" rx="8" fill="{INK}" {S}/><rect x="204" y="38" width="174" height="88" rx="4" fill="{WHITE}"/>'
              + T(291, 56, 12, "Problem → Solution", BLUE, 800)
              + f'<circle cx="236" cy="88" r="12" fill="{SKIN}" {S} stroke-width="2"/><path d="M252 78 l10 -8 M254 90 l12 0" stroke="{CORAL}" stroke-width="3" stroke-linecap="round"/>'
              + f'<path d="M276 90 h18" {S} stroke-width="3"/><path d="M288 84 l7 6 l-7 6" fill="none" {S} stroke-width="3"/>'
              + beacon(330, 98, MINT, .7, False, True) + T(291, 118, 10, "tested with real people", INK, 700))
    stage = f'<rect x="20" y="218" width="380" height="22" rx="4" fill="#B8C1F2" {S}/>'
    stand = (f'<rect x="214" y="168" width="150" height="52" rx="6" fill="{WHITE}" {S}/><rect x="214" y="168" width="150" height="10" rx="4" fill="{BLUE}" {S} stroke-width="2"/>'
             + board(228, 182, 44, 26) + f'<path d="M272 194 q14 -14 26 -2" fill="none" stroke="{CORAL}" stroke-width="3"/>'
             + beacon(326, 166, MINT, 1.25, True, True)
             + f'<g class="float"><rect x="222" y="142" width="70" height="24" rx="12" fill="{MINT}" {S} stroke-width="2.2"/>{T(257, 159, 12, "Works ✓", WHITE, 800)}</g>')
    k = place(kid("proud", [DOWN_L, ((36, 64), (78, 66), (112, 44))], badge=True), 130, 92, .92)
    judges = (adult(436, 170, .82, CORAL_S, "#C98B5E", card=True) + adult(482, 166, .86, YEL_S, "#8A5A3C") + adult(526, 170, .82, BLUE_L, "#B07650", card=True)
              + f'<rect x="408" y="204" width="146" height="40" rx="4" fill="{WOOD}" {S}/><rect x="408" y="204" width="146" height="8" fill="{WOOD_D}" {S} stroke-width="2"/>'
              + "".join(f'<rect x="{x}" y="214" width="26" height="12" rx="2" fill="{WHITE}" {S} stroke-width="1.6"/>' for x in (423, 469, 513)))
    floor = f'<rect x="0" y="240" width="560" height="60" fill="#DCE1FA" {S}/>'
    crowd = "".join(adult(x, 268 + (i % 2) * 8, .78, c, back=True) for i, (x, c) in enumerate(zip(range(30, 560, 58), [CORAL_S, YEL_S, BLUE_L, MINT_S, WHITE, CORAL_S, YEL_S, BLUE_L, MINT_S, WHITE])))
    b = wall + screen + floor + stage + stand + k + judges + crowd + spark(520, 54, 1) + spark(170, 40, .8)
    return svg(560, 300, b, "The student explains her working Quiet Status Beacon to a panel of judges and visitors, with her problem and solution on the screen behind her")


# ------------------------------------------------------------------ walking sprite (transparent, faces right)
def walker():
    body = kid("happy", [((-36, 64), (-52, 104), (-44, 138)), ((36, 64), (56, 98), (66, 126))], backpack=True)
    legs = (f'<path d="M-40 156 L-46 236 L-22 238 L-10 182 L-4 182 L14 236 L38 232 L40 156 Z" fill="#2B2D42" {S}/>'
            f'<path d="M-50 246 q0 -12 12 -12 h18 v14 z" fill="{WHITE}" {S} stroke-width="2.4"/><path d="M14 244 q0 -12 12 -12 h18 v14 z" fill="{WHITE}" {S} stroke-width="2.4"/>'
            f'<path d="M-48 242 h28 M16 240 h28" stroke="{CORAL}" stroke-width="3"/>')
    return svg(130, 300, place(legs + body, 65, 42, 1), "The Innovation School student walking along the journey")


# ------------------------------------------------------------------ hero poster (16:9)
def hero_poster():
    bg = (f'<rect width="640" height="360" fill="{BLUE_S}"/>'
          + "".join(f'<circle cx="{x}" cy="{y}" r="1.6" fill="#C9CFF3"/>' for x in range(16, 640, 24) for y in range(16, 360, 24))
          + f'<circle cx="520" cy="70" r="120" fill="{YEL_S}"/>')
    desk = (f'<rect x="0" y="262" width="640" height="98" fill="{WOOD}" {S}/><rect x="0" y="262" width="640" height="12" fill="{WOOD_D}" {S}/>')
    props = (board(300, 226, 90, 46) + f'<path d="M390 248 q30 -30 60 -4" fill="none" stroke="{CORAL}" stroke-width="4"/><path d="M390 258 q40 18 66 -6" fill="none" stroke="{BLUE}" stroke-width="4"/>'
             + beacon(486, 248, CORAL, 1.25) + f'<rect x="540" y="200" width="70" height="62" rx="6" fill="{WHITE}" {S}/>'
             + T(575, 224, 13, "Field", INK) + T(575, 242, 13, "Mission", CORAL, 800)
             + f'<g class="float">{note(60, 60, YEL, -6, 46, 3)}{note(120, 40, CORAL_S, 5, 46, 3)}</g>' + spark(600, 40, 1.2) + spark(250, 60, .9))
    k = place(kid("happy", [((-36, 64), (-6, 112), (40, 112)), ((36, 64), (70, 104), (80, 100))]), 190, 92, 1.45)
    return svg(640, 360, bg + props + k + desk.replace(f'y="262" width="640" height="98"', 'y="262" width="640" height="98"'),
               "Illustration: an Innovation School student at her desk building a Quiet Status Beacon with a microcontroller board")


# ------------------------------------------------------------------ Design Thinking artefacts (480 x 300, artefact-centric)
def dt(body, title, bg=WHITE):
    return svg(480, 300, f'<rect width="480" height="300" fill="{bg}"/>' + body, title)


def dt_empathise():
    q = [("When do interruptions happen?", 40, 40), ("“During homework.”", 60, 110), ("“I knock because I can't tell.”", 30, 180)]
    b = "".join(f'<rect x="{x}" y="{y}" width="300" height="48" rx="12" fill="{c}" {S}/>{T(x+150, y+30, 17, t)}' for (t, x, y), c in zip(q, [BLUE_S, YEL_S, CORAL_S]))
    b += f'<rect x="350" y="60" width="100" height="140" rx="8" fill="{WHITE}" {S}/>' + T(400, 84, 13, "NOTES") + "".join(f'<path d="M364 {104+i*18} h72" stroke="{INK}" stroke-width="2" opacity=".5"/>' for i in range(5))
    return dt(b, "Interview notes and real quotes about interruptions during study time", CREAM)


def dt_define():
    notes = note(30, 40, YEL, -5, 60, 3) + note(110, 50, CORAL_S, 4, 60, 3) + note(40, 130, BLUE_S, 3, 60, 3) + note(120, 140, MINT_S, -4, 60, 3)
    card = (f'<rect x="230" y="50" width="220" height="180" rx="14" fill="{WHITE}" {S}/><rect x="230" y="50" width="220" height="38" rx="14" fill="{BLUE}" {S}/>'
            + T(340, 76, 16, "PROBLEM", WHITE, 800)
            + T(340, 122, 15, "People can't tell when", INK, 700) + T(340, 146, 15, "someone is studying, so", INK, 700) + T(340, 170, 15, "they interrupt by mistake.", INK, 700)
            + f'<path d="M196 140 h26" {S} stroke-width="4"/><path d="M214 130 l10 10 l-10 10" fill="none" {S} stroke-width="4"/>')
    return dt(notes + card, "Observations on sticky notes turning into one clear problem statement", CREAM)


def dt_ideate():
    ideas = [("Light", beacon(80, 150, CORAL, .9, False)), ("Door sign", f'<rect x="170" y="112" width="60" height="40" rx="4" fill="{YEL}" {S}/>'),
             ("Buzzer", f'<circle cx="300" cy="134" r="22" fill="{BLUE_S}" {S}/><path d="M292 126 q8 8 0 16" fill="none" {S}/>'),
             ("Phone app", f'<rect x="388" y="108" width="34" height="56" rx="6" fill="{INK}"/><rect x="392" y="114" width="26" height="40" rx="3" fill="{BLUE_L}"/>')]
    b = ""
    for i, (t, art) in enumerate(ideas):
        x = 30 + i * 110
        b += f'<rect x="{x}" y="70" width="96" height="150" rx="10" fill="{WHITE}" stroke="{INK}" stroke-width="2.4" stroke-dasharray="6 5"/>{art}{T(x+48, 204, 14, t)}'
    b += f'<rect x="22" y="62" width="112" height="166" rx="14" fill="none" stroke="{CORAL}" stroke-width="4"/>' + T(240, 260, 16, "Chosen: a light everyone can see", MINT, 800)
    return dt(b, "Four sketched ideas: a light, a door sign, a buzzer and a phone app, with the light chosen", CREAM)


def dt_prototype():
    b = (board(60, 120, 140, 70) + f'<rect x="230" y="150" width="40" height="30" rx="5" fill="{WHITE}" {S}/><circle cx="250" cy="165" r="9" fill="{CORAL}" {S} stroke-width="2"/>'
         + f'<path d="M200 150 q30 -20 30 10 M200 170 q60 40 160 0" fill="none" stroke="{BLUE}" stroke-width="4"/>' + beacon(390, 170, CORAL, 1.6)
         + T(240, 260, 15, "Board + button + light = first working version", INK, 700))
    return dt(b, "The first prototype: a microcontroller board, a button and a light dome wired together", CREAM)


def dt_test():
    b = (beacon(120, 170, MINT, 1.8, True, True)
         + f'<rect x="250" y="50" width="190" height="190" rx="10" fill="{WHITE}" {S}/>' + T(345, 80, 15, "TEST WITH FAMILY", BLUE, 800)
         + "".join(f'<path d="M268 {108+i*36} l6 6 l12 -12" fill="none" stroke="{MINT}" stroke-width="3.6"/>{T(296, 120+i*36, 14, t, INK, 600, "start")}'
                   for i, t in enumerate(["Seen from the door", "Fewer knocks", "Too bright at night", "v2: softer + 3 colours"])))
    return dt(b, "Testing the beacon with family and recording what to improve", CREAM)


# ------------------------------------------------------------------ Quiet Status Beacon storyboard (6 frames, 200 x 150)
def bc_improve():
    b = (table(126) + beacon(150, 112, MINT, 1.0, True, True)
         + f'<g class="float">{T(150, 40, 12, "softer light", BLUE, 700)}{T(150, 58, 12, "3 colours", BLUE, 700)}</g>'
         + K("proud", [DOWN_L, ((36, 64), (66, 86), (104, 84))]))
    return vig(MINT_S, b, "Improving: version 2 of the beacon is softer and shows three colours")


# ------------------------------------------------------------------ hardware kit (Grade 8 inventory, 640 x 420)
def kit():
    b = (f'<rect width="640" height="420" fill="{BLUE_S}"/><rect x="30" y="30" width="580" height="360" rx="22" fill="{WHITE}" {S}/>'
         + board(70, 80, 150, 78) + T(145, 186, 13, "ESP32-S3", INK)                                     # microcontroller (24%, 29%)
         + f'<rect x="260" y="70" width="170" height="84" rx="6" fill="#F3EFE6" {S}/>' + "".join(f'<circle cx="{272+i*12}" cy="{84+j*12}" r="1.8" fill="#9A958C"/>' for i in range(13) for j in range(6))  # breadboard (54%, 27%)
         + f'<rect x="460" y="76" width="110" height="64" rx="6" fill="{INK}" {S}/><rect x="470" y="86" width="90" height="44" rx="3" fill="#0B3D5C"/>' + T(515, 113, 13, "Hello!", "#7FE3FF")  # OLED (80%, 26%)
         + f'<rect x="70" y="220" width="96" height="40" rx="6" fill="{BLUE}" {S}/><circle cx="96" cy="240" r="13" fill="{WHITE}" {S} stroke-width="2"/><circle cx="140" cy="240" r="13" fill="{WHITE}" {S} stroke-width="2"/>'  # ultrasonic (19%, 57%)
         + led(206, 236, CORAL) + led(230, 236, YEL) + led(254, 236, MINT)                                # LEDs (36%, 56%)
         + f'<circle cx="300" cy="244" r="18" fill="{INK}"/><circle cx="300" cy="244" r="6" fill="#666"/>'   # buzzer (47%, 58%)
         + f'<rect x="350" y="222" width="60" height="40" rx="6" fill="{CORAL}" {S}/><path d="M380 222 v-24 h40" fill="none" {S} stroke-width="6"/>'  # servo (61%, 57%)
         + f'<rect x="436" y="222" width="140" height="56" rx="10" fill="{YEL}" {S}/><circle cx="460" cy="290" r="16" fill="{INK}"/><circle cx="552" cy="290" r="16" fill="{INK}"/>'  # rover (79%, 60%)
         + f'<path d="M70 320 q60 -30 120 0 q60 30 120 0" fill="none" stroke="{CORAL}" stroke-width="5"/><path d="M70 336 q60 -30 120 0 q60 30 120 0" fill="none" stroke="{BLUE}" stroke-width="5"/>'  # wires (28%, 78%)
         + f'<rect x="380" y="306" width="60" height="70" rx="8" fill="{YEL}" {S}/><rect x="390" y="316" width="40" height="20" rx="3" fill="#C9E7C9" {S} stroke-width="2"/><circle cx="410" cy="356" r="10" fill="{WHITE}" {S} stroke-width="2"/>')  # multimeter (64%, 81%)
    return svg(640, 420, b, "Illustration of the Grade 8 hardware kit: microcontroller, breadboard, display, sensors, LEDs, buzzer, servo, rover chassis, wires and multimeter")


# ------------------------------------------------------------------ simple kit (fewer, larger parts; no inner frame), 560 x 300
def kit_simple():
    b = (f'<rect width="560" height="300" fill="{BLUE_S}"/>'
         + f'<path d="M40 250 L80 120 L480 120 L520 250 Z" fill="#D79C5B" {S}/><path d="M80 120 L120 70 L440 70 L480 120" fill="#E8B57A" {S}/>'   # open box
         + place(board(0, 0, 120, 66), 120, 140, 1)
         + f'<rect x="262" y="138" width="130" height="58" rx="6" fill="#F3EFE6" {S}/>' + "".join(f'<circle cx="{274+i*12}" cy="{150+j*12}" r="1.8" fill="#9A958C"/>' for i in range(10) for j in range(4))
         + led(140, 226, CORAL) + led(162, 226, YEL) + led(184, 226, MINT)
         + f'<rect x="214" y="214" width="66" height="30" rx="5" fill="{BLUE}" {S}/><circle cx="234" cy="229" r="9" fill="{WHITE}" {S} stroke-width="2"/><circle cx="260" cy="229" r="9" fill="{WHITE}" {S} stroke-width="2"/>'
         + f'<rect x="300" y="212" width="44" height="30" rx="5" fill="{CORAL}" {S}/><path d="M322 212 v-14 h26" fill="none" {S} stroke-width="5"/>'
         + f'<rect x="362" y="204" width="96" height="38" rx="8" fill="{YEL}" {S}/><circle cx="382" cy="246" r="11" fill="{INK}"/><circle cx="438" cy="246" r="11" fill="{INK}"/>'
         + spark(470, 60, 1.1) + spark(92, 84, .8))
    return svg(560, 300, b, "Illustration of an open hardware kit box with a microcontroller board, breadboard, LEDs, a sensor, a motor and a small robot chassis")


FILES = {
    "kit/kit-simple.svg": kit_simple,
    "journey2/v14-innovation-stage.svg": innovation_stage,
    "journey2/v00-start.svg": v_start, "journey2/v01-first.svg": v_first, "journey2/v02-discover.svg": v_discover,
    "journey2/v03-hardware.svg": v_hardware, "journey2/v04-software.svg": v_software, "journey2/v05-projects.svg": v_projects,
    "journey2/v06-maker.svg": v_maker, "journey2/v07-problem.svg": v_problem, "journey2/v08-people.svg": v_people,
    "journey2/v09-ideas.svg": v_ideas, "journey2/v10-choose.svg": v_choose, "journey2/v11-build.svg": v_build,
    "journey2/v12-test.svg": v_test, "journey2/v13-showcase.svg": v_showcase, "journey2/walker.svg": walker,
    "beacon/b6-improve.svg": bc_improve,
    "hero/hero-poster.svg": hero_poster,
    "dt2/1-empathise.svg": dt_empathise, "dt2/2-define.svg": dt_define, "dt2/3-ideate.svg": dt_ideate,
    "dt2/4-prototype.svg": dt_prototype, "dt2/5-test.svg": dt_test,
    "kit/kit-grade8.svg": kit,
}

if __name__ == "__main__":
    for rel, fn in FILES.items():
        p = os.path.join(OUT, rel)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "w", encoding="utf-8") as f:
            f.write(fn())
        print("wrote", rel)
