# 1.

# n=4
# for i in range(1,n+1):
#     print("*"*i)

# 2.

# n=4
# for i in range(1,n+1):
#     for j in range(n):
#         print("*",end=" ")
#     print()

# 3.
    
# n=5
# for i in range(1,n+1):
#     for j in range(1,i+1):
#         print(j,end="")
#     print()
    
# 4.

# n=5
# for i in range(1,n+1):
#     for j in range(1,i+1):
#         print(i,end="")
#     print()

# 5.
    
# n=5
# for i in range(1,n+1):
#     for j in range(i-1,n):
#         print("*",end="")
#     print()
 
# 6. 
  
# n=6
# for i in range(0,n+1):
#     for j in range(1,n-i):
#         print(j,end="")
#     print()
    
# 7.

# n=3
# char=97
# for i in range(n):
#     for j in range(3):
#         print(chr(char+i),end=" ")
#     print()

# (15.10.2024)
    
# 8.

# n=5
# for i in range(n):
#     # print(" "*(n-1),end=" ")
#     # n=n-1
    
#     # print(" "*(n-i),end=" ")
    
#     # for k in range(n-1):
#     #     print(" ",end=" ")
#     # n=n-1
#     for j in range((i*2)+1):
#         print("*",end=" ")
#     print()

# 9.

# n=5
# for i in range(n+1):
#     for k in range(n):
#         print(" ",end=" ")
#     n=n-1
#     for j in range((i*2)+1):
#         print("*",end=" ")
#     print()

# 10.

# n=5
# k=0
# for i in range(n,0,-1):
#     # print(" "*k,end=" ")
#     # k=k+1
    
#     for l in range(k):
#         print(" ",end=" ")
#     k=k+1
    
#     for j in range((i*2)-1):
#         print("*",end=" ")
#     print()
    
# 11.

# n=5
# for i in range(n+1):
#     for k in range(n):
#         print(" ",end=" ")
#     n=n-1
#     for j in range((i*2)+1):
#         print("*",end=" ")
#     print()
# nn=5
# kk=1
# for ii in range(nn,0,-1):
#     for l in range(kk):
#         print(" ",end=" ")
#     kk=kk+1
#     for jj in range((ii*2)-1):
#         print("*",end=" ")
#     print()

# (16.10.2024)

# [geeksforgeeks-Prblm]

# str="Program"
# l=len(str)
# mid=(l//2)
# ans=" "
# ls=[]
# for i in range(mid,l):
#     ans+=str[i]
#     ls.append(ans+"$")
# for i in range(0,mid):
#     ans+=str[i]
#     ls.append(ans+"$")
# print(" ".join(ls))

# 12.

# n=5
# for i in range(1,n+1):
#     for j in range(i):
#         print("*",end=" ")
#     print()
# for i in range(n):
#     for j in range(n-i-1):
#         print("*",end=" ")
#     print()

# n=5
# for i in range(1,n+1):
#     for j in range(i):
#         print("*",end=" ")
#     print()
# for i in range(1,n):
#     for j in range(n-i):
#         print("*",end=" ")
#     print()

# 13.

# n=5
# start=0
# for i in range(1,n+1):
#     if i%2==0:
#         start=0
#     else:
#         start=1
#     for j in range(i):
#         print(start,end=" ")
#         start=1-start
#     print()

# 14.

# n=5
# start=1
# for i in range(1,n+1):
#     for j in range(i):
#         print(start,end=" ")
#         start+=1
#     print()

# 15.

# n=4
# space=2*(n-1)
# for i in range(1,n+1):
#     for j in range(1,i+1):
#         print(j,end="")
#     print(" "*space,end=" ")
#     for j in range(i,0,-1):
#         print(j,end="")
#     print()
#     space-=2

# (17.10.2024)

# 16.

# n=5
# for i in range(1,n+1):
#     letter="A" #->65
#     for j in range(i):
#         print(letter,end="")
#         letter=chr(ord(letter)+1) 
#     print()

# 17.

# n=5
# for i in range(n):
#     letter="A"
#     for j in range(n-i):
#         print(letter,end="")
#         letter=chr(ord(letter)+1)
#     print()

# 18.

# n=5
# letter="A"
# for i in range(1,n+1):
#     for j in range(i):
#         print(letter,end="")
#     letter=chr(ord(letter)+1)
#     print()

# 19.

# n=4
# for i in range(1,n+1):
#     letter="A"
#     reverseString=""
#     for _ in range(n-i):
#         print(" ",end="")
#     for j in range(i):
#         print(letter,end="")
#         reverseString+=letter
#         letter=chr(ord(letter)+1)
#     print(reverseString[:len(reverseString)-1][::-1],end="")
#     print()

# Trick[interview]

# n=int(input("Enter a number:"))
# expected_output=["Even","Odd"]
# print(expected_output[n%2])

# 20.

# n = 5
# letter = "E"
# for i in range(n,0,-1): 
#     current_letter=letter
#     for j in range(n-i+1):
#         print(current_letter,end="")
#         current_letter=chr(ord(current_letter)+1)
#     print()
#     letter=chr(ord(letter)-1)

# (18.10.2024)

# 21.

# n=5
# num=0
# for i in range(n):
#     print("*"*(n-i),end="")
#     print(" "*num,end="")
#     print("*"*(n-i),end="")
#     num+=2
#     print()
# space=(n-1)*2-2
# for i in range(n-1):
#     print("*"*(i+2),end="")
#     print(" "*space,end="")
#     print("*"*(i+2),end="")
#     space-=2
#     print()   

# (19.10.2024)

# Discussion Session

# (21.10.2024)

# 22.

# n=6
# space=2*n-2
# for i in range(1,2*n):
#     star=i
#     if i>n:
#         star=2*n-i
#     for j in range(1,star+1):
#         print("*",end="")
#     for j in range(space):
#         print(" ",end="")
#     for j in range(1,star+1):
#         print("*",end="")
#     print()
#     if i<n:
#         space-=2
#     else:
#         space+=2

# 23.

# n=6
# for i in range(n):
#     for j in range(n):
#         if i==0 or j==0 or i==n-1 or j==n-1:
#             print("*",end="")
#         else:
#             print(" ",end="")
#     print()

# (22.10.2024)

# 24.

# n=4
# for i in range(0, n*2-1):
#     for j in range(0,n*2-1):
#         # print(i,j,end=" ",sep="")
#         # print((n*2)-2-i,(n*2)-2-j,sep="",end="|")
#         temp=min(i,j,(n*2)-2-i,(n*2)-2-j)
#         # print(temp,end=" ")
#         print(n-temp,end=" ")
#     print()

# (23.10.2024)

# 25.Count Digits:

# def last_digit(n):
#     count=0
#     temp=n
#     while temp>0:
#         temp//=10
#         # print(temp)
#         count+=1  
#         # print(count) 
#     return count
# # num=int(input("Enter a number: "))
# num=12345
# result=last_digit(num)
# print("Last digit is:",result) 

# 26.Reverse Number:

# def reverse_number(n):
#     reversed_num=0
#     while n>0:
#         digit=n%10
#         reversed_num=reversed_num*10+digit
#         n//=10
#     return reversed_num
# # num=int(input("Enter a number: "))
# num=12345
# result=reverse_number(num)
# print("Reversed number is:",result)

# (24.10.2024)

# 27.Palindrome Number:

# def is_palindrome(num):
#     original = num
#     reversed_num = 0
#     while num > 0:
#         digit = num % 10
#         reversed_num = reversed_num * 10 + digit
#         num //= 10   
#     return original == reversed_num
# number = 121
# print(is_palindrome(number))

# 28.GCD:
                               
# def find_gcd(a,b):
#     gcd = 1
#     for i in range(1,min(a,b) + 1):
#         if a%i==0 and b%i==0:
#             gcd = i
#     return gcd
# if __name__ == "__main__":
#     a,b = 20,15
#     gcd = find_gcd(a,b)
#     print("GCD of",a, "and",b, "is:", gcd)  

# 29.LCM:

# def find_lcm(a, b):
#     lcm = (a*b) 
#     return lcm
# if __name__ == "__main__":
#     a,b = 20,15
#     lcm = find_lcm(a,b)
#     print("LCM of",a, "and",b, "is:", lcm)
#     # TC = o(1) SC = o(1)

# (28.10.2024)

# 30.Armstrong:

# def is_armstrong(num):
#     original = num
#     sum = 0
#     count = len(str(num))
#     while num > 0:
#         digit = num % 10
#         sum += digit ** count
#         num //= 10
#     return original == sum
# num = 153
# print(is_armstrong(num))

# 31.Print all divisors

# def print_divisors(n):
#     for i in range(1, n+1):
#         if n % i == 0:
#             print(i)
# num = 36
# print_divisors(num)

# n=36
# ls=[]
# for i in range(1, n+1):
#     if n % i == 0:
#         ls.append(i)
# print(ls)
# # print(*ls)
# # for i in ls:
# #     print(i, end=" ")

# n=36
# i=1
# ls=[]
# while(i*i<=n):
#     if(n%i==0):
#         ls.append(i)
#         if(i!=n//i):
#             ls.append(n//i)
#     i+=1
# ls.sort()
# print(ls)

# (29.10.2024)

# 32.Prime number:

# def is_prime(n):
#     if n == 1:
#         return "Neither Prime number nor composite"
#     else:
#         for i in range(2,num):
#         # for i in range(2,(num//2)+1):
#         # for i in range(2, int(n**0.5) + 1):
#             if n % i == 0:
#                 return "Composite number"
#         return "Prime number"
# num=3
# print(is_prime(num))
#     # TC= O(n) SC= O(1) : O(n/2),O(1) : O(sqrt(n)),O(1)=> Input and Auxiliary Space.

# (4.11.2024)

# Recursive:

# def display(n):
#     print("*")
#     n=n+1
#     if(n==5):
#         return
#     display(n)
# n=0
# display(n)

# 33.Print the number in Recursive:

# def display(n):
#     print(n)
#     n=n+1
#     if(n==5):
#         return
#     display(n)
# n=0
# display(n)

# 34.Print your Name in Recursive:

# def display(n):
#     print("Swey")
#     n=n+1
#     if(n==10):
#         return
#     display(n)
# n=0
# display(n)

# 35.Print 1 to N times:

# def display(n):
#     print(n)
#     n=n+1
#     if(n==10):
#         return
#     display(n)
# n=1
# display(n)

# 36.Print N to 1:

# def display(n):
#     print(n)
#     n=n-1
#     if(n==0):
#         return
#     display(n)
# n=10
# display(n)

# 37.Sum of first N numbers:

# def display(n,s):
#     s=s+n
#     n=n+1
#     print(s)
#     if(n==6):
#         return s
#     display(n,s)
# n=1
# s=0
# a=display(n,s)
# n=5

# 38.Factorial:

# def display(n,s):
#     s=s*n
#     n=n+1
#     print(s,n)
#     if(n==6):
#         return s
#     display(n,s)
# n=1
# s=1
# a=display(n,s)
# n=5

# (5.11.2024)

# 39.Reverse an array:

# def reverse_array(arr,start,end):
#     if start>=end:
#         return
#     arr[start],arr[end] = arr[end],arr[start]
#     reverse_array(arr,start+1,end-1)
# arr = [1, 2, 3, 4, 5]
# reverse_array(arr,0,len(arr)-1)
# print(arr)

# def reverse_array(arr,n):
#     if n==0:
#         return []
#     return [arr[n-1]]+reverse_array(arr,n -1)
# arr = [1, 2, 3, 4, 5]
# reversed_arr = reverse_array(arr,len(arr))
# print(reversed_arr)

# 40.Palindrome A String:

# def is_palindrome(s,start,end):
#     if start>=end:
#         return True
#     if s[start]!=s[end]:
#         return False
#     return is_palindrome(s,start+1,end-1)
# s = "LOKIKOL"
# print(is_palindrome(s,0,len(s)-1))

# def is_palindrome(s,n):
#     if n>=1:
#         if s[0]!=s[n-1]:
#             return False
#         return is_palindrome(s[1:-1],n-2)
#     return True
# s = "SWEYEWS"
# print(is_palindrome(s,len(s)))

# 41.Fibonacci Series:

# def fibonacci(n):
#     if n<=1:
#         return n
#     else:
#         return fibonacci(n-1) + fibonacci(n-2)
# n=6
# print(fibonacci(n))

# (6.11.2024)

# Hashing:

# 1.

# ls=[1,2,1,3,2]
# tar=int(input("Enter a Target Number:"))
# count=0
# for i in ls:
#     if i==tar:
#         count+=1
# print("Count of",tar,"is",count)

# 2.

# ls=[1,2,1,2,4,6,6,6,3,2]
# n=max(ls)+1
# hash_ls=[0]*n
# print(hash_ls)
# for i in ls:
#     hash_ls[i]+=1
# print(hash_ls)
# tar=5
# for i in range(tar):
#     num=int(input("Enter no:"))
#     print(hash_ls[num])

# 3.

# x="absdaasasf"
# tar=input("Enter char:")
# count=0
# for i in x:
#     if i==tar:
#         count+=1
# print(count)

# 4.

# str="abcansbsssaarz"
# tar="s"
# hs_ls=[0]*26
# for i in str:
#     hs_ls[ord(i)-97]+=1
# print(hs_ls[ord(tar)-97])

# (7.11.2024)

# 1.

# arr = [10, 1, 10, 9, 4]
# fc = dict()
# for i in arr:
#     if i not in fc:
#         fc[i] = 1
#     else:
#         fc[i] += 1
# print(fc)
# max_val = max(fc.values())
# for element in fc:
#     if fc[element] == max_val:
#         print("Max val:", element)
#         break

# (11.11.2024)

# 1.Pattern

# 2.Prime Factor













