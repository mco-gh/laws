// The prose and tables around the list of laws.
// L(id, text) links to a law on the page, and fails the build if the id doesn't exist.
// X(text, url) is an external link.
export const analysis = (L, X) => ({

  // One row per group of people. Cells: status, national vote, court, movement.
  people: [
    ['Jewish citizen living in Israel', 'Citizen', 'Yes', 'Civilian court', 'Israel and most of the West Bank'],
    ['Settler in the West Bank', 'Citizen', `Yes, ${L('settler-vote', 'by special amendment')}`, `Civilian court, ${L('emergency-regulations', 'by emergency regulation')}`, 'Israel and most of the West Bank'],
    ['Palestinian citizen of Israel', 'Citizen', `Yes, though ${L('section-7a', 'the parties they vote for are often challenged')}`, `Civilian court, with ${L('security-suspects', 'fewer rights in “security” cases')}`, `Free to travel, but ${L('admissions-committees', 'hundreds of towns can turn them away')}`],
    ['Palestinian in East Jerusalem', `Resident, and ${L('jerusalem-residency', 'it can be cancelled')}`, 'City elections only', 'Civilian court', 'Can travel, but living elsewhere risks their residency'],
    ['Palestinian in the West Bank', `Listed on ${L('west-bank-residency', 'a registry Israel controls')}`, 'No', L('military-detention', 'Military court'), `Needs permits for Israel, East Jerusalem, ${L('seam-zone', 'the Seam Zone')} and ${L('closed-settlements', 'settlements')}`],
    ['Palestinian in Gaza', `Listed on ${L('west-bank-residency', 'a registry Israel controls')}`, 'No', `Can be held ${L('unlawful-combatants', 'without charge')}`, 'Needs Israel’s permission to enter Israel or the West Bank'],
  ],

  // [heading, [paragraph | list of [before, after] pairs]]
  patterns: [
    ['One law unlocks the others', [
      `The ${L('law-of-return', 'Law of Return')} looks like an immigration law. It also works as a definition of who counts. Someone entitled to immigrate under it isn’t ${L('foreigners-land', 'a “foreigner” when it comes to land')}, isn’t kept out by ${L('closed-settlements', 'the closure of settlements')}, and is covered by ${L('emergency-regulations', 'Israeli law in the West Bank')} even without citizenship.`,
      'So a statute can distinguish between Jews and Palestinians without using either word. Anyone reading only the later law sees a cross-reference.']],
    ['The law follows the person, not the place', [
      `Most criminal law is territorial: the same rules apply to whoever is standing there. In the West Bank, two people on the same street have different ${L('emergency-regulations', 'criminal codes')}, ${L('military-detention', 'detention limits')}, ${L('settler-vote', 'voting rights')}, ${L('west-bank-planning', 'planning authorities')} and ${L('military-order-101', 'protest rules')}.`,
      `The ${L('family-unification', 'family unification law')} shows how this is drafted. It bars residents of “an area”, then excludes the Israeli settlers who live there.`]],
    ['Vague words, handed to officials', [
      `Some laws name nobody and give someone discretion. A committee judges ${L('admissions-committees', '“social-cultural fabric”')}. Ministers pick ${L('priority-areas', 'priority areas')}. Officials decide which ${L('holy-sites', 'holy sites')} to recognise, or whether a teacher ${L('teacher-dismissal', '“identifies” with terrorism')}.`,
      `That makes unequal treatment hard to prove, because each decision has its own reasons. It tends to show up only in totals: ${L('priority-areas', '553 Jewish towns and four Arab villages')}, or ${L('west-bank-state-land', '99.76% of land allocations')}.`]],
    ['“Security” as the dividing line', [
      `Many recent laws attach extra consequences to terrorism, and leave the same violence without them when it has another motive. Parents lose ${L('national-insurance', 'benefits')}, a child of 12 can go to ${L('child-prisoners', 'prison')}, and ${L('security-prisoners', 'early release')} disappears.`,
      `Applied evenly, that would also catch Jewish extremists. Several laws avoid it with a second condition: ${L('revocation-2023', 'payment from the Palestinian Authority')}, a definition ${L('deport-families', 'borrowed from a law about Palestinian prisoners')}, or an aim of ${L('death-penalty', 'negating the existence of the State of Israel')}.`]],
    ['Temporary laws that don’t end', [
      `The ${L('emergency-regulations', 'emergency regulations')} for the West Bank date from 1967 and now run to 2028. The ${L('family-unification', 'family unification ban')} has been a “temporary order” since 2003, with one lapse in 2021–22. The power to ${L('security-suspects', 'hold security suspects longer')} began as a temporary measure in 2006.`,
      'A temporary label makes a severe measure easier to pass and to defend. Each renewal then treats the last one as normal.']],
    ['When a court objects, the Knesset rewrites', [
      'The Supreme Court does strike down or limit some of these measures. At least four times, a new law on the same subject followed.',
      [
        ['2006: broad immunity from Palestinian damages claims is struck down', L('civil-wrongs', '2012: a new amendment limits the claims again')],
        ['2017: police are told they can’t hold back citizens’ bodies', L('withheld-bodies', '2018: an amendment gives them the power')],
        ['2021: benefit cuts for parents are struck down', L('national-insurance', '2024: a reworded version passes')],
        ['2022: people stripped of citizenship must be given residency', L('revocation-2023', '2023: a law provides for deporting them instead')],
      ]]],
    ['Take the land, then close the claim', [
      `The land laws work in sequence. One ${L('absentees-property', 'takes the property')} of people who fled. One ${L('land-acquisition', 'validates seizures')} after the fact. One makes ${L('israel-lands', 'public land non-transferable')}. One ${L('expropriation-2010', 'cuts off requests to return it')}. And one treats the former owners as ${L('foreigners-land', '“foreign”')}.`,
      'Read one at a time, several look like ordinary land administration. Read in order, they move property in one direction and then lock the door.']],
  ],

  cases: [
    ['A village emptied in 1948', 'A family flees a village in the Galilee and shelters in the next town, a few kilometres away.', [
      ['1950', `They’re inside Israel, but the law calls them ${L('absentees-property', '“absentees”')}. Their house passes to the state.`],
      ['1952', `They qualify for ${L('citizenship-law', 'citizenship')} because they stayed. Cousins who crossed into Lebanon don’t.`],
      ['1953', `Their remaining fields are taken under the ${L('land-acquisition', 'Land Acquisition Law')}.`],
      ['2010', `An amendment rules out reclaiming land ${L('expropriation-2010', 'expropriated more than 25 years ago')}.`],
      ['2011', `A community town nearby can reject the grandchildren as ${L('admissions-committees', 'a poor fit')}. The cousins in Lebanon count as ${L('foreigners-land', '“foreign”')} if they try to buy land. A Jewish buyer from abroad doesn’t.`]]],
    ['A marriage between Haifa and Nablus', 'A Palestinian citizen of Israel marries someone from the West Bank. The two cities are less than 100 km apart.', [
      ['Living in Israel', `The spouse can’t get ${L('family-unification', 'citizenship or residency')}, with few exceptions. At best they get a permit, if a wife is over 25 or a husband over 35.`],
      ['Living in the West Bank', `The citizen isn’t on ${L('west-bank-residency', 'the Palestinian registry')}, and the army formally bars Israelis from cities such as Nablus.`],
      ['A cousin with a record', `Since 2025, ${L('family-unification', 'a relative’s security record')} can be enough for a refusal.`],
      ['For comparison', 'An Israeli who marries a settler from just outside Nablus faces none of this.']]],
    ['Two men, one road near Hebron', 'A settler and a Palestinian are each accused of a killing there.', [
      ['Arrest', `The settler falls under ${L('emergency-regulations', 'Israeli law')}. The Palestinian is held under ${L('military-detention', 'military orders')}, with longer waits for a judge and a lawyer.`],
      ['If there’s too little evidence', `The Palestinian can be held under ${L('administrative-detention', 'administrative detention')}. From late 2024 settlers were exempt by policy. The new defence minister says he’ll reverse that.`],
      ['The family', `The Palestinian’s ${L('home-demolition', 'family home')} can be demolished.`],
      ['Sentence', `If the killing is classed as terrorism, the military court’s default is ${L('death-penalty', 'death')}. In the settler’s civilian court it isn’t.`]]],
    ['A teacher in East Jerusalem', 'A Palestinian born in the city studies at a West Bank university and wants to teach at home.', [
      ['The degree', `For a teaching post, it ${L('pa-degrees', 'no longer counts')}.`],
      ['The job', `If hired, they can be ${L('teacher-dismissal', 'dismissed without a conviction')} for “identification” with terrorism.`],
      ['The alternative', `Six UN schools in the city were ${L('unrwa', 'closed in 2025')}.`],
      ['Leaving', `Taking a job in Ramallah or abroad, and living there, puts their ${L('jerusalem-residency', 'residency')} at risk.`]]],
  ],

  // Rights listed in Article II of the 1973 convention, and the laws here that bear on each.
  convention: [
    ['The right to leave and to return to their country', [L('law-of-return', 'Law of Return'), L('citizenship-law', 'Citizenship Law'), L('west-bank-residency', 'West Bank registry')]],
    ['The right to a nationality', [L('citizenship-law', 'Citizenship Law'), L('revocation-2023', 'revocation law')]],
    ['Freedom of movement and residence', [L('seam-zone', 'Seam Zone permits'), L('closed-settlements', 'closed settlements'), L('jerusalem-residency', 'East Jerusalem residency'), L('admissions-committees', 'admissions committees'), L('deport-families', 'deportation of relatives')]],
    ['Taking part in political life', [L('settler-vote', 'voting in the West Bank'), L('section-7a', 'party bans'), L('bedouin-council', 'postponed local elections')]],
    ['Freedom of opinion and expression', [L('nakba-law', 'Nakba Law'), L('counter-terrorism', 'speech offences'), L('teacher-dismissal', 'teacher dismissals')]],
    ['Peaceful assembly and association', [L('military-order-101', 'Military Order 101')]],
    ['Work and education', [L('pa-degrees', 'ban on Palestinian degrees'), L('unrwa', 'UNRWA laws'), L('soldier-benefits', 'service-linked benefits')]],
    ['Freedom from arbitrary arrest', [L('administrative-detention', 'administrative detention'), L('unlawful-combatants', 'Unlawful Combatants Law')]],
    ['No expropriation of a group’s land', [L('absentees-property', 'Absentees’ Property Law'), L('land-acquisition', 'Land Acquisition Law'), L('expropriation-2010', '2010 amendment')]],
    ['No division of the population along racial lines', [L('emergency-regulations', 'two legal systems'), L('west-bank-planning', 'separate planning'), L('west-bank-state-land', 'state land')]],
  ],

  elements: [
    ['Inhumane acts', 'Rights groups point to deportation, imprisonment without trial, denial of residency and large-scale dispossession. Several laws here authorise exactly those.', 'Israel says each measure answers a security threat or a legal dispute, and is open to review by judges.'],
    ['An institutionalised regime', 'These are statutes, regulations and military orders that refer to one another, and governments of left and right have kept them in place.', 'Israel treats its own territory and the West Bank as separate situations. In one, Arab citizens vote and sit in parliament and on the Supreme Court. The other, it says, is a dispute to be settled by negotiation.'],
    ['Domination by one racial group over another', `The ${L('nation-state', 'Nation-State Law')} reserves national self-determination for one people. International law defines race broadly, to include descent and national or ethnic origin.`, 'Critics of the charge say this is a conflict between two nations, in which the line is citizenship and not race.'],
    ['Intent to maintain it', `Supporters of the finding cite stated aims, such as ${L('nation-state', 'Jewish settlement as a national value')}, and duration: more than fifty years in the West Bank.`, 'This is the most disputed part. At the International Court of Justice, Judge Georg Nolte argued for a standard of intent that Human Rights Watch calls nearly impossible to prove.'],
  ],

  verdicts: [
    ['B’Tselem (Israel), January 2021', `Found one apartheid regime between the Jordan River and the Mediterranean. ${X('Report', 'https://www.btselem.org/publications/fulltext/202101_this_is_apartheid')}`],
    ['Human Rights Watch, April 2021', `Found the crimes of apartheid and persecution, with apartheid occurring in the occupied territory. ${X('Report', 'https://www.hrw.org/report/2021/04/27/threshold-crossed/israeli-authorities-and-crimes-apartheid-and-persecution')}`],
    ['Amnesty International, February 2022', `Found apartheid wherever Israel controls Palestinians’ rights, including inside Israel. ${X('Report', 'https://www.amnesty.org/en/documents/mde15/5141/2022/en/')}`],
    ['International Court of Justice, July 2024', `Found that Israel’s separation of settlers and Palestinians in the West Bank and East Jerusalem breaches the treaty article on “racial segregation and apartheid”. It didn’t say which of the two. The opinion is advisory. ${X('Case file', 'https://www.icj-cij.org/case/186')} and ${X('Human Rights Watch’s reading', 'https://www.hrw.org/news/2024/09/19/world-court-findings-israeli-apartheid-wake-call')}`],
    ['The Israeli government', `Rejects the charge as false and antisemitic. In 2022 the foreign minister, Yair Lapid, said Amnesty’s report was divorced from reality. ${X('His response', 'https://www.algemeiner.com/2022/01/31/lapid-amnesty-report-charging-israel-with-apartheid-is-divorced-from-reality/')}`],
  ],
});
