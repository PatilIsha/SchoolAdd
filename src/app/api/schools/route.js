import mysql from "mysql2/promise";

// POST → Add new school
export async function POST(req) {
  try {
    const body = await req.json();

    const connection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "", // default in XAMPP
      database: "schooldb",
    });

    const [result] = await connection.execute(
      "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [
        body.name,
        body.address,
        body.city,
        body.state,
        body.contact,
        body.image,
        body.email_id,
      ]
    );

    connection.end();

    return new Response(JSON.stringify({ success: true, id: result.insertId }), {
      status: 200,
    });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
    });
  }
}

// GET → Fetch all schools
export async function GET() {
  try {
    const connection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "",
      database: "schooldb",
    });

    const [rows] = await connection.execute("SELECT * FROM schools");
    connection.end();

    return new Response(JSON.stringify(rows), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
    });
  }
}
