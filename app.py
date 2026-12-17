import base64
import csv
from datetime import datetime, timezone
import io
import json
import os
import re
import sqlite3
import threading
import urllib.parse
import urllib.request
from functools import wraps
from flask import Flask, jsonify, render_template, request, session, Response, abort
from pypdf import PdfReader
import secrets
import psycopg
from psycopg.rows import dict_row
from werkzeug.security import generate_password_hash, check_password_hash
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Font, PatternFill

# Load .env file before reading environment configuration
_env_path = os.path.join(os.path.dirname(__file__), ".env")
if os.path.exists(_env_path):
    with open(_env_path, "r", encoding="utf-8") as _f:
        for _line in _f:
            _line = _line.strip()
            if _line and not _line.startswith("#") and "=" in _line:
                _k, _v = _line.split("=", 1)
                os.environ.setdefault(_k.strip(), _v.strip())

app = Flask(__name__)


def _load_secret_key() -> str:
    env_key = os.environ.get("SECRET_KEY", "").strip()
    if env_key:
        return env_key
    key_file = os.path.join(os.path.dirname(__file__), ".flask_secret")
    if os.path.exists(key_file):
        with open(key_file, "r", encoding="utf-8") as f:
            val = f.read().strip()
            if val:
                return val
    val = secrets.token_hex(32)
    with open(key_file, "w", encoding="utf-8") as f:
        f.write(val)
    return val


app.secret_key = _load_secret_key()
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"

DATABASE_URL = os.environ.get("DATABASE_URL", "").strip()
GOOGLE_CLIENT_ID = os.environ.get("GOOGLE_CLIENT_ID", "").strip()
GOOGLE_SHEETS_WEBHOOK_URL = os.environ.get("GOOGLE_SHEETS_WEBHOOK_URL", "").strip()
GOOGLE_SHEET_ID = os.environ.get("GOOGLE_SHEET_ID", "").strip()
GOOGLE_SHEET_RANGE = os.environ.get("GOOGLE_SHEET_RANGE", "Sheet1!A:H").strip()
GOOGLE_SERVICE_ACCOUNT_JSON = os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON", "").strip()

SQLITE_PATH = os.path.join(os.path.dirname(__file__), "portfolios.db")
_db_initialized = False


def get_db_connection():
    if DATABASE_URL:
        return psycopg.connect(
            DATABASE_URL,
            row_factory=dict_row
        )
    conn = sqlite3.connect(SQLITE_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def _ph():
    return "%s" if DATABASE_URL else "?"


def init_database():
    global _db_initialized
    conn = get_db_connection()
    try:
        with conn:
            if DATABASE_URL:
                conn.execute("""
                    CREATE TABLE IF NOT EXISTS users (
                        id SERIAL PRIMARY KEY,
                        email VARCHAR(255) UNIQUE NOT NULL,
                        full_name VARCHAR(200) NOT NULL,
                        password_hash TEXT,
                        auth_provider VARCHAR(30) NOT NULL DEFAULT 'email',
                        google_sub VARCHAR(120),
                        avatar_url TEXT,
                        headline VARCHAR(200),
                        bio TEXT,
                        phone VARCHAR(60),
                        location VARCHAR(150),
                        website VARCHAR(255),
                        linkedin VARCHAR(255),
                        github VARCHAR(255),
                        login_count INTEGER NOT NULL DEFAULT 1,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        last_login_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                    )
                """)
                for u_col_sql in (
                    "ALTER TABLE users ADD COLUMN IF NOT EXISTS headline VARCHAR(200)",
                    "ALTER TABLE users ADD COLUMN IF NOT EXISTS bio TEXT",
                    "ALTER TABLE users ADD COLUMN IF NOT EXISTS phone VARCHAR(60)",
                    "ALTER TABLE users ADD COLUMN IF NOT EXISTS location VARCHAR(150)",
                    "ALTER TABLE users ADD COLUMN IF NOT EXISTS website VARCHAR(255)",
                    "ALTER TABLE users ADD COLUMN IF NOT EXISTS linkedin VARCHAR(255)",
                    "ALTER TABLE users ADD COLUMN IF NOT EXISTS github VARCHAR(255)",
                ):
                    conn.execute(u_col_sql)
                conn.execute("""
                    CREATE TABLE IF NOT EXISTS portfolios (
                        id SERIAL PRIMARY KEY,
                        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                        slug VARCHAR(150) UNIQUE NOT NULL,
                        owner_name VARCHAR(200),
                        profession VARCHAR(100),
                        theme VARCHAR(80),
                        custom_options_json TEXT,
                        profile_data_json TEXT,
                        html_content TEXT NOT NULL,
                        status VARCHAR(30) NOT NULL DEFAULT 'published',
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                    )
                """)
                for col_sql in (
                    "ALTER TABLE portfolios ADD COLUMN IF NOT EXISTS user_id INTEGER REFERENCES users(id) ON DELETE CASCADE",
                    "ALTER TABLE portfolios ADD COLUMN IF NOT EXISTS profession VARCHAR(100)",
                    "ALTER TABLE portfolios ADD COLUMN IF NOT EXISTS theme VARCHAR(80)",
                    "ALTER TABLE portfolios ADD COLUMN IF NOT EXISTS custom_options_json TEXT",
                    "ALTER TABLE portfolios ADD COLUMN IF NOT EXISTS profile_data_json TEXT",
                    "ALTER TABLE portfolios ADD COLUMN IF NOT EXISTS status VARCHAR(30) NOT NULL DEFAULT 'published'",
                    "ALTER TABLE portfolios ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP",
                ):
                    conn.execute(col_sql)
                conn.execute("""
                    CREATE TABLE IF NOT EXISTS user_history (
                        id SERIAL PRIMARY KEY,
                        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                        action VARCHAR(80) NOT NULL,
                        details TEXT,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                    )
                """)
            else:
                conn.execute("""
                    CREATE TABLE IF NOT EXISTS users (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        email TEXT UNIQUE NOT NULL,
                        full_name TEXT NOT NULL,
                        password_hash TEXT,
                        auth_provider TEXT NOT NULL DEFAULT 'email',
                        google_sub TEXT,
                        avatar_url TEXT,
                        headline TEXT,
                        bio TEXT,
                        phone TEXT,
                        location TEXT,
                        website TEXT,
                        linkedin TEXT,
                        github TEXT,
                        login_count INTEGER NOT NULL DEFAULT 1,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        last_login_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                    )
                """)
                existing_user_cols = {
                    r["name"] for r in conn.execute("PRAGMA table_info(users)").fetchall()
                }
                for col_name in ("headline", "bio", "phone", "location", "website", "linkedin", "github"):
                    if col_name not in existing_user_cols:
                        conn.execute(f"ALTER TABLE users ADD COLUMN {col_name} TEXT")
                conn.execute("""
                    CREATE TABLE IF NOT EXISTS portfolios (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                        slug TEXT UNIQUE NOT NULL,
                        owner_name TEXT,
                        profession TEXT,
                        theme TEXT,
                        custom_options_json TEXT,
                        profile_data_json TEXT,
                        html_content TEXT NOT NULL,
                        status TEXT NOT NULL DEFAULT 'published',
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                    )
                """)
                existing_cols = {
                    r["name"] for r in conn.execute("PRAGMA table_info(portfolios)").fetchall()
                }
                for col_name, col_def in (
                    ("user_id", "INTEGER REFERENCES users(id) ON DELETE CASCADE"),
                    ("profession", "TEXT"),
                    ("theme", "TEXT"),
                    ("custom_options_json", "TEXT"),
                    ("profile_data_json", "TEXT"),
                    ("status", "TEXT NOT NULL DEFAULT 'published'"),
                    ("updated_at", "TIMESTAMP"),
                ):
                    if col_name not in existing_cols:
                        conn.execute(f"ALTER TABLE portfolios ADD COLUMN {col_name} {col_def}")
                conn.execute("""
                    CREATE TABLE IF NOT EXISTS user_history (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                        action TEXT NOT NULL,
                        details TEXT,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                    )
                """)
    finally:
        conn.close()
    _db_initialized = True
    ensure_local_login_sheets()


def ensure_database():
    if not _db_initialized:
        init_database()


LOGIN_XLSX_PATH = os.path.join(os.path.dirname(__file__), "user_logins.xlsx")
LOGIN_CSV_PATH = os.path.join(os.path.dirname(__file__), "user_logins.csv")
_sheet_lock = threading.Lock()
SHEET_HEADERS = [
    "Timestamp (UTC)", "User ID", "Full Name", "Email / Gmail",
    "Auth Provider", "Action", "Login Count", "IP Address"
]


def _create_xlsx_with_rows(rows: list[list[str]]):
    wb = Workbook()
    ws = wb.active
    ws.title = "User Logins"
    ws.append(SHEET_HEADERS)
    header_fill = PatternFill("solid", fgColor="141923")
    header_font = Font(bold=True, color="CAFF68")
    for cell in ws[1]:
        cell.fill = header_fill
        cell.font = header_font
    ws.freeze_panes = "A2"
    for r in rows:
        ws.append(r)
    widths = [24, 10, 24, 32, 16, 16, 13, 18]
    for idx, w in enumerate(widths, start=1):
        col_letter = chr(64 + idx)
        ws.column_dimensions[col_letter].width = w
    wb.save(LOGIN_XLSX_PATH)


def append_login_to_local_sheet(row_values: list[str]) -> bool:
    with _sheet_lock:
        try:
            csv_exists = os.path.exists(LOGIN_CSV_PATH)
            with open(LOGIN_CSV_PATH, "a", newline="", encoding="utf-8") as f:
                w = csv.writer(f)
                if not csv_exists:
                    w.writerow(SHEET_HEADERS)
                w.writerow(row_values)

            if os.path.exists(LOGIN_XLSX_PATH):
                wb = load_workbook(LOGIN_XLSX_PATH)
                ws = wb.active
                ws.append(row_values)
                wb.save(LOGIN_XLSX_PATH)
            else:
                _create_xlsx_with_rows([row_values])
            return True
        except Exception as e:
            app.logger.warning("Local login sheet write failed: %s", e)
            return False


def ensure_local_login_sheets():
    with _sheet_lock:
        need_csv = not os.path.exists(LOGIN_CSV_PATH)
        need_xlsx = not os.path.exists(LOGIN_XLSX_PATH)
        if not need_csv and not need_xlsx:
            return
        rows: list[list[str]] = []
        try:
            conn = get_db_connection()
            try:
                existing = conn.execute(
                    "SELECT id, full_name, email, auth_provider, login_count, COALESCE(last_login_at, created_at) AS ts FROM users ORDER BY id ASC"
                ).fetchall()
                for u in existing:
                    rows.append([
                        str(u["ts"] or ""),
                        str(u["id"]),
                        u["full_name"] or "",
                        u["email"] or "",
                        u["auth_provider"] or "email",
                        "existing_user",
                        str(u["login_count"] or 1),
                        "",
                    ])
            finally:
                conn.close()
        except Exception:
            pass
        if need_csv:
            with open(LOGIN_CSV_PATH, "w", newline="", encoding="utf-8") as f:
                w = csv.writer(f)
                w.writerow(SHEET_HEADERS)
                for r in rows:
                    w.writerow(r)
        if need_xlsx:
            _create_xlsx_with_rows(rows)


def _b64url(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def _get_google_sheets_token(sa_info: dict) -> str:
    now = int(datetime.now(timezone.utc).timestamp())
    header = _b64url(json.dumps({"alg": "RS256", "typ": "JWT"}).encode("utf-8"))
    claims = _b64url(json.dumps({
        "iss": sa_info["client_email"],
        "scope": "https://www.googleapis.com/auth/spreadsheets",
        "aud": "https://oauth2.googleapis.com/token",
        "iat": now,
        "exp": now + 3600,
    }).encode("utf-8"))
    signing_input = f"{header}.{claims}".encode("ascii")
    private_key = serialization.load_pem_private_key(
        sa_info["private_key"].encode("utf-8"),
        password=None,
    )
    signature = private_key.sign(signing_input, padding.PKCS1v15(), hashes.SHA256())
    jwt_token = f"{header}.{claims}.{_b64url(signature)}"

    body = urllib.parse.urlencode({
        "grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer",
        "assertion": jwt_token,
    }).encode("utf-8")
    req = urllib.request.Request(
        "https://oauth2.googleapis.com/token",
        data=body,
        headers={"Content-Type": "application/x-www-form-urlencoded"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=8) as resp:
        return json.loads(resp.read().decode("utf-8"))["access_token"]


def sync_login_to_google_sheets(user_row: dict, action: str, ip_address: str = "") -> bool:
    timestamp = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")
    row_values = [
        timestamp,
        str(user_row.get("id", "")),
        user_row.get("full_name", ""),
        user_row.get("email", ""),
        user_row.get("auth_provider", "email"),
        action,
        str(user_row.get("login_count", 1)),
        ip_address,
    ]
    local_ok = append_login_to_local_sheet(row_values)
    if GOOGLE_SHEETS_WEBHOOK_URL:
        try:
            payload = json.dumps({
                "timestamp": timestamp,
                "user_id": user_row.get("id"),
                "full_name": user_row.get("full_name", ""),
                "email": user_row.get("email", ""),
                "auth_provider": user_row.get("auth_provider", "email"),
                "action": action,
                "login_count": user_row.get("login_count", 1),
                "ip_address": ip_address,
            }).encode("utf-8")
            req = urllib.request.Request(
                GOOGLE_SHEETS_WEBHOOK_URL,
                data=payload,
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=5):
                return True
        except Exception as e:
            app.logger.warning("Google Sheets webhook sync failed: %s", e)
            return local_ok

    if GOOGLE_SHEET_ID and GOOGLE_SERVICE_ACCOUNT_JSON:
        try:
            if GOOGLE_SERVICE_ACCOUNT_JSON.lstrip().startswith("{"):
                sa_info = json.loads(GOOGLE_SERVICE_ACCOUNT_JSON)
            else:
                with open(GOOGLE_SERVICE_ACCOUNT_JSON, "r", encoding="utf-8") as f:
                    sa_info = json.load(f)
            token = _get_google_sheets_token(sa_info)
            encoded_range = urllib.parse.quote(GOOGLE_SHEET_RANGE, safe="")
            url = (
                f"https://sheets.googleapis.com/v4/spreadsheets/{GOOGLE_SHEET_ID}"
                f"/values/{encoded_range}:append?valueInputOption=USER_ENTERED"
            )
            payload = json.dumps({"values": [row_values]}).encode("utf-8")
            req = urllib.request.Request(
                url,
                data=payload,
                headers={
                    "Content-Type": "application/json",
                    "Authorization": f"Bearer {token}",
                },
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=6):
                return True
        except Exception as e:
            app.logger.warning("Google Sheets API sync failed: %s", e)
            return local_ok

    return local_ok


def record_history(user_id: int, action: str, details: str = ""):
    ensure_database()
    ph = _ph()
    conn = get_db_connection()
    try:
        with conn:
            conn.execute(
                f"INSERT INTO user_history (user_id, action, details) VALUES ({ph}, {ph}, {ph})",
                (user_id, action, details[:500]),
            )
    finally:
        conn.close()


def current_user():
    uid = session.get("user_id")
    if not uid:
        return None
    ensure_database()
    ph = _ph()
    conn = get_db_connection()
    try:
        row = conn.execute(
            f"""
            SELECT id, email, full_name, auth_provider, avatar_url, headline, bio,
                   phone, location, website, linkedin, github,
                   login_count, created_at, last_login_at
            FROM users WHERE id = {ph}
            """,
            (uid,),
        ).fetchone()
        return dict(row) if row else None
    finally:
        conn.close()


def login_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        user = current_user()
        if not user:
            return jsonify({"error": "Authentication required. Please sign in first."}), 401
        return fn(user, *args, **kwargs)
    return wrapper

DOMAINS = {
    "software-engineering": {
        "id": "software-engineering",
        "label": "Software & Full-Stack Engineering",
        "shortLabel": "Software Engineering",
        "tagline": "Building resilient systems, clean interfaces, and scalable products.",
        "accent": "#2563EB",
        "keywords": [
            "react", "next.js", "nextjs", "vue", "angular", "javascript", "typescript",
            "node.js", "nodejs", "express", "python", "java", "c++", "c#", "go", "golang",
            "rust", "spring boot", "django", "flask", "fastapi", "graphql", "rest api",
            "sql", "postgresql", "mongodb", "redis", "git", "html", "css", "tailwind",
            "full stack", "full-stack", "frontend", "backend", "software engineer",
            "web developer", "microservices", "data structures", "algorithms",
        ],
    },
    "data-ai": {
        "id": "data-ai",
        "label": "Data Science, ML & AI",
        "shortLabel": "Data & AI",
        "tagline": "Turning raw data into predictive models, insights, and intelligent systems.",
        "accent": "#7C3AED",
        "keywords": [
            "machine learning", "deep learning", "artificial intelligence", "ai", "ml",
            "data science", "data analyst", "tensorflow", "pytorch", "keras", "scikit-learn",
            "sklearn", "pandas", "numpy", "matplotlib", "seaborn", "nlp", "natural language",
            "computer vision", "opencv", "llm", "rag", "langchain", "transformers",
            "hugging face", "power bi", "tableau", "spark", "hadoop", "statistics",
            "regression", "classification", "neural network", "jupyter", "sql",
        ],
    },
    "design-ux": {
        "id": "design-ux",
        "label": "UI/UX & Product Design",
        "shortLabel": "UI/UX Design",
        "tagline": "Crafting human-centered experiences, design systems, and thoughtful flows.",
        "accent": "#E11D48",
        "keywords": [
            "ui/ux", "ui ux", "ux design", "ui design", "product design", "figma",
            "adobe xd", "sketch", "wireframe", "wireframing", "prototype", "prototyping",
            "user research", "usability testing", "design system", "typography",
            "interaction design", "information architecture", "user journey", "persona",
            "framer", "webflow", "illustrator", "photoshop", "canva", "accessibility",
            "wcag", "visual design", "human-centered",
        ],
    },
    "cybersecurity": {
        "id": "cybersecurity",
        "label": "Cybersecurity & Ethical Hacking",
        "shortLabel": "Cybersecurity",
        "tagline": "Securing infrastructure, auditing vulnerabilities, and defending systems.",
        "accent": "#059669",
        "keywords": [
            "cybersecurity", "cyber security", "penetration testing", "pentesting",
            "ethical hacking", "kali linux", "wireshark", "nmap", "metasploit",
            "burp suite", "owasp", "siem", "splunk", "soc", "incident response",
            "vulnerability", "network security", "cryptography", "ctf", "capture the flag",
            "firewall", "ids", "ips", "zero trust", "iam", "osint", "forensics",
            "malware analysis", "red team", "blue team", "ceh", "comptia security+",
        ],
    },
    "cloud-devops": {
        "id": "cloud-devops",
        "label": "Cloud, DevOps & SRE",
        "shortLabel": "Cloud & DevOps",
        "tagline": "Automating delivery pipelines, cloud architecture, and high-availability infra.",
        "accent": "#D97706",
        "keywords": [
            "aws", "amazon web services", "azure", "gcp", "google cloud", "docker",
            "kubernetes", "k8s", "terraform", "ansible", "jenkins", "github actions",
            "ci/cd", "cicd", "devops", "sre", "site reliability", "linux", "bash",
            "shell scripting", "prometheus", "grafana", "helm", "nginx", "load balancer",
            "cloudformation", "ec2", "s3", "lambda", "serverless", "monitoring",
        ],
    },
    "business-operations": {
        "id": "business-operations",
        "label": "Business, Customer Success & Operations",
        "shortLabel": "Customer Success & Ops",
        "tagline": "Driving client retention, onboarding, and measurable business growth.",
        "accent": "#0D9488",
        "keywords": [
            "customer success", "account management", "client retention", "onboarding",
            "crm", "salesforce", "hubspot", "zendesk", "saas", "b2b", "nps", "csat",
            "churn", "upselling", "cross-selling", "renewal", "stakeholder management",
            "project management", "product management", "agile", "scrum", "kpi",
            "business development", "operations", "communication", "leadership",
            "excel", "jira", "slack", "intercom", "gainsight", "qbr",
        ],
    },
    "video-motion": {
        "id": "video-motion",
        "label": "Video Editing & Motion Graphics",
        "shortLabel": "Video & Motion",
        "tagline": "Crafting cinematic edits, motion graphics, and visual storytelling.",
        "accent": "#E11D48",
        "keywords": [
            "video editing", "premiere pro", "after effects", "davinci resolve",
            "final cut pro", "motion graphics", "color grading", "vfx", "animation",
            "3d animation", "blender", "cinema 4d", "sound design", "storyboarding",
            "cinematography", "youtube", "reels", "shorts", "capcut", "keyframing",
        ],
    },
}


def extract_text_from_pdf(file_bytes: bytes) -> str:
    reader = PdfReader(io.BytesIO(file_bytes))
    pages = [page.extract_text() or "" for page in reader.pages]
    return "\n".join(pages)


def detect_domain(text: str, skills: list[str]) -> dict:
    lower = text.lower()
    skills_lower = [s.lower() for s in skills]
    scores = []

    for domain_id, domain in DOMAINS.items():
        score = 0
        matched = []
        for kw in domain["keywords"]:
            pattern = r"\b" + re.escape(kw) + r"\b"
            matches = re.findall(pattern, lower)
            if matches:
                score += min(len(matches), 3) * 2
                if kw not in matched:
                    matched.append(kw)
            if any(kw in s or s in kw for s in skills_lower):
                score += 3
                if kw not in matched:
                    matched.append(kw)

        scores.append({
            "domainId": domain_id,
            "label": domain["label"],
            "score": score,
            "matched": matched[:8],
        })

    scores.sort(key=lambda x: x["score"], reverse=True)
    top = scores[0]
    total = sum(s["score"] for s in scores) or 1
    confidence = min(98, max(42, round((top["score"] / total) * 100 + 25)))

    return {
        "domainId": top["domainId"] if top["score"] > 0 else "software-engineering",
        "confidence": confidence if top["score"] > 0 else 60,
        "matchedKeywords": top["matched"],
    }


def parse_resume_text(raw_text: str) -> dict:
    text = raw_text.replace("\r\n", "\n").strip()
    # Normalize inline section headers (common in PDF/OCR extraction)
    text = re.sub(
        r"\s+(?=(?:PROFESSIONAL\s+SUMMARY|SUMMARY|ABOUT\s+ME|CAREER\s+OBJECTIVE|OBJECTIVE|TECHNICAL\s+SKILLS|SKILLS|CORE\s+COMPETENCIES|PERSONAL\s+PROJECTS|ACADEMIC\s+PROJECTS|PROJECTS|WORK\s+EXPERIENCE|EXPERIENCE|INTERNSHIPS?|EDUCATION|CERTIFICATIONS)\b)",
        "\n",
        text,
        flags=re.I,
    )
    lines = [line.strip() for line in text.split("\n") if line.strip()]

    email_match = re.search(r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}", text)
    phone_match = re.search(r"(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}", text)
    linkedin_match = re.search(r"(?:https?://)?(?:www\.)?linkedin\.com/in/[a-zA-Z0-9_-]+", text, re.I)
    github_match = re.search(r"(?:https?://)?(?:www\.)?github\.com/[a-zA-Z0-9_-]+", text, re.I)

    job_title_re = re.compile(
        r"\b(manager|engineer|developer|designer|analyst|specialist|consultant|director|lead|intern|coordinator|executive|officer|architect|representative|associate)\b",
        re.I,
    )
    name = "Alex Morgan"
    for line in lines[:8]:
        if re.match(r"^(resume|curriculum vitae|cv|portfolio|bio)$", line, re.I):
            continue
        if job_title_re.search(line):
            continue
        # Strip email, phone, and URLs from the line before checking if it's a name
        cleaned_line = re.sub(r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}", "", line)
        cleaned_line = re.sub(r"https?://\S+|(?:www\.)?(?:linkedin|github)\.com/\S+", "", cleaned_line, flags=re.I)
        cleaned_line = re.sub(r"(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}", "", cleaned_line)
        cleaned_line = re.sub(r"^(name\s*:\s*)", "", cleaned_line, flags=re.I)
        cleaned_line = re.sub(r"[|•·,]+.*$", "", cleaned_line).strip()
        words = [w for w in cleaned_line.split() if w.isalpha() and len(w) >= 2]
        if 2 <= len(words) <= 4 and 4 < len(cleaned_line) < 45:
            name = cleaned_line.title() if cleaned_line.isupper() else cleaned_line
            break

    # Flexible section splitter (supports inline "Skills: ..." and standalone headers)
    section_map = {
        "summary": re.compile(r"^(summary|professional summary|about|about me|objective|career objective|profile)\b", re.I),
        "skills": re.compile(r"^(skills|technical skills|core competencies|technologies|tech stack)\b", re.I),
        "projects": re.compile(r"^(projects|personal projects|academic projects|key projects|selected projects)\b", re.I),
        "experience": re.compile(r"^(experience|work experience|employment|internship|internships)\b", re.I),
        "education": re.compile(r"^(education|academic background|qualifications)\b", re.I),
        "strengths": re.compile(r"^(strengths|key strengths|highlights)\b", re.I),
        "languages": re.compile(r"^(languages|language proficiency)\b", re.I),
        "certifications": re.compile(r"^(certifications|certificates|licenses|courses)\b", re.I),
        "achievements": re.compile(r"^(achievements|awards|honors|honours|accomplishments)\b", re.I),
        "hobbies": re.compile(r"^(hobbies|interests|hobbies\s*&\s*interests|extracurricular|activities)\b", re.I),
    }

    sections: dict[str, list[str]] = {
        "header": [], "summary": [], "skills": [], "projects": [],
        "experience": [], "education": [], "strengths": [], "languages": [],
        "certifications": [], "achievements": [], "hobbies": [],
    }
    current = "header"
    for line in lines:
        clean = re.sub(r"[:\-_]+$", "", line).strip()
        matched_sec = None
        for sec_key, sec_re in section_map.items():
            if sec_re.match(clean):
                matched_sec = sec_key
                break
        if matched_sec:
            current = matched_sec
            # Handle inline content like "Skills: Python, React" or "PROJECTS Smart Traffic AI..."
            remainder = section_map[matched_sec].sub("", line, count=1).lstrip(" :-\t")
            if remainder:
                sections[current].append(remainder)
        else:
            sections[current].append(line)

    # Extract exact skills from Skills section + domain keyword matching
    found_skills = []
    skills_text = " , ".join(sections["skills"])
    if skills_text.strip():
        for item in re.split(r"[,•|/]+", skills_text):
            s = re.sub(r"^[a-zA-Z\s]+:\s*", "", item).strip()
            if 1 < len(s) < 35 and not any(x.lower() == s.lower() for x in found_skills):
                found_skills.append(s)

    all_keywords = {kw for d in DOMAINS.values() for kw in d["keywords"]}
    lower_text = text.lower()
    for kw in sorted(all_keywords):
        if re.search(r"\b" + re.escape(kw) + r"\b", lower_text):
            formatted = " ".join(w.upper() if len(w) <= 3 else w.capitalize() for w in kw.split(" "))
            if not any(s.lower() == formatted.lower() for s in found_skills):
                found_skills.append(formatted)

    summary_lines = sections["summary"]
    bio = (
        " ".join(summary_lines)[:360]
        or f"Passionate {name.split()[0]} focused on building thoughtful, high-impact work and solving real-world problems."
    )

    project_lines = sections["projects"]
    projects = []
    current_proj = None
    github_url = f"https://{re.sub(r'^https?://', '', github_match.group(0))}" if github_match else ""
    for line in project_lines:
        is_bullet = line.startswith(("•", "-", "*"))
        if not is_bullet and len(line) < 85:
            if current_proj:
                projects.append(current_proj)
            clean_title = re.sub(r"^\d+[\.\)]\s*", "", line).replace("|", " — ").replace("•", " ").strip()
            current_proj = {
                "title": clean_title,
                "description": "",
                "tech": ", ".join(found_skills[:3]),
                "link": github_url,
            }
        elif current_proj:
            cleaned = re.sub(r"^[•\-*]\s*", "", line)
            current_proj["description"] = (current_proj["description"] + " " + cleaned).strip()
    if current_proj:
        projects.append(current_proj)

    exp_lines = sections["experience"]
    experience = []
    current_exp = None
    for line in exp_lines:
        if len(line) < 75 and not line.startswith(("•", "-", "*")):
            if current_exp:
                experience.append(current_exp)
            current_exp = {"role": line, "highlights": ""}
        elif current_exp:
            cleaned = re.sub(r"^[•\-*]\s*", "", line)
            current_exp["highlights"] = (current_exp["highlights"] + " " + cleaned).strip()
    if current_exp:
        experience.append(current_exp)

    edu_lines = sections.get("education") or []
    education = " — ".join(edu_lines[:3]) if edu_lines else ""

    strengths = sections.get("strengths") or []
    languages = sections.get("languages") or []
    certifications = sections.get("certifications") or []
    achievements = sections.get("achievements") or []
    hobbies = sections.get("hobbies") or []

    domain_info = detect_domain(text, found_skills)

    return {
        "name": name,
        "role": DOMAINS[domain_info["domainId"]]["shortLabel"] + " Specialist",
        "email": email_match.group(0) if email_match else "",
        "phone": phone_match.group(0) if phone_match else "",
        "location": "",
        "linkedin": f"https://{re.sub(r'^https?://', '', linkedin_match.group(0))}" if linkedin_match else "",
        "github": github_url,
        "bio": bio,
        "skills": found_skills[:16],
        "projects": projects[:5],
        "experience": experience[:5],
        "education": education,
        "strengths": strengths[:6],
        "languages": languages[:6],
        "certifications": certifications[:6],
        "achievements": achievements[:6],
        "hobbies": hobbies[:6],
        "domain": domain_info,
    }


def parse_with_gemini(raw_text: str) -> dict | None:
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        return None

    domain_ids = ", ".join(DOMAINS.keys())
    prompt = f"""Extract all details from this resume into a valid JSON object with these exact keys:
- name (string)
- role (string, their primary job title)
- email (string)
- phone (string)
- location (string)
- linkedin (string, full URL if present)
- github (string, full URL if present)
- bio (string, their summary/about me)
- skills (array of strings)
- projects (array of objects with keys: title, description, tech, link)
- experience (array of objects with keys: role, highlights)
- education (string, summarizing their degrees, schools, and years)
- strengths (array of strings)
- languages (array of strings)
- certifications (array of strings)
- achievements (array of strings, awards/honors/accomplishments)
- hobbies (array of strings, hobbies or personal interests)
- domain (object with keys: domainId (must be one of: {domain_ids}), confidence (integer 1-100), matchedKeywords (array of strings))

Resume text:
{raw_text[:12000]}"""

    payload = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"responseMimeType": "application/json"},
    }).encode("utf-8")

    for model_name in ("gemini-2.5-flash", "gemini-flash-lite-latest", "gemini-flash-latest"):
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent"
        try:
            req = urllib.request.Request(
                url,
                data=payload,
                headers={"Content-Type": "application/json", "x-goog-api-key": api_key},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=30) as resp:
                result = json.loads(resp.read().decode("utf-8"))
            text_out = result["candidates"][0]["content"]["parts"][0]["text"]
            text_out = re.sub(r"^```json\s*|\s*```$", "", text_out.strip())
            parsed = json.loads(text_out)
            if parsed.get("domain", {}).get("domainId") not in DOMAINS:
                parsed.setdefault("domain", {})["domainId"] = "software-engineering"
            return parsed
        except Exception as e:
            print(f"Gemini ({model_name}) error:", repr(e))
            continue
    return None


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/domains", methods=["GET"])
def get_domains():
    return jsonify(DOMAINS)


def _insert_get_id(conn, sql_no_returning: str, params: tuple) -> int:
    if DATABASE_URL:
        row = conn.execute(sql_no_returning + " RETURNING id", params).fetchone()
        return int(row["id"])
    cur = conn.execute(sql_no_returning, params)
    return int(cur.lastrowid)


def _serialize_user(row: dict) -> dict:
    return {
        "id": row["id"],
        "email": row["email"],
        "full_name": row["full_name"],
        "auth_provider": row.get("auth_provider", "email"),
        "avatar_url": row.get("avatar_url") or "",
        "headline": row.get("headline") or "",
        "bio": row.get("bio") or "",
        "phone": row.get("phone") or "",
        "location": row.get("location") or "",
        "website": row.get("website") or "",
        "linkedin": row.get("linkedin") or "",
        "github": row.get("github") or "",
        "login_count": row.get("login_count", 1),
        "created_at": str(row.get("created_at") or ""),
        "last_login_at": str(row.get("last_login_at") or ""),
    }


@app.route("/api/auth/config", methods=["GET"])
def api_auth_config():
    return jsonify({
        "googleClientId": GOOGLE_CLIENT_ID,
        "googleEnabled": bool(GOOGLE_CLIENT_ID),
        "dbMode": "postgresql" if DATABASE_URL else "sqlite",
        "sheetsEnabled": True,
        "cloudSheetsEnabled": bool(GOOGLE_SHEETS_WEBHOOK_URL or (GOOGLE_SHEET_ID and GOOGLE_SERVICE_ACCOUNT_JSON)),
        "localSheetFile": "user_logins.xlsx",
    })


@app.route("/api/auth/me", methods=["GET"])
def api_auth_me():
    user = current_user()
    if not user:
        return jsonify({"authenticated": False, "user": None})
    return jsonify({"authenticated": True, "user": _serialize_user(user)})


@app.route("/api/auth/signup", methods=["POST"])
def api_auth_signup():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    full_name = (data.get("full_name") or "").strip()
    password = data.get("password") or ""

    if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email):
        return jsonify({"error": "Please enter a valid email address."}), 400
    if len(full_name) < 2:
        return jsonify({"error": "Please enter your full name."}), 400
    if len(password) < 6:
        return jsonify({"error": "Password must be at least 6 characters."}), 400

    ensure_database()
    ph = _ph()
    conn = get_db_connection()
    try:
        existing = conn.execute(
            f"SELECT id FROM users WHERE email = {ph}", (email,)
        ).fetchone()
        if existing:
            return jsonify({"error": "An account with this email already exists. Please sign in."}), 409

        pw_hash = generate_password_hash(password)
        with conn:
            uid = _insert_get_id(
                conn,
                f"INSERT INTO users (email, full_name, password_hash, auth_provider, login_count) VALUES ({ph}, {ph}, {ph}, {ph}, {ph})",
                (email, full_name, pw_hash, "email", 1),
            )
            row = conn.execute(
                f"SELECT id, email, full_name, auth_provider, avatar_url, login_count, created_at, last_login_at FROM users WHERE id = {ph}",
                (uid,),
            ).fetchone()
        user_dict = dict(row)
    finally:
        conn.close()

    session["user_id"] = user_dict["id"]
    record_history(user_dict["id"], "signup", f"Created account with email ({email})")
    sheets_synced = sync_login_to_google_sheets(user_dict, "signup", request.remote_addr or "")

    return jsonify({
        "success": True,
        "user": _serialize_user(user_dict),
        "sheetsSynced": sheets_synced,
    })


@app.route("/api/auth/login", methods=["POST"])
def api_auth_login():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not email or not password:
        return jsonify({"error": "Email and password are required."}), 400

    ensure_database()
    ph = _ph()
    conn = get_db_connection()
    try:
        row = conn.execute(
            f"SELECT * FROM users WHERE email = {ph}", (email,)
        ).fetchone()
        if not row:
            return jsonify({"error": "Invalid email or password."}), 401

        user_row = dict(row)
        if not user_row.get("password_hash"):
            return jsonify({"error": "This account uses Google Sign-In. Please click Continue with Google."}), 401
        if not check_password_hash(user_row["password_hash"], password):
            return jsonify({"error": "Invalid email or password."}), 401

        new_count = int(user_row.get("login_count") or 0) + 1
        with conn:
            conn.execute(
                f"UPDATE users SET login_count = {ph}, last_login_at = CURRENT_TIMESTAMP WHERE id = {ph}",
                (new_count, user_row["id"]),
            )
            updated = conn.execute(
                f"SELECT id, email, full_name, auth_provider, avatar_url, login_count, created_at, last_login_at FROM users WHERE id = {ph}",
                (user_row["id"],),
            ).fetchone()
        user_dict = dict(updated)
    finally:
        conn.close()

    session["user_id"] = user_dict["id"]
    record_history(user_dict["id"], "login", f"Signed in via email ({email})")
    sheets_synced = sync_login_to_google_sheets(user_dict, "login", request.remote_addr or "")

    return jsonify({
        "success": True,
        "user": _serialize_user(user_dict),
        "sheetsSynced": sheets_synced,
    })


@app.route("/api/auth/google", methods=["POST"])
def api_auth_google():
    if not GOOGLE_CLIENT_ID:
        return jsonify({"error": "Google Sign-In is not configured. Add GOOGLE_CLIENT_ID to .env."}), 400

    data = request.get_json(silent=True) or {}
    credential = (data.get("credential") or "").strip()
    if not credential:
        return jsonify({"error": "Missing Google credential token."}), 400

    try:
        verify_url = "https://oauth2.googleapis.com/tokeninfo?id_token=" + urllib.parse.quote(credential)
        with urllib.request.urlopen(verify_url, timeout=10) as resp:
            info = json.loads(resp.read().decode("utf-8"))
    except Exception as e:
        app.logger.warning("Google token verification failed: %s", e)
        return jsonify({"error": "Could not verify Google Sign-In token."}), 401

    if info.get("aud") != GOOGLE_CLIENT_ID:
        return jsonify({"error": "Google token audience mismatch."}), 401
    if str(info.get("email_verified", "")).lower() != "true":
        return jsonify({"error": "Google email is not verified."}), 401

    email = (info.get("email") or "").strip().lower()
    full_name = (info.get("name") or email.split("@")[0]).strip()
    google_sub = info.get("sub") or ""
    avatar_url = info.get("picture") or ""

    ensure_database()
    ph = _ph()
    conn = get_db_connection()
    action = "google_login"
    try:
        existing = conn.execute(
            f"SELECT * FROM users WHERE email = {ph}", (email,)
        ).fetchone()
        if existing:
            ex = dict(existing)
            new_count = int(ex.get("login_count") or 0) + 1
            with conn:
                conn.execute(
                    f"""
                    UPDATE users
                    SET full_name = {ph}, auth_provider = {ph}, google_sub = {ph}, avatar_url = {ph},
                        login_count = {ph}, last_login_at = CURRENT_TIMESTAMP
                    WHERE id = {ph}
                    """,
                    (full_name, "google", google_sub, avatar_url, new_count, ex["id"]),
                )
                row = conn.execute(
                    f"SELECT id, email, full_name, auth_provider, avatar_url, login_count, created_at, last_login_at FROM users WHERE id = {ph}",
                    (ex["id"],),
                ).fetchone()
        else:
            action = "google_signup"
            with conn:
                uid = _insert_get_id(
                    conn,
                    f"""
                    INSERT INTO users (email, full_name, auth_provider, google_sub, avatar_url, login_count)
                    VALUES ({ph}, {ph}, {ph}, {ph}, {ph}, {ph})
                    """,
                    (email, full_name, "google", google_sub, avatar_url, 1),
                )
                row = conn.execute(
                    f"SELECT id, email, full_name, auth_provider, avatar_url, login_count, created_at, last_login_at FROM users WHERE id = {ph}",
                    (uid,),
                ).fetchone()
        user_dict = dict(row)
    finally:
        conn.close()

    session["user_id"] = user_dict["id"]
    record_history(user_dict["id"], action, f"Authenticated with Google ({email})")
    sheets_synced = sync_login_to_google_sheets(user_dict, action, request.remote_addr or "")

    return jsonify({
        "success": True,
        "user": _serialize_user(user_dict),
        "sheetsSynced": sheets_synced,
    })


@app.route("/api/auth/logout", methods=["POST"])
def api_auth_logout():
    user = current_user()
    if user:
        try:
            record_history(user["id"], "logout", f"Signed out of Portify ({user.get('email', '')})")
        except Exception:
            pass
        try:
            sync_login_to_google_sheets(user, "logout", request.remote_addr or "")
        except Exception:
            pass
    session.clear()
    return jsonify({"success": True})


@app.route("/api/account/profile", methods=["POST", "PUT"])
@login_required
def api_update_profile(user):
    data = request.get_json(silent=True) or {}
    full_name = (data.get("full_name") or user["full_name"] or "").strip()
    if len(full_name) < 2:
        return jsonify({"error": "Full name must be at least 2 characters."}), 400

    avatar_url = (data.get("avatar_url") if "avatar_url" in data else user.get("avatar_url")) or ""
    if len(avatar_url.encode("utf-8")) > 3 * 1024 * 1024:
        return jsonify({"error": "Profile photo is too large. Please upload an image under 2 MB."}), 413
    if avatar_url and not (avatar_url.startswith("data:image/") or re.match(r"^https?://", avatar_url, re.I)):
        return jsonify({"error": "Invalid profile photo format."}), 400

    headline = (data.get("headline") or "").strip()[:200]
    bio = (data.get("bio") or "").strip()[:2000]
    phone = (data.get("phone") or "").strip()[:60]
    location = (data.get("location") or "").strip()[:150]
    website = (data.get("website") or "").strip()[:255]
    linkedin = (data.get("linkedin") or "").strip()[:255]
    github = (data.get("github") or "").strip()[:255]

    ensure_database()
    ph = _ph()
    conn = get_db_connection()
    try:
        with conn:
            conn.execute(
                f"""
                UPDATE users
                SET full_name = {ph}, avatar_url = {ph}, headline = {ph}, bio = {ph},
                    phone = {ph}, location = {ph}, website = {ph}, linkedin = {ph}, github = {ph}
                WHERE id = {ph}
                """,
                (full_name, avatar_url, headline, bio, phone, location, website, linkedin, github, user["id"]),
            )
            row = conn.execute(
                f"""
                SELECT id, email, full_name, auth_provider, avatar_url, headline, bio,
                       phone, location, website, linkedin, github,
                       login_count, created_at, last_login_at
                FROM users WHERE id = {ph}
                """,
                (user["id"],),
            ).fetchone()
        updated = dict(row)
    finally:
        conn.close()

    record_history(user["id"], "profile_updated", f"Updated profile details for {full_name}")
    return jsonify({"success": True, "user": _serialize_user(updated)})


@app.route("/api/account/dashboard", methods=["GET"])
@login_required
def api_account_dashboard(user):
    ensure_database()
    ph = _ph()
    conn = get_db_connection()
    try:
        portfolios = conn.execute(
            f"""
            SELECT id, slug, owner_name, profession, theme, custom_options_json,
                   profile_data_json, status, created_at, updated_at
            FROM portfolios
            WHERE user_id = {ph}
            ORDER BY COALESCE(updated_at, created_at) DESC, id DESC
            """,
            (user["id"],),
        ).fetchall()
        history = conn.execute(
            f"""
            SELECT id, action, details, created_at
            FROM user_history
            WHERE user_id = {ph}
            ORDER BY created_at DESC, id DESC
            LIMIT 100
            """,
            (user["id"],),
        ).fetchall()
    finally:
        conn.close()

    items = []
    for p in portfolios:
        d = dict(p)
        url_path = (request.url_root.rstrip("/") + "/p/" + d["slug"]) if d.get("status") == "published" else ""
        items.append({
            "id": d["id"],
            "slug": d["slug"],
            "owner_name": d.get("owner_name") or "Portfolio",
            "profession": d.get("profession") or "student",
            "theme": d.get("theme") or "role-signature",
            "custom_options": json.loads(d["custom_options_json"]) if d.get("custom_options_json") else {},
            "profile_data": json.loads(d["profile_data_json"]) if d.get("profile_data_json") else {},
            "status": d.get("status") or "published",
            "url": url_path,
            "created_at": str(d.get("created_at") or ""),
            "updated_at": str(d.get("updated_at") or d.get("created_at") or ""),
        })

    hist_list = [
        {
            "id": h["id"],
            "action": h["action"],
            "details": h["details"] or "",
            "created_at": str(h["created_at"] or ""),
        }
        for h in history
    ]

    return jsonify({
        "user": _serialize_user(user),
        "portfolios": items,
        "history": hist_list,
    })


@app.route("/api/account/save-draft", methods=["POST"])
@login_required
def api_save_draft(user):
    data = request.get_json(silent=True) or {}
    html_content = (data.get("html") or "").strip()
    owner_name = (data.get("name") or user["full_name"] or "Portfolio").strip()
    profession = (data.get("profession") or "student").strip()
    theme = (data.get("theme") or "role-signature").strip()
    custom_options = json.dumps(data.get("customOptions") or {})
    profile_data = json.dumps(data.get("profileData") or {})
    portfolio_id = data.get("portfolioId")

    if not html_content:
        return jsonify({"error": "Portfolio content is missing."}), 400

    ensure_database()
    ph = _ph()
    conn = get_db_connection()
    try:
        with conn:
            if portfolio_id:
                existing = conn.execute(
                    f"SELECT id, slug, status FROM portfolios WHERE id = {ph} AND user_id = {ph}",
                    (portfolio_id, user["id"]),
                ).fetchone()
                if existing:
                    conn.execute(
                        f"""
                        UPDATE portfolios
                        SET owner_name = {ph}, profession = {ph}, theme = {ph},
                            custom_options_json = {ph}, profile_data_json = {ph},
                            html_content = {ph}, updated_at = CURRENT_TIMESTAMP
                        WHERE id = {ph} AND user_id = {ph}
                        """,
                        (owner_name, profession, theme, custom_options, profile_data, html_content, portfolio_id, user["id"]),
                    )
                    pid = int(portfolio_id)
                    slug = existing["slug"]
                else:
                    portfolio_id = None

            if not portfolio_id:
                name_slug = re.sub(r"[^a-z0-9]+", "-", owner_name.lower()).strip("-") or "portfolio"
                slug = f"{name_slug}-{secrets.token_hex(3)}"
                pid = _insert_get_id(
                    conn,
                    f"""
                    INSERT INTO portfolios
                        (user_id, slug, owner_name, profession, theme, custom_options_json, profile_data_json, html_content, status)
                    VALUES ({ph}, {ph}, {ph}, {ph}, {ph}, {ph}, {ph}, {ph}, {ph})
                    """,
                    (user["id"], slug, owner_name, profession, theme, custom_options, profile_data, html_content, "draft"),
                )
    finally:
        conn.close()

    record_history(user["id"], "portfolio_saved", f"Saved {profession} portfolio for {owner_name}")
    return jsonify({"success": True, "portfolioId": pid, "slug": slug})


@app.route("/api/account/portfolios/<int:pid>", methods=["DELETE"])
@login_required
def api_delete_portfolio(user, pid):
    ensure_database()
    ph = _ph()
    conn = get_db_connection()
    try:
        with conn:
            row = conn.execute(
                f"SELECT id, owner_name FROM portfolios WHERE id = {ph} AND user_id = {ph}",
                (pid, user["id"]),
            ).fetchone()
            if not row:
                return jsonify({"error": "Portfolio not found."}), 404
            conn.execute(
                f"DELETE FROM portfolios WHERE id = {ph} AND user_id = {ph}",
                (pid, user["id"]),
            )
    finally:
        conn.close()
    record_history(user["id"], "portfolio_deleted", f"Deleted portfolio #{pid} ({row['owner_name']})")
    return jsonify({"success": True})


@app.route("/api/parse-resume", methods=["POST"])
def api_parse_resume():
    if "file" in request.files:
        uploaded = request.files["file"]
        filename = (uploaded.filename or "").lower()
        raw_bytes = uploaded.read()
        if filename.endswith(".pdf"):
            text = extract_text_from_pdf(raw_bytes)
        elif filename.endswith((".txt", ".md")):
            text = raw_bytes.decode("utf-8", errors="ignore")
        else:
            return jsonify({"error": "Unsupported file type. Please upload a PDF or TXT file."}), 400
    else:
        data = request.get_json(silent=True) or {}
        text = data.get("text", "")

    if not text.strip():
        return jsonify({"error": "No resume text found. Please upload a valid file or paste text."}), 400

    parsed = parse_with_gemini(text) or parse_resume_text(text)
    user = current_user()
    if user:
        try:
            record_history(user["id"], "resume_parsed", f"Analyzed resume ({parsed.get('name', 'Profile')})")
        except Exception:
            pass
    return jsonify(parsed)


@app.route("/api/publish", methods=["POST"])
@login_required
def publish_portfolio(user):
    data = request.get_json(silent=True) or {}

    html_content = data.get("html", "").strip()
    owner_name = (data.get("name") or user["full_name"] or "Portfolio").strip()
    profession = (data.get("profession") or "student").strip()
    theme = (data.get("theme") or "role-signature").strip()
    custom_options = json.dumps(data.get("customOptions") or {})
    profile_data = json.dumps(data.get("profileData") or {})
    portfolio_id = data.get("portfolioId")

    if not html_content:
        return jsonify({"error": "Portfolio content is missing."}), 400

    if len(html_content.encode("utf-8")) > 8 * 1024 * 1024:
        return jsonify({"error": "Portfolio is too large to publish."}), 413

    try:
        ensure_database()
        ph = _ph()
        conn = get_db_connection()
        try:
            with conn:
                if portfolio_id:
                    existing = conn.execute(
                        f"SELECT id, slug FROM portfolios WHERE id = {ph} AND user_id = {ph}",
                        (portfolio_id, user["id"]),
                    ).fetchone()
                    if existing:
                        slug = existing["slug"]
                        conn.execute(
                            f"""
                            UPDATE portfolios
                            SET owner_name = {ph}, profession = {ph}, theme = {ph},
                                custom_options_json = {ph}, profile_data_json = {ph},
                                html_content = {ph}, status = 'published', updated_at = CURRENT_TIMESTAMP
                            WHERE id = {ph} AND user_id = {ph}
                            """,
                            (owner_name, profession, theme, custom_options, profile_data, html_content, portfolio_id, user["id"]),
                        )
                        pid = int(portfolio_id)
                    else:
                        portfolio_id = None

                if not portfolio_id:
                    name_slug = re.sub(r"[^a-z0-9]+", "-", owner_name.lower()).strip("-") or "portfolio"
                    slug = f"{name_slug}-{secrets.token_hex(3)}"
                    pid = _insert_get_id(
                        conn,
                        f"""
                        INSERT INTO portfolios
                            (user_id, slug, owner_name, profession, theme, custom_options_json, profile_data_json, html_content, status)
                        VALUES ({ph}, {ph}, {ph}, {ph}, {ph}, {ph}, {ph}, {ph}, {ph})
                        """,
                        (user["id"], slug, owner_name, profession, theme, custom_options, profile_data, html_content, "published"),
                    )
        finally:
            conn.close()

        portfolio_url = request.url_root.rstrip("/") + "/p/" + slug
        record_history(user["id"], "portfolio_published", f"Published {profession} portfolio at /p/{slug}")

        return jsonify({
            "success": True,
            "portfolioId": pid,
            "slug": slug,
            "url": portfolio_url
        })

    except Exception as e:
        app.logger.exception("Portfolio publishing failed")
        return jsonify({
            "error": "Could not publish portfolio. Check database configuration."
        }), 500


@app.route("/p/<slug>")
def public_portfolio(slug):
    try:
        ensure_database()
        ph = _ph()
        conn = get_db_connection()
        try:
            portfolio = conn.execute(
                f"""
                SELECT html_content
                FROM portfolios
                WHERE slug = {ph}
                """,
                (slug,)
            ).fetchone()
        finally:
            conn.close()

        if not portfolio:
            abort(404)

        return Response(
            portfolio["html_content"],
            mimetype="text/html",
            headers={"X-Content-Type-Options": "nosniff"}
        )

    except (psycopg.Error, sqlite3.Error):
        app.logger.exception("Could not retrieve published portfolio")
        return "Unable to load portfolio.", 503

if __name__ == "__main__":
    try:
        init_database()
        print("Database initialized (" + ("PostgreSQL" if DATABASE_URL else "SQLite local fallback") + ")!")
    except Exception as e:
        print("Database initialization failed:", e)

    app.run(debug=True, port=5000)
