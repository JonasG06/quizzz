1️⃣ STARTSIDA

Syfte: Välkomna användaren och starta quizet.

┌────────────────────────────────────────┐
│              📚 Quiz App               │
│     Testa dina kunskaper om Terraria   │
│                                        │
│           [ Starta Quiz ]              │
└────────────────────────────────────────┘


Element:

Element	ID	Syfte
<section>	view-start	Container för startsidan
<h1>	–	Rubrik
<p>	–	Kort beskrivning
<button>	btn-start	Starta quizet
🧩 2️⃣ QUIZSIDA

Syfte: Visa frågor, svarsalternativ och poäng under spelets gång.

┌────────────────────────────────────────┐
│ Fråga 3 av 12              Poäng: 2   │
│ ▓▓▓▓▓▓▓▓▓░░░░                           │  (progressbar)
│ Kategori: Terraria - Bossar             │
│                                         │
│ Vad heter bossen i Underworld?          │
│                                         │
│ [ A ) Eye of Cthulhu ]                  │
│ [ B ) Wall of Flesh ]                   │
│ [ C ) Queen Bee ]                       │
│ [ D ) Moon Lord ]                       │
│                                         │
│                    [ Nästa ]            │
└────────────────────────────────────────┘


Element:

Element	ID	Syfte
<section>	view-quiz	Container för quizvyn
<div>	question-number	Frågenummer, t.ex. “Fråga 3 av 12”
<div>	score-pill	Visar poäng
<div>	progress-bar	Grafisk framstegsmätare
<div>	question-category	Kategori, t.ex. “Bossar”
<h2>	question-text	Frågetext
<div>	options	Svarsalternativ (skapas i JS)
<button>	btn-next	Nästa fråga

Feedback-färger (via JS):

✅ Rätt svar → bg-green-100 border-green-500 text-green-800

❌ Fel svar → bg-red-100 border-red-500 text-red-800

🏁 3️⃣ RESULTATSIDA

Syfte: Visa slutresultat och möjlighet att starta om.

┌────────────────────────────────────────┐
│              🎉 Resultat               │
│        Du fick 9/12 rätt (75%)         │
│            Bra jobbat! 🎯             │
│                                        │
│           [ Starta om ]                │
└────────────────────────────────────────┘


Element:

Element	ID	Syfte
<section>	view-result	Container för resultatvyn
<h2>	–	Rubrik
<p>	final-score	Visar “9/12 rätt (75%)”
<p>	final-feedback	Feedbacktext
<button>	btn-restart	Starta om quizet
📱 Responsiv design (Tailwind)

p-4 md:p-8 – mindre padding på mobil

text-2xl md:text-3xl – större rubriker på desktop

max-w-2xl w-full mx-auto – centrerad layout

💡 Vyväxling

Endast en vy visas åt gången.

.view { display: none; }
.view.active { display: block; }


JavaScript:

function showView(name) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(`view-${name}`).classList.add('active');
}


Sammanfattning:
Appen består av tre enkla vyer:
1️⃣ Start – för att börja quizet
2️⃣ Quiz – frågor och poäng
3️⃣ Resultat – slutpoäng och omstart

Enkel, tydlig och lätt att bygga ut.