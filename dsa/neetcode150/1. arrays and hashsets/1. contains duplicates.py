def containsDuplicate(nums: list[int]) -> bool:
    hashset = set()

    for n in nums:
        if n in hashset:
            return True
        hashset.add(n)
    return False

if __name__=="__main__":
    print(containsDuplicate([1,2,3,4,1,5]))
