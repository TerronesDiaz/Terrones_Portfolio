from pathlib import Path
from shutil import copyfile

from pypdf import PdfReader
from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    ListFlowable,
    ListItem,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
OUTPUT_DIR = ROOT / "output" / "pdf"
PUBLIC_DIR = ROOT / "public" / "cv"

INK = colors.HexColor("#071426")
BLUE = colors.HexColor("#1769E0")
BLUE_DARK = colors.HexColor("#0F4FB4")
MUTED = colors.HexColor("#4F6077")
LINE = colors.HexColor("#D8E1ED")
BODY = colors.HexColor("#26364B")

MARGIN = 16 * mm
CONTENT_WIDTH = A4[0] - 2 * MARGIN
PERIOD_WIDTH = 55 * mm


CVS = {
    "es": {
        "filename": "francisco-terrones-cv-es.pdf",
        "document_title": "CV de Francisco Javier Terrones Díaz",
        "role": "Ingeniero de Software / Desarrollador SAP Business One",
        "location": "Colima, México",
        "summary_title": "Perfil profesional",
        "summary": (
            "Ingeniero de software que desarrolla sistemas internos de uso diario: un punto de venta "
            "con más de 1,700 ventas por día hábil y una plataforma de acceso para más de 460 usuarios. "
            "Experiencia en .NET, TypeScript, SQL Server e integración con SAP Business One."
        ),
        "experience_title": "Experiencia",
        "experience": [
            {
                "role": "Ingeniero de Software / Desarrollador SAP Business One",
                "company": "Surtidora de Ferretería y Materiales SFM",
                "place": "Colima, México",
                "period": "Julio 2024 - Hoy",
                "bullets": [
                    "<b>Punto de venta multisucursal (marzo 2025 - hoy):</b> inicié el proyecto y sigo contribuyendo en él. Opera en 5 sucursales y procesa más de 1,700 ventas por día hábil (más de 38,000 en un mes).",
                    "El sistema responde en menos de 1 segundo al registrar y cobrar en 9 de cada 10 casos.",
                    "Se integra con SAP Business One, cuenta con facturación electrónica CFDI y está desarrollado con TypeScript, Node.js, .NET y SQL Server.",
                    "<b>Plataforma de acceso único (SSO):</b> creé el portal que da un solo acceso a 27 módulos internos a más de 460 usuarios en 5 sucursales (ventas, almacén, embarques, RR. HH.).",
                    "Participé en la creación de los módulos que aloja el portal, junto con otros desarrolladores.",
                    "Eliminé la necesidad de programar un login por desarrollo: más de 10 sistemas usan el mismo servicio de identidad y permisos.",
                    "Implementé despliegues sin interrupción con reversión a la versión anterior.",
                    "Desarrollé la primera versión del portal web, con menú dinámico según los permisos de cada usuario.",
                ],
            },
            {
                "role": "Desarrollador de software independiente",
                "company": "Soluciones para pequeñas y medianas empresas",
                "place": "México",
                "period": "2022 - Hoy",
                "bullets": [
                    "Creo aplicaciones web, móviles y de escritorio orientadas a necesidades operativas concretas.",
                    "Diseño productos mantenibles con énfasis en automatización, usabilidad y crecimiento sostenible.",
                ],
            },
            {
                "role": "Desarrollador Web",
                "company": "Puerto Inteligente Seguro",
                "place": "Manzanillo, México",
                "period": "Enero 2023 - Diciembre 2023",
                "bullets": [
                    "Desarrollé formularios dinámicos y reportes a medida para información operativa y análisis de seguridad portuaria.",
                ],
            },
        ],
        "education_title": "Formación",
        "education": [
            ("Maestría en Tecnologías de Internet", "Universidad de Colima", "En curso"),
            ("Ingeniería de Software", "Universidad de Colima", "2019 - 2023"),
        ],
        "projects_title": "Proyectos",
        "projects": [
            {
                "name": "OpenBus",
                "url": "https://openbus.pages.dev",
                "text": "Mapa en vivo del transporte público de Colima y Villa de Álvarez, con minutos de llegada por parada y avisos. PWA con React, Vite y Leaflet.",
            },
            {
                "name": "Terrones POS",
                "url": None,
                "text": "Punto de venta para tiendas de abarrotes, con cerca de 170 ventas diarias en promedio en dos sucursales. PHP, con una nueva versión en Rust en desarrollo.",
            },
            {
                "name": "Budget Agent",
                "url": None,
                "text": "App de finanzas personales para web y Android con asistente de IA. Flutter y .NET.",
            },
        ],
        "abilities_title": "Habilidades",
        "skills_title": "Tecnologías",
        "skills": ["C# / .NET 8", "SQL / SQL Server", "Entity Framework", "SAP Business One", "JavaScript / TypeScript", "Node.js", "React", "Next.js", "Svelte", "JWT", "WebSockets", "IIS", "PowerShell", "Astro", "Tailwind CSS"],
        "focus_title": "Especialidades",
        "focus": ["Integración de sistemas", "POS y operaciones", "Frontend y backend", "Optimización de procesos", "Reportes y automatización"],
        "strengths_title": "Fortalezas",
        "strengths": ["Resolución de problemas", "Comunicación", "Pensamiento analítico", "Adaptabilidad"],
        "footer": "Portafolio y proyectos en terrones.dev",
    },
    "en": {
        "filename": "francisco-terrones-cv-en.pdf",
        "document_title": "Francisco Javier Terrones Díaz Resume",
        "role": "Software Engineer / SAP Business One Developer",
        "location": "Colima, Mexico",
        "summary_title": "Professional profile",
        "summary": (
            "Software engineer who develops internal systems used every day: a point of sale with over "
            "1,700 sales per business day and an access platform for over 460 users. Experienced in "
            ".NET, TypeScript, SQL Server and SAP Business One integration."
        ),
        "experience_title": "Experience",
        "experience": [
            {
                "role": "Software Engineer / SAP Business One Developer",
                "company": "Surtidora de Ferretería y Materiales SFM",
                "place": "Colima, Mexico",
                "period": "July 2024 - Present",
                "bullets": [
                    "<b>Multi-branch point of sale (March 2025 - Present):</b> started the project and continue to contribute to it. It runs in 5 branches and processes over 1,700 sales per business day (over 38,000 in a month).",
                    "The system responds in under 1 second when ringing up and taking payment in 9 out of 10 cases.",
                    "It integrates with SAP Business One, supports CFDI electronic invoicing (Mexico) and is built with TypeScript, Node.js, .NET and SQL Server.",
                    "<b>Single sign-on (SSO) platform:</b> created the portal that gives over 460 users in 5 branches one login for 27 internal modules (sales, warehouse, shipping, HR).",
                    "Contributed to building the modules hosted in the portal, alongside other developers.",
                    "Removed the need to build a login for each new system: more than 10 systems share the same identity and permissions service.",
                    "Implemented zero-downtime deployments with rollback to the previous version.",
                    "Developed the first version of the web portal, with a dynamic menu based on each user's permissions.",
                ],
            },
            {
                "role": "Independent Software Developer",
                "company": "Solutions for small and medium-sized businesses",
                "place": "Mexico",
                "period": "2022 - Present",
                "bullets": [
                    "Build web, mobile and desktop applications around concrete operational needs.",
                    "Design maintainable products centered on automation, usability and sustainable growth.",
                ],
            },
            {
                "role": "Web Developer",
                "company": "Puerto Inteligente Seguro",
                "place": "Manzanillo, Mexico",
                "period": "January 2023 - December 2023",
                "bullets": [
                    "Developed dynamic forms and custom reports for port operations data and security analysis.",
                ],
            },
        ],
        "education_title": "Education",
        "education": [
            ("Master's in Internet Technologies", "University of Colima", "In progress"),
            ("B.S. in Software Engineering", "University of Colima", "2019 - 2023"),
        ],
        "projects_title": "Projects",
        "projects": [
            {
                "name": "OpenBus",
                "url": "https://openbus.pages.dev",
                "text": "Live public transit map for Colima and Villa de Álvarez, Mexico, with arrival times per stop and alerts. PWA built with React, Vite and Leaflet.",
            },
            {
                "name": "Terrones POS",
                "url": None,
                "text": "Point of sale for grocery stores, with around 170 sales a day on average across two branches. PHP, with a new Rust version in development.",
            },
            {
                "name": "Budget Agent",
                "url": None,
                "text": "Personal finance app for web and Android with an AI assistant. Flutter and .NET.",
            },
        ],
        "abilities_title": "Skills",
        "skills_title": "Technologies",
        "skills": ["C# / .NET 8", "SQL / SQL Server", "Entity Framework", "SAP Business One", "JavaScript / TypeScript", "Node.js", "React", "Next.js", "Svelte", "JWT", "WebSockets", "IIS", "PowerShell", "Astro", "Tailwind CSS"],
        "focus_title": "Specialties",
        "focus": ["Systems integration", "POS and operations", "Frontend and backend", "Process optimization", "Reporting and automation"],
        "strengths_title": "Strengths",
        "strengths": ["Problem solving", "Communication", "Analytical thinking", "Adaptability"],
        "footer": "Portfolio and selected work at terrones.dev",
    },
}


def styles():
    def style(name, size, leading, color=INK, bold=False, **extra):
        font = "Helvetica-Bold" if bold else "Helvetica"
        return ParagraphStyle(name, fontName=font, fontSize=size, leading=leading, textColor=color, **extra)

    return {
        "name": style("Name", 23, 27, bold=True),
        "role": style("Role", 12, 16, BLUE_DARK, bold=True, spaceAfter=3),
        "contact": style("Contact", 9.5, 13, MUTED),
        "section": style("Section", 10.5, 13, BLUE_DARK, bold=True, spaceBefore=10),
        "body": style("Body", 9.8, 13.6, BODY),
        "item_title": style("ItemTitle", 10.5, 13.5, bold=True),
        "period": style("Period", 9.5, 13.5, MUTED, bold=True, alignment=TA_RIGHT),
        "company": style("Company", 9.5, 13, BLUE_DARK, spaceAfter=2),
    }


def section(text, s):
    return [
        Paragraph(text.upper(), s["section"]),
        HRFlowable(width="100%", thickness=0.7, color=LINE, spaceBefore=2, spaceAfter=5),
    ]


def title_row(title, period, s):
    table = Table(
        [[Paragraph(title, s["item_title"]), Paragraph(period, s["period"])]],
        colWidths=[CONTENT_WIDTH - PERIOD_WIDTH, PERIOD_WIDTH],
    )
    table.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
            ]
        )
    )
    return table


def bullet_list(items, s):
    return ListFlowable(
        [ListItem(Paragraph(item, s["body"])) for item in items],
        bulletType="bullet",
        start="\u2022",
        leftIndent=11,
        bulletFontName="Helvetica",
        bulletFontSize=9.8,
        bulletColor=BLUE,
    )


def experience_block(item, s):
    return KeepTogether(
        [
            title_row(item["role"], item["period"], s),
            Paragraph(f'{item["company"]} · {item["place"]}', s["company"]),
            bullet_list(item["bullets"], s),
            Spacer(1, 7),
        ]
    )


def link(url, label):
    return f'<link href="{url}" color="#0F4FB4">{label}</link>'


def project_text(project):
    text = f'<b>{project["name"]}:</b> {project["text"]}'
    if project["url"]:
        text += " " + link(project["url"], project["url"].removeprefix("https://"))
    return text


def footer(canvas, doc, data):
    canvas.saveState()
    canvas.setStrokeColor(LINE)
    canvas.setLineWidth(0.6)
    canvas.line(MARGIN, 13 * mm, A4[0] - MARGIN, 13 * mm)
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(MUTED)
    canvas.drawString(MARGIN, 8.5 * mm, data["footer"])
    canvas.restoreState()


def build_cv(language):
    data = CVS[language]
    s = styles()
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    output = OUTPUT_DIR / data["filename"]

    doc = SimpleDocTemplate(
        str(output),
        pagesize=A4,
        # The frame adds 6 pt of padding on each side.
        leftMargin=MARGIN - 6,
        rightMargin=MARGIN - 6,
        topMargin=12 * mm,
        bottomMargin=15 * mm,
        title=data["document_title"],
        author="Francisco Javier Terrones Díaz",
        subject=data["role"],
    )

    contact = " &nbsp;·&nbsp; ".join(
        [
            data["location"],
            link("mailto:f.terrones@outlook.com", "f.terrones@outlook.com"),
            link("https://wa.me/523121111440", "+52 312 111 1440"),
            link("https://www.linkedin.com/in/francisco-javier-terrones-diaz", "LinkedIn"),
            link("https://github.com/TerronesDiaz", "github.com/TerronesDiaz"),
        ]
    )

    story = [
        Paragraph("Francisco Javier Terrones Díaz", s["name"]),
        Paragraph(data["role"], s["role"]),
        Paragraph(contact, s["contact"]),
        *section(data["summary_title"], s),
        Paragraph(data["summary"], s["body"]),
        *section(data["experience_title"], s),
        *[experience_block(item, s) for item in data["experience"]],
        *section(data["projects_title"], s),
        bullet_list([project_text(project) for project in data["projects"]], s),
        *section(data["education_title"], s),
    ]
    for degree, school, period in data["education"]:
        story.append(title_row(f'{degree} <font name="Helvetica" color="#0F4FB4">· {school}</font>', period, s))
    story.extend(section(data["abilities_title"], s))
    for key in ("skills", "focus", "strengths"):
        story.append(Paragraph(f'<b>{data[key + "_title"]}:</b> {", ".join(data[key])}', s["body"]))

    doc.build(story, onFirstPage=lambda canvas, current_doc: footer(canvas, current_doc, data))

    reader = PdfReader(str(output))
    if len(reader.pages) != 1:
        raise RuntimeError(f"{output.name} must be one page, got {len(reader.pages)}")

    public_output = PUBLIC_DIR / data["filename"]
    copyfile(output, public_output)
    print(f"Created {output}")
    print(f"Published copy {public_output}")


if __name__ == "__main__":
    build_cv("es")
    build_cv("en")
