# 携程在招岗位底稿

内部月度观察。每月 21 日抓官方招聘站上**当天仍开放**的岗位。不是当月新发岗位，也不是入职人数。

## 路由

- 「更新携程在招岗位底稿 / 抓这期招聘 / 每月 21 日的岗位底稿」→ `ir open-jobs snapshot`
- 「看上一期岗位底稿 / 重出底稿」→ `ir open-jobs report`
- 「确认更新飞书底稿」→ `ir open-jobs publish --confirm "确认更新飞书底稿"`

Agent 代跑命令，用人话汇报。不要把命令交给实习生。

## 口径

- 国内：`careers.ctrip.com` 社招和校招，工作地点按中国内地。
- 海外：`careers.trip.com` 海外岗位。香港、台湾计入海外。
- 环比用职位编号 `fromId` 对比相邻两期：新出现、已关闭、仍开放。
- 同比要有间隔 12 个月的两期。已经下线的历史岗位补不回来。
- 来源页面：https://careers.ctrip.com 与 https://careers.trip.com 。

## 产出

- 清单：`data/recruiting/open_jobs_YYYY-MM-DD.csv`
- 汇总：`data/recruiting/summary_YYYY-MM-DD.json`
- 给人看的底稿：`outputs/open-jobs/YYYY-MM-DD/dashboard.md`
- 飞书文档（只在确认后更新，不新建）：https://trip.larkenterprise.com/docx/E9ykdNE8FoqP2Qxol9Qc9MfAnnf

## 门禁

写飞书之前必须听到「确认更新飞书底稿」。没有这句话就停在本地底稿。

飞书身份是本机当前 `lark-cli whoami` 的同事。失败就让这位同事用自己的飞书授权。不要把 `open_id`、应用 ID 或上一位同事的登录写进仓库，也不要改用别人的应用。
