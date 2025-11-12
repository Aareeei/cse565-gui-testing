import pytest
from heapsort import heapsort

@pytest.mark.parametrize("inp, expected", [
    ([], []),
    ([1], [1]),
    ([3, 2, 1], [1, 2, 3]),
    ([1, 2, 3], [1, 2, 3]),
    ([5, 1, 5, 2, 5], [1, 2, 5, 5, 5]),
    ([-3, -1, -2, 0], [-3, -2, -1, 0]),
    ([0, -1, 3, -10, 8, 7], [-10, -1, 0, 3, 7, 8]),
])
def test_basic_scenarios(inp, expected):
    arr = list(inp)  # don't mutate test data
    heapsort(arr)
    assert arr == expected

def test_strings_supported():
    arr = ["banana", "apple", "cherry"]
    heapsort(arr)
    assert arr == ["apple", "banana", "cherry"]
