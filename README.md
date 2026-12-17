# AI Brand Naming

> **EN:** Suggest brand names and check domain availability | **VI:** Đề xuất tên thương hiệu và tên miền
> **Target Users / Đối tượng:** Startups / Startup | **Group:** Priority #4 (AI Logo & Branding) | **Categories:** `Business, Marketing`

Suggest brand names and check domain availability. Đề xuất tên thương hiệu và tên miền.

---

## When to Use / Khi nào sử dụng

- Khi người dùng chuẩn bị ra mắt startup, sản phẩm mới, ứng dụng hoặc dòng sản phẩm nhánh cần đặt tên.
- Khi tên dự kiến bị trùng tên miền, khó đọc hoặc dễ gây hiểu nhầm ngữ nghĩa khi phát âm.
- Khi cần phân loại, chấm điểm các phương án tên theo tiêu chí thương mại, tên miền (`.vn`, `.com`, `.ai`) và khả năng bảo hộ nhãn hiệu (Cục Sở hữu trí tuệ - NOIP).
- Khi cần rà soát lại danh sách tên nội bộ đã nghĩ ra để loại bỏ rủi ro nói lái, trùng phát âm hoặc khó mở rộng quốc tế.

## Workflow / Quy trình thực hiện

1. Tạo Ý tưởng theo 5 Naming Frameworks
2. Kiểm tra Ngữ âm & Thanh điệu Việt-Anh (Phonetic & Tone Check)
3. Lập Ma trận Tên miền & Social Handle
4. Checklist Sàng lọc Sở hữu trí tuệ (IP / Trademark Screening)
5. Chấm điểm & Chốt Phương án (Scoring Rubric)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-brand-naming/SKILL.md](./skills/ai-brand-naming/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-brand-naming/references/templates.md](./skills/ai-brand-naming/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-brand-naming.git
```

### Antigravity (Plugin)
Copy `ai-brand-naming/` into your plugins directory / Chép thư mục `ai-brand-naming/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-brand-naming\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-brand-naming/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-brand-naming/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-brand-naming/SKILL.md` and bilingual templates in `skills/ai-brand-naming/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Khi người dùng chuẩn bị ra mắt startup, sản phẩm mới, ứng dụng hoặc dòng sản phẩm nhánh cần đặt tên"*
- *"Khi tên dự kiến bị trùng tên miền, khó đọc hoặc dễ gây hiểu nhầm ngữ nghĩa khi phát âm"*
- *"Khi cần phân loại, chấm điểm các phương án tên theo tiêu chí thương mại, tên miền (.vn, .com, .ai) và khả năng bảo hộ nhãn hiệu (Cục Sở hữu trí tuệ - NOIP)"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
