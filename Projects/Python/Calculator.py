def calculator(choice, num1, num2):
    if choice == 1:
        return num1 + num2
    elif choice == 2:
        return num1 - num2
    elif choice == 3:
        return num1 * num2
    elif choice == 4:
        if num2 != 0:
            return num1 / num2
        return "Error: division by zero"
    return "Invalid choice"

print("1. Addition")
print("2. Subtraction")
print("3. Multiplication")
print("4. Division")

num1 = int(input("Enter Num1: "))
num2 = int(input("Enter Num2: "))
choice = int(input("Enter your choice (1-4): "))
    
result = calculator(choice, num1, num2)
print("Result:", result)