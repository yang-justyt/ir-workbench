// ============================================================
// 旅游看板洞察投影 — 请勿手改
// 权威：data/canonical/travel-insights.json
// 重新生成：ir industry generate-dashboard
// ============================================================

const INSIGHTS = {
  "meta": {
    "basedOnTravelJsonUpdatedAt": "2026-12-19",
    "confirmedAt": {
      "weekly": "2026-12-29",
      "monthly": "2026-12-29",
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
        "title": "酒店房价连续三周为正",
        "body": "12/13–12/19 酒店 ADR 同比 <span class=\"num-highlight\">+1.6%</span>，前两周 12/6–12/12 和 11/29–12/5 分别为 +4.3% 和 +3.0%。三周房价都还是正的，但最新一周涨幅从前一周的 +4.3% 收窄到 +1.6%。下一周看房价能否继续留在正增长。",
        "refs": [
          "weekly.hotelADR@12/13-12/19",
          "weekly.hotelADR@12/6-12/12",
          "weekly.hotelADR@11/29-12/5"
        ]
      },
      {
        "tag": "risk",
        "title": "酒店 RevPAR 转负至 -0.7%",
        "body": "12/13–12/19 酒店 RevPAR 同比 <span class=\"num-highlight\">-0.7%</span>，入住率 <span class=\"num-highlight\">-2.2%</span>，ADR <span class=\"num-highlight\">+1.6%</span>。前一周 12/6–12/12 为 +3.0%、-1.3% 和 +4.3%。入住率跌幅扩大、房价涨幅收窄，RevPAR 由正转负。下一周看入住率跌幅能否收住。",
        "refs": [
          "weekly.hotelRevPAR@12/13-12/19",
          "weekly.hotelOccupancy@12/13-12/19",
          "weekly.hotelADR@12/13-12/19",
          "weekly.hotelRevPAR@12/6-12/12",
          "weekly.hotelOccupancy@12/6-12/12",
          "weekly.hotelADR@12/6-12/12"
        ]
      },
      {
        "tag": "risk",
        "title": "国内航空客运量跌幅扩至 -8.0%",
        "body": "12/13–12/19 国内航空客运量同比 <span class=\"num-highlight\">-8.0%</span>，客运航班量 <span class=\"num-highlight\">-8.0%</span>，机票票价 <span class=\"num-highlight\">+12.0%</span>。前两周客运量为 -6.0% 和 -7.0%，票价为 +13.0% 和 +13.0%。12 月 15 日中东部暴雪冻雨落在这一周内，七家机场当天取消 592 架次。下一周看客运量跌幅能否从 -8.0% 收回。",
        "refs": [
          "weekly.aviationPax@12/13-12/19",
          "weekly.aviationFlight@12/13-12/19",
          "weekly.aviationTicket@12/13-12/19",
          "weekly.aviationPax@12/6-12/12",
          "weekly.aviationTicket@12/6-12/12",
          "weekly.aviationPax@11/29-12/5"
        ]
      },
      {
        "tag": "outlook",
        "title": "酒店和航空下一周能否收窄跌幅",
        "body": "最新一周酒店 RevPAR 为 -0.7%，前一周还是 +3.0%；航空客运量连续四周为负，最新一周到 -8.0%。下一周看酒店入住率和航空客运量的跌幅能否收窄。",
        "refs": [
          "weekly.hotelRevPAR@12/13-12/19",
          "weekly.hotelRevPAR@12/6-12/12",
          "weekly.aviationPax@12/13-12/19",
          "weekly.aviationPax@12/6-12/12"
        ]
      }
    ],
    "en": [
      {
        "tag": "highlight",
        "title": "Hotel rates stay positive for three weeks",
        "body": "Hotel ADR was <span class=\"num-highlight\">+1.6%</span> YoY in the week of Dec 13–19, after +4.3% in Dec 6–12 and +3.0% in Nov 29–Dec 5. Rates stayed positive for three weeks, but the latest gain narrowed from +4.3% to +1.6%. The next week shows whether rates stay positive.",
        "refs": [
          "weekly.hotelADR@12/13-12/19",
          "weekly.hotelADR@12/6-12/12",
          "weekly.hotelADR@11/29-12/5"
        ]
      },
      {
        "tag": "risk",
        "title": "Hotel RevPAR turns negative at -0.7%",
        "body": "Hotel RevPAR was <span class=\"num-highlight\">-0.7%</span> YoY in the week of Dec 13–19, with occupancy <span class=\"num-highlight\">-2.2%</span> and ADR <span class=\"num-highlight\">+1.6%</span>. The prior week, Dec 6–12, read +3.0%, -1.3% and +4.3%. Occupancy fell further and the rate gain narrowed, so RevPAR turned from positive to negative. The next week shows whether the occupancy decline steadies.",
        "refs": [
          "weekly.hotelRevPAR@12/13-12/19",
          "weekly.hotelOccupancy@12/13-12/19",
          "weekly.hotelADR@12/13-12/19",
          "weekly.hotelRevPAR@12/6-12/12",
          "weekly.hotelOccupancy@12/6-12/12",
          "weekly.hotelADR@12/6-12/12"
        ]
      },
      {
        "tag": "risk",
        "title": "Domestic air passenger decline widens to -8.0%",
        "body": "Domestic air passengers were <span class=\"num-highlight\">-8.0%</span> YoY in the week of Dec 13–19, flights <span class=\"num-highlight\">-8.0%</span> and fares <span class=\"num-highlight\">+12.0%</span>. Passenger volume in the prior two weeks was -6.0% and -7.0%, and fares were +13.0% and +13.0%. The Dec 15 blizzard and freezing rain in central and eastern China fell inside this week; seven airports cancelled 592 flights that day. The next week shows whether the passenger decline narrows from -8.0%.",
        "refs": [
          "weekly.aviationPax@12/13-12/19",
          "weekly.aviationFlight@12/13-12/19",
          "weekly.aviationTicket@12/13-12/19",
          "weekly.aviationPax@12/6-12/12",
          "weekly.aviationTicket@12/6-12/12",
          "weekly.aviationPax@11/29-12/5"
        ]
      },
      {
        "tag": "outlook",
        "title": "Whether hotels and aviation narrow next week",
        "body": "Hotel RevPAR in the latest week was -0.7%, after +3.0% the week before. Air passenger volume has been negative for four weeks, and the latest week reached -8.0%. The next week shows whether the hotel occupancy and passenger declines narrow.",
        "refs": [
          "weekly.hotelRevPAR@12/13-12/19",
          "weekly.hotelRevPAR@12/6-12/12",
          "weekly.aviationPax@12/13-12/19",
          "weekly.aviationPax@12/6-12/12"
        ]
      }
    ]
  },
  "monthly": {
    "zh": [
      {
        "tag": "highlight",
        "title": "11 月酒店 RevPAR 为 +3.7%",
        "body": "11 月酒店 RevPAR 同比 <span class=\"num-highlight\">+3.7%</span>，入住率 <span class=\"num-highlight\">+0.5%</span>，ADR <span class=\"num-highlight\">+3.1%</span>。10 月为 +1.2%、+0.7% 和 +0.7%。11 月仍快于 10 月，增长主要来自房价。12 月酒店月度还没出来。",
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
        "body": "11 月酒店 RevPAR 为 +3.7%，同月航空和铁路月度仍空着；10 月国内航空已经转负。下一期完整月度要看航空是跟着酒店修复，还是把 10 月的转负延续下去。",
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
        "title": "November hotel RevPAR at +3.7%",
        "body": "November hotel RevPAR was <span class=\"num-highlight\">+3.7%</span> YoY, with occupancy <span class=\"num-highlight\">+0.5%</span> and ADR <span class=\"num-highlight\">+3.1%</span>. October was +1.2%, +0.7% and +0.7%. November is still faster than October, and rate did most of the work. December hotel figures are not out yet.",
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
        "body": "October domestic air passengers were <span class=\"num-highlight\">-3.7%</span> on the CAAC measure and <span class=\"num-highlight\">-2.9%</span> for the Big 3, versus +2.3% and +3.7% in September. This is the first full negative month after the summer turned positive. November aviation figures are not out, so the next full month shows whether the decline is a single month or continues.",
        "refs": [
          "monthly.domAviationCAAC@10月",
          "monthly.domAviationBig3@10月",
          "monthly.domAviationCAAC@9月",
          "monthly.domAviationBig3@9月"
        ]
      },
      {
        "tag": "outlook",
        "title": "Whether November aviation catches up with hotels",
        "body": "November hotel RevPAR was +3.7%, while aviation and rail figures for the same month are still blank. Domestic aviation already turned negative in October. The next full month shows whether aviation follows the hotel recovery or extends the October decline.",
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
