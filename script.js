let taille = 100;
let taille2 =150;
let taille3 = 100;
let compteur = 5; 
let taille4 =150;
function oui(){
    if (taille!=40) {
        document.getElementById("repoui").innerHTML="j'ai toujours su que c'est ce que tu voulais"
        document.getElementById("butoui").style.display = "none"
        document.getElementById("butoui").style.display = "none"
        document.getElementById("buttonnon").style.display = "none"
    }
    else{non();}
    
}
function non(){
    if (taille > 30) {
        taille = taille -10;
        taille2 =taille2 -10;
        taille3 += 20;
        taille4 += 20;
        document.getElementById("buttonnon").style.height= taille + "px"
        document.getElementById("buttonnon").style.width= taille2 + "px"
        document.getElementById("butoui").style.height= taille3 + "px"
        document.getElementById("butoui").style.width= taille4 + "px"
        if (taille == 90) {
            document.getElementById("buttonnon").value="Ne reclique pas s'il \n te  plait"
        }
        if (taille == 80) {
            document.getElementById("buttonnon").value="Aller quoi tu peut \n pas me dire non \n si ?"
        }
        if (taille == 70) {
            document.getElementById("buttonnon").value="ARRETE !!!"
        }
        if (taille == 60) {
            document.getElementById("buttonnon").value="Desoler j'ai été\n un peux \n virulent"
        }
        if (taille == 50) {
            document.getElementById("buttonnon").value="Pitié arrete"
        }
        if (taille == 40) {
            document.getElementById("buttonnon").value="oui"
            document.getElementById("buttonnon").style="background-color: green; color: wheat;"
            document.getElementById("butoui").value="non"
            document.getElementById("butoui").style="background-color: red; color: wheat;"
            document.getElementById("buttonnon").style.height= taille3 + "px"
            document.getElementById("buttonnon").style.width= taille4 + "px"
            document.getElementById("butoui").style.height= taille + "px"
            document.getElementById("butoui").style.width= taille2 + "px"
        }
        if (taille == 30) {
            document.getElementById("butoui").value="oui"
            document.getElementById("butoui").style="background-color: green; color: wheat;"
            document.getElementById("buttonnon").value="non"
            document.getElementById("buttonnon").style="background-color: red; color: wheat;"
            document.getElementById("butoui").style.height= taille3 + "px"
            document.getElementById("butoui").style.width= taille4 + "px"
            document.getElementById("buttonnon").style.height= taille + "px"
            document.getElementById("buttonnon").style.width= taille2 + "px"
        }
    }
    else{
        document.getElementById("buttonnon").style.display = "none"
        document.getElementById("disparaitre").style.display = "block"
    }
    
}
function nonb(){
    if (taille == 30 && compteur!=0) {
        document.getElementById("butdepl").value="suis moi"
        document.getElementById("buttonnon").style="background-color: red; color: wheat; display : none;"
        document.getElementById("butdepl").style="background-color: red; color: wheat;"
        document.getElementById("butdepl").style.height= taille + "px"
        document.getElementById("butdepl").style.width= taille2 + "px"
        if (compteur == 5) {
            document.getElementById("butdepl").style.marginRight = "0px"
        }
        if (compteur == 4) {
            document.getElementById("butdepl").style.marginLeft = "1000px"
        }
        if (compteur == 3) {
            document.getElementById("butdepl").style.position = "fixed"
            document.getElementById("butdepl").style.top = "0px"
            document.getElementById("butdepl").style.marginTop = "0px"
        }
        if (compteur == 2) {
            document.getElementById("butdepl").style.position = "fixed"
            document.getElementById("butdepl").style.bottom = "0px"
            document.getElementById("butdepl").style.marginBottom = "0px"
            document.getElementById("butdepl").style.marginLeft = "1000px"
        }
        console.log(compteur);


        compteur -=1;
        
    }if (compteur == 0) {
        document.getElementById("buttonnon").value="please"
        document.getElementById("butdepl").style="background-color: red; color: wheat; display : none;"
        document.getElementById("buttonnon").style="background-color: red; color: wheat;"
        document.getElementById("buttonnon").style.height= taille + "px"
        document.getElementById("buttonnon").style.width= taille2 + "px"
    }
}