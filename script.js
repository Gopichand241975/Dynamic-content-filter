
const searchBtn=document.getElementById("searchBtn");
const movielist=document.getElementById("movielist");
const inp=document.getElementById("inp");

const movies=[
    "salaar",
    "dangal",
    "kgf",
    "vikram",
    "bahubali",
    "pushpa",
    "sarkar",
    "jailer",
    "varisu",
    "thunivu",
    "pathu thala",
    "master",
    "don",
    "don 2",
    "spiderman",
    "ironman"
]

function displaymovies(list){
    movielist.innerHTML="";
    list.forEach(movie => {
        const li=document.createElement("li");
        li.innerText=movie;
        movielist.appendChild(li);
    });
}
displaymovies(movies);



searchBtn.addEventListener("click",()=>{
    const filter=inp.value.toLowerCase();
    const filteredMovies=movies.filter(movie=>movie.toLowerCase().includes(filter));
    displaymovies(filteredMovies);
});


