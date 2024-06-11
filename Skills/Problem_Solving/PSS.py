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

# def gcd(a, b):
#     while b:
#         a, b = b, a % b
#     return a
# def find_gcd(numbers):
#     result = numbers[0]
#     for i in range(1, len(numbers)):
#         result = gcd(result, numbers[i])
#     return result
# if __name__ == "__main__":
#     num_inputs = int(input("Enter the number of inputs: "))
#     inputs = []
#     for i in range(num_inputs):
#         num = int(input(f"Enter number {i+1}: "))
#         inputs.append(num)   
#     result = find_gcd(inputs)
#     print("The GCD of the given numbers is:", result)



# 7.Print all divisors of a number:

# def print_divisors(n):
#     divisors=[]
#     for i in range(1, n + 1):
#         if(n%i==0):
#             divisors.append(i)
#     return divisors
# number = int(input("Enter a number: "))
# print("Divisors of",number,"are:",print_divisors(number))