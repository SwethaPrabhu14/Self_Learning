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



#4.Reverse a Number:

# def reverse_number(number):
#    reversed_num=0
#    while (number>0):
#        remainder=number%10
#        reversed_num=(reversed_num * 10)+remainder
#        number=number//10
#    return reversed_num
# number = int(input("Enter a number: "))
# print("Reversed number:",reverse_number(number))



# (19.04.2024)
#5.Find Power of a number:

# def power(base, exponent):
#     result=1
#     if(exponent==0):
#         return 1
#     elif(exponent<0):
#         for i in range(abs(exponent)):
#             result/=base
#     else:
#         for i in range(exponent):
#             result*=base
#     return result
# base=float(input("Enter the base number: "))
# exponent=int(input("Enter the exponent: "))
# print("Result:",power(base,exponent))



#(23.04.2024)
# 6.Greatest Common divisor(GCD):

# def gcd(a,b):
#     while(b!= 0):
#         a,b = b,a % b
#     return a
# num1 = int(input("Enter the first number: "))
# num2 = int(input("Enter the second number: "))
# print("GCD of",num1,"and",num2,"is:",gcd(num1, num2))



# 7.Print all divisors of a number:

# def print_divisors(n):
#     divisors=[]
#     for i in range(1, n + 1):
#         if(n%i==0):
#             divisors.append(i)
#     return divisors
# number = int(input("Enter a number: "))
# print("Divisors of",number,"are:",print_divisors(number))