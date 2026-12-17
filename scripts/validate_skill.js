#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-brand-naming",
  "title": "AI Brand Naming - Suggest brand names and check domain availability | Đề xuất tên thương hiệu và tên miền",
  "description": "Suggest brand names and check domain availability. Đề xuất tên thương hiệu và tên miền. Target: Startups / Startup.",
  "prompts": [
    "Khi người dùng chuẩn bị ra mắt startup, sản phẩm mới, ứng dụng hoặc dòng sản phẩm nhánh cần đặt tên",
    "Khi tên dự kiến bị trùng tên miền, khó đọc hoặc dễ gây hiểu nhầm ngữ nghĩa khi phát âm",
    "Khi cần phân loại, chấm điểm các phương án tên theo tiêu chí thương mại, tên miền (.vn, .com, .ai) và khả năng bảo hộ nhãn hiệu (Cục Sở hữu trí tuệ - NOIP)"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
