[filter_local]
# 1. 白名单放行（必须在拦截规则之前，避免误伤业务接口）
host, api.zijieapi.com, direct
host, api5-normal-lf.zijieapi.com, direct
host, mon.zijieapi.com, direct
host, dig.zijieapi.com, direct

# 2. 穿山甲 / 巨量广告精准域名拦截
host, ads3-normal.zijieapi.com, reject
host, ads5-normal.zijieapi.com, reject
host, ads3-normal-lf.zijieapi.com, reject
host, ads5-normal-lf.zijieapi.com, reject
host, api-access.pangolin-sdk-toutiao-b.com, reject
host, api-access.pangolin-sdk-toutiao.com, reject
host, api-access.pangolin-sdk-toutiao1.com, reject
host, api-access.pangolin-sdk-toutiao2.com, reject
host, api-access.pangolin-sdk-toutiao3.com, reject
host, api-access.pangolin-sdk-toutiao4.com, reject
host, api-access.pangolin-sdk-toutiao5.com, reject
host, gromore.pangolin-sdk-toutiao.com, reject
host, lf3-ad-union-sdk.pglstatp-toutiao.com, reject
host, lf6-ad-union-sdk.pglstatp-toutiao.com, reject
host, p3-ad-sign.byteimg.com, reject
host, p6-ad-sign.byteimg.com, reject
host, p9-ad-sign.byteimg.com, reject

# 3. 穿山甲 / 巨量轮换域名族兜底（覆盖 -toutiao1..N、-toutiao-b 等变体）
host-suffix, pangolin-sdk-toutiao.com, reject
host-suffix, pglstatp-toutiao.com, reject
host-keyword, pangolin-sdk-toutiao, reject
host-keyword, pglstatp-toutiao, reject
