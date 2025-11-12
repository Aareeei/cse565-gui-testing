"""Heapsort implementation in Python.

- Sorts the input list in-place (ascending) and returns the same list.
- Raises TypeError if input is not a list.
- Elements must be mutually comparable (Python will raise TypeError if not).
"""

from typing import List, Any

def _sift_down(a: List[Any], n: int, i: int) -> None:
    """Iterative max-heap sift-down helper."""
    while True:
        left = 2 * i + 1
        right = 2 * i + 2
        largest = i
        if left < n and a[left] > a[largest]:
            largest = left
        if right < n and a[right] > a[largest]:
            largest = right
        if largest == i:
            break
        a[i], a[largest] = a[largest], a[i]
        i = largest

def heapsort(a: List[Any]) -> List[Any]:
    """Sorts a list in-place using the heapsort algorithm."""
    if not isinstance(a, list):
        raise TypeError("heapsort expects a list")
    n = len(a)
    # Build max heap
    for i in range(n // 2 - 1, -1, -1):
        _sift_down(a, n, i)
    # Extract elements
    for end in range(n - 1, 0, -1):
        a[0], a[end] = a[end], a[0]
        _sift_down(a, end, 0)
    return a
