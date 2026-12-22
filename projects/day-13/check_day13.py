"""Self-checks for Day 13 scripts (safe_inputs.py and top_k_frequent.py)."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import safe_inputs
import top_k_frequent as tkf


def check_safe_inputs() -> None:
    audit: list[str] = []

    val, msg = safe_inputs.safe_divide("10", "4", audit_log=audit)
    assert val == 2.5 and msg == "OK: 10 / 4 = 2.5"

    val, msg = safe_inputs.safe_divide("10", "0", audit_log=audit)
    assert val is None and "ZeroDivisionError" in msg

    val, msg = safe_inputs.safe_divide("ten", "2", audit_log=audit)
    assert val is None and "ValueError" in msg

    assert len(audit) == 3, "finally block must run on success and on every error"

    assert safe_inputs.hardened_split_bill("$45.00", "3") == "$45.00 / 3 = $15.00 each"
    assert "at least 1 person" in safe_inputs.hardened_split_bill("$45.00", "0")
    assert "Invalid input" in safe_inputs.hardened_split_bill("bad", "3")
    assert "nonnegative" in safe_inputs.hardened_split_bill("-5", "2")

    answers = iter(["hi", "0", "-2", " 7 "])
    messages: list[str] = []
    chosen = safe_inputs.prompt_positive_int(
        "Count: ",
        read_input=lambda _: next(answers),
        write_output=messages.append,
    )
    assert chosen == 7
    assert len(messages) == 3


def check_top_k() -> None:
    assert tkf.top_k_frequent([1, 1, 1, 2, 2, 3], 2) == [1, 2]
    assert tkf.top_k_via_counter([1, 1, 1, 2, 2, 3], 2) == [1, 2]
    assert tkf.top_k_frequent([1], 1) == [1]
    assert tkf.top_k_frequent([-1, -1, 2, 2, 2, 3], 2) == [2, -1]
    assert tkf.top_k_frequent([], 2) == []
    assert tkf.top_k_frequent([1, 2, 2], 0) == []

    tied = tkf.top_k_frequent([4, 4, 5, 5, 6], 2)
    assert set(tied) == {4, 5}
    all_distinct = tkf.top_k_frequent([1, 2, 3], 5)
    assert set(all_distinct) == {1, 2, 3}


def main() -> None:
    check_safe_inputs()
    check_top_k()
    print("All Day 13 checks passed.")


if __name__ == "__main__":
    main()
