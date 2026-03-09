let search = document.getElementById("search");

search.addEventListener("keyup", function(){
let filter = search.value.toLowerCase();
let songs = document.querySelectorAll(".song");

songs.forEach(function(song){
let text = song.innerText.toLowerCase();

if(text.includes(filter)){
song.style.display="block";
}else{
song.style.display="none";
}
});

});