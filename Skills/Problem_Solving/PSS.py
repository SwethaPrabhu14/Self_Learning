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
#     start = 0
#     end = number
#     ans = 0
#     while(start <= end):
#         print("Start value is:",start,"End Value is:",end)
#         mid = (start + end) // 2
#         print("Midd value is:",mid)
        
#         if (mid * mid == number):
#             ans = mid
#             break
        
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
# for i in range(1, num):
# 	if(num % i == 0):
# 		print("Divisors of" ,num,"is",i)
# 		Sum = Sum + i
# 		print("The Sum of the Values",i,"is:",Sum)
# if (Sum == num):
# 	print(num,"is a Perfect Number")
# else:
# 	print(num,"is not a Perfect Number")