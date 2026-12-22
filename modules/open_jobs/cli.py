"""携程在招岗位月度底稿。入口是 ``ir open-jobs ...``。"""

from __future__ import annotations

from workbench.fileio import write_text
from workbench.manifest import Manifest
from workbench.result import Result

from .fetch import capture
from .report import DOC_URL, build_markdown, compare, data_dir, dates, load_rows

DOMAIN = "open-jobs"
CONFIRM = "确认更新飞书底稿"


def cmd_snapshot(args, base) -> Result:
    summary = capture(data_dir(base.root))
    date = summary["snapshotDate"]
    return _report(base, date, fetched=True)


def cmd_report(args, base) -> Result:
    known = dates(base.root)
    date = args.date or (known[-1] if known else None)
    if date is None or date not in known:
        return Result(
            status="blocked",
            summary="还没有可用来出底稿的快照。",
            domain=DOMAIN,
            missing=["data/recruiting/open_jobs_YYYY-MM-DD.csv"],
            next_steps=["先抓取当天仍开放的岗位。"],
        )
    return _report(base, date, fetched=False)


def _report(base, date: str, fetched: bool) -> Result:
    known = [item for item in dates(base.root) if item <= date]
    previous = known[-2] if len(known) >= 2 and known[-1] == date else None
    rows = load_rows(base.root, date)
    mom = compare(rows, load_rows(base.root, previous) if previous else None)
    markdown = build_markdown(base.root, date)
    output = base.outputs(DOMAIN, date) / "dashboard.md"
    write_text(output, markdown)
    manifest = Manifest(base, DOMAIN, date)
    manifest.set_step("snapshot", "done")
    manifest.record_output("dashboard", output)
    manifest.note("仍开放岗位，不是新发岗位，也不是入职人数。")
    domestic = sum(1 for row in rows if row["region"] == "国内")
    checks = [
        {"name": "合计", "level": "ok", "detail": str(len(rows))},
        {"name": "国内", "level": "ok", "detail": str(domestic)},
        {"name": "海外", "level": "ok", "detail": str(len(rows) - domestic)},
    ]
    if mom is None:
        checks.append({"name": "环比", "level": "warn", "detail": "第一期，还不能和上一期对比"})
    else:
        checks.append(
            {
                "name": "环比",
                "level": "ok",
                "detail": (
                    f"相对 {previous}：仍开放 {mom['stillOpen']}，"
                    f"新出现 {mom['newlyOpen']}，已关闭 {mom['closed']}"
                ),
            }
        )
    return Result(
        status="success",
        summary=f"{'已抓取并写出' if fetched else '已根据现有快照写出'} {date} 的在招岗位底稿。飞书文档尚未更新。",
        domain=DOMAIN,
        period=date,
        checks=checks,
        warnings=["这是当天仍开放的岗位，不是当月新发，也不是入职人数。"],
        next_steps=[
            f"请同事看 outputs/open-jobs/{date}/dashboard.md。",
            f"要写入飞书文档 {DOC_URL}，需要明确说「{CONFIRM}」。",
        ],
        data={"date": date, "dashboard": str(output), "feishu": DOC_URL},
    )


def cmd_publish(args, base) -> Result:
    if getattr(args, "confirm", "") != CONFIRM:
        return Result(
            status="blocked",
            summary="还不能写飞书。需要同事明确说「确认更新飞书底稿」。",
            domain=DOMAIN,
            next_steps=[f"确认后才会更新 {DOC_URL}。身份用本机当前登录的飞书，不使用仓库里的个人账号。"],
        )
    known = dates(base.root)
    date = args.date or (known[-1] if known else None)
    if date is None:
        return Result(status="blocked", summary="没有可发布的快照。", domain=DOMAIN, missing=["快照"])
    dashboard = base.outputs(DOMAIN, date) / "dashboard.md"
    if not dashboard.is_file():
        _report(base, date, fetched=False)
    return Result(
        status="partial",
        summary="已收到确认。请用本机当前 lark-cli 登录身份，把本期 dashboard.md 写入既有飞书文档，不要新建文档，也不要改用别人的账号。",
        domain=DOMAIN,
        period=date,
        next_steps=[
            "先运行 lark-cli whoami。失败就让当前同事用自己的飞书授权。",
            f"把 outputs/open-jobs/{date}/dashboard.md 写入 {DOC_URL}。",
            "写完后回读文档，向同事汇报合计、国内、海外，以及新出现、已关闭、仍开放。",
        ],
        data={"date": date, "feishu": DOC_URL},
    )


def register(subparsers, common) -> None:
    parser = subparsers.add_parser("open-jobs", help="携程在招岗位月度底稿")
    sub = parser.add_subparsers(dest="open_jobs_command", required=True)

    p_snap = sub.add_parser("snapshot", help="抓取当天仍开放的岗位并出底稿", parents=[common])
    p_snap.set_defaults(func=cmd_snapshot)

    p_report = sub.add_parser("report", help="用已有快照重出底稿，不再抓取", parents=[common])
    p_report.add_argument("--date", help="YYYY-MM-DD；默认最近一期")
    p_report.set_defaults(func=cmd_report)

    p_pub = sub.add_parser("publish", help="在同事确认后准备写入飞书", parents=[common])
    p_pub.add_argument("--date", help="YYYY-MM-DD；默认最近一期")
    p_pub.add_argument("--confirm", default="", help="必须等于「确认更新飞书底稿」")
    p_pub.set_defaults(func=cmd_publish)
