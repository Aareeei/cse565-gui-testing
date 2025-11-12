# Prompts used with a Generative AI tool (ChatGPT)

## Prompt 1 (Baseline tests)
You are a senior QA engineer. Given the following Python implementation of heapsort, write a *minimal but meaningful* pytest test suite that validates correctness across core scenarios (empty list, one element, duplicates, negatives, already sorted, reverse sorted, strings). Keep the tests concise and idiomatic.
```
<PASTE heapsort.py HERE>
```
Output only a `test_heapsort_v1.py` file.

## Prompt 2 (Ask for reasoning/explanation)
Explain why each test in `test_heapsort_v1.py` is necessary and what fault it would catch. Summarize in 5–8 bullet points.

## Prompt 3 (Hardening request)
Now propose *additional* tests that improve quality by checking in-place behavior, idempotence, input validation for non-list input, behavior on large random arrays, and type errors for heterogeneous lists. Then output a new file `test_heapsort_v2.py` that includes these additional tests.

## Prompt 4 (Coverage and execution steps)
Tell me how to run the test suites with pytest, and how to capture a screenshot of the execution and a short table of pass/fail counts.

```
