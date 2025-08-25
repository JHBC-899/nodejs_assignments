import mysql from "mysql2/promise";


async function connectDB() {
  return await mysql.createConnection({
    host: "localhost",
    user: "root",       
    password: "P@ssword@2025",
    database: "employeedb"
  });
}

async function runCRUD() {
  const db = await connectDB();
  console.log("Connected to MySQL");

 
  const [insertResult] = await db.execute(
    "INSERT INTO employees (name, email, department) VALUES (?, ?, ?)",
    ["Alice", "alice@example.com", "HR"]
  );
  console.log("Employee Added:", insertResult.insertId);

 
  const [rows] = await db.execute("SELECT * FROM employees");
  console.log("Employees:", rows);

  
  await db.execute(
    "UPDATE employees SET department = ? WHERE id = ?",
    ["Finance", insertResult.insertId]
  );
  console.log("Employee Updated");

  
  await db.execute("DELETE FROM employees WHERE id = ?", [insertResult.insertId]);
  console.log("Employee Deleted");

  
  await db.end();
  console.log(" Connection Closed");
}


runCRUD().catch(err => console.error("Error:", err));
