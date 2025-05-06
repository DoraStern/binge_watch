# BingeWatch Web Aplikacija

**BingeWatch** je web aplikacija namijenjena ljubiteljima serija koja omogućuje pregled, praćenje i ocjenjivanje serija koje su korisnici gledali ili žele gledati. Ovaj projekt je web inačica Android aplikacije BingeWatch te je razvijen u sklopu kolegija na FERIT-u.

## 📱 Ključne značajke

- 🔐 Registracija i prijava korisnika
- 🔍 Pretraživanje i pregled popularnih TV serija
- ✅ Upravljanje osobnim popisom serija
- ⭐ Ocjenjivanje i komentiranje serija
- 📱 Responzivni dizajn za različite uređaje

## 🛠️ Tehnologije

- **Frontend**: HTML5, CSS3, React
- **Backend**: Node.js
- **API**: The Movie Database (TMDb) API – za dohvaćanje podataka o serijama


## 📸 Pregled sučelja aplikacije

### 🔐 Ekran za prijavu i registraciju
Korisnik unosi e-mail i lozinku za pristup aplikaciji te registracija novog korisnika pomoću e-mail adrese i lozinke.

![Ekran za prijavu](images/login.PNG)


### 🏠 Početna stranica
Prikaz serija iz osobne biblioteke.

![Početna stranica](images/home.PNG)

### 📄 Detalji serije
Prikaz informacija o odabranoj seriji, mogućnost ocjenjivanja i komentiranja.

![Detalji serije](images/detail.PNG)

![Detalji serije](images/episodes.PNG)

![Detalji serije](images/comments.PNG)

### 👤 Otkrivanje i pretraga serija
Prikaz liste serija, mogućnost generiranja nasumičnih serija ili pretrage.

![Korisnički profil](images/discover.PNG)

## ⚙️ Instalacija i pokretanje

1. Kloniraj repozitorij:
   ```bash
   git clone https://gitlab.com/DoraStern1/web_binge_watch.git
2. Uđi u projektni direktorij:
   ```bash
   cd web_binge_watch
3. Instaliraj ovisnosti:
    ```bash
    npm install
4. Pokreni Node.js server u mapi  /server
    ```bash
    cd server/
    node index.js
5. Pokreni npm server u mapi  /client
    ```bash
    npm start
