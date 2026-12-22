"""Day 10 DSA Lab 1: SimpleHashMap with separate chaining collision handling.

Stores (key, value) pairs inside a list of buckets. Colliding keys share the
same bucket list and are located linearly by matching key equality.
"""


class SimpleHashMap:
    """A minimal hash map backed by buckets with separate chaining."""

    def __init__(self, capacity: int = 8) -> None:
        if capacity < 1:
            raise ValueError("Capacity must be at least 1.")
        self.capacity: int = capacity
        self.buckets: list[list[list[object]]] = [[] for _ in range(capacity)]
        self._size: int = 0

    def _bucket_index(self, key: str) -> int:
        """Map a string key deterministically to a bucket index."""
        total = sum(ord(ch) for ch in key)
        return total % self.capacity

    def put(self, key: str, value: object) -> None:
        """Insert key -> value or overwrite the value if key already exists."""
        bucket = self.buckets[self._bucket_index(key)]
        for pair in bucket:
            if pair[0] == key:
                pair[1] = value
                return
        bucket.append([key, value])
        self._size += 1

    def get(self, key: str, default: object = None) -> object:
        """Return the value stored for key, or default if absent."""
        bucket = self.buckets[self._bucket_index(key)]
        for pair in bucket:
            if pair[0] == key:
                return pair[1]
        return default

    def delete(self, key: str) -> bool:
        """Remove key from its bucket and return True if it was found."""
        bucket = self.buckets[self._bucket_index(key)]
        for idx, pair in enumerate(bucket):
            if pair[0] == key:
                bucket.pop(idx)
                self._size -= 1
                return True
        return False

    def load_factor(self) -> float:
        """Return elements stored per bucket (ideal rule of thumb <= 0.7)."""
        return self._size / self.capacity

    def __len__(self) -> int:
        return self._size

    def __contains__(self, key: str) -> bool:
        bucket = self.buckets[self._bucket_index(key)]
        return any(pair[0] == key for pair in bucket)


def main() -> None:
    """Demonstrate colliding keys sharing one bucket via separate chaining."""
    table = SimpleHashMap(capacity=4)
    # "ab" and "ba" have the exact same character sum -> guaranteed collision!
    table.put("ab", "first")
    table.put("ba", "second")
    table.put("cat", "meow")
    print("=== SimpleHashMap (Day 10) ===")
    print(f"size={len(table)}, load_factor={table.load_factor():.2f}")
    print(f"get('ab')={table.get('ab')!r}, get('ba')={table.get('ba')!r}")
    for idx, bucket in enumerate(table.buckets):
        print(f"bucket[{idx}] -> {bucket}")


if __name__ == "__main__":
    main()
