const reviews = [
{
title:"Frozen",
genre:"Animation",
img:"https://upload.wikimedia.org/wikipedia/en/0/05/Frozen_%282013_film%29_poster.jpg",
text:"Frozen is my favourite movie because it has amazing songs and a wonderful story."
},

{
title:"Moana",
genre:"Adventure",
img:"https://upload.wikimedia.org/wikipedia/en/2/26/Moana_Teaser_Poster.jpg",
text:"Moana is exciting and teaches us to be brave and never give up."
},

{
title:"Encanto",
genre:"Family",
img:"https://lumiere-a.akamaihd.net/v1/images/image_adf151ff.jpeg",
text:"Encanto is colourful, funny, and has beautiful music."
},

{
title:"Zootopia",
genre:"Comedy",
img:"https://i.ebayimg.com/images/g/Yp8AAOSwUvRmdfle/s-l1600.webp",
text:"Zootopia is a fun movie with an important lesson about believing in yourself."
}
];
//هو بيخزن رقم الفيلم الحالي
let current = 0;
// جلب عناصر HTML باستخدام الـ id حتى نتمكن من تغيير محتواها
const movieImg = document.getElementById("movieImg");
const movieTitle = document.getElementById("movieTitle");
const genre = document.getElementById("genre");
const review = document.getElementById("review");
//لعرض بيانات الفيلم المختار على الصفحه
function showMovie(index){
    movieImg.src = reviews[index].img;
    movieTitle.textContent = reviews[index].title;
    genre.textContent = reviews[index].genre;
    review.textContent = reviews[index].text;
}

document.getElementById("next").onclick = function(){
    current++;
    if(current >= reviews.length){
        current = 0;
    }
    showMovie(current);
}

document.getElementById("prev").onclick = function(){
    current--;
    if(current < 0){
        current = reviews.length - 1;
    }
    showMovie(current);
}

document.getElementById("random").onclick = function(){
    current = Math.floor(Math.random() * reviews.length);
    showMovie(current);
}

showMovie(current);