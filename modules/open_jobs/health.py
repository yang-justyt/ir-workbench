"""open-jobs 健康检查。"""

from __future__ import annotations

import shutil

from workbench.paths import Paths


def checks(base: Paths) -> list[dict]:
    folder = base.root / "data" / "recruiting"
    snapshots = sorted(folder.glob("open_jobs_*.csv")) if folder.is_dir() else []
    latest = snapshots[-1].stem.removeprefix("open_jobs_") if snapshots else "还没有"
    return [
        {
            "name": "底稿",
            "level": "ok" if snapshots else "warn",
            "detail": f"已有 {len(snapshots)} 期，最近一期 {latest}",
        },
        {
            "name": "飞书命令行",
            "level": "ok" if shutil.which("lark-cli") else "warn",
            "detail": "本机已安装" if shutil.which("lark-cli") else "写飞书前需要本机安装并登录 lark-cli",
        },
    ]
