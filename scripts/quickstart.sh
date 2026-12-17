#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-brand-naming"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Khi người dùng chuẩn bị ra mắt startup, sản phẩm mới, ứng dụng hoặc dòng sản phẩm nhánh cần đặt tên"
  printf '%s\n' "2. Khi tên dự kiến bị trùng tên miền, khó đọc hoặc dễ gây hiểu nhầm ngữ nghĩa khi phát âm"
  printf '%s\n' "3. Khi cần phân loại, chấm điểm các phương án tên theo tiêu chí thương mại, tên miền (.vn, .com, .ai) và khả năng bảo hộ nhãn hiệu (Cục Sở hữu trí tuệ - NOIP)"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
