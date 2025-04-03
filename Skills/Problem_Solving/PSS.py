#(16.04.2024)
# 1.Find the Even or odd:

# a=int(input("Enter the Number:"))
# if(a%2==0):
#     print("The Given Number is Even",a)
# else:
#     print("The Given Number is Odd",a)



# 2.Find the Last digit in the given number:

# def find_last_digit(number):
#     last_digit=number%10
#     return last_digit
# number=int(input("Enter a Number:"))
# last_digit=find_last_digit(number)
# print("The Last Digit is",last_digit)



#(17.04.2024)
# 3.Counts a digits in a Number:

# def sum_of_digits(number):
#     total=0
#     while number!=0:
#         print("number ",number)
#         digit=number%10
#         total+= digit
#         number//=10
#     return total
# number=int(input("Enter a number: "))
# print("Sum of digits:", sum_of_digits(number))



# 4.Reverse a Number:

# def reverse_number(num):
#     if num == 0:
#         return 0   
#     is_negative = False
#     if num < 0:
#         is_negative = True
#         num = -num       
#     reversed_num = 0
#     while num > 0:
#         remainder = num % 10
#         reversed_num = (reversed_num * 10) + remainder
#         num //= 10   
#     if is_negative:
#         reversed_num = -reversed_num    
#     return reversed_num
# num=int(input("Enter a Number:"))
# print("Reversed number of", num, "is:", reverse_number(num))



# (19.04.2024)
#5.Find Power of a number:

# MOD = 1000000007

# def power_mod(base, exp, mod):
#     print(base,exp,mod)
#     result = 1
#     itr=1
#     while exp > 0:
#         print("itr-",itr,"exp : ",exp,"result : ",result); itr+=1
#         result = (result * base) % mod
#         exp=exp-1
#     return result

# def reverse_number(num):
#     reversed_num = 0
#     while num > 0:
#         remainder = num % 10
#         reversed_num = (reversed_num * 10) + remainder
#         num //= 10
#     return reversed_num  # Added return statement

# # Read input
# num = int(input("Enter the Number: "))
# R = reverse_number(num)

# Compute N^R % MOD
# result = power_mod(num, R, MOD)

# # Print the result
# print(result)



#(23.04.2024)
# 6.Greatest Common divisor(GCD):

# def gcd(a, b):
#       while b:
#           a, b = b, a % b
#       return a
# def find_gcd(numbers):
#       result = numbers[0]
#       for i in range(1, len(numbers)):
#           result = gcd(result, numbers[i])
#       return result
# if __name__ == "__main__":
#       num_inputs = int(input("Enter the number of inputs: "))
#       inputs = []
#       for i in range(num_inputs):
#           num = int(input(f"Enter number {i+1}: "))
#           inputs.append(num)   
#       result = find_gcd(inputs)
#       print("The GCD of the given numbers is:", result)



# 7.Print all divisors of a number:

# def print_divisors(n):
#     divisors=[]
#     for i in range(1, n + 1):
#         if(n%i==0):
#             divisors.append(i)
#     return divisors
# number = int(input("Enter a number: "))
# print("Divisors of",number,"are:",print_divisors(number))



# (11.6.2024)
# 8.Prime number:
# (Who divides With 1 and itself)

# num = int(input("Enter a number: "))
# flag = False
# if num == 1:
#     print(num, "is not a prime number")
# elif num > 1:
#     for i in range(2, num):
#         if (num % i) == 0:
#             flag = True
#             break
#     if flag:
#         print(num, "is not a prime number")
#     else:
#         print(num, "is a prime number")



# 9.Armstrong Number:
# (A Number that equals the sum of its digits,each raised to a Power)

# num = int(input("Enter a number: "))
# sum = 0
# digits_count=0
# temp = num
# while temp > 0:
#    temp //=10
#    digits_count+=1
# temp = num
# while temp > 0:
#    digit = temp % 10
#    sum += digit ** digits_count
#    temp //= 10
# if num == sum:
#    print(num,"is an Armstrong number")
# else:
#    print(num,"is not an Armstrong number")



# 10.Check Palindrome of a Number:
# (A Number (such as 16461) that remains the same when its digits are reversed)

# def is_palindrome(num):
#     original_num = num
#     reverse_num = 0
#     while num > 0:
#         digit = num % 10
#         reverse_num = reverse_num * 10 + digit
#         num //= 10
#     return original_num == reverse_num
# num = int(input("Enter a number: "))
# if is_palindrome(num):
#     print(num, "is a palindrome.")
# else:
#     print(num, "is not a palindrome.")



# 11.Square Root of a Number:

# num =  int(input("Enter a Number:"))
# sqrt = num**0.5
# print("Square root of a ",num, " of ",sqrt)



# METHOD 2:
# (Binary Search Algorithm)

# def find_sqrt(number):
#     start = 1
#     end = number
#     ans = 0
#     while(start <= end):
#         print("Start value is:",start,"End Value is:",end)
#         mid = (start + end) // 2
#         print("Midd value is:",mid)
#         if (mid * mid == number):
#             return mid
#         if (mid * mid < number):
#             ans = mid
#             start = mid + 1
#         else:
#             end = mid - 1
#     increment = 0.1
#     for i in range(0,5):
#         while (ans * ans <= number):
#             print("Ans Value:",ans,"Its Square Value:",ans*ans)
#             ans += increment
#             print("After Inc Ans Value:",ans)
#         ans -= increment
#         increment /= 10
#         print("Increment:",increment)
#     return ans
# if __name__ == "__main__":
#     N = int(input("Enter a Number:"))
#     print(f"{find_sqrt(N):.5f}")



# 12.Prefect Number:
# (A positive integer that is equal to the sum of its proper divisors.)

# num =int(input("Enter a Number:"))
# Sum = 0
# for i in range(1, num // 2 + 1):
# 	print(range(1,num // 2 + 1))
# 	if(num % i == 0):
# 		print("Divisors of" ,num,"is",i)
# 		Sum = Sum + i
# 		print("The Sum of the Values",i,"is:",Sum)
# if (Sum == num):
# 	print(num,"is a Perfect Number")
# else:
# 	print(num,"is not a Perfect Number")



# (12.08.2024)
# 13.Find the maximum and minimum element in array:

# arr_size = int(input("Enter a Array Size: "))
# num_list=[]
# for i in range(arr_size):
#     num_list.append(int(input("Enter number at index {}: ".format(i))))
# max_val = min_val = num_list[0]
# for i in range(1, len(num_list)):
#     if num_list[i] > max_val:
#         max_val = num_list[i]
#     if num_list[i] < min_val:
#         min_val = num_list[i]
# print("The Maximum value is:", max_val)
# print("The Minimum value is:", min_val)



# 14.Find third largest element in array:

# arr_size = int(input("Enter the Array Size: "))
# if arr_size < 3:
#     print("There are fewer than 3 numbers in the list.")
#     exit()
# num_list = []
# for i in range(arr_size):
#     num_list.append(int(input(f"Enter number at index {i}: ")))
# largest = second_largest = third_largest = 0
# for num in num_list:
#     if num > largest :
#         # Ascending Order Inputs
#         third_largest = second_largest
#         second_largest = largest
#         largest = num
#         # Mixing Inputs
#     elif num > second_largest and num != largest:
#         third_largest = second_largest
#         second_largest = num
#         # Descending Order Inputs
#     elif num > third_largest and num != second_largest and num != largest:
#         third_largest = num
# if third_largest == 0:
#     print("There are fewer than 3 unique numbers in the list.")
# else:
#     print("The third largest number is:", third_largest)

# Sort():

# arr_size=int(input("Enter the Array Size:"))
# num_list=[]
# for i in range(arr_size):
#     num_list.append(int(input(f"Enter number at index {i}: ")))
# Pos=int(input("Which Position you Want:"))
# for i in range(Pos):
#     for j in range(i+1,arr_size):
#         if num_list[i] < num_list[j]:
#             num_list[j], num_list[i] = num_list[i], num_list[j]
# print(num_list[Pos-1])



# 15.Search an element in array:
# (Understand how to traverse through the array and how to access the elements)

# arr_size = int(input("Enter the Array Size: "))
# num_list = []
# for i in range(arr_size):
#     num_list.append(int(input(f"Enter number at index {i}: ")))
# search_num = int(input("Enter the number to search: "))
# for i in range(arr_size):
#     if num_list[i] == search_num:
#         print(f"{search_num} found at index {i}.")
#         break
#     elif i == arr_size - 1:
#         print(f"{search_num} not found in the array.")



# 16.Find missing number in array:

# arr_size = int(input("Enter the Array Size: "))
# num_list = []
# for i in range(arr_size - 1):
#     num_list.append(int(input(f"Enter number at index {i}: ")))
# expected_sum = (arr_size * (arr_size + 1)) // 2
# print("Expected_Sum :" , expected_sum)
# actual_sum = 0
# for num in num_list:
#     actual_sum += num
#     print("Actual_Sum :" , actual_sum)
# missing_num = expected_sum - actual_sum
# print(f"The missing number is: {missing_num}")



# 17.Find repeating number in array:

# arr_size = int(input("Enter the Array Size:"))
# num_list = []
# for i in range(arr_size):
#     num_list.append(int(input(f"Enter number at index {i}: ")))
# count_dict = {}
# for num in num_list:
#     if num in count_dict:
#         count_dict[num] += 1
#     else:
#         count_dict[num] = 1
#     if count_dict[num] > 1:
#         print(f"The repeating number is: {num}")
#         break
#     print("Count : ",count_dict)



# 18.Sort an array of 0s , 1s and 2s:
# (You dont need to know any sorting algo, just using basics, 
#  once solved, definitely learn the optimal algo)

# arr_size = int(input("Enter the Array Size: "))
# num_list = []
# for i in range(arr_size):
#     num_list.append(int(input(f"Enter number at index {i}: ")))
# count_0 = count_1 = count_2 = 0
# for num in num_list:
#     if num == 0:
#         count_0 += 1
#     elif num == 1:
#         count_1 += 1
#     else:
#         count_2 += 1
# index = 0
# for _ in range(count_0):
#     num_list[index] = 0
#     index += 1
# for _ in range(count_1):
#     num_list[index] = 1
#     index += 1
# for _ in range(count_2):
#     num_list[index] = 2
#     index += 1
# for num in num_list:
#     print(num, end=" ")
# print()



# 19.Check if two arrays are equal or not:

# arr1_size = int(input("Enter the Array 1 Size: "))
# arr2_size = int(input("Enter the Array 2 Size: "))
# if arr1_size != arr2_size:
#     print("Arrays are not equal.")
#     exit()
# arr1 = []
# arr2 = []
# for i in range(arr1_size):
#     arr1.append(int(input(f"Enter number at index {i} for Array 1: ")))
#     arr2.append(int(input(f"Enter number at index {i} for Array 2: ")))
#     if arr1[i] != arr2[i]:
#         print("Arrays are not equal.")
#         exit()
#     else:
#         print("Arrays are equal.")
#     print("Number at index", i, "is:", arr1[i])
#     print("Number at index", i, "is:", arr2[i])
#     print()



# 20.Rotate the array by 1:

# arr_size = int(input("Enter the Array Size:"))
# num_list = []
# for i in range(arr_size):
#     num_list.append(int(input(f"Enter number at index {i}: ")))
# num_list = num_list[1:] + num_list[:1]
# for num in num_list:
#     print("Rotated Array:",num)



# 21.Rotate the array by k:

# arr_size = int(input("Enter the Array Size:"))
# num_list = []
# for i in range(arr_size):
#     num_list.append(int(input(f"Enter number at index {i}: ")))
# print("Original Array:", num_list)
# k = int(input("Enter the value of k: "))
# k = k % arr_size
# num_list = num_list[k:] + num_list[:k]
# for num in num_list:
#     print("Rotated Array:", num)



# 22.Array subset of another array:

# arr1_size = int(input("Enter the Array 1 Size: "))
# arr2_size = int(input("Enter the Array 2 Size: "))
# # if arr1_size > arr2_size:
# #     print("Array 1 is not a subset of Array 2.")
# #     exit()
# arr1 = []
# arr2 = []
# for i in range(arr1_size):
#     arr1.append(int(input(f"Enter number at index {i} for Array 1: ")))
#     arr2.append(int(input(f"Enter number at index {i} for Array 2: ")))
#     if arr1[i] not in arr2:
#         print("Array 1 is not a subset of Array 2.")
#         exit()
#     else:
#         print("Array 1 is a subset of Array 2.")



# 23.Learn what is map and how its represented before moving forward:

# Map:
#     ->A Map is a data structure used to store key-value pairs. 
#     ->Each key in a map is unique and is associated with a specific value. 
#     ->It also known as a dictionary, hash map, or associative array.

# In Python :
# dict Type:

# my_map = {
#     'apple': 3,
#     'banana': 5,
#     'cherry': 2
# }
# BASIC OPERATIONS ON A MAP:

# 1.Insertion:
# my_map['orange'] = 4

# 2.Deletion:
# del my_map['banana']

# 3.Lookup:
# value = my_map['apple']:

# 4.Iteration:
# for key, value in my_map.items():
#     print(key, value)



# 24.Count frequency of elements in array:
# (Solve efficiently, try applying what you learnt about map)

# arr_size = int(input("Enter the Array Size: "))
# num_list = []
# for i in range(arr_size):
#     num_list.append(int(input(f"Enter number at index {i}: ")))
# frequency_dict = {}
# for num in num_list:
#     if num in frequency_dict:
#         frequency_dict[num] += 1
#     else:
#         frequency_dict[num] = 1
# for num, count in frequency_dict.items():
#     print(f"Number {num} appears {count} times.")

# Frequencies of Limited range of Array Elements:

# n = int(input("Enter the array size: "))
# arr = []
# for i in range(n):
#     arr.append(int(input(f"Enter element {i+1}: ")))
# p = int(input("Enter the maximum value p: "))
# frequency = [0] * p
# for num in arr:
#     if 1 <= num <= p:
#         frequency[num - 1] += 1
# print("Output array:", frequency)
# for i in range(p):
#     print(f"Number {i+1} appears {frequency[i]} times.")



# (24.9.2024)
# 25.Find Pair With Given Sum:

# def sum(arr, target):
#     seen_numbers = set()
#     for num in arr:
#         complement = target - num
#         if complement in seen_numbers:
#             return True
#         seen_numbers.add(num)
#     return False
# arr = [1,4,45,6,10,8]
# target = 16
# result = sum(arr, target)
# print(result)

# def sum(arr, target):
#     seen_numbers = []
#     for num in arr:
#         complement = target - num
#         if complement in seen_numbers:
#             return True
#         seen_numbers.append(num)
#     return False
# arr = [1,4,45,6,10,8]
# target = 16
# result = sum(arr, target)
# print(result)



# (2.10.20)
# 26.Find if there's a triplet in the array which sums up to the given integer.

# def find3Numbers(arr, n, x):
#     print(arr)
#     arr.sort()
#     print("Sorted array:",arr)
#     for i in range(n - 2):
#         if i > 0 and arr[i] == arr[i + 1]:
#             continue
#         left = i + 1
#         right = n - 1
#         print(f"itr {i}->",left,right, arr[i:(right+1)])
#         j=0
#         while left < right:
#             print(f"   itr->{j}")
#             j+=1
#             current_sum = arr[i] + arr[left] + arr[right]
#             # print(f"\tleft {left},right {right},current_sum: {current_sum}")
#             if current_sum == x:
#                 print(f"\tcurrent_sum: {current_sum},x: {x}")
#                 return 1
#             elif current_sum < x:
#                 # print(f"\tcurrent_sum: {current_sum},x: {x}")
#                 left += 1
#                 # print(f"left {left}")
#             else:
#                 right -= 1
#                 # print(f"\tright {right}")
#     return 0
# n = 6
# x = 16
# arr = [1, 4, 45, 6, 10, 8]
# print(find3Numbers(arr, n, x))



# 27.Find if there's a 4's digit in the array which sums up to the given integer.

# def fourSum(nums, target):
#     nums.sort()  
#     n = len(nums)
#     result = []
#     for i in range(n - 3):
#         if i > 0 and nums[i] == nums[i - 1]:
#             continue
#         for j in range(i + 1, n - 2):
#             if j > i + 1 and nums[j] == nums[j - 1]:
#                 continue
#             left, right = j + 1, n - 1
#             while left < right:
#                 total = nums[i] + nums[j] + nums[left] + nums[right]
#                 if total == target:
#                     result.append([nums[i], nums[j], nums[left], nums[right]])
#                     # while left < right and nums[left] == nums[left + 1]:
#                     #     left += 1
#                     # while left < right and nums[right] == nums[right - 1]:
#                     #     right -= 1
#                     left += 1
#                     right -= 1
#                 elif total < target:
#                     left += 1 
#                 else:
#                     right -= 1 
#     return result
# nums = [2,2,2,2,2]
# target = 6
# print(fourSum(nums, target))



# (23.10.2024)
# 28.Find triplets with zero sum.

# def findTriplets(arr, n):
#     arr.sort()
#     for i in range(n - 2):
#         left = i + 1
#         right = n - 1
#         while left < right:
#             current_sum = arr[i] + arr[left] + arr[right]
#             if current_sum == 0:
#                 return True
#             elif current_sum < 0:
#                 left += 1
#             else:
#                 right -= 1           
#     return False
# n = 5
# arr = [0, -1, 2, -3, 1]
# print(findTriplets(arr, n))



# 29.Find count of triplets.

# def findTriplets(arr):
#     arr.sort()
#     n = len(arr)
#     count = 0
#     triplets = []
#     for i in range(n - 2):
#         if i > 0 and arr[i] == arr[i - 1]:
#             continue
#         left = i + 1
#         right = n - 1
#         while left < right:
#             current_sum = arr[i] + arr[left] + arr[right]
#             if current_sum == 0:
#                 triplets.append((arr[i], arr[left], arr[right]))
#                 count += 1
#                 left += 1
#                 right -= 1
#                 while left < right and arr[left] == arr[left - 1]:
#                     left += 1
#                 while left < right and arr[right] == arr[right + 1]:
#                     right -= 1
#             elif current_sum < 0:
#                 left += 1
#             else:
#                 right -= 1
#     return count, triplets
# arr = [-1, 0, 1, 2, -1, -4]
# triplet_count, triplet_list = findTriplets(arr)
# print("Number of triplets:", triplet_count)
# print("Triplets:", triplet_list)



# 30.Union of two arrays.

# def union_of_arrays(a,b):
#         ud = {}
#         for num in a:
#             ud[num] = True
#         for num in b:
#             ud[num] = True
#         return len(ud)
# a = [1, 2, 3, 4]
# b = [3, 4, 5, 6]
# result = union_of_arrays(a,b)
# print("Union of two arrays:", result)



# 31.Intersection of two arrays.

# def intersection_of_arrays(a, b):
#     seen = set(a)
#     intersection_count = 0
#     for num in b:
#         if num in seen:
#             intersection_count += 1
#             seen.remove(num)
#     return intersection_count
# a = [1, 2, 3, 4]
# b = [3, 4, 5, 6]
# result = intersection_of_arrays(a, b)
# print("Intersection of two arrays:", result)



# 32.Remove duplicates from array.

# def remove_duplicate(arr):
#     j = 0
#     for i in range(1, len(arr)):
#         print("Loop->",i,len(arr), arr ,"i,j=",arr[i],arr[j])
#         if arr[i] != arr[j]:
#             j += 1
#             arr[j] = arr[i]
#             print(arr[j],arr[i])
#     return j + 1
# arr = [1, 2, 3, 3, 4, 4, 5]
# # arr = [6]
# # arr = [6,6]
# result = remove_duplicate(arr)
# print("Array after removing duplicates:", arr[:result])



# 33.kth element of 2 sorted arrays.

# class Solution:
#     def kthElement(self, a, b, k):
#         len1 = len(a)
#         len2 = len(b)
#         if len1 > len2:
#             # When a Class Instance of a Object then the recursive function Calls itself.
#             return self.kthElement(b,a,k) 
#         if len1 == 0:
#             return b[k - 1]
#         if k == 1:
#             return min(a[0], b[0])
#         # Sorting Algorithm By Divide and Conquer Method.
#         i = min(len1, k // 2)
#         j = min(len2, k // 2)
#         if a[i - 1] > b[j - 1]:
#             return self.kthElement(a,b[j:],k-j)
#         else:
#             return self.kthElement(a[i:],b,k-i)
# sol = Solution()
# a = [2, 3, 6, 7, 9]
# b = [1, 4, 8, 10]
# k = 5
# print("Value is:",sol.kthElement(a, b, k))



# 34.Length of longest subarray with sum k.

# def sum(arr, k):
#     print("arr->",arr,"k->",k)
#     max_length = 0
#     sum_dict = {}
#     current_sum = 0
#     for i in range(len(arr)):
#         print("i->", i,"arr[i]",arr[i])
#         print("Sum_dict[i]->",sum_dict)
#         current_sum += arr[i]
#         print("current_sum->",current_sum)
#         if current_sum == k:
#             max_length = i + 1
#             print("max_length->",max_length)
#         if (current_sum - k) in sum_dict:
#             max_length = max(max_length, i - sum_dict[current_sum - k])
#             print("max_length->",max_length)
#         if current_sum not in sum_dict:
#             sum_dict[current_sum] = i
#             print("sum_dict->",sum_dict[current_sum])
#     return max_length
# arr = [1, -1, 5, -2, 3]
# k = 3
# print("Length of longest subarray with sum", k, "is:", sum(arr,k))



# 35.Trapping rain water.

# def trapping_rain_water(arr):
#         print("arr=",arr)
#         n = len(arr)
#         if n <= 2:
#             return 0  
#         left, right = 0, n - 1
#         left_max, right_max = 0, 0
#         water_trapped = 0
#         while left <= right:
#             print("left->",left,"right->",right)
#             if arr[left] <= arr[right]:
#                 if arr[left] >= left_max:
#                     left_max = arr[left] 
#                     print("left_max:",left_max)
#                 else:
#                     water_trapped += left_max - arr[left]
#                     print("=> Left_water_trapped:",water_trapped)
#                 left += 1
#             else:
#                 if arr[right] >= right_max:
#                     right_max = arr[right]
#                     print("right_max:",right_max)
#                 else:
#                     water_trapped += right_max - arr[right]
#                     print("=> Right_water_trapped:",water_trapped)
#                 right -= 1
#         return water_trapped
# # arr = [3, 0, 1, 0, 4, 0, 2]
# arr = [3,0]Kadane's Algorithm

# result = trapping_rain_water(arr)
# print("Water trapped is:", result)



# (25.02.2025)

# 36.Majority Element.

def majority_element(nums):
    print("Nums=",nums)
    s,count = None,0
    for n in nums:
        print("n->",n)
        if count==0:
            s=n
            print("s->",s)
        count+=1 if n==s else -1
        print("count",count)
    return s
nums=[2,2,1,1,1,2,2]
print("Majority Element is:",majority_element(nums))



# 37.Kadane's Algorithm.

# def maxSubArraySum(arr):
#         print("Arr:",arr)
#         sum=arr[0] 
#         sub=arr[0] 
#         for i in range(1,len(arr)):
#             print("i->",i)
#             sub=max(arr[i],sub+arr[i])
#             print("Sub->",sub)
#             sum=max(sum,sub)
#             print("Sum->",sum)
#         return sum
# arr = [2, 3, -8, 7, -1, 2, 3]
# result = maxSubArraySum(arr)
# print("Maximum sum of a subarray:",result)



# 38.Count Inversions.

# class Solution:
#     def merge_and_count(self, arr, temp_arr, left, mid, right):
#         i, j, k = left, mid + 1, left
#         inv_count = 0
#         while i <= mid and j <= right:
#             if arr[i] <= arr[j]:
#                 temp_arr[k] = arr[i]
#                 i += 1
#             else:
#                 temp_arr[k] = arr[j]
#                 inv_count += (mid - i + 1)
#                 j += 1
#             k += 1
#         while i <= mid:
#             temp_arr[k] = arr[i]
#             i += 1
#             k += 1
#         while j <= right:
#             temp_arr[k] = arr[j]
#             j += 1
#             k += 1
#         for i in range(left, right + 1):
#             arr[i] = temp_arr[i]
#         return inv_count
#     def merge_sort_and_count(self, arr, temp_arr, left, right):
#         inv_count = 0
#         if left < right:
#             mid = (left + right) // 2
#             inv_count += self.merge_sort_and_count(arr, temp_arr, left, mid)
#             inv_count += self.merge_sort_and_count(arr, temp_arr, mid + 1, right)
#             inv_count += self.merge_and_count(arr, temp_arr, left, mid, right)
#         return inv_count
#     def inversionCount(self, arr):
#         return self.merge_sort_and_count(arr, [0] * len(arr), 0, len(arr) - 1)
# arr=[2, 4, 1, 3, 5]
# solution = Solution()
# print("Number of inversions:", solution.inversionCount(arr))