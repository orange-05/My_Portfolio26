/* ==========================================================================
   Karthikeyan K — quote of the day
   One tech-entrepreneur quote per calendar day, chosen deterministically from
   the date. Same day = same quote for everyone who loads the page; new day =
   new quote. Purely additive: if this file or the footer elements are missing,
   the footer's static default quote simply stays. No dependencies.
   ========================================================================== */
(function () {
  "use strict";

  // Curated from tech entrepreneurs. Roles are included so the attribution is
  // unambiguous. Quotes are widely attributed to the named person.
  var QUOTES = [
    { text: "Your most unhappy customers are your greatest source of learning.", who: "Bill Gates", role: "co-founder of Microsoft" },
    { text: "We always overestimate the change that will occur in the next two years and underestimate the change that will occur in the next ten.", who: "Bill Gates", role: "co-founder of Microsoft" },
    { text: "Your brand is what other people say about you when you're not in the room.", who: "Jeff Bezos", role: "founder of Amazon" },
    { text: "If you double the number of experiments per year, you double your inventiveness.", who: "Jeff Bezos", role: "founder of Amazon" },
    { text: "Move fast and break things.", who: "Mark Zuckerberg", role: "co-founder of Meta" },
    { text: "The biggest risk is not taking any risk.", who: "Mark Zuckerberg", role: "co-founder of Meta" },
    { text: "Stay hungry, stay foolish.", who: "Steve Jobs", role: "co-founder of Apple" },
    { text: "Innovation distinguishes between a leader and a follower.", who: "Steve Jobs", role: "co-founder of Apple" },
    { text: "The people who are crazy enough to think they can change the world are the ones who do.", who: "Steve Jobs", role: "co-founder of Apple" },
    { text: "The only way to do great work is to love what you do.", who: "Steve Jobs", role: "co-founder of Apple" },
    { text: "Your time is limited, so don't waste it living someone else's life.", who: "Steve Jobs", role: "co-founder of Apple" },
    { text: "Our industry does not respect tradition \u2014 it only respects innovation.", who: "Satya Nadella", role: "CEO of Microsoft" },
    { text: "Business excellence is a journey, not a destination.", who: "Tim Cook", role: "CEO of Apple" },
    { text: "Don't settle.", who: "Reed Hastings", role: "co-founder of Netflix" },
    { text: "In the future, we will not just tell our daughters to be tough, we will tell our sons to be tender.", who: "Sheryl Sandberg", role: "former COO of Meta" },
    { text: "When something is important enough, you do it even if the odds are not in your favor.", who: "Elon Musk", role: "CEO of Tesla and SpaceX" },
    { text: "If you're not innovating, you're not growing.", who: "Larry Page", role: "co-founder of Google" },
    { text: "The internet is a tool for empowerment, and it's only going to get better.", who: "Alexis Ohanian", role: "co-founder of Reddit" },
    { text: "Technology is best when it solves real problems.", who: "Alex Karp", role: "CEO of Palantir" }
  ];

  var textEl = document.querySelector(".footer__quote-text");
  var attrEl = document.querySelector(".footer__quote-attr");
  if (!textEl || !attrEl) return;

  // Local calendar date as YYYY-MM-DD — the unit of "the day".
  function dayKey(d) {
    var y = d.getFullYear();
    var m = ("0" + (d.getMonth() + 1)).slice(-2);
    var day = ("0" + d.getDate()).slice(-2);
    return y + "-" + m + "-" + day;
  }

  // FNV-1a, 32-bit. Deterministic and dependency-free; stable across reloads.
  function hash(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h + (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24)) >>> 0;
    }
    return h >>> 0;
  }

  function render() {
    var idx = hash(dayKey(new Date())) % QUOTES.length;
    var q = QUOTES[idx];
    textEl.textContent = "\u201C" + q.text + "\u201D";
    attrEl.textContent = "\u2014 " + q.who + ", " + q.role;
  }

  render();

  // Re-check on the minute so a page left open past midnight picks up the new day.
  var last = dayKey(new Date());
  window.setInterval(function () {
    var k = dayKey(new Date());
    if (k !== last) { last = k; render(); }
  }, 60000);
})();