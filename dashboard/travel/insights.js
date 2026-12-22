// ============================================================
// 旅游看板洞察投影 — 请勿手改
// 权威：data/canonical/travel-insights.json
// 重新生成：ir industry generate-dashboard
// ============================================================

const INSIGHTS = {
  "meta": {
    "basedOnTravelJsonUpdatedAt": "2026-12-12",
    "confirmedAt": {
      "weekly": "2026-12-22",
      "monthly": "2026-12-22",
      "quarterly": "2026-12-22"
    },
    "stale": {
      "weekly": false,
      "monthly": false,
      "quarterly": false
    }
  },
  "weekly": {
    "zh": [
      {
        "tag": "highlight",
        "title": "酒店 RevPAR 仍为正，增速放缓",
        "body": "11/29–12/5 酒店 RevPAR 同比 <span class=\"num-highlight\">+2.2%</span>，ADR <span class=\"num-highlight\">+3.0%</span>，入住率 <span class=\"num-highlight\">-0.8%</span>；前一周 11/22–11/28 为 +4.9%、+2.9% 和 +1.9%。房价仍为正，入住率已经转负，RevPAR 增速较前一周放缓 2.7 个百分点。12/6–12/12 的酒店周度还没进来，下一周看正增长能否留下。",
        "refs": [
          "weekly.hotelRevPAR@11/29-12/5",
          "weekly.hotelADR@11/29-12/5",
          "weekly.hotelOccupancy@11/29-12/5",
          "weekly.hotelRevPAR@11/22-11/28",
          "weekly.hotelADR@11/22-11/28",
          "weekly.hotelOccupancy@11/22-11/28"
        ]
      },
      {
        "tag": "risk",
        "title": "国内航空三周量跌，票价仍高",
        "body": "12/6–12/12 国内航空客运量同比 <span class=\"num-highlight\">-6.0%</span>，客运航班量 <span class=\"num-highlight\">-7.0%</span>，机票票价 <span class=\"num-highlight\">+13.0%</span>。11/29–12/5 为 -7.0%、-8.0% 和 +13.0%，11/22–11/28 为 -5.0%、-6.0% 和 +15.0%。近三周客运量都在 -5% 到 -7%，票价保持两位数上涨。下一周看客运量跌幅能否收窄。",
        "refs": [
          "weekly.aviationPax@12/6-12/12",
          "weekly.aviationFlight@12/6-12/12",
          "weekly.aviationTicket@12/6-12/12",
          "weekly.aviationPax@11/29-12/5",
          "weekly.aviationFlight@11/29-12/5",
          "weekly.aviationTicket@11/29-12/5",
          "weekly.aviationPax@11/22-11/28",
          "weekly.aviationTicket@11/22-11/28"
        ]
      },
      {
        "tag": "outlook",
        "title": "酒店补数后能否跟上航空的量跌",
        "body": "酒店最新读数停在 11/29–12/5，RevPAR 仍为正、入住率已转负；航空已经看到 12/6–12/12，客运量连续三周为负。随后要看酒店补上这一周后 RevPAR 是否守住，以及航空客运量能否从 -6.0% 附近收回。",
        "refs": [
          "weekly.hotelRevPAR@11/29-12/5",
          "weekly.hotelOccupancy@11/29-12/5",
          "weekly.aviationPax@12/6-12/12",
          "weekly.aviationPax@11/29-12/5",
          "weekly.aviationPax@11/22-11/28"
        ]
      }
    ],
    "en": [
      {
        "tag": "highlight",
        "title": "Hotel RevPAR stays positive as the pace slows",
        "body": "Hotel RevPAR was <span class=\"num-highlight\">+2.2%</span> YoY in the week of Nov 29–Dec 5, with ADR <span class=\"num-highlight\">+3.0%</span> and occupancy <span class=\"num-highlight\">-0.8%</span>; the prior week, Nov 22–28, read +4.9%, +2.9% and +1.9%. Rate is still positive, occupancy has turned negative, and RevPAR growth slowed 2.7 percentage points from the week before. The Dec 6–12 hotel week is not in yet; the next week shows whether the gain holds.",
        "refs": [
          "weekly.hotelRevPAR@11/29-12/5",
          "weekly.hotelADR@11/29-12/5",
          "weekly.hotelOccupancy@11/29-12/5",
          "weekly.hotelRevPAR@11/22-11/28",
          "weekly.hotelADR@11/22-11/28",
          "weekly.hotelOccupancy@11/22-11/28"
        ]
      },
      {
        "tag": "risk",
        "title": "Domestic aviation: three weeks of lower volume, firm fares",
        "body": "In the week of Dec 6–12, domestic air passengers were <span class=\"num-highlight\">-6.0%</span> YoY, flights <span class=\"num-highlight\">-7.0%</span> and fares <span class=\"num-highlight\">+13.0%</span>. Nov 29–Dec 5 was -7.0%, -8.0% and +13.0%; Nov 22–28 was -5.0%, -6.0% and +15.0%. Passenger volume has sat between -5% and -7% for three weeks while fares stayed up by double digits. The next week shows whether the volume decline narrows.",
        "refs": [
          "weekly.aviationPax@12/6-12/12",
          "weekly.aviationFlight@12/6-12/12",
          "weekly.aviationTicket@12/6-12/12",
          "weekly.aviationPax@11/29-12/5",
          "weekly.aviationFlight@11/29-12/5",
          "weekly.aviationTicket@11/29-12/5",
          "weekly.aviationPax@11/22-11/28",
          "weekly.aviationTicket@11/22-11/28"
        ]
      },
      {
        "tag": "outlook",
        "title": "Whether hotels catch up once the missing week arrives",
        "body": "The latest hotel reading stops at Nov 29–Dec 5, with RevPAR still positive and occupancy already negative; aviation already includes Dec 6–12, and passenger volume has been negative for three weeks. The next check is whether hotel RevPAR holds after Dec 6–12 is filled in, and whether air passengers can come back from around -6.0%.",
        "refs": [
          "weekly.hotelRevPAR@11/29-12/5",
          "weekly.hotelOccupancy@11/29-12/5",
          "weekly.aviationPax@12/6-12/12",
          "weekly.aviationPax@11/29-12/5",
          "weekly.aviationPax@11/22-11/28"
        ]
      }
    ]
  },
  "monthly": {
    "zh": [
      {
        "tag": "highlight",
        "title": "11 月酒店 RevPAR 加快至 +4.7%",
        "body": "11 月酒店 RevPAR 同比 <span class=\"num-highlight\">+4.7%</span>，入住率 <span class=\"num-highlight\">+1.5%</span>、ADR <span class=\"num-highlight\">+3.2%</span>；10 月为 +1.2%、+0.7% 和 +0.7%。量价一起加快，房价贡献更大。12 月月度还没进来，要看这个加快能否留在完整月里。",
        "refs": [
          "monthly.hotelRevPAR@11月",
          "monthly.hotelOccupancy@11月",
          "monthly.hotelADR@11月",
          "monthly.hotelRevPAR@10月",
          "monthly.hotelOccupancy@10月",
          "monthly.hotelADR@10月"
        ]
      },
      {
        "tag": "highlight",
        "title": "10 月国际运力缺口收窄至 -7.4%",
        "body": "10 月国际航班运力对比 2019 年 <span class=\"num-highlight\">-7.4%</span>，较 9 月的 -12.0% 收窄 4.6 个百分点；国际客运量民航局口径 <span class=\"num-highlight\">+3.1%</span>、三大航 <span class=\"num-highlight\">+4.4%</span>，9 月为 +5.0% 和 +7.3%。缺口收窄，客流增速放慢。11 月出境月度还没公布。",
        "refs": [
          "monthly.intlCapacity@10月",
          "monthly.intlCapacity@9月",
          "monthly.intlAviationCAAC@10月",
          "monthly.intlAviationBig3@10月",
          "monthly.intlAviationCAAC@9月",
          "monthly.intlAviationBig3@9月"
        ]
      },
      {
        "tag": "risk",
        "title": "10 月国内航空转负",
        "body": "10 月国内航空客运量民航局口径 <span class=\"num-highlight\">-3.7%</span>、三大航 <span class=\"num-highlight\">-2.9%</span>，9 月为 +2.3% 和 +3.7%。暑期转正之后，这是第一个完整的负增长月。11 月航空月度还没公布，转负是单月还是连续，要等下一期完整月。",
        "refs": [
          "monthly.domAviationCAAC@10月",
          "monthly.domAviationBig3@10月",
          "monthly.domAviationCAAC@9月",
          "monthly.domAviationBig3@9月"
        ]
      },
      {
        "tag": "outlook",
        "title": "11 月航空月度是否跟上酒店",
        "body": "11 月酒店 RevPAR 已到 +4.7%，同月航空和铁路月度仍空着；10 月国内航空已经转负。下一期完整月度要看航空是跟着酒店修复，还是把 10 月的转负延续下去。",
        "refs": [
          "monthly.hotelRevPAR@11月",
          "monthly.domAviationCAAC@10月",
          "monthly.domAviationBig3@10月"
        ]
      }
    ],
    "en": [
      {
        "tag": "highlight",
        "title": "November hotel RevPAR accelerates to +4.7%",
        "body": "November hotel RevPAR was <span class=\"num-highlight\">+4.7%</span> YoY, with occupancy <span class=\"num-highlight\">+1.5%</span> and ADR <span class=\"num-highlight\">+3.2%</span>; October was +1.2%, +0.7% and +0.7%. Volume and rate both sped up, and rate did more of the work. December is not in yet; the question is whether the faster pace survives a full month.",
        "refs": [
          "monthly.hotelRevPAR@11月",
          "monthly.hotelOccupancy@11月",
          "monthly.hotelADR@11月",
          "monthly.hotelRevPAR@10月",
          "monthly.hotelOccupancy@10月",
          "monthly.hotelADR@10月"
        ]
      },
      {
        "tag": "highlight",
        "title": "October international capacity gap narrows to -7.4%",
        "body": "October international capacity was <span class=\"num-highlight\">-7.4%</span> versus 2019, 4.6 percentage points narrower than September's -12.0%. International passengers were <span class=\"num-highlight\">+3.1%</span> on the CAAC measure and <span class=\"num-highlight\">+4.4%</span> for the Big 3, versus +5.0% and +7.3% in September. The gap narrowed while passenger growth slowed. November outbound figures are not out.",
        "refs": [
          "monthly.intlCapacity@10月",
          "monthly.intlCapacity@9月",
          "monthly.intlAviationCAAC@10月",
          "monthly.intlAviationBig3@10月",
          "monthly.intlAviationCAAC@9月",
          "monthly.intlAviationBig3@9月"
        ]
      },
      {
        "tag": "risk",
        "title": "Domestic aviation turns negative in October",
        "body": "October domestic passengers were <span class=\"num-highlight\">-3.7%</span> YoY on the CAAC measure and <span class=\"num-highlight\">-2.9%</span> for the Big 3, after +2.3% and +3.7% in September. It is the first full negative month after the summer rebound. November aviation is not published, so whether the decline is one month or a run has to wait for the next complete month.",
        "refs": [
          "monthly.domAviationCAAC@10月",
          "monthly.domAviationBig3@10月",
          "monthly.domAviationCAAC@9月",
          "monthly.domAviationBig3@9月"
        ]
      },
      {
        "tag": "outlook",
        "title": "Whether November aviation follows hotels",
        "body": "November hotel RevPAR is already +4.7%, while aviation and railway for that month are still empty. Domestic aviation had already turned negative in October. The next complete month shows whether aviation follows the hotel recovery or extends October's decline.",
        "refs": [
          "monthly.hotelRevPAR@11月",
          "monthly.domAviationCAAC@10月",
          "monthly.domAviationBig3@10月"
        ]
      }
    ]
  },
  "quarterly": {
    "zh": [
      {
        "tag": "highlight",
        "title": "Q3 国内航空由负转正",
        "body": "Q3 国内航空客运量同比民航局口径 <span class=\"num-highlight\">+3.8%</span>、三大航 <span class=\"num-highlight\">+4.7%</span>，Q2 为 -5.2% 和 -6.0%，摆动 9.0 和 10.7 个百分点。二季度转负之后，这一季回到正增长。Q4 还没入库，回正能否跨季要等下一季。",
        "refs": [
          "quarterly.q3.domAviationCAAC",
          "quarterly.q3.domAviationBig3",
          "quarterly.q2.domAviationCAAC",
          "quarterly.q2.domAviationBig3"
        ]
      },
      {
        "tag": "risk",
        "title": "Q3 酒店 RevPAR 转负至 -1.6%",
        "body": "Q3 酒店 RevPAR 同比 <span class=\"num-highlight\">-1.6%</span>，入住率 <span class=\"num-highlight\">-1.5%</span>、ADR <span class=\"num-highlight\">-0.2%</span>；Q2 为 +2.0%、-0.8% 和 +2.9%。房价由正转负，RevPAR 较 Q2 回落 3.6 个百分点。Q4 若房价继续松动，降幅会加深。",
        "refs": [
          "quarterly.q3.hotelRevPAR",
          "quarterly.q3.hotelOccupancy",
          "quarterly.q3.hotelADR",
          "quarterly.q2.hotelRevPAR",
          "quarterly.q2.hotelOccupancy",
          "quarterly.q2.hotelADR"
        ]
      },
      {
        "tag": "outlook",
        "title": "Q4 能否接住航空转正",
        "body": "Q3 国内航空转正、酒店 RevPAR 转负，方向相反。Q4 季度数还没有。下一季要看航空正增长能否留下，以及酒店房价转负会不会延续。",
        "refs": [
          "quarterly.q3.domAviationCAAC",
          "quarterly.q3.hotelRevPAR",
          "quarterly.q3.hotelADR"
        ]
      }
    ],
    "en": [
      {
        "tag": "highlight",
        "title": "Q3 domestic aviation turns positive",
        "body": "Q3 domestic passengers were <span class=\"num-highlight\">+3.8%</span> YoY on the CAAC measure and <span class=\"num-highlight\">+4.7%</span> for the Big 3, versus -5.2% and -6.0% in Q2, swings of 9.0 and 10.7 percentage points. After the second-quarter decline, the quarter is positive again. Q4 is not in; whether the rebound lasts has to wait for the next quarter.",
        "refs": [
          "quarterly.q3.domAviationCAAC",
          "quarterly.q3.domAviationBig3",
          "quarterly.q2.domAviationCAAC",
          "quarterly.q2.domAviationBig3"
        ]
      },
      {
        "tag": "risk",
        "title": "Q3 hotel RevPAR turns negative at -1.6%",
        "body": "Q3 hotel RevPAR was <span class=\"num-highlight\">-1.6%</span> YoY, with occupancy <span class=\"num-highlight\">-1.5%</span> and ADR <span class=\"num-highlight\">-0.2%</span>; Q2 was +2.0%, -0.8% and +2.9%. Rate flipped from positive to negative, and RevPAR fell 3.6 percentage points from Q2. If rate keeps easing in Q4, the decline deepens.",
        "refs": [
          "quarterly.q3.hotelRevPAR",
          "quarterly.q3.hotelOccupancy",
          "quarterly.q3.hotelADR",
          "quarterly.q2.hotelRevPAR",
          "quarterly.q2.hotelOccupancy",
          "quarterly.q2.hotelADR"
        ]
      },
      {
        "tag": "outlook",
        "title": "Whether Q4 keeps the aviation rebound",
        "body": "In Q3 domestic aviation turned positive while hotel RevPAR turned negative. Q4 is not in yet. The next quarter shows whether the aviation gain holds and whether the hotel rate decline continues.",
        "refs": [
          "quarterly.q3.domAviationCAAC",
          "quarterly.q3.hotelRevPAR",
          "quarterly.q3.hotelADR"
        ]
      }
    ]
  }
};
