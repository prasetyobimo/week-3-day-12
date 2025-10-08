import express from 'express'
import pkg from 'pg';
const { Pool } = pkg;

// UNTUK KONEKSI KE DATABASE
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'personal_web',
  password: 'bimo',
  port: 5432,
});

const app = express();
const port = 2004;

app.set('view engine', 'hbs');
app.set('views', 'src/views');

app.use('/assets', express.static('src/assets'));

// MIDDLEWARE
app.use(express.urlencoded({ extended: true })); // PARSING FORM

// req => dari client ke server
// res => dari server ke client

// JIKA DENGAN FILE HBS YANG KITA BUAT DENGAN RENDER =========================================>

let message = null; // pesan sukses setelah tambah data

app.get('/home', (req, res) => {
  res.render('index')
});

    app.get('/contact', (req, res) => {
  res.render('contact')
});

app.get('/detail-project', (req, res) => {
  res.render('detail-project')
});

// READ DATA (MENAMPILKAN SEMUA PROJECT)====================================================>
app.get("/myproject", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM projects ORDER BY id DESC");
    const projects = result.rows;
    res.render("myproject", { projects });
  } catch (err) {
    console.error(err);
    res.send("Error saat ambil data dari database");
  }
});

// DETAIL PROJECT CREATE DATA (TAMBAH PROJECT BARU)==========================================>
app.post("/myproject", async (req, res) => {
  const { projectName, description } = req.body;
  try {
    await pool.query(
      "INSERT INTO projects (name, description) VALUES ($1, $2)",
      [projectName, description]
    );
    res.redirect("/myproject");
  } catch (err) {
    console.error(err);
    res.send("Gagal menambahkan data ke database");
  }
});

// DELETE PROJECT
app.post("/delete-project/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM projects WHERE id = $1", [id]);
    res.redirect("/myproject");
  } catch (err) {
    console.error(err);
    res.send("Gagal menghapus project");
  }
});

app.get("/detail-project/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("SELECT * FROM projects WHERE id = $1", [id]);
    const project = result.rows[0];

    if (!project) {
      return res.send("Project tidak ditemukan");
    }

    res.render("detail-project", { project });
  } catch (err) {
    console.error(err);
    res.send("Error saat ambil detail project");
  }
});

// JIKA DENGAN FILE HBS YANG KITA BUAT DENGAN RENDER ========================================>

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});
