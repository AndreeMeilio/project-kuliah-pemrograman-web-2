import express from "express"

const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.writeHead(200, {"content-type": "text/html"})
  res.end(
    `
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mobile Development</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: Arial, sans-serif;
    }

    body {
      background-color: #f4f6f9;
      color: #333;
    }

    header {
      background-color: #1e88e5;
      color: white;
      padding: 20px 10%;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    header h1 {
      font-size: 24px;
    }

    nav a {
      color: white;
      text-decoration: none;
      margin-left: 20px;
      font-weight: 500;
    }

    .hero {
      padding: 80px 10%;
      text-align: center;
      background: linear-gradient(to right, #1e88e5, #42a5f5);
      color: white;
    }

    .hero h2 {
      font-size: 40px;
      margin-bottom: 20px;
    }

    .hero p {
      font-size: 18px;
      margin-bottom: 30px;
    }

    .hero button {
      padding: 12px 25px;
      font-size: 16px;
      border: none;
      border-radius: 5px;
      background-color: white;
      color: #1e88e5;
      cursor: pointer;
      font-weight: bold;
      transition: 0.3s;
    }

    .hero button:hover {
      background-color: #e3f2fd;
    }

    .features {
      padding: 60px 10%;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
    }

    .feature-card {
      background-color: white;
      width: 30%;
      padding: 25px;
      margin-bottom: 20px;
      border-radius: 8px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.05);
      text-align: center;
    }

    .feature-card h3 {
      margin-bottom: 15px;
      color: #1e88e5;
    }

    .about {
      padding: 60px 10%;
      background-color: #ffffff;
      text-align: center;
    }

    .about h2 {
      margin-bottom: 20px;
    }

    .about p {
      max-width: 700px;
      margin: auto;
      line-height: 1.6;
    }

    footer {
      background-color: #1e88e5;
      color: white;
      text-align: center;
      padding: 20px;
      margin-top: 40px;
    }

    @media(max-width: 768px) {
      .features {
        flex-direction: column;
        align-items: center;
      }

      .feature-card {
        width: 90%;
      }

      header {
        flex-direction: column;
      }

      nav {
        margin-top: 10px;
      }
    }
  </style>
</head>
<body>

  <header>
    <h1>Andree Meilio Caniago</h1>
    <nav>
      <a href="#">Home</a>
      <a href="#features">Features</a>
      <a href="#about">About</a>
      <a href="#">Contact</a>
    </nav>
  </header>

  <section class="hero">
    <h2>Build Powerful Mobile Applications</h2>
    <p>Kembangkan aplikasi Android & iOS modern dengan performa tinggi dan desain menarik.</p>
    <button>Mulai Sekarang</button>
  </section>

  <section id="features" class="features">
    <div class="feature-card">
      <h3>Cross Platform</h3>
      <p>Satu codebase untuk Android dan iOS menggunakan teknologi modern.</p>
    </div>

    <div class="feature-card">
      <h3>High Performance</h3>
      <p>Aplikasi cepat, ringan, dan responsif untuk pengalaman terbaik pengguna.</p>
    </div>

    <div class="feature-card">
      <h3>Modern UI/UX</h3>
      <p>Desain antarmuka yang bersih, intuitif, dan sesuai standar industri.</p>
    </div>
  </section>

  <section id="about" class="about">
    <h2>Tentang Mobile Development</h2>
    <p>
      Mobile development adalah proses membangun aplikasi untuk perangkat mobile seperti smartphone dan tablet.
      Dengan teknologi seperti Flutter, React Native, atau native development, kita dapat menciptakan aplikasi
      yang powerful dan scalable untuk berbagai kebutuhan bisnis maupun personal.
    </p>
  </section>

  <footer>
    <p>&copy; 2026 Andree Meilio Caniago. All rights reserved.</p>
  </footer>

</body>
</html>
    `
  )
})

app.get('/AboutMe', (req, res) => {
  res.writeHead(200, {"content-type": "text/html"})
  res.end(
    `
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>About Me - Mobile Developer</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: Arial, sans-serif;
    }

    body {
      background-color: #f4f6f9;
      color: #333;
    }

    header {
      background-color: #1e88e5;
      color: white;
      padding: 20px 10%;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    header h1 {
      font-size: 24px;
    }

    nav a {
      color: white;
      text-decoration: none;
      margin-left: 20px;
      font-weight: 500;
    }

    .hero {
      background: linear-gradient(to right, #1e88e5, #42a5f5);
      color: white;
      text-align: center;
      padding: 60px 10%;
    }

    .hero h2 {
      font-size: 36px;
      margin-bottom: 10px;
    }

    .hero p {
      font-size: 18px;
    }

    .about-container {
      padding: 60px 10%;
      display: flex;
      gap: 40px;
      align-items: center;
      flex-wrap: wrap;
    }

    .profile-img {
      flex: 1;
      text-align: center;
    }

    .profile-img img {
      width: 250px;
      border-radius: 50%;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }

    .about-text {
      flex: 2;
    }

    .about-text h3 {
      margin-bottom: 15px;
      color: #1e88e5;
    }

    .about-text p {
      line-height: 1.6;
      margin-bottom: 15px;
    }

    .skills {
      margin-top: 20px;
    }

    .skills span {
      display: inline-block;
      background-color: #e3f2fd;
      color: #1e88e5;
      padding: 8px 15px;
      border-radius: 20px;
      margin: 5px 5px 0 0;
      font-size: 14px;
    }

    footer {
      background-color: #1e88e5;
      color: white;
      text-align: center;
      padding: 20px;
      margin-top: 40px;
    }

    @media(max-width: 768px) {
      .about-container {
        flex-direction: column;
        text-align: center;
      }
    }
  </style>
</head>
<body>

  <header>
    <h1>Andree Meilio Caniago</h1>
    <nav>
      <a href="index.html">Home</a>
      <a href="#">About</a>
      <a href="#">Contact</a>
    </nav>
  </header>

  <section class="hero">
    <h2>About Me</h2>
    <p>Passionate Mobile Developer & Tech Enthusiast</p>
  </section>

  <section class="about-container">
    <div class="profile-img">
      <img src="https://via.placeholder.com/250" alt="Profile Picture">
    </div>

    <div class="about-text">
      <h3>Hello, I'm a Mobile Developer</h3>
      <p>
        Saya adalah seorang developer yang berfokus pada pengembangan aplikasi mobile modern 
        menggunakan teknologi seperti Flutter dan REST API. Saya memiliki minat dalam 
        clean architecture, scalable system, dan UI/UX yang optimal.
      </p>
      <p>
        Saat ini saya terus mengembangkan skill dan membangun project sebagai portfolio 
        untuk meningkatkan kualitas serta kesiapan profesional di industri teknologi.
      </p>

      <div class="skills">
        <span>Flutter</span>
        <span>Dart</span>
        <span>REST API</span>
        <span>Firebase</span>
        <span>Clean Architecture</span>
      </div>
    </div>
  </section>

  <footer>
    <p>&copy; 2026 Andree Meilio Caniago. All rights reserved.</p>
  </footer>

</body>
</html>  

    `
  )
})

// API USER NAMA
app.get("/user/andree", (req, res) => {
  res.status(200).send("Andree Meilio Caniago")
})

app.post("/user/andree", (req, res) => {
  res.status(201).send(`Nama Andree Meilio Caniago berhasil disimpan`)
})

app.put("/user/andree", (req, res) => {
  res.status(200).send("Nama Andree Meilio Caniago berhasil diubah")
})

app.delete("/user/andree", (req, res) => {
  res.status(200).send("Nama Andree Meilio Caniago berhasil dihapus")
})

app.patch("/user/andree", (req, res) => {
  res.status(200).send("Nama Andree Meilio Caniago berhasil di patch")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})