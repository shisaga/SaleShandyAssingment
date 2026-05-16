from pathlib import Path
import re
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import ListFlowable, ListItem, Paragraph, SimpleDocTemplate, Spacer


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "docs" / "sale-shandy-interview-guide.md"
OUTPUT = ROOT / "docs" / "sale-shandy-interview-guide.pdf"


def make_styles():
    styles = getSampleStyleSheet()
    styles.add(
        ParagraphStyle(
            name="GuideTitle",
            parent=styles["Title"],
            fontName="Helvetica-Bold",
            fontSize=22,
            leading=28,
            textColor=colors.HexColor("#1f2937"),
            alignment=TA_CENTER,
            spaceAfter=10,
        )
    )
    styles.add(
        ParagraphStyle(
            name="GuideSubtitle",
            parent=styles["BodyText"],
            fontName="Helvetica",
            fontSize=10,
            leading=14,
            textColor=colors.HexColor("#6b7280"),
            alignment=TA_CENTER,
            spaceAfter=18,
        )
    )
    styles.add(
        ParagraphStyle(
            name="GuideH1",
            parent=styles["Heading1"],
            fontName="Helvetica-Bold",
            fontSize=16,
            leading=21,
            textColor=colors.HexColor("#111827"),
            spaceBefore=10,
            spaceAfter=8,
        )
    )
    styles.add(
        ParagraphStyle(
            name="GuideH2",
            parent=styles["Heading2"],
            fontName="Helvetica-Bold",
            fontSize=12.5,
            leading=17,
            textColor=colors.HexColor("#4c1d95"),
            spaceBefore=8,
            spaceAfter=6,
        )
    )
    styles.add(
        ParagraphStyle(
            name="GuideBody",
            parent=styles["BodyText"],
            fontName="Helvetica",
            fontSize=10.5,
            leading=15,
            textColor=colors.HexColor("#1f2937"),
            spaceAfter=6,
        )
    )
    styles.add(
        ParagraphStyle(
            name="GuideBullet",
            parent=styles["BodyText"],
            fontName="Helvetica",
            fontSize=10.5,
            leading=15,
            leftIndent=4,
            textColor=colors.HexColor("#1f2937"),
        )
    )
    return styles


def format_inline(text):
    escaped = escape(text)
    return re.sub(
        r"`([^`]+)`",
        r"<font name='Helvetica-Bold'>\1</font>",
        escaped,
    )


def flush_paragraph(paragraph_lines, story, styles):
    if not paragraph_lines:
        return
    text = " ".join(line.strip() for line in paragraph_lines).strip()
    if text:
        story.append(Paragraph(format_inline(text), styles["GuideBody"]))
    paragraph_lines.clear()


def add_bullets(items, story, styles):
    if not items:
        return
    bullet_flowable = ListFlowable(
        [
            ListItem(Paragraph(format_inline(item), styles["GuideBullet"]))
            for item in items
        ],
        bulletType="bullet",
        start="circle",
        leftIndent=12,
        bulletFontName="Helvetica",
        bulletFontSize=9,
        bulletOffsetY=2,
    )
    story.append(bullet_flowable)
    story.append(Spacer(1, 4))


def parse_markdown(text, styles):
    story = []
    lines = text.splitlines()
    paragraph_lines = []
    bullets = []

    title_added = False

    for raw_line in lines:
        line = raw_line.rstrip()
        stripped = line.strip()

        if not stripped:
            flush_paragraph(paragraph_lines, story, styles)
            add_bullets(bullets, story, styles)
            bullets.clear()
            continue

        if stripped.startswith("# "):
            flush_paragraph(paragraph_lines, story, styles)
            add_bullets(bullets, story, styles)
            bullets.clear()
            if not title_added:
                story.append(Paragraph(stripped[2:].strip(), styles["GuideTitle"]))
                story.append(
                    Paragraph(
                        "Assignment-ready explanation of the libraries used in the Sale Shandy project",
                        styles["GuideSubtitle"],
                    )
                )
                title_added = True
            else:
                story.append(Paragraph(stripped[2:].strip(), styles["GuideH1"]))
            continue

        if stripped.startswith("## "):
            flush_paragraph(paragraph_lines, story, styles)
            add_bullets(bullets, story, styles)
            bullets.clear()
            story.append(Paragraph(stripped[3:].strip(), styles["GuideH1"]))
            continue

        if stripped.startswith("### "):
            flush_paragraph(paragraph_lines, story, styles)
            add_bullets(bullets, story, styles)
            bullets.clear()
            story.append(Paragraph(stripped[4:].strip(), styles["GuideH2"]))
            continue

        if stripped.startswith("- "):
            flush_paragraph(paragraph_lines, story, styles)
            bullets.append(stripped[2:].strip())
            continue

        paragraph_lines.append(stripped)

    flush_paragraph(paragraph_lines, story, styles)
    add_bullets(bullets, story, styles)
    return story


def draw_page(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor("#d1d5db"))
    canvas.setLineWidth(0.5)
    canvas.line(doc.leftMargin, doc.height + doc.topMargin + 8, doc.pagesize[0] - doc.rightMargin, doc.height + doc.topMargin + 8)
    canvas.setFont("Helvetica", 9)
    canvas.setFillColor(colors.HexColor("#6b7280"))
    canvas.drawString(doc.leftMargin, 12 * mm, "Sale Shandy Interview Guide")
    canvas.drawRightString(doc.pagesize[0] - doc.rightMargin, 12 * mm, f"Page {doc.page}")
    canvas.restoreState()


def main():
    styles = make_styles()
    text = SOURCE.read_text(encoding="utf-8")
    story = parse_markdown(text, styles)

    doc = SimpleDocTemplate(
        str(OUTPUT),
        pagesize=A4,
        leftMargin=18 * mm,
        rightMargin=18 * mm,
        topMargin=18 * mm,
        bottomMargin=18 * mm,
        title="Sale Shandy Interview Guide",
        author="OpenAI Codex",
    )
    doc.build(story, onFirstPage=draw_page, onLaterPages=draw_page)
    print(OUTPUT)


if __name__ == "__main__":
    main()
