let compnumber = parseInt(Math.random()*10) ;

let gessthenumber = () => {
    let mynumber = document.getElementById("number").value;

    console.log(mynumber,compnumber);
    if(compnumber == mynumber){
        document.getElementById("answer").innerHTML="well done number is "+compnumber;
    }
    else{
        document.getElementById("answer").innerHTML="this number no correct"+compnumber;
    }

}
document.getElementById("check").addEventListener('click',gessthenumber);