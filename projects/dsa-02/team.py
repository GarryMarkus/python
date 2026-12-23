# CF 231A - Team (800)
def count_solvable_problems(rows):
    count = 0
    for row in rows:
        if sum(row) >= 2:
            count += 1
    return count


if __name__ == "__main__":
    rows = [[1, 1, 0], [1, 1, 1], [1, 0, 0]]
    print(count_solvable_problems(rows))  # 2
