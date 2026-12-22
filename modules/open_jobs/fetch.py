#!/usr/bin/env python3
"""Snapshot Trip.com Group open jobs from the official careers feeds.

Domestic feed: careers.ctrip.com (social + campus).
Overseas feed: careers.trip.com getOverseaJobAd.

This records jobs that are open on the snapshot date. It is not a history of
closed jobs, and it is not a count of people hired.
"""

from __future__ import annotations

import csv
import json
import urllib.request
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

OUT = Path(__file__).resolve().parents[2] / "data" / "recruiting"

CITY_COUNTRY = {
    "Hong Kong, China": "Hong Kong, China",
    "Hong Kong": "Hong Kong, China",
    "Taipei": "Taiwan, China",
    "Paris": "France",
    "Vancouver": "Canada",
    "Tangerang": "Indonesia",
    "Istanbul": "Türkiye",
    "Orlando": "United States",
    "Cape Town": "South Africa",
    "Cancun": "Mexico",
    "Amman": "Jordan",
    "Miami": "United States",
    "Mexico City": "Mexico",
}

TITLE_COUNTRY = (
    ("Hong Kong", "Hong Kong, China"),
    ("South Korea", "South Korea"),
    ("Philippines", "Philippines"),
    ("Indonesia", "Indonesia"),
    ("Singapore", "Singapore"),
    ("Thailand", "Thailand"),
    ("Vietnam", "Vietnam"),
    ("Japan", "Japan"),
    ("Malay", "Malaysia"),
)


def post(url: str, payload: dict) -> dict:
    body = json.dumps(payload).encode()
    req = urllib.request.Request(
        url,
        data=body,
        headers={"Content-Type": "application/json", "User-Agent": "Mozilla/5.0"},
    )
    with urllib.request.urlopen(req, timeout=40) as resp:
        data = json.loads(resp.read())
    if data.get("retCode") != "201":
        raise RuntimeError(f"{url} failed: {data.get('retCode')} {data.get('retMessage')}")
    return data


def fetch_pages(url: str, condition: dict) -> list[dict]:
    rows: list[dict] = []
    page = 1
    while True:
        data = post(url, {"condition": condition, "pager": {"index": page, "size": 100}})
        value = data["retValue"]
        batch = value.get("recruitJobAdList") or []
        rows.extend(batch)
        if not batch or len(rows) >= int(value["total"]):
            if len(rows) != int(value["total"]):
                raise RuntimeError(f"{url} expected {value['total']} rows, got {len(rows)}")
            return rows
        page += 1
        if page > 30:
            raise RuntimeError(f"{url} pagination did not finish")


def overseas_city_country() -> dict[str, str]:
    countries = post(
        "https://careers.trip.com/api/oversea/getLocation",
        {"countryCode": "", "type": "OverseasCareersCountry"},
    )["retValue"]
    mapping: dict[str, str] = {}
    for country in countries:
        places = post(
            "https://careers.trip.com/api/oversea/getLocation",
            {"countryCode": country["code"], "type": "OverseasCareersWorkPlace"},
        ).get("retValue") or []
        for place in places:
            mapping[place["code"]] = country["name"]
            mapping[place["name"]] = country["name"]
    mapping.update(CITY_COUNTRY)
    return mapping


def infer_country(row: dict, city_country: dict[str, str]) -> str:
    city = row.get("cityName") or ""
    code = row.get("city") or ""
    if code in city_country:
        return city_country[code]
    if city in city_country:
        return city_country[city]
    title = row.get("jobTitle") or ""
    for needle, country in TITLE_COUNTRY:
        if needle.lower() in title.lower():
            return country
    return "未标注地点"


def slim(row: dict, *, region: str, track: str, country: str) -> dict:
    published = (row.get("publishDate") or "")[:10]
    title = row.get("jobTitle") or ""
    kind = (row.get("kindName") or row.get("kind") or "").strip()
    if track == "国内社招" and (row.get("kind") == "3" or "实习" in title):
        track = "国内实习"
    if track == "海外" and "campus" in title.lower():
        track = "海外校招"
    elif track == "海外" and kind.lower().startswith("intern"):
        track = "海外实习"
    return {
        "fromId": row.get("fromId") or "",
        "jobTitle": title,
        "publishDate": published,
        "publishMonth": published[:7],
        "region": region,
        "track": track,
        "country": country,
        "city": row.get("cityName") or "",
        "jobFamily": row.get("jobFamilyGroupName") or "未分类",
        "businessUnit": row.get("buName") or "",
        "kind": kind,
    }


def count_by(rows: list[dict], key: str) -> list[tuple[str, int]]:
    return Counter(row[key] for row in rows).most_common()


def capture(out_dir: Path | None = None) -> dict:
    destination = out_dir or OUT
    return _capture(destination)


def main() -> None:
    print(json.dumps(_capture(OUT), ensure_ascii=False, indent=2))


def _capture(destination: Path) -> dict:
    domestic_condition = {
        "fromId": [],
        "keyword": "",
        "kind": [],
        "country": [],
        "city": [],
        "bucode": [],
        "jobFamilyCode": [],
        "jobFamilyGroupCode": [],
    }
    social = fetch_pages(
        "https://careers.ctrip.com/api/hrrecruit/getJobAd",
        {**domestic_condition, "category": 1},
    )
    campus = fetch_pages(
        "https://careers.ctrip.com/api/hrrecruit/getJobAd",
        {**domestic_condition, "category": 2},
    )
    overseas = fetch_pages(
        "https://careers.trip.com/api/oversea/getOverseaJobAd",
        {
            "keyword": "",
            "jobId": [],
            "kind": [],
            "country": [],
            "city": [],
            "bucode": [],
            "jobFamilyGroupCode": [],
            "jobFamilyCode": [],
        },
    )
    stats = post("https://careers.ctrip.com/api/hrrecruit/getJobStatistics", {})["retValue"]
    city_country = overseas_city_country()

    rows = []
    for row in social:
        rows.append(slim(row, region="国内", track="国内社招", country="中国内地"))
    for row in campus:
        rows.append(slim(row, region="国内", track="国内校招", country="中国内地"))
    for row in overseas:
        rows.append(
            slim(row, region="海外", track="海外", country=infer_country(row, city_country))
        )

    now_utc = datetime.now(timezone.utc)
    now_shanghai = now_utc.astimezone(ZoneInfo("Asia/Shanghai"))
    snapshot_at = now_utc.strftime("%Y-%m-%dT%H:%M:%SZ")
    snapshot_date = now_shanghai.strftime("%Y-%m-%d")
    destination.mkdir(parents=True, exist_ok=True)
    csv_path = destination / f"open_jobs_{snapshot_date}.csv"
    with csv_path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)

    summary = {
        "snapshotAtUtc": snapshot_at,
        "snapshotAtShanghai": now_shanghai.strftime("%Y-%m-%d %H:%M"),
        "officialJobTotal": stats.get("jobTotal"),
        "officialCityTotal": stats.get("cityTotal"),
        "officialCountryTotal": stats.get("countryTotal"),
        "captured": len(rows),
        "byRegion": dict(Counter(row["region"] for row in rows)),
        "byTrack": dict(Counter(row["track"] for row in rows)),
        "byFamilyDomestic": count_by([row for row in rows if row["region"] == "国内"], "jobFamily"),
        "byFamilyOverseas": count_by([row for row in rows if row["region"] == "海外"], "jobFamily"),
        "byCountryOverseas": count_by([row for row in rows if row["region"] == "海外"], "country"),
        "byPublishMonth": {
            month: {
                "国内": sum(1 for row in rows if row["publishMonth"] == month and row["region"] == "国内"),
                "海外": sum(1 for row in rows if row["publishMonth"] == month and row["region"] == "海外"),
            }
            for month in sorted({row["publishMonth"] for row in rows if row["publishMonth"]})
        },
        "note": "Counts are jobs still open on the snapshot date, grouped by the month they were published. They are not monthly new postings and not hires.",
        "snapshotDate": snapshot_date,
        "csv": str(csv_path),
    }
    summary_path = destination / f"summary_{snapshot_date}.json"
    summary_path.write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    summary["summary"] = str(summary_path)
    return summary


if __name__ == "__main__":
    main()
