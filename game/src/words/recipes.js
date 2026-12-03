// The recipe books: each night the apothecary stocks seven letter jars, and only the words in
// that night's book can be brewed from them (letters may be reused). Hand-written for Wordwort.

export const NIGHTS = [
  {
    name: 'Mossgate Market',
    jars: ['A', 'E', 'L', 'M', 'O', 'S', 'T'],
    twist: 'Seven common jars. Learn to cure two patrons with one word.',
    patrons: 6,
    patience: 75,
    doubleAilments: 0,
    book: `ale all also alto altos aloe atom atoms almost ate atlas allot allots east eat eats else estate
      lame last late lasso least let lets llama llamas loam loose loot lose loss lost lot lots lotto
      male mall malls malt mass mast mat mate mates matte meal meals meat meet meets melt mesa mess met
      metal metals moat moats mole moles molt moo moose moot moss most mote motel motels motes motto
      mallet mallets oat oats oatmeal sale salt salsa same sat sea seal seam seas seat see seem seems
      sell sesame set settle settee slam slat slate sleet slot slots small smell smelt smote sole solo
      some stale stall stalemate steal steam stem stoat stole stool tale tales tall tame tassel tea teal
      team teams tease tell toast toe toes toll tomato tome tomes too tool tools toss tot total totals
      tote totem`,
  },
  {
    name: 'Candlewick Fog',
    jars: ['A', 'C', 'D', 'E', 'I', 'L', 'N'],
    twist: 'No S tonight: no easy plurals. Some patrons carry two ailments.',
    patrons: 7,
    patience: 70,
    doubleAilments: 0.4,
    book: `aced acid add added aide aided ailed ale alien and cancel candid candied candle cane caned canal
      call called cede ceded clad clan clean cleaned decade decal decide decided decline declined deal
      dean dead deed deli dell den dial dialed dice diced dine dined dill aid can din cell ended end eel ice iced idea ideal
      idle ill inlaid incline inclined lace laced lad laden ladle ladled lance lanced land lane lead
      lean leaned lend lice lid lied lien lilac line lined linen nail nailed need needle needled nice
      niece nil dance danced canine inland linden`,
  },
  {
    name: 'Owlmoon Hollow',
    jars: ['C', 'H', 'O', 'R', 'S', 'T', 'U'],
    twist: 'Only O and U for vowels. Every patron carries two ailments.',
    patrons: 8,
    patience: 68,
    doubleAilments: 1,
    book: `chorus cohort cohorts cost costs cot cots couch crouch cross crust crush cur curs curt cut
      cuts host hosts hot hour hours hush hut huts oust out outs ouch rot rots roost roosts root roots
      rout routs rush rust ruts scorch scour scout scouts short shorts shoo shoot shoots shot shots
      shout shouts shut shuts soot sort sorts sour south stout strut struts such thus torch torso
      tooth toot toots touch tour tours trout trust truth truths tutor tutors hoot hoots
      stucco crotch hutch scotch roust`,
  },
];
