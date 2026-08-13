#!/usr/bin/env python3
"""
Daily Mobile Accessories Price Report
======================================
Reads a product list (Serial No, Product Name, Shop Price) from an Excel file,
looks up the current online price for each product across Amazon/Flipkart via
a search API, computes a selling price with a markup, and emails the report
every morning.

INPUT EXCEL COLUMNS (exact names expected):
    Serial No | Product Name | Shop Price

OUTPUT EMAIL TABLE COLUMNS:
    Serial No | Product Name | Actual Price (your Shop Price) |
    Online Price (max found, with site name) | Selling Price (Online Price + markup%)

USAGE:
    python daily_price_report.py                 # real run, needs config below
    python daily_price_report.py --demo           # test with sample data, no API calls, no email sent

SCHEDULING (run daily at 6:00 AM):
    Linux/Mac cron:
        0 6 * * * /usr/bin/python3 /path/to/daily_price_report.py >> /path/to/run.log 2>&1
    Windows Task Scheduler:
        Create a daily trigger at 6:00 AM running:
        python.exe C:\\path\\to\\daily_price_report.py
"""

import os
import re
import sys
import smtplib
import argparse
import logging
from datetime import datetime
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

import pandas as pd
import requests

# ---------------------------------------------------------------------------
# CONFIG — set these via environment variables (recommended) or edit directly.
# NEVER commit real credentials to source control.
# ---------------------------------------------------------------------------

EXCEL_PATH = os.environ.get("PRICE_REPORT_EXCEL", "products.xlsx")

MARKUP_PERCENT = float(os.environ.get("PRICE_REPORT_MARKUP", "5"))  # your chosen 5%

# Sites to check for "online price". Add/remove as needed.
SITES = ["amazon.in", "flipkart.com"]

# Search API — this script uses SerpAPI's Google Search endpoint as the
# lookup layer (https://serpapi.com). Swap fetch_price_for_site() below if
# you use a different provider (Bing Search API, ScraperAPI, etc).
SEARCH_API_KEY = os.environ.get("SEARCH_API_KEY", "")
SEARCH_API_URL = "https://serpapi.com/search.json"

# Gmail SMTP (use an App Password, not your real Gmail password:
# https://myaccount.google.com/apppasswords)
GMAIL_ADDRESS = os.environ.get("GMAIL_ADDRESS", "")
GMAIL_APP_PASSWORD = os.environ.get("GMAIL_APP_PASSWORD", "")
RECIPIENT_EMAIL = os.environ.get("RECIPIENT_EMAIL", GMAIL_ADDRESS)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
)
log = logging.getLogger(__name__)

PRICE_RE = re.compile(r"₹\s?([\d,]+(?:\.\d{1,2})?)")


# ---------------------------------------------------------------------------
# STEP 1 — Load product list from Excel
# ---------------------------------------------------------------------------

def load_products(path: str) -> pd.DataFrame:
    df = pd.read_excel(path)
    required = {"Serial No", "Product Name", "Shop Price"}
    missing = required - set(df.columns)
    if missing:
        raise ValueError(f"Excel is missing required columns: {missing}")
    return df


# ---------------------------------------------------------------------------
# STEP 2 — Search-based price lookup
# ---------------------------------------------------------------------------

def fetch_price_for_site(product_name: str, site: str) -> float | None:
    """Search '<product> price site:<site>' and extract a rupee price from
    the top result's snippet. Returns None if nothing usable was found."""
    if not SEARCH_API_KEY:
        log.warning("No SEARCH_API_KEY set — skipping live lookup for %s", site)
        return None

    query = f"{product_name} price site:{site}"
    params = {"q": query, "api_key": SEARCH_API_KEY, "engine": "google"}

    try:
        resp = requests.get(SEARCH_API_URL, params=params, timeout=15)
        resp.raise_for_status()
        data = resp.json()
    except requests.RequestException as e:
        log.error("Search request failed for %s on %s: %s", product_name, site, e)
        return None

    snippets = []
    for result in data.get("organic_results", [])[:3]:
        snippets.append(result.get("title", ""))
        snippets.append(result.get("snippet", ""))

    for text in snippets:
        match = PRICE_RE.search(text)
        if match:
            return float(match.group(1).replace(",", ""))

    return None


def get_online_price(product_name: str) -> tuple[float | None, str | None]:
    """Checks all configured sites, returns the MAXIMUM price found and
    which site it came from — matching the spec: e.g. Headphone -> 3000 (Amazon)."""
    best_price, best_site = None, None
    for site in SITES:
        price = fetch_price_for_site(product_name, site)
        if price is not None and (best_price is None or price > best_price):
            best_price, best_site = price, site
    return best_price, best_site


# ---------------------------------------------------------------------------
# STEP 3 — Compute selling price + build report
# ---------------------------------------------------------------------------

def build_report(df: pd.DataFrame, demo: bool = False) -> pd.DataFrame:
    rows = []
    for _, row in df.iterrows():
        serial = row["Serial No"]
        name = row["Product Name"]
        actual_price = row["Shop Price"]

        if demo:
            # Deterministic fake data so the script is testable without an API key
            online_price = round(actual_price * 1.2, 2)
            site = "Amazon"
        else:
            online_price, site = get_online_price(name)

        if online_price is not None:
            selling_price = round(online_price * (1 + MARKUP_PERCENT / 100), 2)
            online_display = f"₹{online_price:,.2f} ({site.split('.')[0].title()})"
            selling_display = f"₹{selling_price:,.2f}"
        else:
            online_display = "Not found"
            selling_display = "N/A"

        rows.append({
            "Serial No": serial,
            "Product Name": name,
            "Actual Price": f"₹{actual_price:,.2f}",
            "Online Price": online_display,
            "Selling Price": selling_display,
        })

    return pd.DataFrame(rows)


# ---------------------------------------------------------------------------
# STEP 4 — Email the report
# ---------------------------------------------------------------------------

def dataframe_to_html_table(df: pd.DataFrame) -> str:
    return df.to_html(index=False, border=1, justify="left")


def send_email(report_df: pd.DataFrame, demo: bool = False):
    today = datetime.now().strftime("%d %b %Y")
    subject = f"Mobile Accessories Price Report — {today}"
    html_table = dataframe_to_html_table(report_df)

    html_body = f"""
    <html><body>
    <h2>Daily Price Report — {today}</h2>
    {html_table}
    </body></html>
    """

    if demo:
        log.info("DEMO MODE — email not sent. Preview below:\n%s", report_df.to_string(index=False))
        return

    if not (GMAIL_ADDRESS and GMAIL_APP_PASSWORD and RECIPIENT_EMAIL):
        raise RuntimeError(
            "Missing GMAIL_ADDRESS / GMAIL_APP_PASSWORD / RECIPIENT_EMAIL. "
            "Set them as environment variables before running."
        )

    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"] = GMAIL_ADDRESS
    msg["To"] = RECIPIENT_EMAIL
    msg.attach(MIMEText(html_body, "html"))

    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
        server.login(GMAIL_ADDRESS, GMAIL_APP_PASSWORD)
        server.sendmail(GMAIL_ADDRESS, RECIPIENT_EMAIL, msg.as_string())

    log.info("Report emailed to %s", RECIPIENT_EMAIL)


# ---------------------------------------------------------------------------
# MAIN
# ---------------------------------------------------------------------------

def make_demo_dataframe() -> pd.DataFrame:
    return pd.DataFrame({
        "Serial No": [1, 2, 3],
        "Product Name": ["Wireless Headphone X200", "Fast Charger 20W", "USB-C Cable 1m"],
        "Shop Price": [2500, 600, 150],
    })


def main():
    parser = argparse.ArgumentParser(description="Daily mobile accessories price report")
    parser.add_argument("--demo", action="store_true", help="Run with sample data, no API/email calls")
    args = parser.parse_args()

    log.info("Starting daily price report run (demo=%s)", args.demo)

    if args.demo:
        products = make_demo_dataframe()
    else:
        if not os.path.exists(EXCEL_PATH):
            log.error("Excel file not found at %s", EXCEL_PATH)
            sys.exit(1)
        products = load_products(EXCEL_PATH)

    report = build_report(products, demo=args.demo)
    send_email(report, demo=args.demo)

    log.info("Run complete.")


if __name__ == "__main__":
    main()