import './App.css'

function getZodiacSign(birthDate) {
  const month = birthDate.getMonth() + 1; // index dimulai dari 0 jadi plus 1
  const day = birthDate.getDate();

  const cutoffDays = [20, 19, 21, 20, 21, 21, 23, 23, 23, 23, 22, 22];
  
  const signs = [
    "Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini", 
    "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn"
  ];

  return (day < cutoffDays[month - 1]) ? signs[month - 1] : signs[month];
}

function showZodiacSign(date){
  const zodiac = getZodiacSign(date);
  alert(`Your zodiac is: ${zodiac}`);
}

function App() {
  const name = "Andree Meilio Caniago";
  const pekerjaan = "Mencari Pekerjaan";
  const tanggalLahir = new Date(2004, 4, 24);
  const urlProfilePicture = "https://avatars.githubusercontent.com/u/71306267?v=4";

  const listFavoriteFilm = [
    {
      "name": "Interstellar",
      "tahun": 2014,
      "url_poster": "https://upload.wikimedia.org/wikipedia/id/b/bc/Interstellar_film_poster.jpg",
      "director": "Christopher Nolan",
      "deskripsi": "Sebuah film fiksi ilmiah drama epik Amerika Serikat tahun 2014 yang disutradarai oleh Christopher Nolan",
      "link": "https://www.imdb.com/title/tt0816692/"
    },
    {
      "name": "Arrival",
      "tahun": 2016,
      "url_poster": "https://upload.wikimedia.org/wikipedia/en/d/df/Arrival%2C_Movie_Poster.jpg",
      "director": "Denis Villeneuve",
      "deskripsi": "Sebuah film fiksi ilmiah drama epik Amerika Serikat tahun 2016 yang disutradarai oleh Denis Villeneuve",
      "link": "https://www.imdb.com/title/tt2543164/"
    },
    {
      "name": "Inception",
      "tahun": 2010,
      "url_poster": "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg",
      "director": "Christopher Nolan",
      "deskripsi": "Sebuah film fiksi ilmiah drama epik Amerika Serikat tahun 2010 yang disutradarai oleh Christopher Nolan",
      "link": "https://www.imdb.com/title/tt1375666/"
    },
  ];

  return (
    <div className="app">
      <div className="container">

        <header className="profile-card">
          <div className="profile-left">
            <img
              src={urlProfilePicture}
              alt="Profile"
              className="profile-img"
            />
          </div>

          <div className="profile-right">
            <h1 className="profile-name">{name}</h1>
            <p className="profile-job">{pekerjaan}</p>

            <div className="profile-info">
              <span className="info-label">Date of Birth:</span>
              <span className="info-value">{tanggalLahir.toDateString()}</span>
            </div>

            <button className="zodiac-btn" onClick={() => showZodiacSign(tanggalLahir)}>
              Show Zodiac
            </button>
          </div>
        </header>

        <section className="films-section">
          <h2 className="section-title">Favorite Films</h2>

          <div className="film-grid">
            {listFavoriteFilm.map((film, index) => (
              <div className="film-card" key={index}>
                <img src={film.url_poster} alt={film.name} className="film-poster" />

                <div className="film-content">
                  <h3 className="film-title">{film.name}</h3>
                  <p className="film-year">Year: {film.tahun}</p>
                  <p className="film-directory">{film.directory}</p>

                  <p className="film-desc">{film.deskripsi}</p>

                  <a
                    href={film.link}
                    target="_blank"
                    rel="noreferrer"
                    className="film-link"
                  >
                    View Details →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

export default App
