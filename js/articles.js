/* ============================================================
   Conservative Intellect — article index
   The homepage reads this list to render the featured story
   and the "Latest" grid. To add a new article:
     1. Copy articles/template.html to articles/your-slug.html
        and fill in the headline, byline, and body.
     2. Add one entry to the ARTICLES array below (newest first).
   Fields:
     slug    — filename of the article page, without ".html"
     kicker  — small category label, e.g. "Freedom Watch"
     title   — headline
     excerpt — one or two sentences shown on cards
     author  — byline name
     date    — display date
     art     — CSS class for the card artwork (art-red, art-navy,
               art-gold, art-green, art-purple, art-teal)
     glyph   — a single decorative character shown on the artwork
     tags    — array of tag strings shown on the article page
     sample  — true while this is placeholder content
   ============================================================ */

const ARTICLES = [
  {
    slug: "musk-usaid-2-5-billion-taliban",
    headline: "\"USAID Sent $2.5B of Your Money to the Taliban,\" Billionaire Announces; the Government's Own Watchdog Says the U.S. Gave About $2.6 Billion for Afghanistan Through the UN and NGOs \u2014 and the Taliban's Documented Take Is $10.9 Million in Taxes and Fees",
    kicker: "Foreign Aid",
    author: "Chip Hollister",
    date: "November 30, 2026",
    readMins: 5,
    glyph: "\uD83D\uDCB0",
    sample: false,
    dek: "Elon Musk says USAID sent $2.5 billion of your money to the Taliban. SIGAR, the government's own watchdog, says the U.S. gave about $2.6 billion for Afghanistan through the UN and NGOs \u2014 and the Taliban's documented take is $10.9 million in taxes and fees."
  },
  {
    slug: "loomer-wapo-afghan-fashion-bacha-bazi",
    headline: "Washington Post Is \"Now Promoting Islamic Rape of Young Boys,\" Internet Announces; the Article, a Style Piece, Mentions Neither Rape Nor Bacha Bazi \u2014 It Is About a Few Dozen Pashayi Boys, Their Surma Eyeliner and Their Flowered Hats, Photographed Openly in Their Own Village",
    kicker: "Style Section",
    author: "Biff Carrington",
    date: "November 30, 2026",
    readMins: 4,
    glyph: "\uD83C\uDF38",
    sample: false,
    dek: "Laura Loomer says the Washington Post is now promoting Islamic rape of young boys as culture. The article is a Style feature on Pashayi boys' fashion \u2014 surma eyeliner and flowered hats \u2014 that never mentions bacha bazi, rape, or abuse, and no source calls the boys victims."
  },
  {
    slug: "libsoftiktok-maryland-library-immigration-clinic",
    headline: "Maryland Library Runs Taxpayer-Sponsored Legal Clinic \"for Illegals,\" Internet Announces; the Library's Own Listing Shows a Private Lawyer Donating 20-Minute Consultations to Any Adult Who Walks In, in English or Spanish",
    kicker: "Library Card",
    author: "Chip Hollister",
    date: "November 30, 2026",
    readMins: 4,
    glyph: "\uD83D\uDCDA",
    sample: false,
    dek: "Libs of TikTok says a Maryland public library is advertising a free immigration clinic for illegals, sponsored by tax dollars. The library's own listing shows a private Annapolis lawyer donating 20-minute consultations to any adult, in English or Spanish \u2014 no status test, no sponsor named."
  },
  {
    slug: "jones-spain-replace-white-spaniards",
    headline: "Spain's \"Communist Tyrant\" Defeated, Broadcaster Announces; the Tyrant, a Socialist, Conceded on Election Night and Congratulated the Winner, and the Party That \"Said\" It Wants to \"Replace White Spaniards\" Said No Such Thing, in a Different Party, About Fascists",
    kicker: "Freedom Watch",
    author: "Biff Carrington",
    date: "November 29, 2026",
    readMins: 5,
    glyph: "\uD83C\uDDEA\uD83C\uDDF8",
    sample: false,
    dek: "Alex Jones says Spain's ruling party literally said it wants to replace white Spaniards, and calls the defeated PM a communist tyrant. The quote is Podemos' Irene Montero hoping to replace fascists and racists, and S\u00E1nchez \u2014 a Socialist \u2014 conceded on election night and congratulated the winner."
  },
  {
    slug: "reddit-maid-babies-proposal",
    headline: "Canadian Euthanasia Doctor Laughs When Asked About Ending Babies' Lives, Forum Reports; the Laugh Is Real, the Baby Euthanasia Program Is Not \u2014 the Law Starts at 18, Ottawa Refused the Proposal in Writing in 2024, and the Bill on the Table Never Mentions Children",
    kicker: "The Eligibility Desk",
    author: "Chip Hollister",
    date: "November 29, 2026",
    readMins: 5,
    glyph: "\uD83D\uDC76",
    sample: false,
    dek: "A top r/Conservative thread says a Canadian euthanasia doctor laughed about ending babies' lives. The laugh is real \u2014 but MAiD starts at 18 with personal consent, Ottawa refused the infant proposal in writing in 2024, and Bill C-41 never mentions children."
  },
  {
    slug: "reddit-apostasy-majority-nearly-all",
    headline: "\"A Majority of Muslims in Nearly All of the Middle East and Africa\" Want Converts Executed, Forum Announces; Pew Asked Only Sharia Supporters, and Counted Against All Muslims the View Is a Minority in Half the Middle East Pew Surveyed \u2014 and a Capital Crime in About 10 Countries on Earth",
    kicker: "Freedom Watch",
    author: "Chip Hollister",
    date: "November 29, 2026",
    readMins: 5,
    glyph: "\uD83D\uDCDC",
    sample: false,
    dek: "A top r/Conservative comment says a majority of Muslims in nearly all of the Middle East and Africa want converts executed. Pew asked only sharia supporters \u2014 counted against all Muslims, the view is a minority in half the Middle East surveyed, and apostasy is a capital crime in about 10 countries on Earth."
  },
  {
    slug: "benny-usaid-gain-of-function-covid",
    headline: "USAID \"Funded the Gain-of-Function Research That Created COVID-19,\" Commentator Announces; the Agency's Own Letter Says It Never Funded Gain-of-Function at Wuhan, Its $1.1 Million There Paid for PCR Tests, and the Viruses Studied \"Could Not Have Possibly Been\" COVID's Source",
    kicker: "Freedom Watch",
    author: "Biff Carrington",
    date: "November 29, 2026",
    readMins: 5,
    glyph: "\uD83E\uDDA0",
    sample: false,
    dek: "Benny Johnson says USAID funded the gain-of-function research that created COVID-19. The agency's May 2021 letter says it never funded gain-of-function at Wuhan \u2014 its $1.1 million there paid for PCR testing \u2014 and NIAID says the viruses studied could not possibly have been SARS-CoV-2's source."
  },
  {
    slug: "reddit-migrants-never-shelter-snap",
    headline: "America Would \"Never Allow Migrants to Be in a Shelter,\" Forum Explains; New York City, Which Has Sheltered 239,200 of Them, Checks Its Census, Its 150 Shelter Sites, and the Clock It Puts on Their Stays",
    kicker: "The Benefits Desk",
    author: "Chip Hollister",
    date: "November 29, 2026",
    readMins: 5,
    glyph: "\uD83C\uDFE0",
    sample: false,
    dek: "A top r/Conservative comment says the US left would never allow migrants to be in a shelter \u2014 they get housing, phones, insurance, and SNAP instead. New York City has sheltered 239,200 of them, SNAP has never been open to undocumented immigrants, and federal health programs bar them entirely."
  },
  {
    slug: "reddit-maid-orders-of-magnitude",
    headline: "Canada's Government \"Kills Orders of Magnitude More of Its Own People Than All US Firearm Deaths Combined,\" Forum Calculates, Using Numbers That Say 16,499, 44,447, and a Ratio of Three",
    kicker: "The Numbers Desk",
    author: "Biff Carrington",
    date: "November 28, 2026",
    readMins: 4,
    glyph: "\uD83D\uDD22",
    sample: false,
    dek: "A top r/Conservative comment says Canada's MAID program kills orders of magnitude more people than all US firearm deaths combined. The CDC's 2024 total is 44,447 \u2014 16,499 is 37% of it \u2014 and the comment's own rates work out to a ratio of about three."
  },
  {
    slug: "musk-usaid-bought-journalists",
    headline: "USAID \"Bought Thousands of Journalists,\" Billionaire Announces; the Agency's Own Fact Sheet Says It Funded Training for 6,200 of Them Abroad, and Politico's Entire USAID Take Was $44,000 in Subscriptions",
    kicker: "Freedom Watch",
    author: "Chip Hollister",
    date: "November 28, 2026",
    readMins: 5,
    glyph: "\uD83D\uDCB0",
    sample: false,
    dek: "Elon Musk says USAID bought thousands of journalists with taxpayer dollars. The agency's own fact sheet says it funded training for 6,200 of them abroad \u2014 and Politico's entire USAID take was $44,000 in subscriptions, not the list's $32 million."
  },
  {
    slug: "cruz-foster-trump-accounts",
    headline: "Democrat Governors Are \"Refusing to Allow\" Foster Kids to Receive Trump Accounts, Senator Announces; the Accounts, the IRS Notes, Need No Governor's Permission, the $1,000 Cannot Go to the State Agencies Anyway, and the SpaceX Shares Total $254.88 \u2014 Not Thousands, and Not Every Year",
    kicker: "Freedom Watch",
    author: "Biff Carrington",
    date: "November 28, 2026",
    readMins: 5,
    glyph: "\uD83C\uDF81",
    sample: false,
    dek: "Sen. Ted Cruz says Democrat governors are refusing to allow foster kids Trump Accounts worth thousands, including SpaceX shares every year. Governors can't allow or refuse the accounts, the $1,000 pilot can't go to state agencies anyway, and the SpaceX gift is two shares \u2014 $254.88, once."
  },
  {
    slug: "reddit-jefferson-strongest-reason",
    headline: "Thomas Jefferson Called Arms the Last Resort Against Tyranny, Forum Announces; Jefferson's Own Archivists Note He Never Wrote That \u2014 It First Appeared in Print in 1989, and the Real Quote It Rides In On Lost Its Land Clause and Never Became Law",
    kicker: "Freedom Watch",
    author: "Chip Hollister",
    date: "November 28, 2026",
    readMins: 5,
    glyph: "\uD83D\uDCDC",
    sample: false,
    dek: "A top r/Conservative comment makes the Second Amendment case in Jefferson's words. Monticello files the famous \"strongest reason\" line as spurious \u2014 first in print in 1989 \u2014 and the genuine line it rides on is a 1776 draft that lost its land clause and never became law."
  },
  {
    slug: "reddit-iran-nuke-spaceport",
    headline: "U.S., Israel Blew Up Iranian Nuke That Could Have Hit Europe, Forum Announces; the Nuke, Inspectors Note, Did Not Exist, the Missile Was a Satellite Rocket, and What Got Hit Was a Spaceport",
    kicker: "Freedom Watch",
    author: "Biff Carrington",
    date: "November 28, 2026",
    readMins: 5,
    glyph: "\uD83D\uDE80",
    sample: false,
    dek: "A top r/Conservative thread says the U.S. and Israel blew up an Iranian nuke that could have hit Europe. The source reporting described damaged spaceports and a satellite rocket \"thought to be capable\" of carrying a warhead \u2014 and the IAEA says Iran has no nuclear weapon."
  },
  {
    slug: "reddit-mamdani-confiscate-payback",
    headline: "Mayor's Two Arrests Were \"Interfering With His Clearly Stated Plans to Confiscate Property,\" Forum Announces; the Plans, Records Show, Were Announced in 2026, the Arrests Were in 2021 and 2024, and the \"Confiscation\" Was a Lawsuit, a Court Administrator, and One Building Sale",
    kicker: "Freedom Watch",
    author: "Chip Hollister",
    date: "November 27, 2026",
    readMins: 5,
    glyph: "\uD83C\uDFDB",
    sample: false,
    dek: "A top r/Conservative comment says Mamdani's two SRG arrests were for interfering with his \"clearly stated plans to confiscate property\" \u2014 so disbanding the unit is payback. The arrests were in 2021 and 2024; the transfer policy arrived in May 2026 and runs through courts, administrators, and a building sale."
  },
  {
    slug: "reddit-europe-caliphate-france-flames",
    headline: "Europe Is \"Well Down the Road of an Islamic Caliphate\" and France Is \"Literally Going Up in Flames,\" Forum Announces; the Caliphate, Records Show, Governs 6 Percent of Nobody, and the Fires Were Set by French Protesters Angry About the Price of Groceries",
    kicker: "Freedom Watch",
    author: "Chip Hollister",
    date: "November 26, 2026",
    readMins: 5,
    glyph: "\u262A",
    sample: false,
    dek: "A top r/Conservative comment says Europe is \"well down the road of an Islamic caliphate\" and France is \"literally going up in flames.\" Pew puts Muslims at 6% of Europe and 9% of France, with the religiously unaffiliated France's projected 2070 majority \u2014 and the fires were cost-of-living protests."
  },
  {
    slug: "jones-uk-veterans-62-recall",
    headline: "Britain \"Puts 100,000 Veterans on Notice of Recall\" for War With Russia, Broadcaster Announces; the Letters, the Army's Own Chief Wrote in Them, Are \"Not Asking You to Return to Service,\" and the Bill's Age Is 65, Not 62",
    kicker: "Freedom Watch",
    author: "Chip Hollister",
    date: "November 26, 2026",
    readMins: 5,
    glyph: "\uD83C\uDDEC\uD83C\uDDE7",
    sample: false,
    dek: "Alex Jones says the UK put 100,000 veterans on recall notice for war with Russia, with legislation to forcefully recall all veterans to age 62. The letters ask Strategic Reservists to update their details \u2014 \"not a mobilisation notice,\" per the MoD \u2014 and the bill raises the age to 65, for that reserve only, opt-in for existing veterans."
  },
  {
    slug: "reddit-party-switch-100-percent",
    headline: "The Party Switch Is a \"Lie\" and \"Virtually 100%\" of Republicans Backed Civil Rights, Forum Announces; the Roll Call, Records Show, Reads 80%, the One Switcher Has at Least Eight Colleagues, and the Historian Cited Hosts a Sports Show",
    kicker: "Freedom Watch",
    author: "Biff Carrington",
    date: "November 26, 2026",
    readMins: 5,
    glyph: "\uD83D\uDDF3",
    sample: false,
    dek: "A top r/Conservative comment says the party switch is a lie, \"virtually 100%\" of Republicans backed the 1964 Civil Rights Act, and only one Democrat ever switched. The roll call reads 80% and 82%, the switchers number at least nine, and the split was regional."
  },
  {
    slug: "posobiec-mamdani-cancelled-parade",
    headline: "Mayor Cancels Macy's Parade for First Time in American History, Commentator Announces; the Parade, Records Show, Steps Off Saturday, Was Cancelled Three Times in the 1940s, and Was Moved by the Store That Owns It",
    kicker: "Parade Restraint",
    author: "Chip Hollister",
    date: "November 26, 2026",
    readMins: 4,
    glyph: "\uD83C\uDF88",
    sample: false,
    dek: "Jack Posobiec says Mamdani cancelled the Macy's parade for the first time in American history. Macy's postponed it to Saturday over a nor'easter \u2014 and the parade was cancelled in 1942, 1943 and 1944."
  },
  {
    slug: "reddit-georgia-ag-zero-qualifications",
    headline: "Georgia Elected a Commissioner With \"Literally Zero Qualifications,\" Forum Announces; the Farmer, Records Show, Founded a Farm, Trained in UGA Extension's Farmer Program, and Beat the Incumbent 54\u201346 \u2014 the Zero, It Turns Out, Was the Number of Qualifications the Commenter Checked",
    kicker: "Freedom Watch",
    author: "Biff Carrington",
    date: "November 26, 2026",
    readMins: 5,
    glyph: "\uD83C\uDF3E",
    sample: false,
    dek: "A top r/Conservative comment says Georgia's new agriculture commissioner has \"literally zero qualifications\" and won because she is Black and a woman. The Georgia Farm Bureau's own pre-election guide lists Katherine Juhan-Arnold as a farmer, farm founder, and UGA Extension\u2013trained grower who beat the incumbent 54\u201346."
  },
  {
    slug: "dc-draino-parade-riots",
    headline: "Parade Postponed to Hide Riots Nobody Has Seen, Influencer Bets; the Storm, Records Show, Filed a High Wind Warning, Gusts to 65, and Held a Press Conference",
    kicker: "Parade Restraint",
    author: "Biff Carrington",
    date: "November 26, 2026",
    readMins: 4,
    glyph: "\uD83C\uDF88",
    sample: false,
    dek: "DC_Draino bets the parade was postponed over scare-quoted \"weather\" to hide leftist riots. The NWS had a high wind warning up, gusts were forecast to 65 mph against a 34-mph balloon limit, Macy's announced the move at a public press conference \u2014 and no report mentions a riot."
  },
  {
    slug: "musk-every-child-spacex-shares",
    headline: "Every Child in America Will Receive Two SpaceX Shares, Billionaire Announces; His Own Company, in Its Own Announcement, Promised One Share to Every \"Currently Active Trump Account\" \u2014 a Citizens-Only Account Nobody Has Counted",
    kicker: "Freedom Watch",
    author: "Chip Hollister",
    date: "November 26, 2026",
    readMins: 4,
    glyph: "\uD83D\uDE80",
    sample: false,
    dek: "Elon Musk says every child in America will receive two SpaceX shares. SpaceX's own announcement promises one share to every \"currently active Trump Account\" \u2014 a citizens-only account a parent must claim, whose active count is unpublished \u2014 with Musk's match arriving in June 2027."
  },
  {
    slug: "benny-abrego-garcia-labels",
    headline: "Departing Man Was an \"MS-13 Affiliated, Wife Beating, Human Trafficker,\" Commentator Announces; the Record, Checked at the Gate, Shows Zero Convictions, Zero Gang Charges, and a Smuggling Case a Federal Judge Threw Out as Vindictive",
    kicker: "Freedom Watch",
    author: "Biff Carrington",
    date: "November 25, 2026",
    readMins: 5,
    glyph: "\u2708",
    sample: false,
    dek: "Benny Johnson calls Kilmar Abrego Garcia an \"MS-13 affiliated, wife beating, human trafficker.\" The record: never convicted of a crime, never charged with gang membership, and the only charges ever filed \u2014 Tennessee smuggling counts \u2014 were dismissed in May 2026 by a judge who found the prosecution vindictive."
  },
  {
    slug: "reddit-gaza-population-grows",
    headline: "Gaza's Population \"Has Grown Every Year Since 1960,\" Forum Announces; the Bureau That Counts It, Records Show, Has Recorded Two Straight Years of Decline \u2014 Down 10.6% to 2.13 Million",
    kicker: "Freedom Watch",
    author: "Chip Hollister",
    date: "November 25, 2026",
    readMins: 4,
    glyph: "\uD83D\uDCC9",
    sample: false,
    dek: "A top r/Conservative comment says Gaza's population \"has grown every year since 1960.\" The Palestinian Central Bureau of Statistics recorded a ~6% fall in 2024 and a 10.6% two-year decline to 2.13 million; the circulating growth figures are pre-war projections."
  },
  {
    slug: "posobiec-pfizer-522000",
    headline: "Pfizer Shots \"Linked to 331,500\u2013522,000 American Deaths,\" Commentator Announces; the Study, Records Show, Compared Pfizer to Moderna, Attributed No Deaths to Either Vaccine, and Never Estimated Any Such Thing",
    kicker: "Freedom Watch",
    author: "Biff Carrington",
    date: "November 25, 2026",
    readMins: 5,
    glyph: "\uD83D\uDC89",
    sample: false,
    dek: "Jack Posobiec says a government study estimates Pfizer's shots were linked to 331,500\u2013522,000 deaths. The study compared Pfizer to Moderna, attributed no deaths to either vaccine, and estimated no national toll \u2014 the figures are extrapolations."
  },
  {
    slug: "benny-east-palestine-no-evacuations",
    headline: "No Federal Agencies, No Alerts, and No Evacuations in East Palestine, Commentator Announces; the Record Shows the EPA Mobilized That Night, Troopers Went Door to Door, and an Evacuation Order Stood for Four Days",
    kicker: "Freedom Watch",
    author: "Chip Hollister",
    date: "November 25, 2026",
    readMins: 5,
    glyph: "\uD83D\uDE82",
    sample: false,
    dek: "Benny Johnson lists 'No Federal agencies, No alerts, No evacuations' for East Palestine. The EPA mobilized the night of the derailment, troopers went door to door within the hour, and an evacuation order stood Feb. 4\u20138, 2023."
  },
  {
    slug: "dc-draino-usaid-seven-countries",
    headline: "Cutting USAID Elected Seven Right-Wing Presidents, Influencer Announces; Bolivia Expelled USAID in 2013, and the Chile and Costa Rica Offices Closed in 1996",
    kicker: "Follow the Money",
    author: "Chip Hollister",
    date: "November 25, 2026",
    readMins: 6,
    glyph: "\uD83D\uDCB8",
    sample: false,
    dek: "DC_Draino credits the USAID cut with seven right-wing wins. Bolivia expelled USAID in 2013; Chile and Costa Rica's missions closed in 1996; audited disinformation programs total ~$24.6M, not billions \u2014 and the left fell hardest where USAID spent least."
  },
  {
    slug: "benny-omar-legitimate-citizen",
    headline: "Congresswoman \"Isn't Even a Legitimate U.S. Citizen,\" Commentator Announces; She Became a Citizen in 2000, Records Show, and Has Been One for 25 Years \u2014 19 of Them Before Her First Day in the House, Which Requires Seven",
    kicker: "Freedom Watch",
    author: "Chip Hollister",
    date: "November 25, 2026",
    readMins: 4,
    glyph: "\uD83D\uDEC2",
    sample: false,
    dek: "Benny Johnson says Ilhan Omar 'isn't even a legitimate U.S. citizen.' She became one in 2000, at 17 \u2014 25 years ago, 19 of them before her first House term, which requires seven. No court has found otherwise."
  },
  {
    slug: "jones-bristol-2014-recycled",
    headline: "Seven Somali Men \u201cJust Convicted\u201d in Bristol, Broadcaster Announces; the Convictions, Court Records Show, Were Handed Down in November 2014, and the 40 Years Was All Seven Sentences Added Together",
    kicker: "Freedom Watch",
    author: "Biff Carrington",
    date: "November 25, 2026",
    readMins: 4,
    glyph: "\uD83D\uDCC5",
    sample: false,
    dek: "Alex Jones announced seven Somali men 'just convicted' in Bristol. Operation Brooke was convicted and sentenced in November 2014 \u2014 twelve years ago \u2014 and the 40 years was the combined total of seven sentences of 2 to 11 years."
  },
  {
    slug: "newsom-548-clemency",
    headline: "Newsom Granted 'Clemency & Mercy' to 548 of the Most Evil Monsters, President Announces; the Clemency, Records Show, Sends Every One of Them to Prison for Life Without Parole, Was Announced 19 Days Ago, and 382 of the 548 Still Need a Court's Permission",
    kicker: "Freedom Watch",
    author: "Biff Carrington",
    date: "November 24, 2026",
    readMins: 4,
    glyph: "\u26D3",
    sample: false,
    dek: "The President says Newsom 'just days ago' granted mercy to 548 death-row prisoners. The Nov. 5 order commutes their sentences to life without parole \u2014 nobody is released \u2014 and 382 of the 548 still need California Supreme Court approval."
  },
  {
    slug: "omar-investigation-1980",
    headline: "Investigation of Ilhan Omar Began in 1980, Two Years Before She Was Born, Columnist Announces; the 1980, Records Show, Is the First Year on the Warrant's Date Window, and the Unsealed Documents Contain No Charges",
    kicker: "Freedom Watch",
    author: "Chip Hollister",
    date: "November 24, 2026",
    readMins: 4,
    glyph: "\uD83D\uDCDC",
    sample: false,
    dek: "A PJ Media column says the Omar investigation 'actually started in 1980' \u2014 before she was born \u2014 as proof it isn't political. The 1980 is the warrant's evidence window; the unsealed filings contain no charges and a sealed affidavit."
  },
  {
    slug: "loomer-gaza-starvation-hoax",
    headline: "Starvation in Gaza Was \u201cOne Big Hoax,\u201d Internet Announces; the Famine, the Record Shows, Was Confirmed by the IPC, Counted by WHO, and Is Still in the Books",
    kicker: "Freedom Watch",
    author: "Chip Hollister",
    date: "November 24, 2026",
    readMins: 4,
    glyph: "\u2696",
    sample: false,
    dek: "Laura Loomer declared starvation in Gaza 'one big hoax.' The IPC confirmed famine in August 2025, WHO counted 361 malnutrition deaths including 130 children, and 1.2 million people remain in food crisis."
  },
  {
    slug: "israel-only-republic",
    headline: "Israel Is the ONLY Republic in the Region, Internet Announces, Facts Not Fiction; Lebanon, Which Borders Israel and Is Literally Named the Lebanese Republic, Asks What It Is Then",
    kicker: "Freedom Watch",
    author: "Chip Hollister",
    date: "November 24, 2026",
    readMins: 3,
    glyph: "\u2691",
    sample: false,
    dek: "The internet declared Israel the region's only republic, facts not fiction. Lebanon, the parliamentary democratic republic on Israel's northern border, plus secular Turkey and Cyprus, were unavailable for deletion."
  },
  {"slug": "lake-80-percent-ice", "headline": "80% of Americans Support ICE, Kari Lake Announces; the Poll She Is Describing Found 80% of Republicans, 40% of Americans, and a 60% Majority Saying the Opposite", "dek": "Kari Lake announced that 80% of Americans support the work ICE is doing. The Marquette poll that number lives in found 40% of Americans approve of ICE's job and 60% disapprove — the 80% is the Republicans-only column. Pew this fall put ICE at 35% favorable, the least popular federal agency.", "category": "freedom-watch", "categoryLabel": "Freedom Watch", "author": "Biff Carrington", "date": "2026-11-24", "dateLabel": "Nov 24, 2026", "readTime": "4 min read", "glyph": "📊", "tags": ["Immigration", "Polling", "Kari Lake"], "sample": false},
  {"slug": "virginia-ice-court-split", "headline": "Court Blocks Both of Virginia's ICE Laws, Internet Announces; Court, Checking Its Own Ruling, Finds It Blocked One and Let Virginia Enforce the Other", "dek": "Libs of TikTok announced a court blocked Virginia's law restricting ICE cooperation and banning ICE masks — one law, both blocked. There were two laws, and the Fourth Circuit split them: the mask law stayed blocked for federal officers, and the court vacated the block on the cooperation law, letting Virginia enforce it.", "category": "freedom-watch", "categoryLabel": "Freedom Watch", "author": "Chip Hollister", "date": "2026-11-23", "dateLabel": "Nov 23, 2026", "readTime": "4 min read", "glyph": "⚖", "tags": ["Immigration", "Courts", "Virginia"], "sample": false},
  {"slug": "secret-space-weapons", "headline": "America and the Soviets Secretly Put Weapons in Space in the '80s, Internet Is Quite Sure; the Secret Shuttle Missions, Records Show, Were Hauling Spy Satellites, and the Star Wars Program Never Left the Ground", "dek": "The internet is quite sure both superpowers secretly parked weapons in orbit in the '80s, citing a strong feeling and a Clint Eastwood movie. The secret Shuttle missions carried spy and phone satellites, SDI never deployed a single weapon, and Space Cowboys is fiction.", "category": "freedom-watch", "categoryLabel": "Freedom Watch", "author": "Biff Carrington", "date": "2026-11-23", "dateLabel": "Nov 23, 2026", "readTime": "4 min read", "glyph": "🛰", "tags": ["Space", "Cold War", "Reddit"], "sample": false},
  {
    slug: "us-pays-world-meds",
    kicker: "Freedom Watch",
    title: "America Pays for All the World's Medicine and All Its Research, Internet Announces; Europe, Which Spent \u20ac56 Billion on Drug Research Last Year, Is Surprised to Learn It Paid Nothing",
    excerpt: "\u201cWe pay for all the med research,\u201d the internet announces, and foreign health systems would collapse without U.S. prices. U.S. brand prices are 2.78x abroad, but Europe spent \u20ac56.3B on pharma R&D in 2024, U.S. generics are cheaper than abroad, and the NHS has run on British taxes since 1948.",
    author: "Chip Hollister",
    date: "November 23, 2026",
    art: "art-green",
    glyph: "\u2695",
    tags: ["healthcare", "drug prices", "reddit"],
    sample: false
  },
  {
    slug: "somali-95-percent-takeover",
    kicker: "Freedom Watch",
    title: "Somalis Have \u201cCompletely\u201d Taken Over Minnesota and Almost 95% Are on Welfare, Internet Announces; the Takeover, Records Show, Amounts to 2% of the State, and the 95% Appears in No Dataset Anywhere",
    excerpt: "Alex Jones says Somalis own Minnesota \u201clock, stock & barrel\u201d and almost 95% are on welfare. No dataset reaches 95% \u2014 the highest real figure is 89% of households with children on any benefit, mostly Medicaid \u2014 and the community is ~108,000 people, 2% of the state, 95% of them U.S. citizens.",
    author: "Biff Carrington",
    date: "November 22, 2026",
    art: "art-red",
    glyph: "\u2691",
    tags: ["minnesota", "immigration", "fact checks"],
    sample: false
  },
  {
    slug: "taqiyya-license-to-lie",
    kicker: "Freedom Watch",
    title: "Iran's Religion Lets It Lie to Infidels Anytime It Wants, Internet Explains; the Doctrine, Scholars Note, Is About Not Getting Killed for Your Faith",
    excerpt: "\u201cDoesn't matter what deals they make \u2014 their religion allows them to lie to Infidels anytime they want.\u201d The doctrine is taqiyya: concealing your faith under threat of death or injury, with a scholarly threshold of death, loss of limb, or tremendous suffering.",
    author: "Chip Hollister",
    date: "November 22, 2026",
    art: "art-purple",
    glyph: "\u263D",
    tags: ["iran", "taqiyya", "reddit"],
    sample: false
  },
  {
    slug: "spacex-only-rocket",
    kicker: "Freedom Watch",
    title: "SpaceX Is the Only Company That Can Launch Things, Internet Declares; Space Force, Which Just Paid Three Companies $13.7 Billion to Launch Things, Is Surprised",
    excerpt: "\u201cSpaceX is the only capable launch provider,\u201d the internet declares \u2014 and government contracts \u201care not that significant\u201d to it. The Space Force paid three providers $13.7B for its toughest launches, and SpaceX alone holds $22B in government contracts.",
    author: "Biff Carrington",
    date: "November 22, 2026",
    art: "art-teal",
    glyph: "\u1F680",
    tags: ["spacex", "space force", "reddit"],
    sample: false
  },
  {
    slug: "loomer-el-sayed-operative",
    kicker: "Freedom Watch",
    title: "Senator-Elect Is a Secret Operative, Pledge Reveals; the Pledge, Fact-Checkers Note, Was Not a Pledge",
    excerpt: "Laura Loomer says Senator-elect Abdul El-Sayed is a Muslim Brotherhood operative who \u201Csigned a literal pledge.\u201D The statement backed an elected president, he disavowed the group on camera, and PolitiFact rated the claim Pants on Fire.",
    author: "Chip Hollister",
    date: "November 21, 2026",
    art: "art-purple",
    glyph: "\u1F50D",
    tags: ["michigan", "senate", "fact checks"],
    sample: false
  },
  {
    slug: "ukraine-started-it",
    kicker: "Freedom Watch",
    title: "Ukraine Started the War It Was Invaded In, Internet Concludes; the Invading, Records Show, Was Russia\u2019s",
    excerpt: "Hours after Russian missiles struck Kyiv again, the internet\u2019s foremost war historians reached a finding, awarded eight times: Ukraine started this. The record \u2014 Crimea 2014, February 24, 2022, a 141\u20135 UN vote \u2014 disagrees.",
    author: "Chip Hollister",
    date: "November 21, 2026",
    art: "art-gold",
    glyph: "\u2694",
    tags: ["ukraine", "russia", "comment sections"],
    sample: false
  },
  {
    slug: "massie-14500-month-no-show",
    kicker: "Freedom Watch",
    title: "House Adjourns Early for Lack of Members, Then Begs Members to Show Up",
    excerpt: "The House canceled Friday\u2019s votes and adjourned until November 30 because too few members were in town \u2014 then the Speaker wrote a letter begging them to come back. They still collect $14,500 a month.",
    author: "Chip Hollister",
    date: "November 21, 2026",
    art: "art-navy",
    glyph: "\u1F3DB",
    tags: ["congress", "attendance", "paychecks"],
    sample: false
  },
  {
    slug: "massie-hold-our-beer",
    kicker: "Freedom Watch",
    title: "Voters Asked for Lower Prices, Peace, and the Epstein Files; Congress Heard \u201cHold Our Beer\u201d",
    excerpt: "Rep. Thomas Massie posted the exchange himself: voters asked for lower prices, an end to the war, and the Epstein files \u2014 Congress answered with one December bill that does the opposite, then adjourns early for Christmas.",
    author: "Chip Hollister",
    date: "November 20, 2026",
    art: "art-green",
    glyph: "\u1F37A",
    tags: ["congress", "epstein files", "christmas"],
    sample: false
  },
  {
    slug: "jones-chatgpt-food-consolidation",
    kicker: "Freedom Watch",
    title: "ChatGPT Confirms Government Is Taking All the Emergency Food, Reports Broadcaster",
    excerpt: "Alex Jones says ChatGPT confirmed FEMA is seizing all the emergency food and companies were told to stop selling to the public. FORTRESS is a bases-only plan from September 30; FEMA still says several days.",
    author: "Chip Hollister",
    date: "November 20, 2026",
    art: "art-red",
    glyph: "\u2691",
    tags: ["emergency food", "chatbots", "fema"],
    sample: false
  },
  {
    slug: "lindell-sues-counting-texas",
    kicker: "Freedom Watch",
    title: "Pillow Magnate Sues Counting Itself After Texas Votes Go \u201cBackwards\u201d All the Way to a Typo",
    excerpt: "Mike Lindell has uncovered thousands of backwards vote counts and more votes than voters in Texas \u2014 a state where 9.85 million of 19 million registered voters cast ballots. The backwards count was a TV graphic typo.",
    author: "Chip Hollister",
    date: "November 20, 2026",
    art: "art-purple",
    glyph: "\u2696",
    tags: ["texas", "counting", "lawsuits"],
    sample: false
  },
  {
    slug: "measles-detectives-border",
    kicker: "Freedom Watch",
    title: "America Loses Measles-Free Status After 26 Years; Internet Detectives Trace Outbreak to Tens of Millions of Migrants, 18 of Whom Had Measles",
    excerpt: "The US lost its measles elimination status after 26 years. Reddit\u2019s finest epidemiologists solved the case in minutes: tens of millions of migrants. The CDC counted 18 international visitors among 5,412 cases.",
    author: "Biff Carrington",
    date: "November 18, 2026",
    art: "art-red",
    glyph: "\U0001f9a0",
    tags: ["measles", "detectives", "public health"],
    sample: false
  },
  {
    slug: "gas-prices-defeat-autumn",
    kicker: "Freedom Watch",
    title: "Gas Prices Fall for Eighth Straight Week; Congresswoman Takes Credit, Defeats Autumn",
    excerpt: "Rep. Marjorie Taylor Greene explains that gasoline got cheaper because Democrats got whooped and Iran got threatened. The gasoline, which had been falling in price since September, was unavailable for comment.",
    author: "Chip Hollister",
    date: "November 18, 2026",
    art: "art-green",
    glyph: "\u26fd",
    tags: ["gas prices", "the market", "autumn"],
    sample: false
  },
  {
    slug: "shadow-woke-sun-investigation",
    kicker: "Freedom Watch",
    title: "Local Man Discovers His Own Shadow Is \u2018Woke,\u2019 Demands Sun Be Investigated",
    excerpt: "Dale Krebbs, 54, says his shadow has been \u2018following him around all day, clearly surveilling,\u2019 and wants Congress to look into what the sun is hiding.",
    author: "Chip Hollister",
    date: "September 26, 2026",
    art: "art-red",
    glyph: "\u2600",
    tags: ["wokeness", "the sun", "surveillance", "shadows"],
    sample: true
  },
  {
    slug: "patriot-defeats-windmill-fistfight",
    kicker: "Heroes Among Us",
    title: "Brave Patriot Single-Handedly Defeats Windmill in Fistfight, Declares Area Safe for Birds",
    excerpt: "\u2018It looked at me funny,\u2019 said the 38-year-old, nursing three broken knuckles and a profound sense of victory. Ornithologists were unavailable for comment, mostly because they were laughing.",
    author: "Biff Carrington",
    date: "September 24, 2026",
    art: "art-navy",
    glyph: "\u2726",
    tags: ["windmills", "birds", "heroism", "renewable energy"],
    sample: true
  },
  {
    slug: "school-board-replaces-history-with-vibes",
    kicker: "Education",
    title: "School Board Votes to Replace History Curriculum with Vibes",
    excerpt: "\u2018Students were learning things that made them feel bad, which is the opposite of learning,\u2019 explained the board president. Tests will now be graded on confidence.",
    author: "Tad Pemberton",
    date: "September 21, 2026",
    art: "art-gold",
    glyph: "\u00a7",
    tags: ["education", "history", "vibes", "school board"],
    sample: true
  },
  {
    slug: "florida-man-sinkhole-government",
    kicker: "Small Government",
    title: "Man Who Fled to Florida to Escape Government Outraged Government Won\u2019t Fill His Sinkhole",
    excerpt: "\u2018I moved here so the government would leave me alone,\u2019 he shouted into the void where his driveway used to be. \u2018Now where IS the government? This is tyranny.\u2019",
    author: "Chip Hollister",
    date: "September 18, 2026",
    art: "art-teal",
    glyph: "\u25bc",
    tags: ["florida", "sinkholes", "small government", "irony"],
    sample: true
  }
];
