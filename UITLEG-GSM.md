# De USB-Schakelaar-app op je Samsung zetten

Je krijgt een "app" met de knoppen **Aan**, **Uit** en **Tijdelijk aan**. Hij praat via
**Bluetooth** met de schakelaar, dus wifi en internet zijn niet nodig.

Technisch is het een webpagina die je als app op je startscherm zet, zonder App Store
of Play Store. Er is één voorwaarde: Chrome laat een pagina alleen Bluetooth gebruiken als
die van een **beveiligd webadres** (begint met `https://`) komt. Daarom zet je de
pagina **één keer** gratis online bij GitHub. Daarna staat ze op je gsm en opent ze ook
zonder internet.

> De pagina bevat **geen** wachtwoorden of pincodes. Iemand die het adres vindt, heeft
> er niets aan: hij moet ook naast je schakelaar staan **én** je pincode kennen.

> ✅ **Deel 1 is al gedaan.** Je app staat online op
> **https://peterzwartenbroeks.github.io/usb-schakelaar/**
> Begin dus meteen bij **Deel 2**. Deel 1 staat er alleen voor als je het ooit opnieuw
> moet doen, bv. na een wijziging aan de pagina.

Het duurt ongeveer 5 minuten. Je doet het maar één keer.

---

## Deel 1 – De pagina online zetten (op je pc)

### Stap 1: een gratis GitHub-account maken
1. Ga op je pc naar **https://github.com/signup**.
2. Vul je e-mailadres in, kies een wachtwoord en een **gebruikersnaam**. Kies iets
   eenvoudigs, bv. `janpeeters`. **Schrijf je gebruikersnaam op**, want je hebt hem
   straks nodig.
3. Volg de stappen. GitHub stuurt een code naar je e-mail; typ die over.
4. Vraagt GitHub iets over "plans" of "personalization", kies dan de gratis versie
   (**Free**) of klik **Skip**.

### Stap 2: een "repository" (map) maken
1. Klik rechtsboven op het **+** en dan op **New repository**.
2. Bij **Repository name** typ je: `usb-schakelaar`
3. Kies **Public**. Dat is nodig voor de gratis website.
4. Klik onderaan op **Create repository**.

### Stap 3: de bestanden uploaden
1. Op de pagina die verschijnt, klik je op het blauwe linkje **uploading an existing file**.
2. Open op je pc in Verkenner de map `C:\HP USB-C dock G5\gsm-app`.
3. Selecteer deze **5 bestanden** (Ctrl ingedrukt houden en klikken):
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - `icoon-192.png`
   - `icoon-512.png`

   (`UITLEG-GSM.md`, dit bestand, hoeft niet mee, maar het kan geen kwaad.)
4. Sleep ze in het grote vak in de browser.
5. Klik onderaan op de groene knop **Commit changes**.

### Stap 4: de website aanzetten
1. Klik bovenaan in je repository op **Settings** (tandwieltje).
2. Klik links op **Pages**.
3. Bij **Branch** kies je **main**, laat **/(root)** staan en klik op **Save**.
4. Wacht 1 à 2 minuten en ververs de pagina (F5). Bovenaan verschijnt:
   **"Your site is live at https://JOUWNAAM.github.io/usb-schakelaar/"**.
5. Schrijf dat adres op. Het is het adres van je app.

---

## Deel 2 – De app op je Samsung zetten

### Stap 5: Bluetooth klaarzetten
1. Zet **Bluetooth aan** op je gsm (veeg van boven naar beneden en tik op het
   Bluetooth-icoon, zodat het blauw wordt).
2. Ga **niet** zelf koppelen via de Bluetooth-instellingen. Dat doet de app straks.

### Stap 6: de pagina openen in **Chrome**
1. Open de app **Chrome**. Het is het ronde rood-geel-groene icoon, **niet** "Samsung
   Internet". Staat Chrome er niet op, installeer het dan gratis uit de Play Store.
2. Tik bovenaan in de adresbalk en typ precies:
   **`peterzwartenbroeks.github.io/usb-schakelaar`**
   Tik daarna op Enter (de pijl of het vergrootglas op je toetsenbord).
3. Je ziet een grijs vak **"Niet verbonden"** en de knoppen.

### Stap 7: als app op je startscherm zetten
1. Tik in Chrome rechtsboven op de **drie puntjes ⋮**.
2. Tik op **Toevoegen aan startscherm** of **App installeren**.
3. Tik op **Installeren** of **Toevoegen**.
4. Op je startscherm staat nu een groen icoon **USB-poort**. Vanaf nu open je de app
   daarmee, en je mag Chrome sluiten.

### Stap 8: de eerste keer verbinden (en koppelen)
1. Ga met je gsm in de buurt van de schakelaar staan (een paar meter).
2. Open de app **USB-poort** en tik op **Verbinden via Bluetooth**.
3. Vraagt de gsm toestemming voor **"Apparaten in de buurt"** of **"Locatie"**? Tik op
   **Toestaan**. Zonder die toestemming kan Chrome niet naar Bluetooth-apparaten zoeken.
4. Er verschijnt een lijstje. Tik op **USB-Schakelaar** en dan op **Koppelen**.
5. Je gsm vraagt een **pincode**. Typ je **6 cijfers** (de pincode die je in de setup
   gekozen hebt) en tik op **OK**.
6. Het grote vak toont nu **AAN** (groen) of **UIT** (grijs). Klaar!

---

## Dagelijks gebruik

1. Open de app **USB-poort**.
2. Tik op **Verbinden via Bluetooth** → **USB-Schakelaar** → **Koppelen**. De pincode
   wordt niet meer gevraagd. Je kiest het apparaat wel telkens even opnieuw; dat is een
   veiligheidsregel van Chrome.
3. Tik op:
   - **Aan**: de stick krijgt stroom en verschijnt na enkele seconden op je pc.
   - **Tijdelijk aan**: kies eerst de tijd (bv. 60 min). Daarna gaat de stick vanzelf uit.
   - **Uit**: de stroom gaat meteen van de stick. De app vraagt eerst of de stick niet
     meer in gebruik is.

> ⚠️ **Uit via de gsm verwijdert de stick niet eerst veilig uit Windows.** De gsm weet
> niet wat je pc met de stick doet. Zet de stick daarom liefst uit via het programma op je
> pc, want dat verwijdert hem eerst veilig. Of klik op je pc eerst op
> *Hardware veilig verwijderen*. De gsm is vooral handig om de stick **aan** te zetten.

---

## Lukt het niet?

| Wat je ziet | Wat je doet |
|---|---|
| "Deze browser kan geen Bluetooth" | Open de pagina in **Chrome**, niet in Samsung Internet. |
| USB-Schakelaar staat niet in het lijstje | Staat Bluetooth aan? Ben je dicht genoeg? Heb je "Apparaten in de buurt" toegestaan? (*Instellingen → Apps → Chrome → Machtigingen*) |
| "Verbinden mislukt" na de pincode | Verkeerde pincode? Ga naar *Instellingen → Verbindingen → Bluetooth*, tik op het tandwieltje naast **USB-Schakelaar** → **Ontkoppelen**, en begin opnieuw bij stap 8. |
| "No Services matching UUID found" of "Je gsm onthoudt een oude koppeling" | Je gsm onthoudt een oud, onvolledig lijstje van de schakelaar. *Instellingen → Verbindingen → Bluetooth* → tandwieltje naast **USB-Schakelaar** → **Ontkoppelen**. Zet Bluetooth uit en aan, sluit Chrome helemaal en verbind opnieuw (de pincode wordt dan opnieuw gevraagd). |
| "Verbinding verbroken" | Je was te ver weg, of de schakelaar herstartte. Tik opnieuw op **Verbinden**. |
| GitHub-pagina geeft "404" | Wacht nog 2 minuten na stap 4. Controleer dat het adres eindigt op `/usb-schakelaar/` en dat `index.html` in de repository staat. |
| Ik heb de pincode vergeten | Houd de knop **B** op de XIAO 5 seconden ingedrukt (alles wordt gewist) en doe de setup opnieuw met je gsm (zie README, hoofdstuk 5). |
