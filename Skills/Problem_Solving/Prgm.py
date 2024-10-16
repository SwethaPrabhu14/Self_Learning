# def find3Numbers(arr, n, x):
#         print(arr)
#         # Your Code Here
        
#         # count = 0
#         # for i in range(n):
#         #     for j in range(i+1, n):
#         #         for k in range(j+1, n):
#         #             if arr[i] + arr[j] + arr[k] == x:
#         #                 count += 1
#         #                 return True
#         # return False
#         # '''if count == 0:
#         #     print("No triplets found.")
#         # else:
#         #     print(f"{count}")'''
        
#         count = 0
#         for i in range(n - 2):
#             left = i + 1
#             right = n-1
#             print(f"itr {i}->",left,right, arr[i:(right+1)])

#             while left < right:
#                 current_sum = arr[i] + arr[left] + arr[right]
#                 print(f"left {left},right {right},current_sum: {current_sum}")
#                 if current_sum == x:
#                     count += 1
#                     left += 1
#                     right -= 1
#                 elif current_sum < x:
#                     left += 1
#                 else:
#                     right -= 1
# find3Numbers([1,4,45,6,10,8],6,13)