# (6.10.2024)

# 1.Write a Python code to accept a string from the user and display characters present at an even index
# number.
# Input:
# str = "PYnative"
# Output:
# P
# n
# t
# v

# Program:

# n = input("Enter a String:")
# for i in range(0, len(n), 2):
#     print(n[i])

# 2. Write a Python code to accept a integer list from the user and display numbers divisible by 5.
# Input: ls = [10, 20, 33, 46, 55]
# Output:
# 10
# 20
# 55
# 3.

# Program:

# A = input("Enter a list: ")
# B = list(map(int, A.split()))
# print("Numbers divisible by 5 are:")
# for num in B:
#     if num % 5 == 0:
#         print(num)

# 3.Write the program for following.
# Input: “a3b2c4”
# Output: “aaabbcccc”

# Program:

# a = input("Enter the Encoded string: ")
# result = ""
# for i in range(0, len(a), 2):
#     char = a[i]
#     count = int(a[i + 1])
#     result += char * count
# print(result)

# 4. Write a Python program to accept a number from a user and calculate the sum of all
# numbers from 1 to a given number
# Input: 10
# Output: 55 #(1+2+3+4+5+6+7+8+9+10)

# Program:

# n = int(input("Enter a number: "))
# total_sum = 0
# for i in range(1, n + 1):
#     total_sum += i
# print(f"Sum of all numbers from 1 to {n} is: {total_sum}")

# 5: Create a new string made of the first, middle, and last characters of each input string
# Input: s1 = "America"
# s2 = "Japan"
# output: “AJrpan”

# Program:

# s1 = input("Enter the first string: ")
# s2 = input("Enter the second string: ")
# def FML(s):
#     first = s[0]
#     middle = s[len(s) // 2]
#     last = s[-1]
#     return first + middle + last
# result = FML(s1) + FML(s2)
# print("New string:", result)

# (15.10.2024)

# 1.
# https://www.geeksforgeeks.org/problems/print-the-pattern-set-1/1?page=1&category=pattern-printi
# ng&sortBy=submissions

# Program:

# def printPat(n):
#     #Code here
#     for i in range(n,0,-1):
#         for j in range(n,0,-1):
#             print(f"{j} "* i,end="")
#         print("$",end="")
# #{ 
#  # Driver Code Starts
# if __name__ == '__main__':
#     t = int(input())
#     for i in range(t):
#         n = int(input())
#         printPat(n)
#         print()
# # } Driver Code Ends

# (16.10.2024)

# 2.
# https://www.geeksforgeeks.org/problems/middle-pattern/1?page=1&category=pattern-printing&sort
# By=submissions

# Program:

# method prints the given pattern in a single line 
# def printPattern(str):
#     # Your code goes here 
#     n = len(str)
#     mid = n // 2
#     result = []
#     for i in range(mid, n):
#         result.append(str[mid:i+1] + "$")
#     for i in range(mid - 1, -1, -1):
#         result.append(str[mid] + str[mid + 1:] + str[:mid - i] + "$")
#     print(' '.join(result))
# #{ 
#  # Driver Code Starts
# # Your Code goes here
# if __name__=='__main__':
#     n = int(input())
#     for i in range(n):
#         str = input().strip()
#         printPattern(str)
# contributed by: Harshit Sidhwa
# } Driver Code Ends

# (20.10.2024)

# Assignment-4 : 21 Patterns