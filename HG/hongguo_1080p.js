var body = $response.body;
if (!body) {
  $done({});
  return;
}

try {
  var root = JSON.parse(body);

  function filterModel(model) {
    if (!model) return model;
    var isStr = typeof model === "string";
    var obj = isStr ? JSON.parse(model) : model;
    var list = obj && obj.video_list;

    function is1080(item) {
      if (!item) return false;
      var meta = item.video_meta || {};
      var def = String(meta.definition || item.quality_desc || item.definition || "").toLowerCase();
      var w = Number(item.vwidth || meta.vwidth || 0);
      var h = Number(item.vheight || meta.vheight || 0);
      return def.indexOf("1080") !== -1 || Math.min(w, h) >= 1080;
    }

    if (Array.isArray(list) && list.length > 1) {
      var hdArr = list.filter(is1080);
      if (hdArr.length > 0) obj.video_list = hdArr;
    } else if (list && typeof list === "object" && !Array.isArray(list)) {
      var hdObj = {};
      var count = 0;
      var keys = Object.keys(list);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (is1080(list[k])) {
          hdObj[k] = list[k];
          count++;
        }
      }
      if (count > 0) obj.video_list = hdObj;
    }

    return isStr ? JSON.stringify(obj) : obj;
  }

  var data = root && root.data;
  if (data) {
    if (data.video_model) {
      data.video_model = filterModel(data.video_model);
    }
    if (data.video_model_data && typeof data.video_model_data === "object") {
      var tabKeys = Object.keys(data.video_model_data);
      for (var j = 0; j < tabKeys.length; j++) {
        var tk = tabKeys[j];
        if (data.video_model_data[tk] && data.video_model_data[tk].video_model) {
          data.video_model_data[tk].video_model = filterModel(data.video_model_data[tk].video_model);
        }
      }
    } else if (typeof data === "object") {
      var dataKeys = Object.keys(data);
      for (var m = 0; m < dataKeys.length; m++) {
        var dk = dataKeys[m];
        if (data[dk] && data[dk].video_model) {
          data[dk].video_model = filterModel(data[dk].video_model);
        }
      }
    }
  }

  $done({ body: JSON.stringify(root) });
} catch (e) {
  $done({});
}
