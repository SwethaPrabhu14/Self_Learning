import sqlite3

# Database Setup
def setup_database():
    conn = sqlite3.connect('student_management.db')
    cursor = conn.cursor()
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        age INTEGER NOT NULL,
        grade TEXT NOT NULL,
        contact TEXT
    )
    ''')
    conn.commit()
    conn.close()


# Add a New Student
def add_student(name, age, grade, contact):
    conn = sqlite3.connect('student_management.db')
    cursor = conn.cursor()
    cursor.execute('''
        INSERT INTO students (name, age, grade, contact) 
        VALUES (?, ?, ?, ?)
    ''', (name, age, grade, contact))
    conn.commit()
    conn.close()
    print("\nStudent added successfully!")


# View All Students
def view_students():
    conn = sqlite3.connect('student_management.db')
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM students')
    rows = cursor.fetchall()
    conn.close()
    
    if rows:
        print("\nAll Students:")
        print("ID | Name | Age | Grade | Contact")
        print("-" * 40)
        for row in rows:
            print(f"{row[0]:<3}| {row[1]:<12} | {row[2]:<3} | {row[3]:<5} | {row[4]}")
    else:
        print("\nNo students found.")


# Update a Student
def update_student(student_id, name=None, age=None, grade=None, contact=None):
    conn = sqlite3.connect('student_management.db')
    cursor = conn.cursor()
    
    # Build query dynamically
    query = 'UPDATE students SET '
    params = []
    if name:
        query += 'name = ?, '
        params.append(name)
    if age:
        query += 'age = ?, '
        params.append(age)
    if grade:
        query += 'grade = ?, '
        params.append(grade)
    if contact:
        query += 'contact = ?, '
        params.append(contact)
    query = query.rstrip(', ') + ' WHERE id = ?'
    params.append(student_id)
    
    cursor.execute(query, params)
    conn.commit()
    conn.close()
    print("\nStudent updated successfully!")


# Delete a Student
def delete_student(student_id):
    conn = sqlite3.connect('student_management.db')
    cursor = conn.cursor()
    cursor.execute('DELETE FROM students WHERE id = ?', (student_id,))
    conn.commit()
    conn.close()
    print("\nStudent deleted successfully!")


# Main Menu
def main():
    setup_database()
    
    while True:
        print("\nStudent Management System")
        print("1. Add Student")
        print("2. View Students")
        print("3. Update Student")
        print("4. Delete Student")
        print("5. Exit")
        
        choice = input("\nEnter your choice: ")
        
        if choice == '1':
            name = input("Enter name: ")
            age = int(input("Enter age: "))
            grade = input("Enter grade: ")
            contact = input("Enter contact: ")
            add_student(name, age, grade, contact)
        elif choice == '2':
            view_students()
        elif choice == '3':
            student_id = int(input("Enter student ID to update: "))
            name = input("Enter new name (Updated): ") or None
            age = input("Enter new age (Updated): ") or None
            grade = input("Enter new grade (Updated): ") or None
            contact = input("Enter new contact (Updated): ") or None
            
            # Convert age to int if provided
            age = int(age) if age else None
            
            update_student(student_id, name, age, grade, contact)
        elif choice == '4':
            student_id = int(input("Enter student ID to delete: "))
            delete_student(student_id)
        elif choice == '5':
            print("Exiting the program. Goodbye!")
            break
        else:
            print("Invalid choice. Please try again.")
            

# Run the program
if __name__ == '__main__':
    main()