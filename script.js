// 🔑 ВСТАВЬ СЮДА СВОЙ API КЛЮЧ
const API_KEY = "f3efb76f";

// элементы
const input = document.getElementById("searchInput"); // поле ввода
const button = document.getElementById("searchBtn"); // кнопка
const moviesDiv = document.getElementById("movies"); // список фильмов
const detailsDiv = document.getElementById("movieDetails"); // карточка

// 👉 поиск фильмов
button.addEventListener("click", () => {
  const query = input.value; // что ввёл пользователь

  // GET запрос (поиск)
  fetch(`http://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`)
    .then(res => res.json()) // превращаем в JSON
    .then(data => {
      console.log(data);

      moviesDiv.innerHTML = ""; // очищаем список

      // проверка (если ничего не найдено)
      if (data.Response === "False") {
        moviesDiv.innerHTML = "<p>Ничего не найдено</p>";
        return;
      }

      // перебираем фильмы
      data.Search.forEach(movie => {

        // создаём блок
        const div = document.createElement("div");
        div.classList.add("movie");

        // вставляем контент
        div.innerHTML = `
          <img src="${movie.Poster}">
          <p>${movie.Title}</p>
        `;

        // 👉 клик по фильму
        div.addEventListener("click", () => {
          getMovieDetails(movie.imdbID);
        });

        moviesDiv.appendChild(div);
      });
    });
});

function getMovieDetails(id) {

  // запрос по ID (детальная инфа)
  fetch(`http://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)
    .then(res => res.json())
    .then(data => {

      // вывод карточки
      detailsDiv.innerHTML = `
        <h2>${data.Title}</h2>
        <p>${data.Year}</p>
        <img src="${data.Poster}">
        <p>${data.Plot}</p>
      `;
    });
}
