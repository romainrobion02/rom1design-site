/* ==========================================================================
   ROM1DESIGN — contenu du site
   --------------------------------------------------------------------------
   Pour ajouter une création :
   1. déposer deux fichiers dans assets/img/portfolio/ :
        mon-visuel.webp      (grand format, ~1800 px de haut ou de large)
        mon-visuel-sm.webp   (vignette, ~760 px de large)
   2. ajouter une ligne dans WORKS ci-dessous (w / h = dimensions du grand format).
   Catégories possibles : "affiches", "pochettes", "logos", "textile".
   ========================================================================== */

window.CATEGORIES = {
  affiches:  "Affiches",
  pochettes: "Pochettes",
  logos:     "Logos",
  textile:   "Textile",
};

window.WORKS = [
  { id: "laylow-intense",            cat: "affiches",  title: "Laylow — intense",                 note: "Création personnelle", w: 1038, h: 1300 },
  { id: "jul-oubliez-moi",           cat: "pochettes", title: "Jul — Oubliez moi",                note: "Création personnelle", w: 1300, h: 1300 },
  { id: "vieilles-pompes-2026",      cat: "affiches",  title: "Vieilles Pompes 2026",             note: "Valberg",              w: 1049, h: 1300, client: "valberg" },
  { id: "logo-rom1design",           cat: "logos",     title: "Rom1design",                       note: "Mon logo",             w: 1300, h: 975 },
  { id: "logo-chastellan",           cat: "logos",     title: "Hôtel le Chastellan",              note: "Logo",                 w: 1300, h: 975, client: "chastellan" },
  { id: "halo-neon",                 cat: "affiches",  title: "Halo néon",                        note: "Portrait",             w: 1040, h: 1300 },
  { id: "hwa-face",                  cat: "textile",   title: "HWA — Design Contest (face)",      note: "Concours HWA",         w: 1040, h: 1300 },
  { id: "tension-ces-fenrir",        cat: "pochettes", title: "Tension",                          note: "CES / FENRIR",         w: 1300, h: 1300, client: "ces-fenrir" },
  { id: "kyou-cup",                  cat: "affiches",  title: "Kyou Cup",                         note: "Valberg × ESF",        w: 1049, h: 1300, client: "valberg" },
  { id: "blond-white-ferrari",       cat: "affiches",  title: "Frank Ocean — blond",              note: "Création personnelle", w: 919, h: 1300 },
  { id: "logo-galinette",            cat: "logos",     title: "Domaine La Galinette",             note: "Logo",                 w: 1040, h: 1300, client: "galinette" },
  { id: "galinette-etiquette",       cat: "logos",     title: "Domaine La Galinette — étiquette", note: "Huile d’olive",        w: 781, h: 1300, client: "galinette", grid: false },
  { id: "avatar",                    cat: "pochettes", title: "AVATAR",                           note: "Pochette",             w: 1300, h: 1300 },
  { id: "summit",                    cat: "affiches",  title: "SUMMIT",                           note: "Affiche",              w: 1040, h: 1300 },
  { id: "tshirt-illustre-dos",       cat: "textile",   title: "T-shirt illustré (dos)",           note: "Sérigraphie rose",     w: 867, h: 1300 },
  { id: "neymar-junior",             cat: "affiches",  title: "Neymar Junior — constellation",    note: "Création personnelle", w: 997, h: 1300 },
  { id: "logo-oeroc",                cat: "logos",     title: "Oéroc — Maison des guides",        note: "Logo",                 w: 1300, h: 1072, client: "oeroc" },
  { id: "tcl-ces-fenrir",            cat: "pochettes", title: "TCL",                              note: "CES / FENRIR",         w: 1300, h: 1299, client: "ces-fenrir" },
  { id: "dream",                     cat: "affiches",  title: "dream.",                           note: "Portrait",             w: 942, h: 1300 },
  { id: "sweat-cappuccino-yacht",    cat: "textile",   title: "Cappuccino Yacht",                 note: "Logo & textile",       w: 1300, h: 867, client: "cappuccino" },
  { id: "brasier-magenta",           cat: "affiches",  title: "Brasier magenta",                  note: "Affiche",              w: 1300, h: 914 },
  { id: "laylow-cd",                 cat: "pochettes", title: "Laylow — édition CD",              note: "Création personnelle", w: 1300, h: 1191 },
  { id: "logo-le-blanchon",          cat: "logos",     title: "Snack Le Blanchon",                note: "Refonte du logo",      w: 1300, h: 963, client: "blanchon" },
  { id: "electric",                  cat: "affiches",  title: "electric",                         note: "Série lumière",        w: 748, h: 1300 },
  { id: "hwa-dos",                   cat: "textile",   title: "HWA — Design Contest (dos)",       note: "Concours HWA",         w: 1040, h: 1300 },
  { id: "phyllies-ces-fenrir",       cat: "pochettes", title: "Phyllies",                         note: "CES / FENRIR",         w: 1300, h: 1299, client: "ces-fenrir" },
  { id: "desert-lune",               cat: "affiches",  title: "Pleine lune sur les dunes",        note: "Photomontage",         w: 1045, h: 1300 },
  { id: "logo-rt-canyon",            cat: "logos",     title: "RT Canyon",                        note: "Logo",                 w: 1099, h: 1106, client: "rt-canyon" },
  { id: "oeil",                      cat: "pochettes", title: "L’œil",                            note: "Pochette",             w: 1300, h: 1284 },
  { id: "colours",                   cat: "affiches",  title: "COLOURS",                          note: "Série lumière",        w: 750, h: 1300 },
  { id: "casquette-valberg",         cat: "textile",   title: "Casquette Valberg",                note: "Valberg",              w: 1200, h: 1231, client: "valberg" },
  { id: "houdi-stranger-things",     cat: "pochettes", title: "Houdi × Stranger Things",          note: "Création personnelle", w: 1300, h: 1300 },
  { id: "bresil-n10",                cat: "affiches",  title: "N°10 couronné",                    note: "Création personnelle", w: 1040, h: 1300 },
  { id: "logo-valberg",              cat: "logos",     title: "Valberg",                          note: "Logo",                 w: 1300, h: 975, client: "valberg" },
  { id: "nekfeu-etoiles-vagabondes", cat: "pochettes", title: "Nekfeu — Les étoiles vagabondes",  note: "Création personnelle", w: 1300, h: 1149 },
  { id: "halo-neon-variation",       cat: "affiches",  title: "Halo néon — variation",            note: "Portrait",             w: 1041, h: 1300 },
  { id: "tshirt-illustre-face",      cat: "textile",   title: "T-shirt illustré (face)",          note: "Sérigraphie rose",     w: 867, h: 1300 },
  { id: "jul-voie-lactee",           cat: "pochettes", title: "Jul — voie lactée",                note: "Création personnelle", w: 1300, h: 1300 },
  { id: "serie-lumiere-1",           cat: "affiches",  title: "Chute de couleurs",                note: "Série lumière",        w: 941, h: 1300 },
  { id: "tshirts-43-unknown",        cat: "textile",   title: "43 / UNKNOWN",                     note: "T-shirts",             w: 1300, h: 975 },
  { id: "vinyle-blanc",              cat: "pochettes", title: "Vinyle — édition blanche",         note: "Mockup",               w: 1297, h: 1300 },
  { id: "trainees-lumineuses",       cat: "affiches",  title: "Traînées de lumière",              note: "Affiche",              w: 1041, h: 1300 },
  { id: "tshirt-coeur-de-glace",     cat: "textile",   title: "Cœur de glace",                    note: "T-shirt",              w: 1300, h: 867 },
  { id: "cd-eclats-bleus",           cat: "pochettes", title: "Éclats bleus",                     note: "Mockup CD",            w: 1297, h: 1300 },
  { id: "portrait-glitch",           cat: "affiches",  title: "Portrait glitch",                  note: "Affiche",              w: 1041, h: 1300 },
  { id: "tshirt-blanc",              cat: "textile",   title: "T-shirt signature",                note: "T-shirt",              w: 1300, h: 867 },
];

/* Professionnels / Clients — "works" renvoie aux id ci-dessus. */
window.CLIENTS = [
  {
    id: "valberg",
    name: "Valberg",
    kind: "Station de montagne",
    services: "Affiches · Logo · Textile",
    text: "J’ai fait les affiches de la fête des Vieilles Pompes 2026 et de la Kyou Cup avec l’ESF, et mis le logo de la station sur une casquette.",
    works: ["vieilles-pompes-2026", "kyou-cup", "logo-valberg", "casquette-valberg"],
  },
  {
    id: "chastellan",
    name: "Hôtel le Chastellan",
    kind: "Hôtellerie",
    services: "Logo",
    text: "Un logo simple et élégant : une signature à la main, un triangle fin et deux étoiles.",
    works: ["logo-chastellan"],
  },
  {
    id: "cappuccino",
    name: "Cappuccino Yacht",
    kind: "Yachting",
    services: "Logo · Textile",
    text: "Le logo du bateau, pensé pour être porté. Ici sur un sweat de l’équipage.",
    works: ["sweat-cappuccino-yacht"],
  },
  {
    id: "galinette",
    name: "Domaine La Galinette",
    kind: "Huile d’olive",
    services: "Logo · Étiquette",
    text: "Le G du domaine devient une olive avec son rameau. Je l’ai ensuite mis en or sur l’étiquette de leur huile d’olive.",
    works: ["galinette-etiquette", "logo-galinette"],
  },
  {
    id: "blanchon",
    name: "Snack Le Blanchon",
    kind: "Restauration · Valberg",
    services: "Refonte du logo",
    text: "Un coup de jeune pour le snack de Valberg : un lapin à facettes et un rose qui se voit de loin.",
    works: ["logo-le-blanchon"],
  },
  {
    id: "oeroc",
    name: "Oéroc — Maison des guides",
    kind: "Valberg Sports Aventure",
    services: "Logo",
    text: "Un badge de montagne pour les guides de Valberg, à mettre sur un t-shirt comme sur un panneau.",
    works: ["logo-oeroc"],
  },
  {
    id: "rt-canyon",
    name: "RT Canyon",
    kind: "Canyoning",
    services: "Logo",
    text: "Un C taillé dans la roche, avec un canyoneur en rappel : toute l’activité dans une lettre.",
    works: ["logo-rt-canyon"],
  },
  {
    id: "ces-fenrir",
    name: "CES / FENRIR",
    kind: "Artiste rap",
    services: "Pochettes de singles",
    text: "Trois covers pour ses singles : Tension, TCL et Phyllies. Trois ambiances, la même énergie.",
    works: ["tension-ces-fenrir", "tcl-ces-fenrir", "phyllies-ces-fenrir"],
  },
];
