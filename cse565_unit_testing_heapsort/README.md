# CSE 565 Unit Testing Starter – Heapsort + Pytest

## Quickstart
```bash
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
python -m pip install -U pip pytest
pytest -q
```

## Files
- `heapsort.py` – algorithm implementation (in-place).
- `test_heapsort_v1.py` – baseline AI-generated tests.
- `test_heapsort_v2.py` – improved tests authored by student.
- `prompts_log.md` – prompts to use/screenshots to capture.
- `REPORT_TEMPLATE.md` – academic report outline aligned to rubric.

## Notes
- Heapsort expects a Python `list`. Heterogeneous types will raise `TypeError`.
- Take screenshots of your prompts and pytest runs directly from your IDE/terminal.
