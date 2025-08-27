from agents import plan_task, code_task, test_task, doc_task

def main():
    user_prompt = input("Enter your project request: ")
    # 1. Planner Agent
    plan = plan_task.run(user_prompt)
    print("Plan:", plan)

    # 2. Coder Agent
    code = code_task.run(plan)
    with open("app.py", "w") as f:
        f.write(code)
    print("Code generated and saved to app.py")

    # 3. Tester Agent
    tests = test_task.run(code)
    with open("test_app.py", "w") as f:
        f.write(tests)
    print("Tests generated and saved to test_app.py")

    # 4. Documenter Agent
    readme = doc_task.run(code)
    with open("README.md", "w") as f:
        f.write(readme)
    print("README generated and saved to README.md")

if __name__ == "__main__":
    main()