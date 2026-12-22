"""把岗位快照写成给实习生看的底稿，并和上一期按职位编号对比。"""

from __future__ import annotations

import csv
import json
from collections import Counter
from pathlib import Path

FAMILY_ZH = {
    "Business development": "商务拓展",
    "Software development": "软件研发",
    "Product management": "产品",
    "AI & BI": "AI 与商业智能",
    "Marketing": "市场营销",
    "Service operations": "服务运营",
    "Customer support": "客户支持",
    "Projects/processes/data": "项目、流程与数据",
    "Operational support": "运营支持",
    "Corporate affairs": "企业事务",
    "Other": "其他",
}
COUNTRY_ZH = {
    "Japan": "日本",
    "United Kingdom": "英国",
    "Singapore": "新加坡",
    "Thailand": "泰国",
    "South Korea": "韩国",
    "Philippines": "菲律宾",
    "United States": "美国",
    "Hong Kong, China": "中国香港",
    "Malaysia": "马来西亚",
    "Taiwan, China": "中国台湾",
}
DOC_URL = "https://trip.larkenterprise.com/docx/E9ykdNE8FoqP2Qxol9Qc9MfAnnf"


def data_dir(root: Path) -> Path:
    return root / "data" / "recruiting"


def dates(root: Path) -> list[str]:
    found = []
    folder = data_dir(root)
    if not folder.is_dir():
        return found
    for path in folder.glob("open_jobs_*.csv"):
        found.append(path.stem.removeprefix("open_jobs_"))
    return sorted(found)


def load_rows(root: Path, date: str) -> list[dict]:
    with (data_dir(root) / f"open_jobs_{date}.csv").open(encoding="utf-8", newline="") as handle:
        return list(csv.DictReader(handle))


def compare(current: list[dict], previous: list[dict] | None) -> dict | None:
    if previous is None:
        return None
    now_ids = {row["fromId"] for row in current if row["fromId"]}
    old_ids = {row["fromId"] for row in previous if row["fromId"]}
    return {
        "stillOpen": len(now_ids & old_ids),
        "newlyOpen": len(now_ids - old_ids),
        "closed": len(old_ids - now_ids),
        "stockChange": len(now_ids) - len(old_ids),
    }


def _families(rows: list[dict], region: str, remainder: str) -> list[tuple[str, int]]:
    counts = Counter(row["jobFamily"] for row in rows if row["region"] == region)
    shown = []
    rest = 0
    for name, count in counts.most_common():
        if count >= 15:
            shown.append((FAMILY_ZH.get(name, name), count))
        else:
            rest += count
    if rest:
        shown.append((remainder, rest))
    return shown


def _countries(rows: list[dict]) -> list[tuple[str, int]]:
    counts = Counter(row["country"] for row in rows if row["region"] == "海外")
    shown = []
    other = 0
    unlabeled = counts.get("未标注地点", 0)
    for name, count in counts.most_common():
        if name == "未标注地点":
            continue
        if count >= 8:
            shown.append((COUNTRY_ZH.get(name, name), count))
        else:
            other += count
    if other:
        shown.append(("其他已标注国家或地区", other))
    if unlabeled:
        shown.append(("未标注地点", unlabeled))
    return shown


def build_markdown(root: Path, date: str) -> str:
    rows = load_rows(root, date)
    known = [item for item in dates(root) if item <= date]
    previous = known[-2] if len(known) >= 2 and known[-1] == date else None
    mom = compare(rows, load_rows(root, previous) if previous else None)
    summary_path = data_dir(root) / f"summary_{date}.json"
    summary = json.loads(summary_path.read_text(encoding="utf-8")) if summary_path.is_file() else {}
    total = len(rows)
    domestic = sum(1 for row in rows if row["region"] == "国内")
    overseas = total - domestic
    tracks = Counter(row["track"] for row in rows)
    lines = [
        f"# 携程在招岗位底稿 {date}",
        "",
        "统计的是当天官方招聘站上仍开放的岗位，不是当月新发岗位，也不是入职人数。",
        "",
        f"- 合计：{total}",
        f"- 国内，中国内地：{domestic}",
        f"- 海外，含港澳台：{overseas}",
        "",
    ]
    if summary.get("officialJobTotal") is not None:
        lines.append(
            f"官方统计口径为 {summary['officialJobTotal']} 个岗位、"
            f"{summary.get('officialCityTotal')} 个城市、"
            f"{summary.get('officialCountryTotal')} 个国家。"
        )
        lines.append("")
    if mom is None:
        lines.append("这是已有底稿里的第一期。下一期同一天再抓，才能算新出现、已关闭和仍开放。")
    else:
        lines.append(
            f"上一期 {previous}：仍开放 {mom['stillOpen']}，新出现 {mom['newlyOpen']}，"
            f"已关闭 {mom['closed']}，存量变化 {mom['stockChange']}。"
        )
    lines.extend(["", "## 招聘类型", "", "| 类型 | 在招岗位 |", "| --- | ---: |"])
    labels = {
        "国内社招": "国内社招",
        "国内校招": "国内校招",
        "国内实习": "国内实习",
        "海外": "海外正式岗位",
        "海外校招": "海外校招",
        "海外实习": "海外实习",
    }
    for key, label in labels.items():
        lines.append(f"| {label} | {tracks.get(key, 0)} |")
    lines.extend(["", "## 国内岗位类别", "", "| 岗位类别 | 在招岗位 |", "| --- | ---: |"])
    for name, count in _families(rows, "国内", "其他岗位"):
        lines.append(f"| {name} | {count} |")
    lines.extend(["", "## 海外岗位类别", "", "| 岗位类别 | 在招岗位 |", "| --- | ---: |"])
    for name, count in _families(rows, "海外", "其余岗位"):
        lines.append(f"| {name} | {count} |")
    lines.extend(["", "## 海外国家或地区", "", "| 国家或地区 | 在招岗位 |", "| --- | ---: |"])
    for name, count in _countries(rows):
        lines.append(f"| {name} | {count} |")
    lines.extend(
        [
            "",
            "国内按中国内地工作地点统计。香港和台湾计入海外。",
            "",
            f"飞书云文档：{DOC_URL}",
            "",
            "岗位清单在 `data/recruiting/`。飞书文档只有在同事明确说「确认更新飞书底稿」之后才写。",
            "",
        ]
    )
    return "\n".join(lines)
