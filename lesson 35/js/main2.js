function openMenu(){
    var menu = document.getElementById("myLinks");
    if(menu.style.display === "block"){
        menu.style.dipslay = "none";
    }else{
        menu.style.display = "block"; 
    }
}