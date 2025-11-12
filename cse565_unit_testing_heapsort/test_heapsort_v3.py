# test_heapsort_v3.py
# Student-authored improvements targeting residual risks:
# 1) Alternating high/low pattern stress
# 2) Multiset (bag) preservation independent of order
# 3) Unicode string comparability beyond ASCII
# 4) Monotonicity property check on a large random input

from collections import Counter
import random

from heapsort import heapsort


def test_alternating_high_low_pattern():
    # e.g., [1000, -1000, 999, -999, 998, -998, ...]
    n = 50
    data = []
    for k in range(n, 0, -1):
        data.extend([k, -k])
    before = list(data)
    heapsort(data)  # in-place
    assert data == sorted(before)


def test_multiset_preservation():
    # Sorting must not lose or duplicate values; only permute them.
    random.seed(1337)
    data = [random.choice(range(-50, 51)) for _ in range(300)]
    before_bag = Counter(data)
    heapsort(data)
    after_bag = Counter(data)
    assert before_bag == after_bag
    assert len(data) == 300


def test_unicode_strings_sorting():
    # Ensure Python's default collation works with non-ASCII characters.
    words = ["café", "cafe", "caff", "ça", "cab", "café", "côté", "coté", "coöperate"]
    before = list(words)
    heapsort(words)
    assert words == sorted(before)


def test_monotonicity_large_random():
    # Property-based sanity: output is non-decreasing and length preserved.
    random.seed(42)
    data = [random.randint(-10**6, 10**6) for _ in range(2000)]
    original_len = len(data)
    heapsort(data)
    assert all(data[i] <= data[i + 1] for i in range(len(data) - 1))
    assert len(data) == original_len
