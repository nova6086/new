# 红果短剧去广告分流规则（整合 Daniaode + home-dns-adblock + hongguo-lite）
# 1. 白名单放行（必须在拦截规则之前）
host, api.zijieapi.com, direct
host, api5-normal-lf.zijieapi.com, direct
host, mon.zijieapi.com, direct
host, dig.zijieapi.com, direct

# 2. 穿山甲 / 巨量广告精准域名（含 hl / lf / lq 全机房节点）
host, ad.toutiao.com, reject
host, zlink.ugsdk.cn, reject
host, ads3-normal.zijieapi.com, reject
host, ads5-normal.zijieapi.com, reject
host, ads3-normal-hl.zijieapi.com, reject
host, ads3-normal-lf.zijieapi.com, reject
host, ads3-normal-lq.zijieapi.com, reject
host, ads5-normal-hl.zijieapi.com, reject
host, ads5-normal-lf.zijieapi.com, reject
host, ads5-normal-lq.zijieapi.com, reject
host, minigame3-normal-hl.zijieapi.com, reject
host, minigame3-normal-lf.zijieapi.com, reject
host, minigame3-normal-lq.zijieapi.com, reject
host, minigame5-normal-hl.zijieapi.com, reject
host, minigame5-normal-lf.zijieapi.com, reject
host, minigame5-normal-lq.zijieapi.com, reject
host, api-access.pangolin-sdk-toutiao-b.com, reject
host, api-access.pangolin-sdk-toutiao.com, reject
host, api-access.pangolin-sdk-toutiao1.com, reject
host, api-access.pangolin-sdk-toutiao2.com, reject
host, api-access.pangolin-sdk-toutiao3.com, reject
host, api-access.pangolin-sdk-toutiao4.com, reject
host, api-access.pangolin-sdk-toutiao5.com, reject
host, log-api.pangolin-sdk-toutiao.com, reject
host, gromore.pangolin-sdk-toutiao.com, reject
host, lf3-ad-union-sdk.pglstatp-toutiao.com, reject
host, lf6-ad-union-sdk.pglstatp-toutiao.com, reject

# 3. 穿山甲 / 广告素材签名域 / 轮换域名族兜底
host-suffix, pangle.io, reject
host-suffix, pangolin-sdk-toutiao.com, reject
host-suffix, pglstatp-toutiao.com, reject
host-suffix, pglstatp-toutiao-b.com, reject
host-keyword, pangolin, reject
host-keyword, pglstatp-toutiao, reject
host-keyword, -ad-sign.byteimg.com, reject

# 4. 红果 / 字节埋点与监控上报（减少后台唤醒；如遇异常可注释本段）
host, mon.toutiaocloud.net, reject
host, mon.toutiaocloud.com, reject
host-keyword, applog.fqnovel.com, reject
host-keyword, -misc.fqnovel.com, reject
