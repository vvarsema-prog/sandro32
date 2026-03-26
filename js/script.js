let statlist = "";
for(i = 1; i <=3 ; i++ ){
    statlist +=' <article><div> <img src="assets/img/images (1).jpg" alt="nigga "></div><h2>guess method</h2><p>If you are playing a game where you get "higher" or "lower" hints, the most efficient method is Binary Search. This technique halves the possible range with every guess, ensuring you find the number in the fewest tries possible.</p></article>'
    
    console.log(statlist);
    
    }
document.getElementById("statlist").innerHTML = statlist;
