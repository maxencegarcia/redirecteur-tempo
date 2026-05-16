changemen1(){
    document.body.innerHTML = `
    <iframe src="nav.html" style="width:100%; border:none; height:60px;"></iframe>
   <h1 style="text-align: center;">veut tu .....</h1>
   <h2 style="display: none; text-align: center;" id="disparaitre"> C'est bête je peux le faire disparaitre</h2>
   <h1 id="repoui" style="text-align: center;"></h1>
   <div style="display: flex; justify-content: center; gap: 20px;">
      <input type="button" value="oui" class="btn btn-success" onclick="oui()" id="butoui"style=" height: 100px; width: 150px; color: wheat; background-color: green;">
      <input type="button" value="non" id="buttonnon" onmouseover="nonb()" onclick="non()"style="height: 100px; width: 150px; color: wheat; background-color: red;">
   </div>
   <input type="button" value="" onmouseover="nonb()" id="butdepl" style="display: none;"></input>` ;
}

changemen2(){
    document.body.innerHTML = `
  <!-- GLOWS -->
  <div class="glow-blob glow-blob-1"></div>
  <div class="glow-blob glow-blob-2"></div>

  <!-- NAVBAR -->
  <header class="navbar-custom">
    <a class="nav-brand" href="#">MG/</a>
    <nav>
      <a href="https://maxencegarcia.github.io/astek/home.html" target="_parent">ASTEK</a>
      <a href="https://maxencegarcia.github.io/vente-tank-equipage/index.html" target="_parent">Tank</a>
      <a href="https://maxencegarcia.github.io/site_cours_ecole/index.html" target="_parent">Site cours</a>
      <a href="https://github.com/maxencegarcia/generateur-de-code-java-et-c/archive/refs/heads/main.zip">Générateur Java/C</a>
      <a href="https://github.com/maxencegarcia/steamanalysejoueur/archive/refs/heads/main.zip">Steam analyse</a>
      <a href="https://github.com/maxencegarcia/compte-bancale-la-vanne-avec-la-banque-/archive/refs/heads/main.zip">Banque</a>
      <a href="https://github.com/maxencegarcia/SAE1-2/archive/refs/heads/main.zip">Cryptage</a>
      <a href="https://github.com/maxencegarcia/oui_non/archive/refs/heads/main.zip">Oui/Non</a>
      <a href="https://github.com/maxencegarcia/recherche-rapid-edge/archive/refs/heads/main.zip">AutoIt</a>
    </nav>
  </header>

  <!-- MAIN -->
  <main class="main">
    <div class="question-tag">— Question importante —</div>

    <h1 class="question">Veux-tu <span>...</span> ?</h1>

    <h2 id="disparaitre">C'est bête, je peux le faire disparaître 👀</h2>
    <h1 id="repoui"></h1>

    <div class="btn-wrapper">
      <input type="button" value="OUI" class="game-btn" onclick="oui()" id="butoui"/>
      <input type="button" value="NON" class="game-btn" id="buttonnon" onmouseover="nonb()" onclick="non()"/>
    </div>

    <input type="button" value="" class="game-btn" onmouseover="nonb()" id="butdepl"/>
  </main>

  <script>
    let taille = 100;
    let taille2 = 150;
    let taille3 = 100;
    let compteur = 5;
    let taille4 = 150;

    function oui() {
      if (taille != 40) {
        document.getElementById("repoui").innerHTML = "j'ai toujours su que c'est ce que tu voulais 💚";
        document.getElementById("butoui").style.display = "none";
        document.getElementById("buttonnon").style.display = "none";
      } else { non(); }
    }

    function non() {
      if (taille > 30) {
        taille   -= 10;
        taille2  -= 10;
        taille3  += 20;
        taille4  += 20;

        const btnNon = document.getElementById("buttonnon");
        const btnOui = document.getElementById("butoui");

        btnNon.style.height = taille  + "px";
        btnNon.style.width  = taille2 + "px";
        btnOui.style.height = taille3 + "px";
        btnOui.style.width  = taille4 + "px";

        const messages = {
          90: "Ne reclique pas s'il te plaît",
          80: "Allez quoi, tu peux pas me dire non ?",
          70: "ARRÊTE !!!",
          60: "Désolé j'ai été un peu virulent",
          50: "Pitié arrête"
        };
        if (messages[taille]) btnNon.value = messages[taille];

        if (taille == 40) {
          btnNon.value = "OUI";
          btnNon.style.cssText = "";
          btnNon.style.height = taille3 + "px";
          btnNon.style.width  = taille4 + "px";
          btnNon.style.background = "rgba(200,240,74,0.12)";
          btnNon.style.color = "var(--accent)";
          btnNon.style.border = "1px solid var(--accent)";
          btnNon.style.boxShadow = "0 0 20px rgba(200,240,74,0.2)";

          btnOui.value = "NON";
          btnOui.style.cssText = "";
          btnOui.style.height = taille  + "px";
          btnOui.style.width  = taille2 + "px";
          btnOui.style.background = "rgba(240,74,74,0.12)";
          btnOui.style.color = "var(--red)";
          btnOui.style.border = "1px solid var(--red)";
          btnOui.style.boxShadow = "0 0 20px rgba(240,74,74,0.2)";
        }

        if (taille == 30) {
          btnOui.value = "OUI";
          btnOui.style.cssText = "";
          btnOui.style.height = taille3 + "px";
          btnOui.style.width  = taille4 + "px";
          btnOui.style.background = "rgba(200,240,74,0.12)";
          btnOui.style.color = "var(--accent)";
          btnOui.style.border = "1px solid var(--accent)";

          btnNon.value = "NON";
          btnNon.style.cssText = "";
          btnNon.style.height = taille  + "px";
          btnNon.style.width  = taille2 + "px";
          btnNon.style.background = "rgba(240,74,74,0.12)";
          btnNon.style.color = "var(--red)";
          btnNon.style.border = "1px solid var(--red)";
        }
      } else {
        document.getElementById("buttonnon").style.display = "none";
        document.getElementById("disparaitre").style.display = "block";
      }
    }

    function nonb() {
      const butdepl = document.getElementById("butdepl");
      const btnNon  = document.getElementById("buttonnon");

      if (taille == 30 && compteur != 0) {
        butdepl.value = "suis moi";
        btnNon.style.display = "none";
        butdepl.style.display = "inline-block";
        butdepl.style.height = taille  + "px";
        butdepl.style.width  = taille2 + "px";
        butdepl.style.background = "rgba(240,74,74,0.12)";
        butdepl.style.color = "var(--red)";
        butdepl.style.border = "1px solid var(--red)";

        if (compteur == 5) { butdepl.style.marginRight = "0px"; }
        if (compteur == 4) { butdepl.style.marginLeft  = "1000px"; }
        if (compteur == 3) {
          butdepl.style.position  = "fixed";
          butdepl.style.top       = "0px";
          butdepl.style.marginTop = "70px";
        }
        if (compteur == 2) {
          butdepl.style.position     = "fixed";
          butdepl.style.bottom       = "0px";
          butdepl.style.top          = "auto";
          butdepl.style.marginLeft   = "600px";
          butdepl.style.marginBottom = "20px";
        }

        compteur -= 1;
      }

      if (compteur == 0) {
        butdepl.style.display = "none";
        btnNon.style.display  = "inline-block";
        btnNon.style.height   = taille  + "px";
        btnNon.style.width    = taille2 + "px";
        btnNon.style.background = "rgba(240,74,74,0.12)";
        btnNon.style.color    = "var(--red)";
        btnNon.style.border   = "1px solid var(--red)";
        btnNon.value = "please...";
      }
    }
  </script>` ;
}