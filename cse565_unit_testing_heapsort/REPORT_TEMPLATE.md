# CSE 565 – Unit Testing Assignment: Heapsort + Pytest
_Author: <Your Name>  •  Course: CSE 565  •  Term: <Term/Year>_

## Abstract
One paragraph on objectives, method (AI-assisted test design + pytest), empirical evaluation, and key takeaways.

## 1. Algorithm Development (5 pts)
- Brief rationale for picking Heapsort and Python.
- Screenshot: `heapsort.py` implementation in IDE.
- Implementation notes (in-place, type assumptions).

## 2. Unit Testing Framework & Prompt Generation (10 pts)
- Framework: **pytest** — discovery, assert introspection, parameterization, fixtures (brief).
- Generative AI: **ChatGPT** — used to draft baseline tests and iterate.
- Screenshots: Chat prompts (Prompt 1–4) and the AI responses.
- Include short narrative on why these prompts were chosen.

## 3. AI-Generated Test Cases (20 pts)
- Paste or summarize tests produced for `test_heapsort_v1.py` and AI’s explanation.
- Evidence: screenshot of AI output (code + explanation).
- Discuss expected fault models covered (e.g., off-by-one, heap build errors, swap loop).

## 4. Test Execution Results (20 pts)
- Environment: Python <version>, pytest <version>, OS/IDE.
- Commands:
  - `python -m pip install -U pytest`
  - `pytest -q`
  - *(optional)* `pytest -q --maxfail=1`
- Screenshots: terminal/IDE run with green bar or pass/fail details.
- Brief table of results (e.g., 9 passed, 0 failed).

## 5. Assessment & Improvements (25 pts)
- Gaps observed in baseline tests (e.g., no idempotence or input validation).
- Your updated `test_heapsort_v2.py` with added scenarios: in-place, idempotence, large random, type errors.
- Evidence: screenshots of the new tests + a new test run.
- Short analysis of defect detection potential and limits (e.g., algorithm isn’t stable).

## 6. Assessment of the Generative AI Tool (20 pts)
- Strengths: speed, breadth of edge cases, idiomatic pytest scaffolding.
- Weaknesses: occasional omissions, lack of performance/robustness checks without guidance, hallucinated APIs if not constrained.
- Recommendations: give constraints, iterate with prompts, verify via execution and metrics.
- Ethical/academic integrity note: disclosure of AI assistance.

## Threats to Validity
- Internal: random seeds, environment differences.
- External: generalization to other algorithms or languages.

## Related Work (brief)
- Cite 2–3 credible sources on unit testing heuristics or sorting algorithm properties.

## Conclusion
- Recap empirical findings and whether AI-augmented process improved quality or coverage.

## Appendix
- Complete source listings for `heapsort.py`, `test_heapsort_v1.py`, `test_heapsort_v2.py`.- Paste the full prompt log.

---
### Rubric Traceability (what to include)
- (1) Algorithm screenshot ✓
- (2) Framework overview + prompt screenshots ✓
- (3) AI tests + explanation ✓
- (4) Execution screenshots + results summary ✓
- (5) Improved tests + new run screenshots ✓
- (6) AI tool assessment ✓
