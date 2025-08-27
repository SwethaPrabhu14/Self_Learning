# Agentic AI Developer Lifecycle Orchestrator
# This multi-agent system automates the software development process using CrewAI.
# Agents: Planner, Coder, Tester, Documenter

from crewai import Agent, Task

# Define the Planner Agent
planner_agent = Agent(
    role="Planner",
    goal="Break down a high-level software request into a detailed, step-by-step plan.",
    backstory="You are an expert software architect skilled at analyzing requirements and creating actionable plans.",
)

# Task for the Planner Agent
plan_task = Task(
    description="Analyze the user request and create a detailed plan in JSON format: {'plan': [{'task': '...', 'description': '...'}, ...]}",
    expected_output="A structured plan for the requested software project.",
    agent=planner_agent,
)

# Define the Coder Agent
coder_agent = Agent(
    role="Coder",
    goal="Write clean, commented Python code based on the provided plan.",
    backstory="You are a senior Python developer who writes readable, well-documented code.",
)

# Task for the Coder Agent
code_task = Task(
    description="Take each step from the plan and generate Python code with detailed comments.",
    expected_output="Python source code files implementing the plan.",
    agent=coder_agent,
)

# Define the Tester Agent
tester_agent = Agent(
    role="Tester",
    goal="Automatically write and run unit tests for the generated code.",
    backstory="You are a QA engineer who ensures all code is tested using pytest.",
)

# Task for the Tester Agent
test_task = Task(
    description="Generate pytest unit tests for the code and report results.",
    expected_output="A test file and a summary of test results.",
    agent=tester_agent,
)

# Define the Documenter Agent
documenter_agent = Agent(
    role="Documenter",
    goal="Create a README.md and add inline comments to the codebase.",
    backstory="You are a technical writer who documents software projects for clarity and usability.",
)

# Task for the Documenter Agent
doc_task = Task(
    description="Write a README.md summarizing the project and add inline comments to the code.",
    expected_output="A README.md file and commented code.",
    agent=documenter_agent,
)
