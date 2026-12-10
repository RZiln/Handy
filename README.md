# Handy demonstracinis prototipas

Spaudžiamas kliento kelio prototipas pagal `Handy-Prototype-Plan.md`: darbo pasirinkimas → aprašymas → matmenys ir peržiūra → demonstracinių pasiūlymų palyginimas → rezervacija → patvirtinimas.

- **Paleidimas:** dukart spustelėkite `index.html`. Nieko diegti ar kompiliuoti nereikia; veikia ir be interneto (tada naudojamas sistemos šriftas).
- **Technologijos:** paprastas HTML, CSS ir JavaScript. `data.js` – visi demonstraciniai duomenys (kategorijos, meistrai, kainos, demonstracinės savaitės laikai); `app.js` – sąsaja.
- **Kainų patikra:** `node test.js`
- **Pavyzdinės nuotraukos:** `images/sample-*.svg` yra iliustracijos. Norėdami naudoti tikras nuotraukas, pakeiskite kelius `SAMPLES` sąraše `app.js` failo pradžioje.
- **Demonstracijos atstatymas:** patvirtinimo ekrane spauskite „Pradėti naują užklausą“ (patvirtinimas saugomas naršyklės localStorage).
