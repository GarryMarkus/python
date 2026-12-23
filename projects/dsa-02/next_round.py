# CF 158A - Next Round (800)
def count_advancing(scores, k):
    cutoff = scores[k - 1]
    count = 0
    for score in scores:
        if score >= cutoff and score > 0:
            count += 1
    return count


if __name__ == "__main__":
    print(count_advancing([10, 9, 8, 7, 7, 7, 5, 5], 5))  # 6
    print(count_advancing([0, 0, 0, 0], 2))               # 0
