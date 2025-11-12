"""Improved tests authored by the student after evaluating baseline coverage."""
import random
import pytest
from heapsort import heapsort

def test_in_place_same_object():
    data = [4, 2, 9, 1]
    oid = id(data)
    heapsort(data)
    assert id(data) == oid

def test_idempotence():
    data = [9, 1, 5, 3, 3, -2]
    heapsort(data)
    first = list(data)
    heapsort(data)
    assert data == first

def test_reject_non_list_input():
    with pytest.raises(TypeError):
        heapsort((3, 2, 1))  # tuple not allowed

@pytest.mark.parametrize("n", [1, 10, 100, 1000])
def test_matches_python_sorted_for_random_ints(n):
    random.seed(42 + n)
    data = [random.randint(-100000, 100000) for _ in range(n)]
    expected = sorted(data)
    heapsort(data)
    assert data == expected

def test_mixed_sign_duplicates_and_zeros():
    data = [0, 5, -1, 5, 0, -1, 2]
    heapsort(data)
    assert data == [-1, -1, 0, 0, 2, 5, 5]

def test_already_sorted_and_reverse_sorted():
    a = list(range(20))
    b = list(range(19, -1, -1))
    heapsort(a)
    heapsort(b)
    assert a == list(range(20))
    assert b == list(range(20))

def test_heterogeneous_types_raises():
    data = [1, "two", 3]
    with pytest.raises(TypeError):
        heapsort(data)
