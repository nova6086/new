let body = $response.body;
if (!body) $done({});

try {
  const root = JSON.parse(body);

  const filterModel = (model) => {
    if (!model) return model;
    let obj = typeof model === "string" ? JSON.parse(model) : model;
    const list = obj && obj.video_list;
    if (Array.isArray(list) && list.length > 1) {
      const hd = list.filter((item) => {
        const def = String(item?.video_meta?.definition || item?.quality_desc || item?.definition || "").toLowerCase();
        const w = Number(item?.vwidth || item?.video_meta?.vwidth || 0);
        const h = Number(item?.vheight || item?.video_meta?.vheight || 0);
        return def.includes("1080") || Math.min(w, h) >= 1080;
      });
      if (hd.length > 0) obj.video_list = hd;
    } else if (list && typeof list === "object" && !Array.isArray(list)) {
      const keys = Object.keys(list);
      const hd = {};
      for (const k of keys) {
        const item = list[k];
        const def = String(item?.video_meta?.definition || item?.quality_desc || item?.definition || "").toLowerCase();
        const w = Number(item?.vwidth || item?.video_meta?.vwidth || 0);
        const h = Number(item?.vheight || item?.video_meta?.vheight || 0);
        if (def.includes("1080") || Math.min(w, h) >= 1080) hd[k] = item;
      }
      if (Object.keys(hd).length > 0) obj.video_list = hd;
    }
    return typeof model === "string" ? JSON.stringify(obj) : obj;
  };

  if (root?.data?.video_model) {
    root.data.video_model = filterModel(root.data.video_model);
  }
  if (root?.data?.video_model_data && typeof root.data.video_model_data === "object") {
    for (const k of Object.keys(root.data.video_model_data)) {
      if (root.data.video_model_data[k]?.video_model) {
        root.data.video_model_data[k].video_model = filterModel(root.data.video_model_data[k].video_model);
      }
    }
  } else if (root?.data && typeof root.data === "object") {
    for (const k of Object.keys(root.data)) {
      if (root.data[k]?.video_model) {
        root.data[k].video_model = filterModel(root.data[k].video_model);
      }
    }
  }

  $done({ body: JSON.stringify(root) });
} catch (e) {
  $done({});
}
