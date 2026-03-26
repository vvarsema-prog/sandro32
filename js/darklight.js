let mode = () =>{
    let iconmode = document.getElementById("mode").innerHTML;
    console.log(iconmode);
     document.getElementById("mode").innerHTML = <i class="fa-solid fa-toggle-on"></i>
    if(iconmode.includes("on")){
        document.body.style.setProperty("--textcolor", "#000000")
        document.body.style.setProperty("--bgcolor", "#ff0000")
        document.body.style.setProperty("--bgcolorgeneral", "#ff6d6d")
        document.body.style.setProperty("--generalbgcolor", "rgba(217, 217, 217 0.3)")
    }
    
    else{
        document.body.style.setProperty("--textcolor", "#000000")
        document.body.style.setProperty("--bgcolor", "#004680")
        document.body.style.setProperty("--bgcolorgeneral", "#003cff")
        document.body.style.setProperty("--generalbgcolor", "rgba(217, 217, 217 0.3)")
        
    }
   
}
document.getElementById("mode").addEventListener("click", mode)