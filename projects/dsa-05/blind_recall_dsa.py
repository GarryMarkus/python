# Blind Recall - Two Sum & Contains Duplicate
def two_sum(nums, target):
    seen = {}
    for i in range(len(nums)):
        needed = target - nums[i]
        if needed in seen:
            return [seen[needed], i]
        seen[nums[i]] = i
    return []


def contains_duplicate(nums):
    seen = set()
    for num in nums:
        if num in seen:
            return True
        seen.add(num)
    return False


if __name__ == "__main__":
    print(two_sum([2, 7, 11, 15], 9))        # [0, 1]
    print(contains_duplicate([1, 2, 3, 1]))  # True
