/* ============================================================
   The Lie Counter — Lie Counter data
   The lies.html page reads this list to render the running
   total, the per-person leaderboard, and every entry.
   To log a new lie, add one entry at the TOP of the LIES
   array (newest first).
   Fields:
     who     — name of the person who said it
     date    — when the claim was made (display text)
     claim   — the false statement, in their own words where possible
     context — where/how the claim was made
     reality — the factual record, stated plainly
     sources — array of { label, url } for verification
   ============================================================ */

const LIES = [
  {
    who: "Laura Loomer",
    date: "January 1, 2027",
    claim: "\"The President just said Iran was planning to gas Amercians with aerosolized fentanyl. The 'neocons' were right. The war with Iran is saving millions of American lives.\"",
    context: "Posted on X by Laura Loomer on January 1, 2027, at 8:27 p.m. CST \u2014 about three hours after President Trump announced the renewed U.S.\u2013Israeli strikes on Iran \u2014 as a reply to \"Nick.\" The post had 1,118 likes, 189 reposts and 34,951 impressions at direct API read.",
    reality: "Trump accused Iran of \"plans to disperse aerosolized fentanyl over large population centers\" \u2014 naming no Americans and, per the Associated Press, providing \"no evidence of such a claim\"; The Times likewise records the allegation was made \"without any evidence.\" The intelligence reporting behind it, per CNN as summarized by The Times, shows Iran \"expressed interest\" in developing a carfentanil analogue and \"discussing ways they might employ those weapons,\" and that \"US intelligence has not identified any imminent threat from such weapons.\" Iran does have a documented research history with fentanyl-based agents (Levitt, 2024, via WSJ), with no proof of transfer to any proxy \u2014 research and interest, not a demonstrated operational plan against Americans. No source anywhere estimates millions of American lives at risk or saved; that figure is Loomer's alone. This is Laura Loomer's 14th entry on the Lie Counter.",
    sources: [
      { label: "Laura Loomer post", url: "https://x.com/LauraLoomer/status/2139186898593792342" }
    ]
  },
  {
    who: "Laura Loomer",
    date: "January 1, 2027",
    claim: "\"Sources tell me nearly 100 senior Iranian officials have been liquidated so far tonight in airstrikes conducted by the US and Israel.\"",
    context: "Posted on X by Laura Loomer on January 1, 2027, at 6:03 p.m. CST \u2014 roughly forty minutes after President Trump announced the renewed U.S.\u2013Israeli strikes on Iran, while the strikes were ongoing. The post had 9,310 likes, 1,423 reposts and 133,408 impressions at direct API read.",
    reality: "At the time of the post, and in the latest reporting checked, no government \u2014 American, Israeli or Iranian \u2014 had confirmed a single senior Iranian official killed, and no casualty toll of any kind had been released. The only concrete toll reported, from Iran's state-linked Fars agency, was at least two people killed and 20 injured in Mashhad. Reporting on the leadership strikes names about six targets \u2014 Supreme Leader Mojtaba Khamenei (fate unknown, per Reuters), IRGC commander Ahmad Vahidi, Vice President Mohammad Reza Aref, Parliament Speaker Mohammad Bagher Ghalibaf, Chief Justice Gholam-Hossein Mohseni-Eje'i and Interior Minister Eskandar Momeni \u2014 with every outcome unconfirmed; The Times states it is \"not yet clear whether there were any casualties.\" Loomer's figure exceeds the entire named target list by some ninety-four, sourced only to unnamed \"sources,\" published inside the first hour of the strikes. This is Laura Loomer's 13th entry on the Lie Counter.",
    sources: [
      { label: "Laura Loomer post", url: "https://x.com/LauraLoomer/status/2139150663947092143" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "January 1, 2027",
    claim: "\"Colorado Gov. Jared Polis just freed Lacie Nelson, who was convicted of sexually assaulting children. She walks out of prison on Jan. 15, and Polis's order says she doesn't have to complete sex offender treatment or register as a sex offender.\"",
    context: "Posted on X by Libs of TikTok on January 1, 2027 (2:02:00 PM CST), announcing Governor Polis's December 30 clemency round (871 likes, 366 reposts, 72 replies and 48,105 impressions at direct API read minutes after the scan capture).",
    reality: "Polis commuted Nelson's sentence; he did not pardon or free her. The governor's own announcement distinguishes the two \u2014 a pardon removes the crime from the record, a commutation changes a sentence \u2014 and the commutation order releases her to parole on January 15, 2027 on a one-year parole term with her conviction in place. The post also omits the record its framing depends on readers not knowing: Nelson has been incarcerated since April 1, 2009 on a 12-to-life sentence; her first trial ended in a hung jury after she declined a probation-only plea offer while maintaining her innocence; the co-defendant at the center of the same allegations, her sister-in-law Shannon Gonser, was acquitted of all charges at her 2010 retrial; and the sex-offender treatment she had not completed is a program that requires participants to admit guilt \u2014 the barrier her federal civil-rights lawsuit challenged. The order's treatment and registration exemptions are real, and the commutation is legitimately debatable; \"just freed\" is not what happened. This is Libs of TikTok's 42nd entry on the Lie Counter.",
    sources: [
      { label: "Libs of TikTok post", url: "https://x.com/libsoftiktok/status/2139089781623816257" }
    ]
  },
  {
    who: "Laura Loomer",
    date: "January 1, 2027",
    claim: "\"Wouldn't be surprised if it's an Islamic terrorist attack on New Year\" \u2014 followed within seventeen minutes by \"What are the odds this is Islamic terror in Mamdani's New York?\" and \"Could possibly be an Islamic terror attack on New Years Day\u2026\"",
    context: "Posted on X by Laura Loomer on January 1, 2027, at 10:50, 10:56 and 11:07 a.m. CST \u2014 19, 25 and 36 minutes after an 11:31 a.m. ET box-truck explosion on East 10th Street in the East Village that hospitalized at least three people. Her stated source was a phone call from a friend in New York City. The lead post had 1,410 likes, 522 reposts and 74,491 impressions at direct API read.",
    reality: "At the time of all three posts, and in the latest reporting checked, no official had attributed the explosion to anyone: the New York Post reports police were still investigating the cause of the 11:31 a.m. blast, ABC7 names no cause or suspect, and FDNY radio traffic records only the response \u2014 an all-hands call, three victims removed, searches negative. A same-hour post from Benny Johnson on the identical explosion stated the available fact: \"The cause is still unknown.\" Loomer named a culprit's religion three times in seventeen minutes on a friend's phone call, while the people investigating the blast were saying nothing of the kind \u2014 and their first assessment, reported within hours, is that the explosion was accidental: a man living in the truck, cooking, with propane. This is Laura Loomer's 12th entry on the Lie Counter.",
    sources: [
      { label: "Loomer's lead post", url: "https://x.com/LauraLoomer/status/2139041463837114473" },
      { label: "New York Post", url: "https://nypost.com/2027/01/01/us-news/box-truck-explodes-in-nyc-at-least-3-injured/" },
      { label: "NBC New York", url: "https://nbcnewyork.app.link/i9SH9lTMl9b" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 31, 2026",
    claim: "\"\ud83d\udc89MUST-SEE: CDC KNEW MMR VACCINE CAUSED AUTISM & COVERED IT UP! Secretly Recorded Calls With CDC Scientist Dr. William Thompson Prove CDC Hid MMR Vaccine & Autism Data In 2014!\"",
    context: "Post by @RealAlexJones on X on December 31, 2026 (2027-01-01T00:12:36 UTC), presenting the 2014 Hooker\u2013Thompson recordings as proof of a CDC cover-up (108 likes, 34 reposts, 13 replies, 1 quote, 24 bookmarks and 17,537 impressions at direct API read within the hour).",
    reality: "The calls prove no such thing. The only paper built on them \u2014 Hooker's 2014 reanalysis claiming a hidden MMR\u2013autism link in African American boys \u2014 was retracted by Translational Neurodegeneration in October 2014 over Hooker's undisclosed conflicts of interest and concerns about the validity of its methods and statistical analysis; independent reviews found the subgroup signal disappeared under fuller analysis. Thompson himself stated on August 27, 2014 that vaccines \"have saved and continue to save countless lives\" and that he \"would never suggest that any parent avoid vaccinating children of any race.\" And the largest study of the question, Hviid et al. (Annals of Internal Medicine, 2019), followed 657,461 Danish children and found no association between MMR vaccination and autism in any subgroup (adjusted HR 0.93, 95% CI 0.85\u20131.02). This is Alex Jones's 27th entry on the Lie Counter.",
    sources: [
      { label: "Alex Jones's X post", url: "https://x.com/RealAlexJones/status/2138790457857774013" },
      { label: "Retraction Watch \u2014 Hooker 2014 retraction", url: "https://retractionwatch.com" },
      { label: "Hviid et al., Annals of Internal Medicine, 2019", url: "https://www.acpjournals.org" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 31, 2026",
    claim: "\"The 8th Circuit Court of Appeals just ruled 2-1 that California's law banning parental notification of gender transitions at school likely violates parents constitutional rights.\"",
    context: "Posted on X by Libs of TikTok on December 31, 2026 (2:34:51 PM CST), announcing the ruling in City of Huntington Beach v. Bonta as a \"BIG WIN\" (1,178 likes, 191 reposts, 48 replies and 33,184 impressions at direct API read minutes after the scan capture).",
    reality: "The ruling came from the Ninth Circuit \u2014 the only federal appeals court with jurisdiction over California, per the court's own site; the Eighth Circuit covers the Midwest and cannot hear a California case. AB 1955 does not ban parental notification; it bars districts from *requiring* disclosure without the student's consent, and voluntary disclosure was never prohibited. And the 2-1 panel's preliminary injunction protects the seven parents who sued, while the court upheld the dismissal of the named plaintiff, the City of Huntington Beach, for lack of standing; the law was not struck down statewide. This is Libs of TikTok's 41st entry on the Lie Counter.",
    sources: [
      { label: "Libs of TikTok's X post", url: "https://x.com/libsoftiktok/status/2138735658612961706" },
      { label: "Bloomberg Law, December 31, 2026", url: "https://news.bloomberglaw.com" },
      { label: "New York Post, December 31, 2026", url: "https://nypost.com" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 30, 2026",
    claim: "\"The murder rate in DC just hit the SECOND LOWEST YEAR EVER in recorded history after Trump cracked down on crime.\"",
    context: "Posted on X by Libs of TikTok on December 30, 2026 (8:34:58 PM CST), celebrating the District's 2026 homicide figures as a product of the federal crackdown (497 likes, 90 reposts, 37 replies and 21,387 impressions at direct API read minutes after the scan capture).",
    reality: "The mayor's office the same day put the figure at 92 homicides as of December 30 \u2014 \"the second lowest since 1962,\" not ever: the FBI's historical series records fewer murders in 1957 (78), 1960 (81), 1961 (88) and 1962 (91), plus 88 in 2012, all at lower murder rates (10.2\u201311.7 per 100,000) than 2026's roughly 13 per 100,000. The decline the post credits solely to Trump's crackdown began with a 32% drop in 2024 (274 to 187), completed before he returned to office and more than a year before the August 11, 2025 federal surge, and no completed study isolates any single factor's effect. In MPD's own 2026 data, violent crime overall rose 12% and assaults with a dangerous weapon rose 37% while homicide fell \u2014 and the \"year\" the post declares finished still had a day to run on preliminary figures. This is Libs of TikTok's 40th entry on the Lie Counter.",
    sources: [
      { label: "Libs of TikTok on X", url: "https://x.com/libsoftiktok/status/2138463895824085352" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 30, 2026",
    claim: "\"Total Humiliation! Netanyahu Evicted From PM Residence After Refusing To Leave! This Is Unfolding On The Heels Of Texas Demanding Over $200 Million Of Unpaid Bond Funds From Israel & News That Israel Gave Trump Fake Intelligence Of An Imminent Drone Threat From Cuba!\"",
    context: "Post by @RealAlexJones on X on December 30, 2026 (21:33:26 UTC), a headline for his broadcast bundling three stories (52 likes, 20 reposts, 5 replies, 1 quote, 2 bookmarks and 17,858 impressions at direct API read within the hour).",
    reality: "No eviction occurred. CNN reported December 30 that Netanyahu is still living in the Jerusalem apartment serving as the prime minister's residence, three weeks after Gadi Eisenkot took office, and is refusing to leave until Shin Bet security work at his private home is finished \u2014 work i24NEWS reports has not begun; the agreed departure date was January 10, and Eisenkot is living in a hotel. The Texas bonds are not unpaid: Comptroller Don Huffines's November 30 letter asks Israel to buy back Texas's roughly $215 million bond portfolio early, at face value plus interest, because the bonds cannot be sold without Israel's consent; no payment has been missed and Israel has not agreed. And Reuters describes the Israeli Cuba-drone intelligence as uncorroborated by U.S. intelligence \u2014 not fake \u2014 while Trump himself said December 29 the U.S. had no reason to believe a Cuban attack was imminent. This is Alex Jones's 26th entry on the Lie Counter.",
    sources: [
      { label: "The Jones post, Dec 30, 2026", url: "https://x.com/RealAlexJones/status/2138388012559994955" }
    ]
  },
  {
    who: "Roger Waters",
    date: "December 30, 2026",
    claim: "\"They have been doing brilliantly. They have a way better education system, a better health service. Everything in Cuba is better than it is in the U.S.\"",
    context: "Said in a social-media video defending Cuba's government around the December 28, 2026 U.S. strikes on Havana; surfaced December 30, 2026 as a top r/Conservative thread (117 upvotes, 99 comments) linking NewsBusters' coverage.",
    reality: "The Associated Press's December 24, 2026 dispatch from Havana reports blackouts over 30 hours, a shortened school year, more than 100,000 patients awaiting surgery, 80% of medicines unavailable and 2.5 million people without water; UN figures put 76% of essential medicines unavailable and around 900,000 Cubans on food aid. Cuba's infant mortality rate \u2014 the historic showpiece of its health service \u2014 reached 9.9 per 1,000 live births in 2025 on Cuba's own statistics, against 5.52 in the United States (CDC, 2024). Whatever the cause of Cuba's collapse, \"everything\" is not better there now, and the two systems Waters named first \u2014 education and health \u2014 are among the documented casualties. This is Roger Waters' 1st entry on the Lie Counter.",
    sources: [
      { label: "Roger Waters statement via r/Conservative thread, Dec 30, 2026", url: "https://www.reddit.com/r/Conservative/comments/1yxfakc/ny_resident_roger_waters_everything_in_cuba_is/" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 30, 2026",
    claim: "\"President Trump Was Briefed By Mossad That Iran Delivered Drones To Cuba, So They Could Attack The US! The Goal Of Trump's Strikes Was To Stop An Iranian Assassination Plot Targeting Mar-A-Lago!\"",
    context: "Post by @RealAlexJones on X on December 30, 2026 (18:03:07 UTC), the day after Reuters reported the 2025 Israeli-intelligence briefings on Cuba (71 likes, 30 reposts, 32 replies and 29,248 impressions at direct API read within the hour).",
    reality: "Reuters reported an Israeli-intelligence tip \u2014 agency unnamed, raised by Trump's own national security team \u2014 that U.S. intelligence over the last year has not corroborated: it shows Cuba attempted to acquire Iranian technology but does not confirm any drone delivery or any Iranian plan to attack the U.S. Two sources said Mar-a-Lago could be a possible target; no source describes an assassination plot, and Reuters could not determine what role, if any, the intelligence played in the December 28 strikes. On December 30 Netanyahu's office called the reporting \"fake news,\" and Trump himself said only that Cuba's weapons \"could have been\" Iran's. The drones in the administration's own photos include types experts put at roughly 30 and 93 miles' range. This is Alex Jones's 25th entry on the Lie Counter.",
    sources: [
      { label: "The Jones post, Dec 30, 2026", url: "https://x.com/RealAlexJones/status/2138335086692991172" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 30, 2026",
    claim: "\"Manhattan median rent hit a record $5,295 a month,\" presented as part of \"Year one of 'Affordability' under Zohran Mamdani,\" with NYC-area prices \"rising 21% FASTER than the national average.\"",
    context: "Posted on X by Libs of TikTok on December 30, 2026 (11:34:26 AM CST), summing up Mayor Zohran Mamdani's first year on affordability (695 likes, 181 reposts, 85 replies and 31,295 impressions at direct API read minutes after the scan capture).",
    reality: "The $5,295 figure is real and the record is invented: the Corcoran Group's November 2026 report, the figure's own source, states $5,295 is 2% below the record high of $5,395 set in September 2026 (Brooklyn's $4,315 was likewise 2% below October's record). The \"NYC-area\" prices are the BLS index for a 25-county, three-state metropolitan area, 20 of whose counties lie outside the mayor's city, and the faster-than-national gap the post bills to Mamdani's first year ran about 26% in 2025 and 48% in 2024 under his predecessor \u2014 on data that runs only through November, with the year-completing report due January 13. The rents the mayor's Rent Guidelines Board actually sets \u2014 roughly one million stabilized apartments \u2014 were frozen at 0% for leases starting October 1, 2026. This is Libs of TikTok's 39th entry on the Lie Counter.",
    sources: [
      { label: "The Libs post, Dec 30, 2026", url: "https://x.com/libsoftiktok/status/2138327868098728340" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 29, 2026",
    claim: "\"The Washington State Supreme Court ruled in favor of a lower court\u2019s decision to block a voter-approved ballot measure that bans males from female sports.\"",
    context: "Posted on X by Libs of TikTok on December 29, 2026 (5:31:34 PM CST), reporting Tuesday's development in the litigation over Washington's Initiative 638 (457 likes, 116 reposts, 47 replies and 20,793 impressions at direct API read minutes after the scan capture).",
    reality: "No such ruling exists. The December 29 decision was issued by Commissioner Michael E. Johnston, the Washington Supreme Court's screening officer, not by the court or its justices. Johnston denied Female Athletes United's emergency request to lift Judge Maureen McKee's December 3 preliminary injunction and let Initiative 638 (passed November 3 with about 56% of the vote) take effect while the case proceeds. He did not rule in favour of the block: he called the constitutionality questions \"debatable,\" decided the emergency motion on relative harm, and the Supreme Court is still weighing whether to hear the appeal at all, with arguments on that question tentatively set for February 17. An interim stay denial by one commissioner was reported as a Supreme Court ruling on the merits. This is Libs of TikTok's 38th entry on the Lie Counter.",
    sources: [
      { label: "The Libs post, Dec 29, 2026", url: "https://x.com/libsoftiktok/status/2138055356068872459" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 29, 2026",
    claim: "\"BREAKING: The World Health Organization Announces That COVID Shots Can Trigger Multiple Sclerosis, Causing Your Immune System To Destroy Nerve Pathways & Attack Your Brain / Spinal Chord! Yet, They're Still Recommending That People Take It!\"",
    context: "Post by @RealAlexJones on X on December 29, 2026 (21:14:46 UTC), linking two items whose contents this desk does not assert (59 likes, 29 reposts, 9 replies and 10,220 impressions at direct API read minutes later).",
    reality: "The World Health Organization announced no such thing. The sentence behind the claim is the title of an October 2022 conference abstract (EP0942, Multiple Sclerosis Journal) by University Hospital Z\u00fcrich researchers, based on two patients, proposing that cross-reactive CD4+ T cells might link vaccination to MS onset. The abstract is indexed in the WHO COVID-19 Research Database, a literature catalogue; it was not commissioned or conducted by the WHO and does not represent its views. Asked directly in 2023, the WHO stated: \"There is no conclusive link between multiple sclerosis (MS) and COVID-19 vaccination,\" and said of the study that case-control studies do not establish causation. Co-author Roland Martin told the AP the abstract's wording was \"probably too strong\" and that MS-triggering risk is higher with natural infection. The CDC found no reporting pattern indicating COVID-19 vaccines cause MS, and the FDA found no MS safety signal in VAERS. At population scale, a French nationwide study of 124,545 MS patients (259,880 doses, Neurology, 2024) found a combined relapse incidence rate ratio of 0.97 after vaccination \u2014 no increase \u2014 and a 19-study meta-analysis of 14,755 patients concluded vaccination does not appear to increase relapse or serious adverse events. The one genuine caution in the record \u2014 a modestly increased booster relapse risk in the small subgroup with highly active, untreated MS \u2014 is a treatment-timing note from that French study, not a WHO announcement. This is Alex Jones's 24th entry on the Lie Counter.",
    sources: [
      { label: "The Jones post, Dec 29, 2026", url: "https://x.com/RealAlexJones/status/2138020926512050411" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 29, 2026",
    claim: "\"So the mRNA Covid injections, have the same effect as the Poliovirus inside the body by destroying nerve pathways, including the brain..\"",
    context: "Post by @RealAlexJones on X on December 29, 2026 (16:00:29 UTC), linking a video and an image (113 likes, 47 reposts, 6 replies and 14,267 impressions at direct API read about 22 minutes later).",
    reality: "Poliovirus destroys nerve cells by being a live, replicating virus: in less than 1% of infections it enters the central nervous system, replicates in anterior horn motor neurons of the spinal cord and destroys them, causing acute flaccid paralysis, and in bulbar cases attacks brain-stem motor neurons (WHO). The mRNA COVID-19 vaccines contain no live virus at all; per the CDC, their mRNA instructs muscle cells to make a piece of the spike protein and is broken down and disposed of within days, never entering the cell nucleus. There is no replicating agent that could infect or destroy nerves. Measured at scale, the outcome also fails: in the CDC's analysis of 487,651,785 doses, Guillain-Barr\u00e9 syndrome reporting after the mRNA vaccines ran at 0.29\u20130.35 per million doses with observed-to-expected ratios below 1 \u2014 \"No associations between mRNA COVID-19 vaccines and risk of GBS were observed\" (JAMA Network Open, 2023) \u2014 and the Vaccine Safety Datalink found post-mRNA GBS incidence of 1.3 per 100,000 person-years, indistinguishable from background. The mRNA vaccines' documented rare risk is myocarditis/pericarditis, a heart finding that is not nerve destruction and does not resemble poliovirus. This is Alex Jones's 23rd entry on the Lie Counter.",
    sources: [
      { label: "JAMA Network Open: GBS reports after COVID-19 vaccination (CDC, 487M doses)", url: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2800871" },
      { label: "Same study, open-access full text (PMC)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9892957/" },
      { label: "The Jones post, Dec 29, 2026", url: "https://x.com/RealAlexJones/status/2137941834512863296" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 28, 2026",
    claim: "\"How does an illegal alien get a job with the NYPD?? Especially with a r*pe charge!\"",
    context: "Posted on X by Libs of TikTok on December 28, 2026 (11:30:23 PM CST), quote-posting Bill Melugin's relay of DHS's December 28 announcement of the ICE arrest of NYPD traffic enforcement agent Md Karibul Hasan Kabbo (2,492 likes, 571 reposts, 108 replies and 68,581 impressions at direct API read minutes after the scan capture).",
    reality: "The timeline is reversed and the label is disputed. The NYPD hired Kabbo in September 2025; the rape charge arrived in July 2026, roughly ten months after hiring, and the department suspended him without pay when it did \u2014 so he did not get the job \"with\" a rape charge. At hiring, an NYPD spokesperson said, he presented a valid employment authorization document not set to expire until 2029 and was in the US legally, and the department disputed DHS's claim that he was in the country illegally; DHS's position is that his lawful status, begun with a July 2023 admission, was terminated in January 2024. He is a civilian traffic enforcement agent, his charges (third-degree rape; second-degree criminal contempt) are pending rather than proven, and he was already suspended \u2014 not on his way to work \u2014 when ICE arrested him on December 24. This is Libs of TikTok's 37th entry on the Lie Counter.",
    sources: [
      { label: "DHS: ICE arrests NYPD employee, Dec 28, 2026", url: "https://www.dhs.gov/news/2026/12/28/ice-arrests-illegal-alien-nypd-employee-charged-anal-rape" },
      { label: "New York Post: ICE arrests NYPD traffic cop, Dec 28, 2026", url: "https://nypost.com/2026/12/28/us-news/ice-arrests-nypd-traffic-cop-charged-in-bombshell-rape-case/" },
      { label: "The Libs of TikTok post, Dec 28, 2026", url: "https://x.com/libsoftiktok/status/2137783268321976724" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 28, 2026",
    claim: "\"BREAKING: Trump has given the GREEN LIGHT for a GROUND INVASION of CUBA.\"",
    context: "Post by @RealAlexJones on X on December 28, 2026 (16:05:51 UTC), hours after the U.S. air strike on the Port of Havana (407 likes, 97 reposts, 67 replies and 53,355 impressions at direct API read within the hour). The same account had posted the event as a prediction 72 minutes earlier: \"I called it. A ground invasion is next.\"",
    reality: "No ground invasion of Cuba has been ordered or announced on any public record. The December 28 operation was an F-35 air strike on a military facility and naval shipyard in the Port of Havana. President Trump told The New York Times no ground troops were involved, told The Wall Street Journal additional strikes were not expected, and U.S. officials told CBS News no further attacks were planned unless Cuba retaliated; his Mar-a-Lago remarks promised a short period of diplomacy followed by unspecified action. Pentagon contingency planning for Cuba exists on paper, with officials stressing no decision had been made \u2014 planning and threats are not a green light, and no outlet reported one. This is Alex Jones's 22nd entry on the Lie Counter.",
    sources: [
      { label: "Reuters: US strikes on Cuba \u2014 what we know so far", url: "https://www.reuters.com/world/americas/us-strikes-cuba-what-we-know-so-far-2026-12-28/" },
      { label: "Reuters: Trump says US military launched precision strike against Cuba", url: "https://www.reuters.com/world/americas/trump-says-us-military-launched-precision-strike-against-cuba-2026-12-28/" },
      { label: "The Jones post, Dec 28, 2026", url: "https://x.com/RealAlexJones/status/2137580799826485702" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 28, 2026",
    claim: "\"Biden set up a hotline for migrant children to report safety issues with sponsors. 65,000 calls went UNANSWERED. Only ONE person was assigned to answer calls. Kids ended up as s*x slaves. Nobody has gone to prison for this yet.\"",
    context: "Posted on X by Libs of TikTok on December 28, 2026 as a \"daily reminder\" (431 likes, 119 reposts, 27 replies and 18,876 impressions at direct API read minutes after posting), repeating a claim the account first posted on July 23, 2025 \u2014 this time without the original's \"reportedly\" hedge on the staffing claim.",
    reality: "HHS's own figure is 65,605 backlogged *reports of concern*, which HHS told Sen. Grassley \"came from UACs, professional staff, the ORR call center, ORR grantees, and other sources\" \u2014 56,591 notifications of concern, 7,346 trafficking reports and 1,688 fraud leads \u2014 not 65,000 unanswered phone calls from children. The \"one person\" claim rests on a single-word answer (\"One\") by witness Ali Hopper at a July 16, 2025 House hearing; the HHS inspector general's September 2026 review describes a contractor-operated National Call Center that handled 1,944 unique safety reports in six months of 2024 and attempted contact in 70 percent of sampled serious cases. The trafficking items were reports to be assessed, not confirmed outcomes. And \"nobody has gone to prison\" is false on HHS's own accounting: by May 6, 2025, backlog processing had yielded 528 investigative leads, 36 prosecutions accepted, 7 indictments, 11 arrests and 3 convictions. This is Libs of TikTok's 36th entry on the Lie Counter.",
    sources: [
      { label: "Senate Judiciary: Grassley releases HHS backlog summary, May 29, 2025", url: "https://www.judiciary.senate.gov/press/rep/releases/grassley-exposes-biden-harris-backlog-of-criminal-complaints-in-migrant-children-program" },
      { label: "Senate Judiciary: HHS data on sponsor vetting", url: "https://www.judiciary.senate.gov/press/rep/releases/new-hhs-data-confirms-biden-harris-admin-placed-tens-of-thousands-of-migrant-children-with-unvetted-sponsors-declined-recommended-home-studies" },
      { label: "The Libs of TikTok post, Dec 28, 2026", url: "https://x.com/libsoftiktok/status/2137551484736999626" }
    ]
  },
  {
    who: "DC_Draino (Rogan O'Handley)",
    date: "December 28, 2026",
    claim: "\"Bukele removed communist judges who worked alongside the cartels, and now El Salvador hasn't had a single murder in almost a year. Violent cities are a choice. And Democrats choose to maintain them.\"",
    context: "Posted on X by DC_Draino on December 28, 2026 (67 likes, 23 reposts, 2 replies and 4,088 impressions at direct API read minutes after posting), as a general argument that violent cities are a policy choice maintained by Democrats.",
    reality: "El Salvador's own police \u2014 the source Bukele's government publicizes daily \u2014 recorded 61 homicides in 2026 through December 20, including four in November 2026, and 82 in all of 2025; the year's 300 homicide-free days by December 22 leave roughly 56 days on which at least one homicide occurred. The real decline, from roughly 6,650 homicides in 2015 to 82 in 2025 (1.3 per 100,000, Latin America's lowest, per InSight Crime), followed the March 2022 state of exception and 90,000-plus arrests, not the judicial purge the post credits \u2014 and the official count excludes police killings, prison deaths and bodies in clandestine graves, so the true toll is higher than 61, not zero. The purge itself is reversed in the post: on May 1, 2021, the Legislative Assembly dominated by Bukele's party dismissed the five Constitutional Chamber magistrates (charged with obstructing the pandemic response) and Attorney General Ra\u00fal Melara, who was investigating corruption in Bukele's cabinet and alleged negotiations between Bukele's government and the gangs; no source describes the removed officials as communists or cartel collaborators, and homicides still totaled 1,152 in 2021 and 495 in 2022. This is DC_Draino's 4th entry on the Lie Counter.",
    sources: [
      { label: "CRS: El Salvador \u2014 Authoritarian Actions and U.S. Response (IN11658)", url: "https://www.congress.gov/crs_external_products/IN/PDF/IN11658/IN11658.6.pdf" },
      { label: "CRS report, HTML edition", url: "https://www.EveryCRSReport.com/files/2021-12-03_IN11658_1bbf546c2e086ce9079f4ed77d75aeaf4ab97d73.html" },
      { label: "The DC_Draino post, Dec 28, 2026", url: "https://x.com/DC_Draino/status/2137531495807938672" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 27, 2026",
    claim: "\"California's New 2027 Law Requires Teenagers Under 16 To Sit In A Booster Seat!\"",
    context: "Post by @RealAlexJones on X on December 27, 2026 (02:12:34 UTC, December 28), promoting his Sunday show and declaring Governor Gavin Newsom \"Officially The Nanny Of The State\" (23 likes, 8 reposts, 7 replies and 11,964 impressions at direct API read within the hour).",
    reality: "The law is AB 435 (Wilson), Chapter 434, Statutes of 2025, signed October 7, 2025 and operative January 1, 2027. Vehicle Code \u00a7 27360.5 requires a child eight or older but under 16 to be secured in an appropriate child passenger restraint system OR properly restrained by a safety belt \u2014 and AB 435's only change is to define a proper belt by a five-step fit test (back against the seat; knees over the edge; shoulder belt across the center of the chest, not the neck; lap belt low on the thighs; able to stay seated for the whole trip). A booster is the fallback only for a child whose belt fails the test; the bill raises no booster age, changes nothing for children under 8, and sets no new fine (the existing $100 first-offense base fine stands). Legal explainers addressing this exact viral claim open with the correction: \"No, California is not requiring every child up to age 16 to ride in a booster seat.\" This is Alex Jones's 21st entry on the Lie Counter.",
    sources: [
      { label: "California Vehicle Code \u00a727360.5 \u2014 the five-step test, operative Jan 1, 2027", url: "https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?article=3.3&chapter=5.&division=12.&lawCode=VEH" },
      { label: "California Assembly Bill 435 \u2014 history and provisions", url: "https://en.wikipedia.org/wiki/California_Assembly_Bill_435" },
      { label: "The Jones post, Dec 27, 2026", url: "https://x.com/RealAlexJones/status/2137371096051851666" }
    ]
  },
  {
    who: "Donald Trump",
    date: "December 27, 2026",
    claim: "\"They have drones, they have missiles. And they're building missiles and drones. They have them all over their country.\" \u2014 said of Cuba, in the same interview as \"We have a chance to free Cuba.\"",
    context: "Phone interview with Fox News chief foreign correspondent Trey Yingst on Sunday, December 27, 2026, carried by Fox News and in an @FoxNews X post the same day (341 likes at scan capture), while the President weighed possible military action against Cuba and said a decision would come within weeks.",
    reality: "Three days earlier the claimant himself stated the opposite epistemic position twice: to Politico on December 22, \"We don't know that for a fact yet,\" and to NBC News on December 24, \"We don't know if they are making weapons or anything, but we'll figure it out.\" No evidence was offered with the December 27 assertion or released by the administration afterward. The strongest public reporting alleges something different and smaller: that Cuba *acquired* more than 300 attack drones from Russia and Iran since 2023 (Axios, May 2026, citing classified intelligence; Reuters could not verify the figure; the Washington Post, December 25, 2026, gave no count or model and said capability was unclear; no public photographic or inventory evidence exists). No reporting describes Cuba manufacturing missiles or drones. Cuba's documented missile inventory is the Soviet-era S-75 and S-125 air-defense network, which CSIS assesses as \"weak, having been neglected for decades,\" partly rebuilt by Belarus in 2025. This is Donald Trump's 13th entry on the Lie Counter.",
    sources: [
      { label: "CSIS \u2014 Cuban air defenses weak, neglected for decades", url: "https://www.csis.org/analysis/next-caribbean-crisis-assessing-us-military-options-toward-cuba" },
      { label: "Axios/Post drone-acquisition reporting, unverified count", url: "https://www.thedefensenews.com/news-details/US-Intelligence-Reports-Raise-Concerns-Over-Russian-and-Iranian-Attack-Drones-in-Cuba/" },
      { label: "Cuba air defenses, MiGs and drones \u2014 what still works", url: "https://militrax.com/news/cuba-air-defenses-migs-drones-what-could-it-do-against-us-strikes" }
    ]
  },
  {
    who: "Donald Trump",
    date: "December 27, 2026",
    claim: "\"Biden and the Democrats imported hundreds of thousands of Somali SCAMMERS into our Country who have looted BILLIONS in Welfare Dollars from the American People, and who are sending this money back to Somalia where it routinely winds up in the hands of criminals, terrorists, and radical jihadists.\"",
    context: "Statement by President Donald J. Trump posted on Truth Social and carried by the official @WhiteHouse account on X on December 27, 2026, announcing a planned executive order banning U.S.-to-Somalia remittances (3,830 likes, 880 reposts, 422 replies and 105,248 impressions at direct API read within the hour).",
    reality: "The Census Bureau's 2024 American Community Survey counted 98,079 Somalia-born people in the entire United States \u2014 so \"hundreds of thousands\" of imported Somali scammers cannot exist; the widest Somali population count (259,694 by race) is majority-descendant and, in Minnesota, 58% U.S.-born and roughly 95% citizens per the state demographer. Total Somali refugee resettlement since 1991 is about 151,000 people across five administrations (State Department figures via AP; DHS yearbooks), and the Biden years (fiscal 2021\u20132024) account for roughly 7,000 arrivals. The fraud is real but sized differently in the record: Feeding Our Future was a $250 million scheme (DOJ), all filed Minnesota federal fraud cases allege about $442 million combined with about $256 million proven or admitted, and the only \"billions\" figure is a prosecutor's December 2025 estimate \u2014 \"half or more\" of $18 billion in total Medicaid billing since 2018 \u2014 that he later told Minnesota Public Radio was a generalization with no accounting or financial precision; the largest scheme's convicted ringleader is its U.S.-born founder, Aimee Bock (500 months, $243 million restitution). And Minnesota's Legislative Auditor, reviewing the terrorism-financing version of this claim in 2019, could not substantiate it. The remittances the statement would ban are recorded by the Central Bank of Somalia at $3.134 billion in 2025 from the entire worldwide diaspora \u2014 about 24% of GDP in family support. This is Donald Trump's 12th entry on the Lie Counter.",
    sources: [
      { label: "U.S. Census Bureau, ACS 2024 table B05006 \u2014 98,079 Somalia-born residents", url: "https://data.census.gov/table/ACSDT1Y2024.B05006?g=010XX00US$0400000" },
      { label: "DOJ \u2014 Feeding Our Future ringleader sentenced to 500 months", url: "https://www.justice.gov/opa/pr/feeding-our-future-ringleader-sentenced-500-months" },
      { label: "White House post carrying the statement, Dec 27, 2026", url: "https://x.com/WhiteHouse/status/2137234060124504459" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 27, 2026",
    claim: "\"Homicides per year in Philadelphia before and after Soros-backed DA Larry Krasner took over. 2013-2017: 271. *Krasner takes over* 2018-2022: 457. 69% jump. We shouldn't have to live like this!\"",
    context: "Posted on X by Libs of TikTok on December 27, 2026 (496 likes, 130 reposts, 30 replies and 24,443 impressions at direct API read minutes after the scan capture).",
    reality: "The two figures are unlabeled five-year averages \u2014 no year in either window recorded 271 or 457 homicides \u2014 and as averages they are roughly accurate (about 273 for 2013\u20132017 and 457 for 2018\u20132022 on Philadelphia Police Department totals). The falsity is in the framing. Krasner's pre-pandemic years, 2018\u20132019, averaged about 354; the 457 average is carried by 2020\u20132022, the pandemic years in which the FBI recorded a 29.4% nationwide murder increase in 2020 alone, the largest single-year jump in its records, in cities under every kind of prosecutor. And the window ends in 2022, deleting the rest of the same DA's tenure: 410 homicides in 2023, 269 in 2024 (a 34% fall Pew calls the largest single-year decline in 60 years, 52% below the 2021 peak), and 222 in 2025 \u2014 the lowest total since 1966, per Pew's analysis of PPD year-end data. The omitted 2023\u20132025 years average about 300, below the starting average the post opens with. A scholarly estimate (Hogan, Criminology & Public Policy) does attribute roughly 74 extra homicides a year to Krasner's de-prosecution policies, and the recent decline also tracks national trends and new city leadership \u2014 which is why the entry rests not on Krasner's record being good, but on the chart's method: averages presented as yearly counts, a national spike billed to one local official, and a window closed exactly where the data turn. This is Libs of TikTok's 35th entry on the Lie Counter.",
    sources: [
      { label: "Pew Charitable Trusts \u2014 Philadelphia's Homicides at Historic Lows (Dec 15, 2025)", url: "https://www.pew.org/en/research-and-analysis/articles/2025/12/15/philadelphias-homicides-at-historic-lows" },
      { label: "FBI \u2014 2020 Crime Statistics (murder up 29.4% nationwide)", url: "https://www.fbi.gov/news/press-releases/fbi-releases-2020-crime-statistics" },
      { label: "Libs of TikTok post, Dec 27, 2026", url: "https://x.com/libsoftiktok/status/2137231628506198262" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 26, 2026",
    claim: "\"Jasmine Crockett's stock portfolio is up 211% this year as she leaves Congress. She voted AGAINST the stock trading ban just a few weeks ago. Nothing to see here\u2026\"",
    context: "Posted on X by Libs of TikTok on December 26, 2026 (459 likes, 123 reposts, 40 replies and 20,227 impressions at direct API read minutes after the scan capture), the day after the New York Post reported Quiver Quantitative's estimate of Crockett's 2026 portfolio performance.",
    reality: "The 211% is a modeled estimate, not a trading result. Crockett's entire portfolio was three stocks held since the end of 2025 \u2014 Devon Energy, MGM Resorts International and Moderna \u2014 each disclosed at $1,001\u2013$15,000, and House filings record no trades by her in 2026 at all: she bought nothing and sold nothing. The gain is what happened to that small, untouched portfolio when Moderna rose about 745% on cancer-vaccine hopes; at the disclosure bands, the modeled gain runs from roughly $6,300 to roughly $95,000. The \"stock trading ban\" she voted against \u2014 the Stop Insider Trading Act, passed 296\u2013126 on December 9 \u2014 bans new purchases only and expressly lets members keep and sell existing holdings, which is the stated reason 125 Democrats opposed it and Sen. Merkley blocked the Senate version as too weak. Crockett's gain came wholly from holding, the activity the bill preserves; the bill would not have changed her portfolio by a share. She is leaving Congress because she lost the March Senate primary to James Talarico. The entry rests on the post's arrangement of two true numbers into a false story \u2014 a trading profit that involved no trades, protected by a vote against a bill that would not have affected it. This is Libs of TikTok's 34th entry on the Lie Counter.",
    sources: [
      { label: "New York Post, Dec. 25, 2026", url: "https://nypost.com/2026/12/25/us-news/outgoing-lefty-rep-jasmine-crockett-had-a-wildly-successful-year-in-the-stock-market/" },
      { label: "The claim on X", url: "https://x.com/libsoftiktok/status/2136956396188893477" },
      { label: "The Federal Examiner, Dec. 26, 2026", url: "https://thefederalexaminer.com/politics/jasmine-crockett-reported-211-percent-stock-surge-patronis-trading-ban" }
    ]
  },
  {
    who: "Donald Trump",
    date: "December 23, 2026",
    claim: "\"SNAP is for those in need, not for criminals and illegal aliens who exploit loopholes and commit fraud. At least 1 in 10 dollars is lost every year to waste, fraud, and abuse.\" \u2014 posted by the official White House account; the same sentence appears in the president's December 23, 2026 executive order: \"At least 1 out of every 10 program dollars is lost each year through waste, fraud, and abuse.\"",
    context: "Posted on X by @WhiteHouse on December 23, 2026 (767 likes and 41,841 impressions at direct API read), the same day the president signed the SNAP integrity executive order carrying the identical claim.",
    reality: "The one-in-ten figure is USDA's SNAP payment error rate \u2014 10.93 percent for FY2024, 10.62 percent for FY2025 \u2014 which USDA's Food and Nutrition Service states in its own release is \"not a measure of program fraud.\" The rate measures payment accuracy by state agencies and combines overpayments (9.26 percent) with underpayments (1.67 percent): money eligible families were shorted counts toward the \"lost\" tenth. Fraud is tracked separately: USDA's trafficking study put benefits illegally exchanged for cash at 1.6 percent (2015\u20132017), and of $543.2 million in FY2023 overpayment claims, $68.1 million was fraud, against $375.7 million in household errors and $99.4 million in agency errors. Undocumented immigrants are not eligible for SNAP. The error rate is genuinely high \u2014 about double pre-pandemic levels, and USDA calls it unacceptable state-level waste \u2014 but it is an accuracy statistic, not a theft statistic.",
    sources: [
      { label: "USDA Food and Nutrition Service \u2014 SNAP payment error rates for FY 2024 (June 27, 2025)", url: "https://www.fns.usda.gov" },
      { label: "The White House \u2014 Executive order, Protecting the Integrity of SNAP (Dec. 23, 2026)", url: "https://www.whitehouse.gov" },
      { label: "White House \u2014 source post on X, Dec. 23, 2026", url: "https://x.com/WhiteHouse/status/2135879240671219805" }
    ]
  },
  {
    who: "Donald Trump",
    date: "December 23, 2026",
    claim: "\"Only two presidents in modern history have gotten two farm bills passed during their time in office... And that's President Ronald Reagan and President Donald J. Trump.\"",
    context: "Said at the signing of the 2026 Farm Bill at Mar-a-Lago, December 23, 2026, as quoted by Fox News on X (104 likes at scan read, 3:52 p.m. CT).",
    reality: "Richard Nixon signed the Agricultural Act of 1970 (November 30, 1970) and the Agriculture and Consumer Protection Act of 1973 (August 10, 1973). Franklin D. Roosevelt signed the Agricultural Adjustment Acts of 1933 and 1938, and Harry Truman signed the Agricultural Acts of 1948 and 1949 \u2014 all before Ronald Reagan signed his two (1981, 1985) and Donald Trump signed his (2018, and December 23, 2026). Trump is at least the fifth president to sign two farm bills, not the second; the accurate narrower claim is that he is the first since Reagan to sign two, since George W. Bush's 2008 farm bill was enacted over his veto. In the same claim's December 18 form, Trump added that \"Obama never got it\" \u2014 Obama signed the Agricultural Act of 2014 on February 7, 2014. This is Donald Trump's 10th entry on the Lie Counter.",
    sources: [
      { label: "Congressional Research Service \u2014 Farm Bills: Major Legislative Actions, 1965\u20132018", url: "https://www.congress.gov" },
      { label: "Congress.gov \u2014 Agricultural Act of 2014 (P.L. 113-79), signed by President Obama Feb. 7, 2014", url: "https://www.congress.gov" },
      { label: "Fox News \u2014 source post on X, Dec. 23, 2026", url: "https://t.co/gd8eeYRHIX" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 23, 2026",
    claim: "\"You can now attack ICE agents and face 0 consequences thanks to Democrat activist judges\" \u2014 on Judge Rebecca Pennell's overturning of two Spokane ICE-protest convictions.",
    context: "Posted on X, December 23, 2026, at 2:46 p.m. CT (447 likes, 188 reposts, 62 replies, 12 quotes, 23,393 impressions at direct API read about 40 minutes later).",
    reality: "No defendant in the Spokane case was charged with or convicted of attacking an ICE agent; the charge was conspiracy under 18 U.S.C. \u00a7 372 to impede federal officers or injure their property over the June 11, 2025 protest. Judge Pennell's acquittal order states there was \"no evidence\" the two acquitted men, Bajun Mavalwalla II and Jac Archer, \"did anything more than agree to or assist in the general goals of the protest,\" which \"did not encompass direct acts of violence or property damage,\" and she faulted the jury instructions. Nor were there zero consequences: six of the nine indicted pleaded guilty, the third trial defendant (Justice Forral) faces a new trial after the judge found evidence of an agreement to disable a transport vehicle, the Justice Department can appeal, and if the acquittals are vacated all three must be retried. This is Libs of TikTok's 33rd entry on the Lie Counter.",
    sources: [
      { label: "U.S. Department of Justice \u2014 Eastern Washington jury convicts three defendants of conspiring to impede federal officers (May 28, 2026)", url: "https://www.justice.gov" },
      { label: "KXLY \u2014 2 of 'Spokane 3' ICE protesters acquitted, third gets new trial (Dec. 23, 2026)", url: "https://www.kxly.com" },
      { label: "Libs of TikTok \u2014 source post on X, Dec. 23, 2026", url: "https://x.com/libsoftiktok/status/2135839441386344676" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 23, 2026",
    claim: "\"Ice cream prices are DOWN 11.1% since Trump took office. What a dumb thing to lie about.\"",
    context: "Posted on X, December 23, 2026, at 1:36 p.m. CT (176 likes, 40 reposts, 20 replies, 4 quotes, 18,329 impressions at direct API read about 20 minutes later), as a rebuttal tagging @CommunityNotes.",
    reality: "The Bureau of Labor Statistics' average price for a half gallon of prepackaged regular ice cream was $6.459 in January 2025, when Trump took office, and $6.138 in November 2025, the latest published month \u2014 down 5.0%, not 11.1%. Year over year the average price is down 4.8%, and the BLS consumer price index for ice cream and related products is down just 1.7% from November 2024. Even the most favorable cherry-pick in the series, from 2025's peak month (August, $6.505) to November, yields 5.6%. Ice cream did get modestly cheaper in 2025; the specific figure in the post is more than double every federal measure, in a post accusing someone else of lying about the same prices. This is Libs of TikTok's 32nd entry on the Lie Counter.",
    sources: [
      { label: "Bureau of Labor Statistics \u2014 Average Price Data, series APU0000710411", url: "https://www.bls.gov" },
      { label: "BLS \u2014 Consumer Price Index, November 2025, ice cream and related products", url: "https://www.bls.gov" },
      { label: "Libs of TikTok \u2014 source post on X, Dec. 23, 2026", url: "https://x.com/libsoftiktok/status/2135821802060362113" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 23, 2026",
    claim: "\"I don\u2019t know who needs to hear this but the Trump admin DOES NOT separate families. Illegal aliens can self-deport with their children at any time. Illegal aliens are given the option to take their kids with them when they\u2019re deported. Any illegal alien who\u2019s separated from their children, it\u2019s because they CHOSE that.\"",
    context: "Posted on X, December 23, 2026, at 12:00 p.m. CT (307 likes, 64 reposts, 29 replies, 2 quotes, 7 bookmarks, 16,179 impressions at direct API read about 25 minutes later), restating DHS's official position that \"ICE does not separate families\" and that separated parents \"willfully choose to not comply.\"",
    reality: "ICE's own internal case file in a documented second-term case concludes, in writing, \"Interior separation is approved\": on May 15, 2025, 8-year-old Maksim was taken from his parents, Evgeny and Evgeniia, at Kennedy International Airport after they refused deportation to Russia, the country they had fled seeking asylum; his referral form states he \"was separated from his family on 5/15/2025.\" The New York Times documented at least nine such refusal-based separations by August 2025. Maksim's parents later passed their protection screening \u2014 the U.S. determined they cannot be deported to Russia \u2014 yet remained detained while he went to foster care. At scale, nearly 17,900 of ICE's 320,000 fiscal-2026 detention book-ins self-reported being parents of U.S.-citizen children after a July 2025 directive rescinded limits on detaining parents, and Brookings estimated roughly 205,000 children had a detained parent as of May 2026 and about 194,000 had a deported parent through July 2026. The administration separates families as a documented, internally approved practice; the post's \"choice\" is the ultimatum that triggers it. This is Libs of TikTok's 31st entry on the Lie Counter.",
    sources: [
      { label: "The New York Times \u2014 Hamed Aleaziz, family separations reporting (Aug. 2025)", url: "https://www.nytimes.com" },
      { label: "Migration Policy Institute \u2014 Policy Beat, second-term family separation (2026)", url: "https://www.migrationpolicy.org" },
      { label: "Libs of TikTok \u2014 source post on X, Dec. 23, 2026", url: "https://x.com/libsoftiktok/status/2135797637915853136" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 22, 2026",
    claim: "\"Translation: Illegals cost taxpayers $100 million in JUST ONE COUNTY in JUST ONE SCHOOL DISTRICT. You are not radicalized enough\"",
    context: "Posted on X, December 22, 2026, at 11:23 p.m. CT (3,437 likes, 612 reposts, 38 replies, 11 quotes, 118 bookmarks, 85,767 impressions at direct API read the next morning), as a \"translation\" of a December 14, 2026 ProPublica and WLRN investigation into the Florida Highway Patrol's immigration enforcement in Palm Beach County, Florida.",
    reality: "The $100 million in the linked investigation is state funding the School District of Palm Beach County *lost* \u2014 \"a decrease of over $100 million in state funds\" triggered when foreign-born enrollment fell by almost 9,000 students over two school years \u2014 not a cost those students imposed on taxpayers; the loss forced a hiring freeze and the elimination of almost 1,200 positions, about 5% of the district's workforce. The students are counted as foreign-born, a category spanning legal residents, refugees and naturalized citizens, and the district is legally barred from tracking the immigration status of students or parents, so the investigation identifies none of them as \"illegals.\" Superintendent Michael Burke named immigration policy as the biggest driver of the departures, ahead of living costs, birth rates and vouchers. The post inverts the direction of the money, mislabels the population, and reverses the attributed cause of the very figure it cites. This is Libs of TikTok's 30th entry on the Lie Counter.",
    sources: [
      { label: "ProPublica and WLRN \u2014 Florida Highway Patrol Turned Its Focus to Immigration Enforcement. The Consequences Have Been Stark. (Dec. 14, 2026)", url: "https://mainstreetindependent.com/articles/2026-12-14-florida-highway-patrol-immigration-arrests-strain-palm-beach-county" },
      { label: "Florida Politics \u2014 Sunburn, the morning read (Dec. 21, 2026)", url: "https://miamiselect.com/sunburn-the-morning-read-of-whats-hot-in-florida-politics-12-21-26/" },
      { label: "Libs of TikTok \u2014 source post on X (Dec. 22, 2026)", url: "https://x.com/libsoftiktok/status/2135607103804915774" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 22, 2026",
    claim: "\"Trump Is Very Close To Declaring A National Emergency Designed To Overturn The 2026 Midterm Elections,\" believing \"He Has The Constitutional Authority\" to do so \"After He Received A Classified Report From The Office Of DNI.\"",
    context: "Posted on X, December 22, 2026, at 7:43 p.m. CT (199 likes, 54 reposts, 63 replies, 1 quote, 30 bookmarks, 24,469 impressions at direct API read about an hour after posting), four days after ODNI transmitted its classified 2026 midterms assessment and two days after President Trump touted that report on Truth Social as proof that \"our Elections are rigged.\"",
    reality: "The classified report is the routine foreign-interference assessment required after every federal election by Executive Order 13848 \u2014 signed by Trump himself on September 12, 2018 \u2014 and ODNI delivered it December 18, 2026, exactly 45 days after the November 3 election, on the order's own schedule. Its scope is foreign governments and their agents only; it does not audit domestic vote counts or certify winners, and its only remedies are sanctions against foreign interferers. The only national emergency in the matter was declared inside that 2018 order, aimed at foreign interference. The two intelligence-committee leaders who read the 2026 assessment say it found the opposite of a stolen election: Sen. Mark Warner (December 21) said voting systems and election infrastructure \"remained secure\" and the assessment \"should reassure Americans about the integrity of our elections,\" and Rep. Jim Himes, who reviewed it, said of the rigged-election characterization, \"None of this is true. None.\" A congressional official familiar with the document said it found foreign influence efforts but no evidence any foreign actor changed vote totals or outcomes. No statement from the president, the White House, the Pentagon or ODNI announces or prepares an emergency declaration to overturn the midterms, and neither the order nor the emergency-powers statutes it invokes contains any mechanism to decertify state results or unseat a Congress. This is Alex Jones's 20th entry on the Lie Counter.",
    sources: [
      { label: "Executive Order 13848 \u2014 Imposing Certain Sanctions in the Event of Foreign Interference in a United States Election (Sept. 12, 2018)", url: "https://www.govinfo.gov/content/pkg/DCPD-201800593/html/DCPD-201800593.htm" },
      { label: "Sen. Mark Warner \u2014 Statement on 2026 Midterms ICA (Dec. 21, 2026)", url: "https://www.warner.senate.gov/newsroom/press-releases/senate-intel-vice-chairman-warner-statement-on-2026-midterms-ica/" },
      { label: "News from the States \u2014 Contradicting Trump, 2 top Dems on intel panels say midterm elections were secure (Dec. 22, 2026)", url: "https://northdakotamonitor.com/2026/12/22/repub/contradicting-trump-2-top-dems-on-intel-panels-say-midterm-elections-were-secure/" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 22, 2026",
    claim: "\"DHS just announced that ALL Somalis with refugee status must leave the country by Feb. 15th. Those who self-deport will receive a free flight and $3,000. Those who don't will face immediate deportation and removal.\"",
    context: "Posted on X, December 22, 2026, at 2:56 p.m. CT (2,767 likes, 370 reposts, 171 replies, 35 quotes, 58,069 impressions at direct API read about an hour later), relaying DHS Secretary Markwayne Mullin's December 22 announcement of a February 15 self-deportation deadline following Secretary of State Marco Rubio's December 19 determination on Somali refugees.",
    reality: "The determination covers only the roughly 4,440 Somali refugees who have not obtained lawful permanent resident status, out of more than 150,000 Somalis admitted as refugees since 1991; U.S. citizens and green-card holders are not in the class (State Department, December 19, 2026; White House fact sheet, December 19, 2026; NPR, December 21, 2026). The determination, in the White House's own words, \"sets the stage for DHS to begin the process of removing\" that class \u2014 it begins individual removal proceedings and orders no one removed, and a federal court vacated DHS's related detention policy for unadjusted refugees on December 4, 2026 (*Jean A. v. Mullin*). The free flight and $3,000 are the standing Project Homecoming / CBP Home offer made to every nationality since May 2025 \u2014 $1,000 at launch, $3,000 as a holiday rate, $2,600, then $3,000 again \u2014 payable only after a departure is confirmed. \"ALL Somalis with refugee status must leave\" converts a proceedings-opening determination aimed at about three percent of Somali refugees into a population-wide expulsion order that no issued document describes. This is Libs of TikTok's 29th entry on the Lie Counter.",
    sources: [
      { label: "U.S. Department of State \u2014 Statement from Assistant Secretary Dylan Johnson (Dec. 2026)", url: "https://www.state.gov/releases/office-of-the-spokesman/2026/12/statement-from-assistant-secretary-dylan-johnson-on-the-trump-administrations-actions-to-protect-public-safety-and-the-national-interests-of-the-united-states" },
      { label: "Associated Press \u2014 Rubio determines Somali refugees without permanent residence can be deported (Dec. 18, 2026)", url: "https://www.kxl.com/rubio-determines-somali-refugees-without-permanent-residence-can-be-deported/" },
      { label: "CNN \u2014 Trump administration clears way to begin deporting thousands of Somali refugees (Dec. 18, 2026)", url: "https://www.cnn.com/2026/12/18/politics/trump-administration-deport-somali-refugees" }
    ]
  },
  {
    who: "Laura Loomer",
    date: "December 22, 2026",
    claim: "\"Indians in America overwhelmingly vote Republican.\"",
    context: "Posted on X, December 22, 2026, at 11:16 a.m. CT (204 likes, 40 reposts, 37 replies, 2 quotes, 9 bookmarks, 14,983 impressions at direct API read about 38 minutes after posting), in a post defending Second Lady Usha Vance against attacks on her Indian heritage and framing her attackers as acting against their own side's voters.",
    reality: "Indian Americans vote overwhelmingly Democratic, and have in every major survey of them. The Carnegie Endowment's October 2026 Indian American Attitudes Survey (YouGov, 1,000 adults, 861 citizens) found 62% of Indian American citizens intending to vote Democratic for the House against 19% Republican, with party identification at 46% Democratic to 19% Republican. In 2024, Carnegie's survey found 61% of Indian American registered voters for Kamala Harris against 32% for Donald Trump (party ID 47% Democratic, 21% Republican), and the independent AAPI Data/APIAVote 2024 survey found 55% identifying or leaning Democratic against 26% Republican. In 2020 the Carnegie split was 72% Biden to 22% Trump. The genuine trend in the data \u2014 a Republican share rising to roughly one-third in 2024, concentrated among younger men \u2014 makes the claim a distortion as well as an inversion: a growing minority is not an overwhelming majority, and the latest survey shows the Democratic advantage wider, not narrower. This is Laura Loomer's 11th entry on the Lie Counter.",
    sources: [
      { label: "Carnegie Endowment / YouGov \u2014 How Indian Americans Plan to Vote in the 2026 Midterms (October 2026 IAAS: 62% Democratic / 19% Republican)", url: "https://m.ceip.org/research/2026/11/indian-american-voting-midterm-election-united-states" },
      { label: "Carnegie Endowment / YouGov \u2014 Indian Americans in a Time of Turbulence: 2026 Survey Results (IAAS waves incl. 2024: 61% Harris / 32% Trump)", url: "https://m.ceip.org/research/2026/02/indian-americans-in-a-time-of-turbulence-2026-survey-results" },
      { label: "AAPI Data \u2014 Indian Americans: By the Numbers (2024 Asian American Voter Survey: 55% Dem/lean Dem vs 26% Rep/lean Rep)", url: "https://aapidata.com/featured/indian-americans-by-the-numbers/" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 22, 2026",
    claim: "\"BOMBSHELL: Declassified IG memo reveals Intel Agencies HID Evidence of China's 2020 election meddling from Trump and Congress.\"",
    context: "Posted on X, December 22, 2026, at 8:25 a.m. CT (830 likes, 335 reposts, 80 replies, 14 quotes, 41 bookmarks, 21,992 impressions at direct API read about 30 minutes after posting), linking coverage of the Fox determination released by Senator Grassley the day before.",
    reality: "The memo reveals no such thing, in either direction of the claim. It is a threshold determination that allegations \"appear credible\" \u2014 a standard its author defined as \"a fair probability that the alleged problem exists\" and enough reliability \"to warrant congressional attention,\" reached under a 14-day statutory review that \"precluded comprehensive investigation.\" What allegedly was suppressed was a minority analytical view on possible Chinese influence, not established evidence of meddling: the Intelligence Community's March 2021 assessment judged at high confidence that China \"did not deploy interference efforts and considered but did not deploy influence efforts intended to change the outcome\" of the 2020 election, with the NIO for Cyber's partial dissent being the view at issue. The memo's detailed ruling on the third allegation (reprisal) was \"partially credible,\" not the blanket \"all three appear credible\" of the post's quotation of the summary; the same core complaint was ruled \"not credible\" by the previous inspector general in 2020; and Senator Grassley's response to the memo was to demand an investigation \u2014 the step that decides whether the allegations are true. The underlying allegations are serious and documented enough to warrant that investigation (the IC Ombudsman found attempted politicization and suppression efforts in 2021), and this entry does not judge them false; it judges the post's conversion of them into a revealed, settled fact false. This is Benny Johnson's 25th entry on the Lie Counter.",
    sources: [
      { label: "New York Post \u2014 'Widespread' CIA, ODNI 'pressure campaign' kept intel about China's 2020 election interference from Congress: whistleblower (Dec. 14, 2026)", url: "https://nypost.com/2026/12/14/us-news/intelligence-agencies-pressure-campaign-kept-chinas-2020-election-interference-intel-from-congress-whistleblower/" },
      { label: "National Intelligence Council \u2014 Foreign Threats to the 2020 US Federal Elections, ICA 2020-00078D (Mar. 10, 2021)", url: "https://www.dni.gov/files/ODNI/documents/assessments/ICA-declass-16MAR21.pdf" },
      { label: "50 U.S.C. \u00a7 3033 \u2014 Inspector General of the Intelligence Community; 14-day 'appears credible' determination, \u00a7 3033(k)(5) (Cornell LII)", url: "https://www.law.cornell.edu/uscode/text/50/3033" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 21, 2026",
    claim: "\"Elon Musk just made my children millionaires\u2026 @elonmusk together with SpaceX have donated over $18 Billion in shares to American children. They just landed in accounts today.\"",
    context: "Posted on X, December 21, 2026, at 4:59 p.m. CT (333 likes, 84 reposts, 37 replies, 28 bookmarks, 17,129 impressions at direct API read about 25 minutes after posting).",
    reality: "What landed on December 21 was two SpaceX shares per claimed account \u2014 about $304 per child (shares closed at $151.77) \u2014 totalling roughly $2.8 billion across 9.2 million claimed accounts, per Reuters. No child became a millionaire; a million dollars of SpaceX stock at Monday's close is roughly 6,590 shares, and each child got two, generally unsellable for five years or until age 18. The $18 billion figure is the pledge's up-to ceiling across roughly 70 million accounts (Detroit Free Press), which Reuters noted could exceed $20 billion only \"if all eligible accounts are claimed\" \u2014 and most of those accounts remain unclaimed. The post reported the pledge's conditional maximum as a completed delivery and a $304 deposit as millionaire-making. This is Benny Johnson's 24th entry on the Lie Counter.",
    sources: [
      { label: "Reuters \u2014 Musk, SpaceX begin distributing shares to millions of children in US (Dec. 21, 2026)", url: "https://www.reuters.com/business/finance/musk-spacex-begin-distributing-shares-millions-children-us-2026-12-21/" },
      { label: "CNN \u2014 Elon Musk and SpaceX deposit shares in Trump Accounts; shares closed at $151.77 (Dec. 21, 2026)", url: "https://www.cnn.com/2026/12/21/politics/elon-musk-spacex-trump-accounts?cid=external-feeds_iluminar_meta" },
      { label: "Detroit Free Press \u2014 Elon Musk's SpaceX stock giveaway: total pledge worth up to $18 billion across about 70 million Trump Accounts (Dec. 21, 2026)", url: "https://www.freep.com/story/money/personal-finance/2026/12/21/spacex-stock-michigan-trump-account-elon-musk/93335231007/" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 21, 2026",
    claim: "\"They don't deserve 'due process' because they aren't citizens. They don't belong here. Why should they get the same rights as Americans? Judges are allowing illegal aliens to flood federal courts with habeas\u2026\"",
    context: "Posted on X, December 21, 2026, at 1:27 p.m. CT (717 likes, 173 reposts, 45 replies, 10 quotes, 9 bookmarks, 19,226 impressions at direct API read about an hour after posting).",
    reality: "Due process was never a citizens-only right. The Fifth Amendment protects \"person[s],\" and the Supreme Court has applied it to noncitizens for over a century: Yick Wo v. Hopkins (1886) (\"all persons within the territorial jurisdiction, without regard to\u2026 nationality\"), Mathews v. Diaz (1976) (\"even one whose presence in this country is unlawful, involuntary, or transitory is entitled to that constitutional protection\"), and Zadvydas v. Davis (2001) (\"the Due Process Clause applies to all 'persons' within the United States, including aliens, whether their presence here is lawful, unlawful, temporary, or permanent\"). Most recently, in Trump v. J.G.G. (April 7, 2025) \u2014 a ruling that otherwise went the administration's way \u2014 the Court held that even Alien Enemies Act detainees are entitled to notice and a chance to seek habeas relief before removal, with all nine justices agreeing on the notice point; and the habeas petitions the post calls a \"flood\" are the very vehicle that ruling prescribed. Due process does not confer a right to stay \u2014 removal after a hearing is lawful, proceedings are civil, and the process due varies with status \u2014 but its availability does not turn on citizenship. This is Benny Johnson's 23rd entry on the Lie Counter.",
    sources: [
      { label: "Constitution Annotated \u2014 Removal of Aliens Who Have Entered the United States (Zadvydas; Mathews v. Diaz)", url: "https://constitution.congress.gov/browse/essay/amdt5-6-2-3/ALDE_00013726/" },
      { label: "ABA Journal \u2014 Supreme Court vacates Alien Enemies Act orders; all nine justices agree detainees are entitled to notice (Apr. 8, 2025)", url: "https://www.abajournal.com/web/article/judge-labeled-radical-left-lunatic-by-trump-shouldnt-be-hearing-deportation-case-supreme-court-says" },
      { label: "Trump v. J.G.G., 604 U.S. ___ (per curiam, Apr. 7, 2025) \u2014 Supreme Court opinion", url: "https://www.supremecourt.gov/opinions/24pdf/24a931_2c83.pdf" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 20, 2026",
    claim: "\"Amy Klobuchar just accidentally admitted that Somali 'refugees' who don't even have residency status are working as POLICE OFFICERS and in our AIRPORTS.\"",
    context: "Posted on X, December 20, 2026, at 1:43 p.m. CT (371 likes, 115 reposts, 22 replies, 1 quote, 16 bookmarks, 16,721 impressions at direct API read), hours after Klobuchar's \"This Week\" interview responding to the Rubio determination on Somali refugees without green cards.",
    reality: "Klobuchar made no such admission. In the interview the post clips, she described Minnesota's roughly 80,000 Somalis \u2014 a community the Minnesota State Demographic Center reports is about 95 percent U.S. citizens, and about 60 percent U.S.-born \u2014 as including police officers, firefighters and nurses, and said in the same answer that \"the vast majority of them are legal citizens,\" while treating refugees still seeking green cards as a separate group whose cases differ. The only people Friday's determination reaches are the \"more than 4,440\" Somali refugees without lawful permanent residency named in the White House fact sheet, out of more than 150,000 admitted since 1991; she did not describe that group as holding any job. The post transferred her sentence from the 80,000-person, overwhelmingly citizen community to the 4,440-person non-resident group and reported the transfer as her accidental confession. The underlying determination is real and consequential, and the Minnesota fraud prosecutions she endorsed are real; the entry rests solely on the fabricated \"admission.\" This is Libs of TikTok's 28th entry on the Lie Counter.",
    sources: [
      { label: "CNN \u2014 Trump administration clears way to begin deporting thousands of Somali refugees (Dec. 18, 2026)", url: "https://www.cnn.com/2026/12/18/politics/trump-administration-deport-somali-refugees" },
      { label: "U.S. Department of State \u2014 Statement from Assistant Secretary Dylan Johnson (Dec. 18, 2026)", url: "https://www.state.gov/releases/office-of-the-spokesman/2026/12/statement-from-assistant-secretary-dylan-johnson-on-the-trump-administrations-actions-to-protect-public-safety-and-the-national-interests-of-the-united-states" },
      { label: "The Times \u2014 ICE prepares to arrest thousands of Somali refugees in the US (Dec. 20, 2026)", url: "https://www.thetimes.com/us/american-politics/article/somali-refugees-deported-trump-administration-marco-rubio-x00ppzh08" }
    ]
  },
  {
    who: "Tucker Carlson",
    date: "December 12, 2026",
    claim: "\"I one time saw an ISIS video, and I will say for ISIS, like, before they executed their prisoners, they looked them right in the eye and said, 'Here's why we're doing this.' \u2026 That's how dignified people behave. They're straightforward about what they're doing. And our rulers are just not.\"",
    context: "Said on the *Provoked* podcast with Darryl Cooper and Scott Horton (episode 72, published December 12, 2026), arguing that American leaders owe citizens the straight explanations he credited to ISIS executioners. The remark drew cross-spectrum backlash, including from Dan Bongino, and was a top r/Conservative thread on December 20, 2026 (~428 upvotes).",
    reality: "The scene Carlson praised did not exist as he described it. The ISIS execution videos were staged propaganda: the hostages in them had been beaten, waterboarded, tasered and subjected to repeated mock executions \u2014 ISIS acknowledged running the mock executions until the procedure felt normal, which is why the victims appear calm \u2014 and the on-camera statements were scripts performed for a Western audience, not candid explanations offered to prisoners (U.S. DOJ indictment of \"Beatles\" cell members Kotey and Elsheikh, October 2020). The UN Commission of Inquiry's *Rule of Terror* (November 14, 2014) characterized ISIS's treatment of captives and victims' bodies with the precise inverse of Carlson's word: displays of mutilated bodies \"amounting to the war crimes of outrages upon personal dignity,\" and enforcement brigades perpetrating \"outrages upon personal dignity, torture and cruel treatment.\" Carlson's narrower point \u2014 that American rulers owe the public straight explanations, and his evident non-endorsement of ISIS's aims \u2014 is credited in the article; the entry rests on the factual mischaracterization of the videos and of ISIS's treatment of the people in them. This is Tucker Carlson's 1st entry on the Lie Counter.",
    sources: [
      { label: "Jerusalem Post \u2014 Tucker: US-Israeli goals in Iran war 'stupid,' 'absurd' (Dec. 17, 2026)", url: "https://www.jpost.com/international/article-918549" },
      { label: "UN Commission of Inquiry \u2014 Rule of Terror: Living under ISIS in Syria (Nov. 14, 2014)", url: "https://news.un.org/en/story/2014/11/483642" },
      { label: "U.S. Department of Justice \u2014 ISIS Militants Charged with Deaths of Americans in Syria (Oct. 7, 2020)", url: "https://www.justice.gov/usao-edva/pr/isis-militants-charged-deaths-americans-syria" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 19, 2026",
    claim: "\"MLB is Officially ENDING \u2018Pride Night\u2019 uniforms, rainbow caps, and patches across ALL 30 teams. Commissioner Rob Manfred announced the decision in a memo. Nature is healing.\"",
    context: "Posted on X, December 19, 2026, at 11:28 a.m. CT (1,018 likes, 67 reposts, 51 replies, 3 quotes, 11 bookmarks, 25,530 impressions at direct API read about an hour after posting), the morning after Manfred's memo was reported by the Associated Press and Reuters.",
    reality: "The uniform decision is real but the post inflates its scope and buries its limit. Manfred's memo (AP, December 19, 2026) ended the club-specific exceptions under which only the Los Angeles Dodgers and San Francisco Giants had been allowed to wear special Pride uniforms, caps or patches since 2023; the other 28 teams never wore them. And Pride Nights themselves are not ending: Manfred wrote that MLB remains \"supportive of Clubs hosting Pride Nights\" and encouraged clubs to continue hosting them via giveaways, group ticket discounts, scoreboard videos, broadcast enhancements, first-pitch ceremonies and other non-uniform activations, and the Giants confirmed they are planning \"Pride Night this June and beyond.\" The memo's stated reason \u2014 that the exceptions caused \"needless, counterproductive controversy\" after Giants pitchers added Bible verses to rainbow caps in June, and that players should not be compelled to wear modified uniform elements \u2014 is accurately reflected in the coverage and is credited in the article. This is Benny Johnson's 22nd entry on the Lie Counter.",
    sources: [
      { label: "Associated Press (via NBC Sports)", url: "https://www.nbcsports.com/mlb/news/mlb-commissioner-rob-manfred-sends-memo-to-clubs-that-special-pride-night-uniforms-no-longer-allowed" },
      { label: "Reuters", url: "https://www.reuters.com/sports/mlb-no-longer-allowing-special-pride-night-uniforms--flm-2026-12-19/" },
      { label: "USA TODAY", url: "https://www.usatoday.com/story/sports/mlb/2026/12/18/major-league-baseball-bans-teams-wearing-lgbtq-pride-uniforms/93301517007/" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 18, 2026",
    claim: "\"Marco Rubio just invoked federal law to clear the way to DEPORT 4,400 Somalis who failed to integrate into American society.\"",
    context: "Posted on X, December 18, 2026, at 6:49 p.m. CT (139 likes, 26 reposts, 7 replies, 1 quote, 6 bookmarks, 7,238 impressions at direct API read minutes after posting), linking a Fox News Digital report on the State Department's announcement of the same evening.",
    reality: "Rubio's determination establishes a potential INA foreign-policy ground of deportability and allows DHS to *begin removal proceedings* against Somali refugees without green cards (AP, December 18, 2026). It orders no deportations: Fox News Digital \u2014 the post's own linked source \u2014 reported it was \"not immediately clear when DHS would begin removal operations, whether the department would seek to deport all 4,400 refugees or whether that figure includes individuals with pending green card applications.\" The \"failed to integrate\" label is a State Department spokesman's gloss (LPR status as \"the first step toward\u2026 integration\"), not an individual finding; the sole criterion is not having *obtained* a green card after a year or more, while 8 CFR \u00a7 209.1 requires refugees to *apply* at one year, with USCIS deciding \u2014 and neither report says how many of the 4,400 have applications pending. The State Department provided no evidence that any targeted refugee individually engaged in fraud or terrorist activity; the refugees were security-screened before admission, and failure to obtain a green card does not automatically terminate refugee status (Fox News Digital). The determination itself is real and a genuine escalation \u2014 it creates potential removal grounds for lawfully admitted refugees already living in the U.S. \u2014 but the post reported a process's opening as 4,400 decided deportations of adjudicated failures. This is Benny Johnson's 21st entry on the Lie Counter.",
    sources: [
      { label: "Associated Press \u2014 Rubio determines Somali refugees without permanent residence can be deported (Dec. 18, 2026)", url: "https://www.kxl.com/rubio-determines-somali-refugees-without-permanent-residence-can-be-deported/" },
      { label: "U.S. Department of State \u2014 Statement from Assistant Secretary Dylan Johnson (Dec. 18, 2026)", url: "https://www.state.gov/releases/office-of-the-spokesman/2026/12/statement-from-assistant-secretary-dylan-johnson-on-the-trump-administrations-actions-to-protect-public-safety-and-the-national-interests-of-the-united-states" },
      { label: "CNN \u2014 Trump administration clears way to begin deporting thousands of Somali refugees (Dec. 18, 2026)", url: "https://www.cnn.com/2026/12/18/politics/trump-administration-deport-somali-refugees" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 18, 2026",
    claim: "\"Only 40% of Christian's voted in the midterms. 39% of Atheists voted. 89% of Muslims voted\u2026 If Christians voted in real numbers. We would flip California red.\"",
    context: "Posted on X, December 18, 2026, at 5:51 p.m. CT (22 likes, 15 reposts, 4 replies, 1 quote, 4 bookmarks, 5,477 impressions at direct API read minutes after posting), six weeks after the November 3, 2026 midterms, from AmericaFest.",
    reality: "All three statistics mislabel what they measure. The 40% is the SSRS/NBC exit poll's finding that Protestant and other Christian voters were 40% *of the electorate* \u2014 a share of voters, not a turnout rate; the Cultural Research Center's post-election study (Barna, December 2, 2026) measured actual turnout among self-identified Christians at 47%, above the 45% voting-age average and the 37% of adults with no religious faith. The 39% is Pew Research Center's records-checked 2022 turnout for *all* religiously unaffiliated citizens; Pew states atheists and agnostics voted at rates similar to the religiously affiliated, with the low turnout concentrated among \"nothing in particular\" respondents (32%). No source reports 89% Muslim turnout: the closest figures are CAIR's 2026 exit survey, in which 93% of 522 surveyed *registered* Muslim voters said they had voted, and the NBC exit poll's ~86% Democratic vote *choice* among Muslim voters, who were about 1% of the electorate (Christians were about 60%). The conclusion fails separately: California's certified margin for governor was 4,172,448 votes (Becerra 65.7%, Hilton 34.3%), and CRC found the Christians who voted in 2026 split 47% Republican / 50% Democratic. Conservative Christian turnout did fall sharply from 2024 (SAGE Cons 99%\u219271%; evangelical attenders 65%\u219244%) \u2014 inside a ~14-point presidential-to-midterm drop across the whole voting-age population. This is Benny Johnson's 20th entry on the Lie Counter.",
    sources: [
      { label: "Cultural Research Center (via Christian Post) \u2014 Christian voter turnout plunged in 2026, CRC post-election study", url: "https://www.christianpost.com/news/voter-turnout-among-engaged-christian-voters-plunged-in-2026.html" },
      { label: "Pew Research Center \u2014 Are religious 'nones' less involved in civic life than the affiliated? (Jan. 24, 2024)", url: "https://www.pewresearch.org/religion/2024/01/24/are-nones-less-involved-in-civic-life-than-people-who-identify-with-a-religion/" },
      { label: "Religion Unplugged \u2014 Millions of Christians abandoned Republican candidates during midterms", url: "https://religionunplugged.com/news/millions-of-christians-abandoned-republicans-in-midterms" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 18, 2026",
    claim: "\"Bill Gates whose poison shots are directly connected to the death of more than 40 million people.\"",
    context: "Posted on X, December 18, 2026, at 4:26 p.m. CT (104 likes, 34 reposts, 4 replies, 2 quotes, 6 bookmarks, 13,931 impressions at direct API read), as the second half of a post about Luigi Mangione's 35-year sentence; no source, study or dataset cited for the figure.",
    reality: "No source reports anything approaching 40 million COVID-19 vaccine deaths, and the global mortality record leaves no room for them: the WHO estimates the full excess death toll associated with the entire pandemic \u2014 all causes, direct and indirect, worldwide \u2014 at approximately 14.9 million (range 13.3\u201316.6 million) for 2020\u20132021, the pandemic's two deadliest years, so Jones's vaccine-only toll is roughly 2.7 times every excess death the planet recorded from everything in that period. The peer-reviewed estimate of the vaccines' effect runs the other way: Watson et al. (The Lancet Infectious Diseases, 2022), modelling 185 countries, found vaccination prevented 14.4 million deaths in its first year on reported-death figures and averted 19.8 million on excess-mortality figures, a 63% reduction in total deaths. Stated plainly in the other direction: the vaccines have real, documented, rare serious adverse effects \u2014 myocarditis/pericarditis after mRNA doses, concentrated in young males, and a rare clotting syndrome after the J&J and AstraZeneca vaccines that led regulators to restrict or withdraw them \u2014 and those harms are tracked case by case precisely because they are rare; no surveillance system anywhere reports vaccine deaths at even a small fraction of the claimed figure. Gates's foundation did fund vaccine development and Gavi/COVAX distribution, making \"Gates's shots\" recognizable shorthand; the entry rests on the specific, sourceless figure of \"more than 40 million people,\" which is arithmetically impossible against the WHO excess-mortality record and opposite in sign to the Lancet estimate. This is Alex Jones's 19th entry on the Lie Counter.",
    sources: [
      { label: "WHO \u2014 14.9 million excess deaths associated with the COVID-19 pandemic in 2020 and 2021 (May 5, 2022)", url: "https://www.who.int/news/item/05-05-2022-14.9-million-excess-deaths-were-associated-with-the-covid-19-pandemic-in-2020-and-2021" },
      { label: "The Lancet Infectious Diseases \u2014 Watson et al., Global impact of the first year of COVID-19 vaccination (2022)", url: "https://doi.org/10.1016/S1473-3099(22)00320-6" },
      { label: "CIDRAP \u2014 COVID-19 vaccines saved an estimated 20 million lives in 1 year (June 24, 2022)", url: "https://www.cidrap.umn.edu/covid-19/covid-19-vaccines-saved-estimated-20-million-lives-1-year" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 18, 2026",
    claim: "\"Mamdani literally just lost 5,000 jobs for NYC and made every Amazon order more expensive for New Yorkers and he's actually celebrating.\"",
    context: "Posted on X, December 18, 2026, at 9:28 a.m. CT (1,456 likes, 155 reposts, 123 replies, 8 quotes, 21 bookmarks, 51,120 impressions at direct API read), the morning after the New York City Council passed the Delivery Protection Act 41\u20138 and sent it to Mayor Mamdani's desk.",
    reality: "Nothing the post reports in the past tense had happened. The 5,000 figure is Amazon's own conditional lobbying warning \u2014 \"the 5,000 employees who will lose their jobs if it becomes law\" (Amazon blog, December 16) and \"this bill will almost surely\u2026 put 5,000 people out of work\" (Amazon spokeswoman Kelly Nantel, after the vote) \u2014 about workers employed not by Amazon but by more than 40 independent delivery-service partner businesses. The law's licensing regime takes effect 360 days after signing, with a 360-day transition and extensions into December 2028 for some contracts, and the passed bill gives operators four compliance options, including hiring the drivers directly. The per-order figure is likewise a warning \u2014 the legislation \"could add up to $5 per order,\" per the notices Amazon placed in checkout carts \u2014 on which analysts are publicly split, and no surcharge has been imposed on any order. Mamdani did celebrate the passage, and Amazon's forecast may yet prove right; whether the Act ultimately costs jobs or raises prices is a contested question about 2027\u20132028. The entry rests on the post's conversion of that conditional, future-tense warning into accomplished fact \u2014 \"literally just lost,\" \"made every Amazon order more expensive\" \u2014 on a morning when zero of the 5,000 jobs had been lost and zero orders cost more. This is Libs of TikTok's 27th entry on the Lie Counter.",
    sources: [
      { label: "CNN \u2014 NYC Council passes Mamdani-backed Amazon delivery bill", url: "https://www.cnn.com/2026/12/17/economy/amazon-delivery-new-york" },
      { label: "Fox Business \u2014 NYC Council passes delivery bill targeting Amazon", url: "https://foxbusiness.com/politics/nyc-council-passes-delivery-bill-targeting-amazon-warnings-extra-fees-job-losses" },
      { label: "Insurance Journal (Reuters) \u2014 NY City safety bill could disrupt Amazon\u2019s delivery model", url: "https://www.insurancejournal.com/news/east/2026/12/17/896170.htm" }
    ]
  },
  {
    who: "Catturd",
    date: "December 18, 2026",
    claim: "\"2 studies raise explosive questions about the COVID \ud83d\udc89 They will go down in history as one of the largest carcinogenic exposures ever recorded. Cancer rates are skyrocketing: BREAST: +54% PROSTATE: +69% COLON: +35% BLADDER: +62% STOMACH: +34% LUNG: +53% THYROID: +35%!!\"",
    context: "Posted on X, December 18, 2026, at 7:05 a.m. CT (231 likes, 91 reposts, 15 replies, 1 quote, 29 bookmarks, 14,689 impressions at direct API read), echoing a December 12, 2026 post by Nicolas Hulscher that assembled the same seven figures; two minutes later the account posted an advertisement for a \"Ultimate Spike Detox\" product sold with the discount code CATTURD.",
    reality: "The seven percentages are a cherry-picked composite of two different observational studies, not a finding of either. Breast +54%, bladder +62% and colon +35% (rounded up from +34%) come from an Italian study of cancer *hospitalizations* in Pescara province (EXCLI Journal, July 2025; 296,015 people, up to 30 months); prostate +69%, lung +53%, stomach +34% and thyroid +35% come from a South Korean study of diagnoses within one year of vaccination (Biomarker Research, September 2025; 8.4 million people). On breast cancer \u2014 the one type both studies report prominently \u2014 they disagree (+20% South Korea; +54% Italy at 1+ doses; +36% Italy at 3+ doses), and the list uses only the highest. Neither study measured population cancer rates, so neither supports \"cancer rates are skyrocketing,\" and neither concludes vaccines cause cancer. The Korean authors claim only \"epidemiological associations\" warranting further study, and their paper has carried an editorial alert since October 22, 2025 (\"concerns with this article have been raised with the Editors\"), investigation open. The Italian authors call their results \"preliminary,\" attribute them largely to bias (the vaccinated averaged eight years older, with more prior illness and more healthcare contact), report 58% lower all-cause mortality among the vaccinated in the same data, and found the cancer association disappeared at a 12-month lag, with three or more doses showing lower risk; lead author Lamberto Manzoli: \"we cannot be certain that mRNA vaccines cause cancer based on these results.\" AAP FactCheck's verdict on this figure set (December 16, 2026): Misleading. The National Cancer Institute: \"there is no evidence that COVID-19 vaccines cause cancer, lead to recurrence, or lead to disease progression,\" and solid tumors take years to decades to develop, making vaccine-caused breast or bladder cancer within six months to two years biologically implausible. Stated plainly in the other direction: the studies are real, peer-reviewed, and do report the underlying associations, and both teams endorse further study \u2014 the entry rests on the post's unhedged assertions (\"one of the largest carcinogenic exposures ever recorded\"; \"cancer rates are skyrocketing\") and its decontextualized composite figures, not on the studies' existence. This is Catturd's 3rd entry on the Lie Counter.",
    sources: [
      { label: "AAP FactCheck \u2014 No, study does not show COVID vaccines increase cancer risk (Dec. 16, 2026)", url: "https://www.aap.com.au" },
      { label: "U.S. National Cancer Institute \u2014 COVID-19 Vaccines and People with Cancer", url: "https://www.cancer.gov" },
      { label: "Biomarker Research \u2014 editorial alert on Kim et al. (Oct. 22, 2025)", url: "https://biomarkerres.biomedcentral.com" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 17, 2026",
    claim: "\"A judge is releasing the 15-year-old charged in Jacky Liang's m*rder. Kathy Hochul says the way to reduce crime is putting more turnstiles.. not locking up criminals.\"",
    context: "Posted on X, December 17, 2026, at 3:57 p.m. CT (2,178 likes, 444 reposts, 221 replies, 24 quotes, 40 bookmarks, 53,896 impressions at direct API read), hours after a Brooklyn Family Court judge ordered the girl's release and two days after Governor Hochul's fare-gate announcement in response to the same killing.",
    reality: "The 15-year-old is not charged with murder. Her charges are the misdemeanours of attempted assault, third-degree menacing and theft of services; she is not accused of participating in the beating that killed Liang Jiecai on November 25 (he died December 4), though prosecutors allege she helped instigate the initial confrontation. The defendant charged with the murder, 17-year-old Naizaya Gaddist, pleaded not guilty to second-degree murder, manslaughter and attempted murder and was ordered to remain in custody \u2014 the opposite of the post's \"not locking up criminals\" frame. The girl's release, ordered by Judge Raymi Ramseur-Usher over the city law department's objection, is supervised home custody with her mother in Stamford, Connecticut: stay-home conditions, virtual monitoring by Good Shepherd Services, homeschooling, no witness contact, and a January 11 return date. And Hochul's fare gates were not offered instead of incarceration: her December 15 announcement of $350 million in additional gate funding was her direct response to Liang's killing, prioritising the Coney Island\u2013Stillwell Avenue station where the defendants entered, on her stated ground that virtually all violent subway offenders entered without paying. Stated plainly in the other direction: the release itself is real and was opposed by the city, which described the girl as a chronic runaway; the funeral is the next day; and criticism of New York's Family Court handling of 15-year-olds is a legitimate political argument. This entry takes no position on whether she should have been released. It rests on the post's checkable distortions: a misdemeanour defendant presented as a murder defendant, a custody record (murder suspect remanded) inverted into \"not locking up criminals,\" and a supervised, conditioned release presented as a simple release. This is Libs of TikTok's 26th entry on the Lie Counter.",
    sources: [
      { label: "CNN \u2014 teen in Liang case released to mother, murder suspect in custody", url: "https://www.cnn.com" },
      { label: "Reuters \u2014 Liang case defendants and charges", url: "https://www.reuters.com" },
      { label: "Associated Press \u2014 15-year-old not accused of the beating", url: "https://apnews.com" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 17, 2026",
    claim: "\"BREAKING: U.S. net international migration is NEGATIVE for the first time since 1954 due to mass deportations. More people are leaving the U.S. than coming in.\"",
    context: "Posted on X, December 17, 2026, at 1:13 p.m. CT (385 likes, 47 reposts, 69 replies, 13 quotes, 4 bookmarks, 15,991 impressions at direct API read), hours after the Census Bureau released its Vintage 2026 population estimates showing negative net international migration for the year ending June 30, 2026.",
    reality: "The figure is real: Census puts NIM at \u221228,344 for July 1, 2025\u2013June 30, 2026, the first negative reading in 72 years on its series that includes removals (excluding removals, the last negative year was 1933). The stated cause is backwards. The Census Bureau attributes the shift to policies that \"slowed in-migration and increased deportations,\" and the Brookings/AEI flow analysis (December 1, 2026) finds the collapse \"driven far more by a dramatic reduction in inflows than by a rise in departures\": total entries fell from 4.7 million in 2024 to about 2.6 million in 2025, total exits rose only from 2.5 million to 2.6\u20132.8 million, and removals ran 284,000 to 308,000 \u2014 about a tenth of the roughly 2.76-million NIM swing from +2,734,459 (2024) to \u221228,344 (2026). The counted leavers also include U.S.-born citizens emigrating, since NIM covers both the foreign-born and U.S.-born populations, and the U.S. population still grew by 507,881 over the year. Stated plainly in the other direction: the negative reading is historic, restrictive policy caused it, enforcement-driven departures rose, and removals are a real component of the Bureau's NIM methodology for this period \u2014 a post crediting closed doors first and removals second would have been accurate. This entry rests on the post's assignment of the whole effect to \"mass deportations,\" the smallest major component of the change. This is Libs of TikTok's 25th entry on the Lie Counter.",
    sources: [
      { label: "U.S. Census Bureau \u2014 28,000 more people emigrated than immigrated, 2025 to 2026 (Dec. 17, 2026)", url: "https://www.census.gov" },
      { label: "Brookings Institution \u2014 Macroeconomic implications of immigration flows, December 2026 update", url: "https://www.brookings.edu" },
      { label: "U.S. Census Bureau \u2014 Vintage 2026 national estimates (NIM \u221228,344; population 342,294,771)", url: "https://www.census.gov" }
    ]
  },
  {
    who: "Donald Trump",
    date: "December 17, 2026",
    claim: "\"I will VETO again and again if it is resubmitted\" \u2014 vowing, in a Truth Social post of December 17, 2026, to repeatedly veto the Epstein Files Transparency Act II if his (in his word, \"rather courageous\") veto of it \"is overturned.\"",
    context: "Posted on Truth Social on the morning of December 17, 2026, hours after Trump vetoed the bill minutes before its midnight December 16 deadline and hours before the House voted 415\u20135 to override; amplified on X by Alex Jones the same afternoon (\"Trump Threatens To Block It Again & Again,\" 113 likes, 15,162 impressions at direct API read).",
    reality: "The Constitution gives a president one veto per bill. Under Article I, Section 7, Clause 2, a vetoed bill returned with the president's objections becomes law if two-thirds of each chamber votes to pass it on reconsideration \u2014 \"it shall become a Law\" \u2014 and it is not presented to the president again; as Reuters put it on December 17, \"the president does not have a second veto,\" and he \"also does not have the power to unilaterally repeal a law,\" a point the Constitution Annotated grounds in Supreme Court precedent. The House overrode this veto 415\u20135 on December 17 (after passing the bill 419\u20134 on December 1; the Senate passed it unanimously on December 2 and its override vote followed the House's), and the bill's sponsor, Rep. Thomas Massie, stated the rule on the floor: the president \"can't veto it twice.\" Stated plainly in the other direction: Trump retains a full veto over any genuinely new bill a future (or this) Congress presents to him, and his substantive objections to this bill \u2014 victims' privacy, per his veto message, and unconstitutionality, per the Justice Department's December 17 statement \u2014 are real arguments about a bill that would let survivors, state attorneys general, local prosecutors and members of Congress sue the Attorney General over withheld or redacted Epstein records; courts would judge those arguments if the law takes effect. This entry takes no position on the bill's merits. It rests on the checkable constitutional point the vow denies: once Congress overrides, this bill becomes law without returning to his desk, and there is no second \u2014 let alone repeated \u2014 veto of it for him to cast. This is Donald Trump's 9th entry on the Lie Counter.",
    sources: [
      { label: "Reuters \u2014 Trump vows to repeatedly veto Epstein files bill even though US Constitution says he can't", url: "https://www.reuters.com" },
      { label: "Constitution Annotated (Congress.gov) \u2014 Article I, Section 7: presentment, veto and override", url: "https://www.congress.gov" },
      { label: "CNN \u2014 House votes 415\u20135 to override Trump's Epstein files veto", url: "https://www.cnn.com" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 17, 2026",
    claim: "\"Democrats just BLOCKED a Constitutional Amendment stating that only US citizens can vote in federal elections\u2026 Why would anyone be against ensuring only citizens can vote??\"",
    context: "Posted on X, December 17, 2026, at 11:21 a.m. CT (1,707 likes, 498 reposts, 225 replies, 62 quotes, 80 bookmarks, 48,229 impressions at direct API read), the morning after the House voted on H.J.Res. 152; a companion post at 11:51 a.m. CT repeated the question about Rep. Jamie Raskin.",
    reality: "The House did not vote the amendment down; it voted for it, 250\u2013173 (Roll Call 372, December 16, 2026), with Republicans 215\u20130, Democrats 34\u2013173 and one independent in favour \u2014 a 77-vote majority that failed only because the suspension-of-the-rules motion required two-thirds, 282 votes, falling 32 short. And the post's question \u2014 why anyone would oppose ensuring only citizens can vote \u2014 omits the answer given on the floor: noncitizen voting in federal elections has been a federal crime since September 30, 1996 under 18 U.S.C. \u00a7 611 (fine and up to one year in prison), and Raskin, the opponent the companion post names, called the amendment redundant on that basis while stating that no one wants noncitizens to vote, as they are not members of the national political community. Stated plainly in the other direction: the Constitution's text does not itself expressly require citizenship for federal voting \u2014 the sponsor's own rationale \u2014 and \u00a7 611 is under genuine legal attack after United States v. Cox (S.D. Fla., Oct. 1, 2026) and the December 2026 Wisconsin dismissals held or reasoned that Congress lacked authority to enact it, rulings DOJ has appealed and which do not legalize noncitizen voting while state citizenship requirements stand. The case for entrenching the rule in the Constitution is a real case. This entry takes no position on whether H.J.Res. 152 should pass. It rests on the post's two checkable distortions: a majority-yes vote rendered as \"Democrats just BLOCKED,\" with the 34 Democratic yes votes erased, and a rhetorical question about opponents' motives that deletes the opponents' stated, statute-based reason. This is Libs of TikTok's 24th entry on the Lie Counter.",
    sources: [
      { label: "Office of the Clerk, U.S. House \u2014 Roll Call 372, Dec. 16, 2026", url: "https://clerk.house.gov/Votes/2026372" },
      { label: "18 U.S.C. \u00a7 611 \u2014 unlawful for an alien to vote in a federal election (Cornell LII)", url: "https://www.law.cornell.edu/uscode/text/18/611" },
      { label: "CRS Legal Sidebar LSB11500 \u2014 United States v. Cox and \u00a7 611", url: "https://www.congress.gov/crs-product/LSB11500" }
    ]
  },
  {
    who: "Donald Trump",
    date: "December 17, 2026",
    claim: "\"For 4 years, the Biden Admin did NOTHING on Epstein, primarily because his friends were all Democrats.\"",
    context: "Posted on X by the official @WhiteHouse account, December 17, 2026, at 7:41 a.m. CT (1,675 likes, 453 reposts, 1,404 replies, 136 quotes, 112 bookmarks, 167,636 impressions at direct API read), quoting the President's veto-day statement on the Epstein Files Transparency Act II; the identical text ran on his Truth Social account.",
    reality: "The Biden Justice Department prosecuted Epstein's accomplice Ghislaine Maxwell: convicted by a federal jury on December 29, 2021 on five counts including sex trafficking of a minor, sentenced June 28, 2022 to 240 months (20 years) and a $750,000 fine, with the conviction and sentence affirmed by the Second Circuit on September 17, 2024 in an appeal the department defended \u2014 the only successful federal sex-trafficking prosecution in the Epstein case. The department's Inspector General also published, on June 27, 2023, its investigation into the prison failures surrounding Epstein's 2019 death. No source is offered for the motive clause, and Epstein's documented associates spanned both parties, including Trump himself. Stated plainly in the other direction: the Biden administration did release none of the DOJ's Epstein investigative files voluntarily, its FBI successfully defended withholding 11,571 pages in FOIA litigation in June 2024 while Maxwell's appeal was pending, the January 2024 unsealing was a judge's order in a civil case rather than an administration act, and no other co-conspirators were prosecuted \u2014 a disclosure record that is fairly criticized. The entry rests on the claim as written: an administration that convicted Epstein's accomplice and sent her to prison for twenty years did not do \"NOTHING on Epstein.\" This is Donald Trump's 8th entry on the Lie Counter.",
    sources: [
      { label: "U.S. Department of Justice \u2014 Ghislaine Maxwell sentenced to 20 years", url: "https://www.justice.gov" },
      { label: "DOJ Office of the Inspector General \u2014 Epstein custody investigation", url: "https://oig.justice.gov" },
      { label: "CNN \u2014 Trump vetoes new Epstein files bill", url: "https://www.cnn.com" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 16, 2026",
    claim: "\"Senate Democrats just BLOCKED Dalilah's Law which would prohibit states from issuing commercial driver's licenses to illegals.\"",
    context: "Posted on X, December 16, 2026, at 11:07 p.m. CT (4,966 likes, 1,453 reposts, 556 replies, 71 quotes, 236 bookmarks, 176,012 impressions at direct API read), hours after Sen. Adam Schiff objected on the Senate floor to Sen. Jim Banks's unanimous-consent request to pass S. 3917 without committee review.",
    reality: "No vote occurred and no caucus acted: Banks asked unanimous consent to pass the bill by shortcut, Schiff alone objected \u2014 as both senators' own press releases describe it \u2014 and S. 3917 remains in the Senate Commerce Committee, where it has sat since its introduction on February 25, 2026. And the bill is not confined to \"illegals\": its official title limits CDL eligibility to citizens, lawful permanent residents, and holders of certain work visas (E-2, H-2A, H-2B per its text), and its Section 2(d) requires every current CDL holder to be recertified within 180 days \u2014 status, English proficiency, English-language examinations \u2014 with revocation for those who fail. The population it removes is estimated at 190,000\u2013200,000 nondomiciled CDL holders, many of them lawfully work-authorized DACA recipients, TPS holders, and asylum seekers, per the objecting senator's floor statement and FreightWaves. Stated plainly in the other direction: the post's emotional core is factual \u2014 Dalilah Coleman, 5, was catastrophically injured on June 20, 2024, by a truck driver, Partap Singh, who had entered the U.S. illegally in 2022 and held a California-issued CDL, a failure the bill was written to answer, and the argument for the bill's broader sweep is a real policy argument its sponsor makes openly. This entry takes no position on whether S. 3917 should pass. It rests on the post's two checkable distortions: a single objection to a procedural shortcut rendered as \"Senate Democrats just BLOCKED\" a bill, and a citizens-green-cards-three-visas eligibility regime \u2014 with an every-driver recertification mandate \u2014 rendered as a law about \"illegals.\" This is Libs of TikTok's 23rd entry on the Lie Counter.",
    sources: [
      { label: "S. 3917, The Dalilah Law \u2014 bill text (govinfo)", url: "https://www.govinfo.gov/content/pkg/BILLS-119s3917is/html/BILLS-119s3917is.htm" },
      { label: "Sen. Jim Banks press release, Dec. 16, 2026", url: "https://www.banks.senate.gov/news/press-releases/democrats-object-to-banks-dalilah-law/" },
      { label: "FreightWaves, Schiff Blocks The Dalilah Law, Dec. 2026", url: "https://www.freightwaves.com/news/schiff-blocks-the-dalilah-law-a-bill-to-pull-commercial-licenses-from-drivers-in-the-country-illegally" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 16, 2026",
    claim: "\"J6 Pipebombs Were Inoperable Teaching Devices Created In Federal Shop- Bomb Techs Confirm!\" \u2014 and their components \"Could Not Be Purchased Commercially.\"",
    context: "Posted on X, December 16, 2026, at 4:52 p.m. CT (91 likes, 30 reposts, 5 replies, 4 quotes, 15,744 impressions at direct API read), relaying Steve Baker's pipe-bomb reporting; a companion Jones post the same afternoon said the devices used \"Components Exclusively Sourced From Federal Shop.\"",
    reality: "The components claim is refuted by the investigation itself: the Justice Department says the December 2025 complaint alleges Cole bought the components in 2019\u20132020 at several northern Virginia retailers \u2014 reporting on the FBI affidavit names Home Depot, Walmart, Lowe's and Micro Center \u2014 and investigators traced the devices' end caps through roughly 233,000 retail purchases. No filing or agency statement says any federal shop created the devices; the indicted man is a Woodbridge, Virginia resident prosecutors say built them himself from those retail parts (he has pleaded not guilty). On viability, the FBI assessed the devices as \"viable devices that could have been detonated, resulting in serious injury or death.\" Stated plainly in the other direction: a defense expert, former ATF officer Brennan Phillips, reported in January 2026 that the filler could not explode and the battery could not ignite it, Reuters reported both sides' positions, and no court has ruled \u2014 so \"inoperable\" is a contested defense theory, not a confirmed fact, and neither it nor any expert supports the federal-shop origin or the unpurchasable-parts claim the post announced as BREAKING. This is Alex Jones's 18th entry on the Lie Counter.",
    sources: [
      { label: "U.S. Department of Justice \u2014 Cole indictment release", url: "https://www.justice.gov/usao-dc/pr/brian-cole-jr-charged-indictment-planting-explosive-devices-outside-rnc-and-dnc-jan-5" },
      { label: "FBI Washington Field Office \u2014 pipe bomb investigation release", url: "https://www.fbi.gov/contact-us/fieldoffices/washingtondc/news/press-releases/fbi-washington-field-office-releases-video-and-additional-informationregarding-the-pipe-bomb-investigation-090821" },
      { label: "U.S. Department of Justice \u2014 Cole arrest release", url: "https://www.justice.gov/usao-dc/pr/man-charged-planting-explosive-devices-outside-rnc-and-dnc-january-5-2021" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 16, 2026",
    claim: "\"The Supreme Court just handed Christians a MASSIVE Victory REQUIRING the Ten Commandments to Hang in EVERY Texas Classroom.\"",
    context: "Posted on X, December 16, 2026, at 2:49 p.m. CT (86 likes, 28 reposts, 4 replies, 1 quote, 4 bookmarks, 6,566 impressions at direct API read), two days after the Supreme Court's December 14 order list.",
    reality: "The Supreme Court required nothing and ruled on nothing: on December 14, 2026 it denied the petition for review in Nathan v. Alamo Heights Independent School District, No. 26-257, with no opinion, no explanation and no noted dissent \u2014 an action the Associated Press and CNN both note sets no nationwide precedent and leaves Stone v. Graham (1980) untouched. What stands is the Fifth Circuit's April 21, 2026 en banc judgment, decided 9\u20138, upholding the law and reversing the district court's injunction. The display requirement itself comes from Texas Senate Bill 10, signed June 20, 2025 and effective September 1, 2025 \u2014 and it is narrower than \"EVERY Texas Classroom\": a school must display only a qualifying poster that has been donated (at least 16 by 20 inches, prescribed wording only); districts may buy posters but need not. Stated plainly in the other direction: the law is in force statewide and the Court's refusal to intervene is what leaves it there, so \"the Supreme Court let the law stand\" would have been true \u2014 the post instead invented a Supreme Court mandate. This is Benny Johnson's 19th entry on the Lie Counter.",
    sources: [
      { label: "Associated Press (via Legal News)", url: "https://www.legalnews.com/Home/Articles?DataId=1633395" },
      { label: "CNN", url: "https://www.cnn.com/2026/12/14/politics/supreme-court-texas-10-commandments" },
      { label: "U.S. Supreme Court docket, No. 26-257", url: "https://www.supremecourt.gov/docket/26-257" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 16, 2026",
    claim: "\"Could Texas' New Democrat Governor PARDON Murderer Karmelo Anthony? A new petition now has 11,000 signatures demanding Anthony's release. Governor-elect Gina Hinojosa hasn't even publicly commented on the case. Karmelo admitted to murdering Austin Metcalf.\"",
    context: "Posted on X, December 16, 2026, at 1:47 p.m. CT (27 likes, 8 reposts, 5 replies, 0 quotes, 1 bookmark, 8,589 impressions at direct API read), over a video link, as an 11,000-signature Change.org petition asked Texas Gov.-elect Gina Hinojosa to pursue clemency for Karmelo Anthony, convicted June 9, 2026 of murdering Austin Metcalf and serving 35 years.",
    reality: "A Texas governor cannot pardon anyone alone. Article IV, Section 11(b) of the Texas Constitution grants the pardon power only \"on the written signed recommendation and advice of the Board of Pardons and Paroles, or a majority thereof\" \u2014 no board recommendation exists or has been reported in this case, and it was not immediately clear a formal clemency application had even been filed. The petition the post describes does not simply demand \"Anthony's release\": launched November 6 by Tiffney Billions, it asks Hinojosa to review the case after taking office, request consideration by the Board of Pardons and Paroles, let the appeal proceed without interference, and consider a reduced sentence or other clemency if a full pardon is not granted; and per the Dallas Morning News, \"neither online petition can change Anthony's conviction or sentence, and reaching a particular number of signatures does not require state officials to act.\" Nor did Anthony \"admit to murdering\" Metcalf: he admitted the stabbing to police while asking whether it was self-defense, pleaded not guilty, argued self-defense at trial and did not testify; a Collin County jury convicted him of murder on June 9, 2026 and sentenced him to 35 years, his new-trial motion was denied in August, and his appeal is pending. Stated plainly in the other direction: the headline is a question; the petition is real and its count roughly as stated (nearly 12,000 by December 15, per USA Today); Hinojosa has genuinely not commented; and \"murderer\" fairly describes a man convicted of murder. The entry rests on the deleted constitutional gate, the petition's misdescription, and the plea upgraded to a confession. This is Benny Johnson's 18th entry on the Lie Counter.",
    sources: [
      { label: "Texas Constitution, Article IV, Section 11(b) - Texas Legislature statutes site", url: "https://statutes.capitol.texas.gov/Docs/CN/htm/CN.4.htm" },
      { label: "USA Today - Thousands sign petition seeking pardon for Karmelo Anthony in TX killing (Dec. 15, 2026)", url: "https://www.usatoday.com/story/news/crime/2026/12/15/petition-pardon-karmelo-anthony-austin-metcalf/93243151007/" },
      { label: "Benny Johnson - source post on X, Dec. 16, 2026", url: "https://x.com/bennyjohnson/status/2133287815794573432" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 16, 2026",
    claim: "\"UK Judge Hugo Norton-Taylor just ruled that a Bahrain migrant who pleaded GUILTY to child p*rn can STAY in Britain\u2026 Because it would 'too hot for his wife' if they were deported back to Bahrain and the child p*rn was just an 'accident.'\"",
    context: "Posted on X, December 16, 2026, at 10:31 a.m. CT (519 likes, 126 reposts, 32 replies, 5 quotes, 12 bookmarks, 28,386 impressions at direct API read), presenting the Upper Tribunal's 25 November 2026 decision in Abdulghaffar (UI-2025-000154) as a deportation defeated by weather and a shrug.",
    reality: "The decision's paragraph 2 states \"This is not a deportation case\": the Home Office never sought deportation, and the appeal concerned refusal of leave to remain for a Bahraini citizen who arrived in 2015 as a British citizen's fianc\u00e9, married her, and held two periods of spouse leave. The \"too hot\" line is a preserved finding \u2014 unchallenged by the Home Office before this judge and, at paragraph 64, \"supported by medical evidence\" \u2014 that his British wife's postural tachycardia syndrome becomes significantly worse in hot weather; it was one element of the insurmountable-obstacles test, not the stated reason for the outcome, which rested on the Home Office's suitability grounds failing (paragraphs 77\u201390), a finding of low current risk (paragraph 57), and Article 8 (section 6, Human Rights Act 1998). The scare-quoted \"accident\" misdescribes the paragraph-34 finding that he did not intend to download, and was unaware of, the images \u2014 a finding built on forensic evidence of bulk-downloading software that copied images without preview, and police confirmation of no relevant search terms or dark-web activity \u2014 in a case involving 352 Category C stills, 3 Category C videos, 762 prohibited stills and 6 prohibited videos (1,123 total) among more than seven million downloads. Stated plainly in the other direction: the underlying outcome is legitimately debatable \u2014 the judge set aside a pre-sentence report's \"sexual attraction to children\" conclusion and a psychologist's medium-risk assessment in favour of a treating psychiatrist's low-risk evidence, over the Home Office's \"inherently serious\" argument \u2014 and this entry takes no position on whether the appeal should have succeeded. It rests on the post's conversion of a leave-to-remain appeal into a deportation, of an agreed medical finding into the judge's reason, and of a forensic finding into an \"accident.\" This is Libs of TikTok's 22nd entry on the Lie Counter.",
    sources: [
      { label: "Upper Tribunal \u2014 Abdulghaffar v. Secretary of State for the Home Department, UI-2025-000154 (Nov. 25, 2026)", url: "https://tribunalsdecisions.service.gov.uk/utiac/ui-2025-000154" },
      { label: "Libs of TikTok \u2014 source post on X, Dec. 16, 2026", url: "https://x.com/libsoftiktok/status/2133238719737987319" },
      { label: "Daily Mail \u2014 reporting on the Abdulghaffar ruling, Dec. 16, 2026", url: "https://www.dailymail.co.uk" }
    ]
  },
  {
    who: "Laura Loomer",
    date: "December 16, 2026",
    claim: "\"This caucus was proposed in 2018 when Ilhan Omar and Rashida Talib were elected to office. They worked with the Muslim Brotherhood to create it.\"",
    context: "Posted on X, December 16, 2026, at 10:23 a.m. CT (455 likes, 147 reposts, 45 replies, 8 quotes, 8 bookmarks, 13,576 impressions at direct API read), reacting to news coverage of the newly announced Congressional Muslim Caucus.",
    reality: "The Congressional Muslim Caucus is the first of its kind and was announced on December 9, 2026 \u2014 by Rep. Andr\u00e9 Carson, not by Omar or Tlaib \u2014 to formally organize in the 120th Congress in January 2027, after a record eight Muslims were elected to serve (Religion News Service, December 9, 2026). Carson described it as making long-standing informal cooperation official for the first time; Rep. Tlaib herself called it \"the first ever Congressional Muslim Caucus\" (WCMU, December 13, 2026), and the members' joint statement via Rep. Omar's office calls it \"the incoming Congressional Muslim Caucus.\" No 2018 proposal exists in the record: Omar and Tlaib were not sworn in until January 3, 2019, and the Muslim membership of Congress in 2018 was three. As for the Brotherhood partnership, no announcement, statement or report on the caucus mentions the Muslim Brotherhood, whose stated objectives for the caucus are combating Islamophobia, representation and interfaith collaboration; and ISGAP, the institute arguing the Brotherhood-influence case, concedes neither Omar nor Tlaib has a documented formal Brotherhood affiliation, its claim resting on \"shared positions, event appearances and donors\" \u2014 while a review of that case finds no document, testimony or court finding showing a Brotherhood body directing any of the people involved (CommandEleven, December 7, 2026). Stated plainly in the other direction: an outside advocacy nonprofit also named the Muslim Caucus held a first national conference in July 2019 at which Omar spoke and Tlaib was scheduled to appear, and both women have documented adjacency to organizations critics call Brotherhood-aligned \u2014 a real name collision and a real adjacency case, neither of which is a 2018 congressional caucus or a Brotherhood partnership. This is Laura Loomer's 10th entry on the Lie Counter.",
    sources: [
      { label: "Religion News Service \u2014 Congress to get its first Muslim Caucus, Dec. 9, 2026", url: "https://religionnews.com/2026/12/09/muslims-members-congress-create-muslim-caucus/" },
      { label: "CAIR \u2014 Welcomes Historic Formation of Congressional Muslim Caucus, Dec. 2026", url: "https://www.cair.com/press_releases/cair-welcomes-historic-formation-of-congressional-muslim-caucus/" },
      { label: "CommandEleven \u2014 How Much of the Brotherhood Influence Case Does the Record Support? Part 3, Dec. 7, 2026", url: "https://commandeleven.com/mb-part-3-policy-and-law/" }
    ]
  },
  {
    who: "Matt Walsh",
    date: "December 16, 2026",
    claim: "\"There is not a single major American invention, advancement, or innovation made by Muslims. Not a single great American pioneer or leader was Muslim. Not a single great American artist, thinker, or entrepreneur. Muslims have quite literally contributed nothing at all of significance to this country. And that is a matter of plain historical record.\"",
    context: "Posted on X, December 16, 2026, at 10:06 a.m. CT (1,005 likes, 152 reposts, 77 replies, 2 quotes, 47 bookmarks, 20,871 impressions at direct API read), as a long-form post quote-posting a post by @EndWokeness.",
    reality: "Every absolute in the post is refuted by named, documented counterexamples. Fazlur Rahman Khan, a Muslim engineer and naturalized U.S. citizen (1967), is Britannica's \"father of tubular designs\" and designed Chicago's John Hancock Center and the Sears Tower, the world's tallest building from 1973 to 1998. Ahmed Zewail, an Egyptian-American Caltech professor, won the sole Nobel Prize in Chemistry in 1999 for founding femtochemistry. Farouk El-Baz, an Egyptian-American geologist and U.S. citizen since 1970, served NASA's Apollo program (1967\u20131972) as secretary of the Landing Site Selection Committee and chairman of the Astronaut Training Group. Ayub Khan Ommaya, a Pakistani-American NIH neurosurgeon, invented the Ommaya reservoir in 1963, the first subcutaneous port for delivering chemotherapy to the brain. Shahid Khan, a Pakistani-American Muslim immigrant, built Flex-N-Gate into a leading U.S. auto-parts supplier and ranks No. 70 on Forbes' 2026 Forbes 400 at an estimated $16.5 billion. The U.S. Senate's Resolution 214 (116th Congress) formally recognizes these same men, among others, as Muslim contributors to the United States. Stated plainly in the other direction: most of these men were immigrants who naturalized rather than native-born citizens \u2014 a fact that does not rescue a claim denying that Muslims made any significant American contribution, since the work was done in America as Americans. This is Matt Walsh's 3rd entry on the Lie Counter.",
    sources: [
      { label: "Britannica \u2014 Fazlur Khan, father of tubular designs", url: "https://www.britannica.com/biography/Fazlur-Khan" },
      { label: "NobelPrize.org \u2014 Ahmed Zewail, Chemistry 1999", url: "https://www.nobelprize.org/prizes/chemistry/1999/zewail/facts/" },
      { label: "Congress.gov \u2014 S.Res.214, Recognizing the history and contributions of Muslims of the United States", url: "https://www.congress.gov/bill/116th-congress/senate-resolution/214/text" }
    ]
  },
  {
    who: "Catturd",
    date: "December 16, 2026",
    claim: "\"Alex Pretti was a domestic terrorist. And save your breath telling me otherwise, I've seen the video.\"",
    context: "Posted on X, December 16, 2026, at 7:02 a.m. CT (607 likes, 79 reposts, 36 replies, 3 quotes, 3 bookmarks, 14,128 impressions at direct API read), the morning after Hennepin County charged Border Patrol agent Jesus Ochoa with two counts of second-degree murder in Pretti's January 24, 2026 killing, and days after PolitiFact named the domestic-terrorist labeling of Pretti its 2026 Lie of the Year.",
    reality: "The video the post cites as its authority shows the opposite of the label. Alex Pretti, 37, a VA intensive-care nurse and U.S. citizen with a valid Minnesota carry permit and no criminal record, was filming agents in Minneapolis on January 24, 2026, when he stepped toward a woman an agent had pushed down; video analyses by the New York Times, Wall Street Journal, Washington Post, CNN, Reuters, the BBC and The Guardian show him holding a cellphone, his other hand empty, never drawing or reaching for his holstered gun, which an agent removed from his waistband before roughly ten shots were fired in about five seconds while he was pinned. The Hennepin County Medical Examiner ruled the death a homicide (Feb. 2, 2026). The \"domestic terrorist\" label originated with Secretary Noem and adviser Stephen Miller within hours of the shooting, was contradicted by the video, and was named PolitiFact's 2026 Lie of the Year; no evidence that Pretti committed any act of terrorism \u2014 a violent, illegal act intended to coerce through mass destruction, assassination or kidnapping \u2014 has ever been produced. On December 15, 2026, the day before this post, Hennepin County charged the agent who fired eight of the ten shots, Jesus Ochoa, with two counts of second-degree murder, on a complaint stating Pretti was restrained, disarmed, on his knees holding his phone and glasses when the first shot was fired at near-contact range, and that his last words were \"We didn't do anything.\" Stated plainly in the other direction: Pretti was legally armed with a loaded gun and spare ammunition and did physically intervene in the operation, which officials cited in January and readers may call reckless \u2014 but he never drew the weapon, and recklessness is not terrorism under any definition on the books; and the charges against Ochoa are allegations awaiting trial, which Ochoa and the Justice Department contest \u2014 a dispute about the shooter's culpability that supplies no evidence for the post's label on the dead man. This is Catturd's 2nd entry on the Lie Counter.",
    sources: [
      { label: "PolitiFact \u2014 2026 Lie of the Year: officials falsely labeled Pretti a domestic terrorist", url: "https://www.politifact.com" },
      { label: "CNN \u2014 Border Patrol agent charged with murder in Alex Pretti shooting, Dec. 15, 2026", url: "https://www.cnn.com" },
      { label: "USA Today \u2014 Border Patrol agent charged with murder in Alex Pretti's death, Dec. 15, 2026", url: "https://www.usatoday.com" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 15, 2026",
    claim: "\"Russia Moves Hypersonic Missiles With Nuclear Warheads To Kaliningrad Region, Cutting The Flight Time To London In Half!\"",
    context: "Posted on X, December 15, 2026, at 4:54 p.m. CT (219 likes, 67 reposts, 17 replies, 5 quotes, 11 bookmarks, 25,287 impressions at direct API read), as a \"BREAKING\" announcement \u2014 the second near-identical posting of the same item that afternoon (the first at 3:28 p.m. CT) \u2014 attributing the supposed deployment to Putin's response to EU leaders \"revealing their timetable for NATO's war with Russia.\"",
    reality: "No part of the announcement is supported by the record, and its centrepiece is geometrically impossible. (1) The move: ISW documented an unusual airlift \u2014 at least 20 heavy Russian transports into Kaliningrad, December 9\u201312 \u2014 and states the cargo and purpose cannot be determined from open sources; Lithuania's military calls the Russian presence normal and links the flights to troop rotation. (2) The warheads: the sole source is Russian commentator Aleksey Ramm's December 11 claim of \"special munitions\" in Rossiyskaya Gazeta, the Russian government's daily; Moscow has issued no official statement and ISW cannot confirm it, while the International Crisis Group records that Russia says it has no nuclear weapons deployed in Kaliningrad. (3) The flight time: Kaliningrad's missile brigade is the Iskander-M, permanently based there since 2018, range up to 500 km (CSIS); London is 1,413 km away, so Kaliningrad's missiles cannot reach London at all \u2014 there is no flight time to halve. (4) The motive: the \"EU timetable\" is the Macron\u2013Burnham call transcript that London and Paris jointly deny ever happened, which surfaced unsourced on an anonymous Medium account and which Alliance4Europe/CeMAS researchers traced to a coordinated Russian-state-media launch amplified by Russian influence networks. Stated plainly in the other direction: the airlift is real and unusual, Putin did promise on December 10 to strengthen Kaliningrad, and Poland's foreign minister says Russia maintains tactical-nuclear storage there \u2014 a serious situation that an accurate post could have described without inventing a confirmed deployment, a reachable London, or a real phone call. This is Alex Jones's 17th entry on the Lie Counter.",
    sources: [
      { label: "ISW \u2014 Russian airlift to Kaliningrad assessment", url: "https://www.understandingwar.org" },
      { label: "CSIS Missile Threat \u2014 Iskander-M", url: "https://missilethreat.csis.org" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 15, 2026",
    claim: "\"Drivers on 88% of USPS mail truck trips that were inspected never went through full vetting. These are the people handling mail-in ballots.\"",
    context: "Posted on X, December 15, 2026, at 3:32 p.m. CT (367 likes, 109 reposts, 24 replies, 5 quotes, 10 bookmarks, 21,893 impressions at direct API read), over the USPS Inspector General's follow-up audit of contract trucking safety and compliance.",
    reality: "The 88 percent comes from the audit's own summary, where it reads: \"88 percent of 78 observed trips in the 12 facilities visited used the emergency process\" \u2014 a site-observation sample inside a system of roughly 3,000 trucking contracts, not a measured rate for USPS mail truck trips nationally, which is how the post's phrasing presents it. The audit's charge is that USPS relies on the expedited emergency process and supplier self-certifications \"rather than full vetting and badging,\" and its quantified vetting failure is that 62 percent of suppliers failed to certify they vetted subcontractors; it does not find that drivers on 88 percent of trips \"never went through full vetting.\" And the audit contains no ballot or election-mail finding at all: its findings cover accident and fatality reporting, wage and insurance compliance, commercial driver licenses, credentials, and safety procedures, while ballot mail moves under USPS's dedicated Election Mail processes with Postal Inspection Service partnership and, in the 2026 cycle, extraordinary measures from October 24 including localized ballot handling and transportation (USPS, October 20, 2026) \u2014 for a general election held November 3, six weeks before the post. Stated plainly in the other direction: the oversight failure underneath the post is real \u2014 the OIG found gaps, invalid-credential drivers authorized to haul mail, safety procedures inconsistently followed on 59 percent of observed trips, and management rejecting seven of eight recommendations, and the February 2024 audit counted 241,006 unvetted freight-auction trips in FY2022\u20132023. The entry rests on the post's three upgrades of that record \u2014 sample to nation, emergency-process usage to \"never vetted,\" and a ballot implication with no source \u2014 not on the audit's genuine findings, which this article reports in full. This is Libs of TikTok's 21st entry on the Lie Counter.",
    sources: [
      { label: "USPS OIG audit \u2014 surface transportation oversight", url: "https://www.uspsoig.gov" },
      { label: "USPS Election Mail / extraordinary measures", url: "https://about.usps.com" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 15, 2026",
    claim: "\"Mamdani paid people $28 to attend his tax the rich rally.\"",
    context: "Posted on X, December 15, 2026, at 2:50 p.m. CT (1,566 likes, 409 reposts, 113 replies, 25 quotes, 99 bookmarks, 49,201 impressions at direct API read), linking to The Daily Wire's reporting on Mayor Zohran Mamdani's December 8, 2026 \"Tax the Rich\" rally at Kings Theatre, Brooklyn.",
    reality: "Nobody in the linked reporting was paid by Mamdani, and nobody was paid to attend the rally. The Daily Wire reported that protesters OUTSIDE Kings Theatre, chanting about taxing prediction markets, \"were being paid $28 an hour\" \u2014 an hourly wage for a five-hour shift (4:00\u20139:00 p.m., $140 for the evening), not a flat $28. The hiring email The Daily Wire obtained came from Ignite Productions, an experiential-marketing agency, and described the client only as a \"trading app,\" for whom the hires were to hold and distribute branded signs, engage passersby, and help with setup and cleanup; the reporting states, \"It is unclear who was behind the protests,\" and Ignite did not respond to a request for comment. Inside the theatre, roughly 2,000 attendees (Washington Examiner) heard the rally for free; City Hall said private philanthropic dollars from the Mayor's Fund paid for the event, with guests registered by the Office of Mass Engagement (Particle News). The paid crew's cause was not even the rally's: they were protesting prediction markets, which Mamdani has criticized but, per the same reporting, \"has not called for regulating\u2026 nor, as the protesters outside his rally demanded, taxing them.\" Stated plainly in the other direction: the rally underfilled a 3,250-seat theatre (about half full, balcony closed, staff moving attendees down to the front rows to make the room look fuller, per The Daily Wire and Particle News), and an unnamed trading app really did rent a fake-grassroots protest outside it \u2014 a genuine astroturf story that needed no reassignment. The entry rests on the post's four simultaneous swaps \u2014 payer (an agency for an unnamed app, sponsor unclear, became Mamdani), payees (outside protesters became rally attendees), rate ($28 an hour became $28), and purpose (protesting prediction markets became attending a tax rally) \u2014 each refuted by the reporting in the post's own link. This is Libs of TikTok's 20th entry on the Lie Counter.",
    sources: [
      { label: "The Daily Wire \u2014 paid protesters at Mamdani rally", url: "https://www.dailywire.com" },
      { label: "Washington Examiner \u2014 Mamdani rally turnout", url: "https://www.washingtonexaminer.com" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 15, 2026",
    claim: "\"The report was marked 'law enforcement sensitive' and never released to the public\" \u2014 in a post attributing all \"12 MILLION visas with NO fingerprints and NO in-person interviews\" between March 2020 and March 2024 to \"Biden's State Department,\" with \"zero in-person vetting.\"",
    context: "Posted on X, December 15, 2026, at 1:42 p.m. CT (661 likes, 240 reposts, 51 replies, 17 quotes, 43 bookmarks, 20,681 impressions at direct API read), summarizing DHS Inspector General report OIG-25-50 on the nonimmigrant visa interview-waiver program, on the day the Washington Free Beacon published an unredacted copy of the report obtained through Sen. Chuck Grassley.",
    reality: "The report was released to the public by its own author. OIG-25-50 (September 30, 2025) carries Inspector General Joseph V. Cuffari's cover memorandum \u2014 \"We will post a redacted version of the report on our website for public dissemination\" \u2014 and the posted public version's Highlights contain the post's own headline figure (\"more than 12 million nonimmigrant U.S. visas without conducting in-person interviews or collecting fingerprints,\" March 2020\u2013March 2024). The Law Enforcement Sensitive marking is real; \"never released\" is false, and Tuesday's actual news was the unredacted copy, not the report. The attribution is likewise false as stated: the report's background records the waivers beginning in 2020 with DHS concurrence \u2014 March 2020, under the first Trump administration \u2014 while the Biden administration's genuine expansion (continued after the May 11, 2023 end of the COVID emergency; broadened effective January 1, 2024 after a November 21, 2023 NSC meeting; ended early 2025) is credited in full in the article. And the unit is wrong as implied: Table 1 counts 12,434,480 not-interviewed visas issued to 8,038,144 individual applicants (53 percent of 15,045,766), the gap being multiple visas and renewals per the report's footnote 17; the largest 2024 category required a previously issued visa, and CBP collected ~500,000 fingerprints from waiver holders at ports of entry in 2020\u20132023, so \"zero in-person vetting\" overstates the record. Stated plainly in the other direction: the 12 million figure is the OIG's own, the report's findings on unaware port directors, a secondary-only waiver flag, and CBP's missing risk assessments are real and serious, and the Biden-era expansion after COVID ended is exactly as the post's third bullet describes. The entry rests on the fabricated burial, the one-president attribution, and the visas-as-people framing \u2014 not on the report's genuine findings, which this article reports in full. This is Benny Johnson's 17th entry on the Lie Counter.",
    sources: [
      { label: "DHS OIG-25-50 (public redacted report)", url: "https://www.oig.dhs.gov" },
      { label: "Washington Free Beacon \u2014 unredacted copy via Grassley", url: "https://freebeacon.com" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 15, 2026",
    claim: "\"Whoopi Goldberg ADMITS she was employing an illegal alien. He was deported to his home country three weeks ago.\"",
    context: "Posted on X, December 15, 2026, at 12:32 p.m. CT (326 likes, 77 reposts, 62 replies, 9 quotes, 8 bookmarks, 13,510 impressions at direct API read), over a clip from that day's episode of ABC's *The View*, in which Goldberg described an employee of hers being taken by ICE three weeks earlier and removed to his home country.",
    reality: "Goldberg made the opposite statement, expressly and in advance. On the broadcast she said of the man: \"Before y'all go looking to see who's working for me and who is not, he was legal. He had a work permit, which is my point. They just take folks away, and they're not really asking them a lot of questions\" \u2014 a clarification she added after a commercial break \u2014 and she said he was \"not a criminal\" (TheWrap and TV Insider, both quoting the December 15, 2026 episode). What she admitted was employing a man who was detained and removed; the characterization of him as an \"illegal alien\" is the one she took airtime to deny. Stated plainly in the other direction: the man's status rests on Goldberg's own account \u2014 he is unnamed, ICE has not commented, and no documentation is public \u2014 and a work permit is not in all circumstances proof a removal was unlawful, since authorizations tied to parole or temporary status can be revoked. A post pressing her for documentation would be fair comment. This post instead fabricated a confession: the word \"ADMITS\" reports something she said, and what she said was the reverse. This is Benny Johnson's 16th entry on the Lie Counter.",
    sources: [
      { label: "TheWrap \u2014 Whoopi Reveals Employee 'Disappeared' by ICE", url: "https://www.thewrap.com" },
      { label: "TV Insider \u2014 Whoopi Goldberg Reveals Employee Disappeared by ICE", url: "https://www.tvinsider.com" }
    ]
  },
  {
    who: "Laura Loomer",
    date: "December 15, 2026",
    claim: "\"This will effectively ban Halal slaughter in America since Muslims don't stun the animal before they torture [them].\"",
    context: "Posted on X, December 15, 2026, at 11:17 a.m. CT (156 likes, 41 reposts, 11 replies, 3 quotes, 5 bookmarks, 8,385 impressions at direct API read), proposing that the Trump administration sign an executive order requiring all animals to be stunned and unconscious before slaughter for meat consumption in America.",
    reality: "The premise is the opposite of the halal industry's own account. The Halal Food Standards Alliance of America states that \"the percentage of non-stunned Halal meat is extremely low and the overwhelming vast majority of Halal meat is stunned\" \u2014 almost all halal chickens are stunned, most halal beef plants use a captive bolt, and most imported halal lamb and goat arrives from New Zealand and Australia already stunned under those countries' rules. The UK Humane Slaughter Association, citing Food Standards Agency 2024 data, reports over 80% of animals slaughtered as halal are stunned beforehand, and a 2021 Translational Animal Science review records that a majority of Muslim countries have issued fatwas approving (reversible) stunning, a position going back to Al-Azhar (1978) and the Makkah Fiqh Council (1987). A mandate requiring what the overwhelming majority of halal slaughter already does cannot \"effectively ban Halal slaughter\"; it would affect only the non-stunned minority (whose existence, and whose certifiers' rejection of stunning, the article credits). The one tradition the proposed order would ban in full is kosher shechita, which permits no pre-slaughter stunning at all \u2014 Jewish law requires the animal alive, healthy and uninjured at the cut, and no stunning method has satisfied Jewish authorities \u2014 and the post never mentions it. Federal law adds a further obstacle the post skips: the Humane Methods of Slaughter Act expressly exempts ritual slaughter from the stunning requirement, which an executive order cannot repeal. This is Laura Loomer's 9th entry on the Lie Counter.",
    sources: [
      { label: "Halal Food Standards Alliance \u2014 Stunning Animals", url: "https://hfsaa.org" },
      { label: "Humane Slaughter Association \u2014 Religious Slaughter", url: "https://www.hsa.org.uk" },
      { label: "Humane Methods of Slaughter Act, 7 U.S.C. \u00a71902", url: "https://www.law.cornell.edu/uscode/text/7/1902" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 14, 2026",
    claim: "\"NYC passed a bill REQUIRING the state's Department of Health to provide FREE abortion pills to all city-operated s*xual health clinics. The services are available to girls as young as 12 WITHOUT parental consent or notification.\"",
    context: "Posted on X, December 14, 2026, at 1:05 p.m. CT (181 likes, 60 reposts, 33 replies, 2 quotes, 18,672 impressions at direct API read), presenting the New York City Council's December 3, 2026 passage of Introduction 953-B as a state mandate taking present effect and as the source of the clinics' age-12, no-parental-consent rules.",
    reality: "Int. 953-B is a New York City Council bill. It amends \u00a717-184.1 of the city Administrative Code and directs the city's Department of Health and Mental Hygiene \u2014 not the New York State Department of Health \u2014 to maintain FDA-approved medication abortion at no cost at all of its sexual health clinics, \"subject to sufficient appropriations.\" It expands a requirement in place since Local Law 78 of 2022: four of the city's six sexual health clinics (Morrisania, Fort Greene, Central Harlem, Jamaica) already provide no-cost medication abortion, and the bill adds the remaining two (Chelsea and Corona). Section 2 of the bill sets its effective date as June 1, 2028, and as of December 10, 2026 it had passed the Council (44\u20137, December 3) and awaited mayoral action \u2014 nothing in it is in effect now. The bill contains no provision about patient age, parental consent, or notification: the clinics' practice of serving anyone age 12 and older without requiring parental consent is the city health department's standing clinic policy, and New York State law has long permitted minors to obtain abortion care confidentially without parental consent or notification; both predate the bill, and medication abortion is provided after a medical evaluation to clinically eligible patients. The underlying program and consent rules are real and fairly debated \u2014 but the post named the wrong government and agency, erased the 2028 effective date, and attributed pre-existing rules to a bill that does not contain them. This is Libs of TikTok's 19th entry on the Lie Counter.",
    sources: [
      { label: "NYC Council Legistar \u2014 Int. 953-B", url: "https://legistar.council.nyc.gov" },
      { label: "NYC Health \u2014 Sexual Health Clinics", url: "https://www.nyc.gov/health" },
      { label: "NYC311 \u2014 Sexual and Reproductive Health", url: "https://portal.311.nyc.gov" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 14, 2026",
    claim: "\"Thousands Of Judges Caught In Encrypted Chats Working With Globalist-Funded NGO That Helped Them Rig Cases To Empower Fake Environmentalists!\" and \"Thousands Of Judges CAUGHT Having An Encrypted Chat, Funded Through USAID And Other NGO's Exposing Their SECRET Coordination To Lord Over Implementing The UN Agenda 2030!\"",
    context: "Posted on X, December 14, 2026, at 11:28 a.m. CT (81 likes, 39 reposts, 17,154 impressions at direct API read) and again at 12:14 p.m. CT (42 likes, 12 reposts, 9,344 impressions), presenting the AAAS's proposed SciJustice program as a completed scandal in which thousands of judges were caught secretly coordinating to rig climate cases.",
    reality: "The Washington Free Beacon's reporting, from internal documents obtained through public-records requests, establishes a proposal, not a practice: during 2026 the American Association for the Advancement of Science developed SciJustice, a program whose March slide deck pitched judges a \"rapid response service\" promising \"anonymous, secure consultations\" with \"complete confidentiality,\" reaching an April pilot design \u2014 with no consultation shown ever to have taken place. The judges named in the documents are a handful: Utah Court of Appeals Judge Kate Appleby, Colorado Supreme Court Justice Maria Berkenkotter (an email recipient), and Washington Supreme Court Justice Debra Stephens and New Mexico Supreme Court Justice C. Shannon Bacon, who called a pilot \"worth pursuing.\" The \"thousands of judges\" figure belongs to a different program \u2014 the Environmental Law Institute's Climate Judiciary Project, described as having \"trained\" thousands of judges \u2014 not to any encrypted chat. No case is identified as rigged, influenced, or consulted on. The pilot's documented funding ran through the National Judicial College, not USAID, and no document in the reporting mentions the UN Agenda 2030. AAAS has since said on the record that the program has been scaled back and that \"judges will not consult experts anonymously nor will the program tackle specific cases.\" The underlying proposal raised real ethics questions \u2014 anonymous, confidential, case-shaped advice to judges with no stated notice to litigants \u2014 and those questions are credited in the article; the caught-and-rigging thousands are not in the record. This is Alex Jones's 16th entry on the Lie Counter.",
    sources: [
      { label: "Washington Free Beacon \u2014 AAAS SciJustice reporting", url: "https://freebeacon.com" },
      { label: "AAAS statement via the Washington Free Beacon", url: "https://freebeacon.com" },
      { label: "X \u2014 source posts by @RealAlexJones", url: "https://x.com/RealAlexJones/status/2132528168862965967" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 14, 2026",
    claim: "\"For 19 straight months NOT A SINGLE MIGRANT was released into our country. In that same time frame, the Biden regime released over 4 million migrants.\"",
    context: "Posted on X, December 14, 2026, at 10:23 a.m. CT (513 likes, 123 reposts, 33 replies, 3 quotes, 15 bookmarks, 23,450 impressions at direct API read), presenting CBP's announcement of 19 consecutive months of zero Border Patrol releases as a whole-of-government claim that no migrant was released anywhere in the country, and pairing it with a 4-million release figure for a comparable Biden-era period.",
    reality: "CBP's December 14, 2026 announcement is specific: the *Border Patrol* has gone 19 consecutive months (May 2025\u2013November 2026) with zero *parole releases* at the border \u2014 its November bullet reads \"0 parole releases in November,\" and Fox News noted \"the figures are specific to Border Patrol custody.\" Releases through every other door continued inside the streak window: CBP's Office of Field Operations paroled up to roughly 3,000 people a month at the southwest border ports in February\u2013May 2025, including the streak's first month (GAO); ICE's release rate within 60 days of booking fell from 16% to 3% \u2014 a collapse, not zero (Deportation Data Project, FOIA ICE data; corroborated by the Migration Policy Institute); and 179,991 people were in the country on ICE's Alternatives to Detention monitoring program as of February 2026 (TRAC). People also kept entering: 8,867 southwest-border apprehensions in November 2026 alone and 17,973 known got-aways from May 2025 to May 2026 (CBP). The other side of the claim overshoots in the opposite direction: \"over 4 million\" Biden releases \"in that same time frame\" (19 months) exceeds FactCheck.org's count of 3.2 million people released or paroled after border encounters in the *entire four-year* Biden term, the Center for Immigration Studies' tally of ~2.86 million Biden-era DHS paroles, and the GAO's ~2.3 million Biden-era southwest-border paroles. The underlying achievement is real \u2014 encounters are at record lows, down 88% from the Biden monthly average, and the Border Patrol streak is CBP's own uncontradicted figure \u2014 but the post's whole-country \"not a single\" and its 19-month 4 million are not what the record says. This is Libs of TikTok's 18th entry on the Lie Counter.",
    sources: [
      { label: "U.S. Customs and Border Protection \u2014 release statistics", url: "https://www.cbp.gov" },
      { label: "GAO \u2014 southwest border paroles", url: "https://www.gao.gov" },
      { label: "FactCheck.org \u2014 Biden-era releases", url: "https://www.factcheck.org" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 13, 2026",
    claim: "\"Cook County prosecutors didn't even ASK a judge to hold 36,944 people charged with jailable crimes\u2026 they just let them walk. That's 58% of all people arrested. This is why Chicago is a lawless hellhole.\"",
    context: "Posted on X, December 13, 2026, at 5:55 p.m. CT (759 likes, 222 reposts, 39 replies, 10 quotes, 28,207 impressions at direct API read), presenting a figure from Cook County's pretrial data as a share of all arrests in the county.",
    reality: "The 58% figure comes from the Circuit Court of Cook County's Pretrial Fairness Act dashboard, where it measures something much narrower: of 62,723 cases held for a first appearance on a detention-eligible charge between September 18, 2023 and November 7, 2026, the State's Attorney's Office filed a petition to detain in 42% and did not file in 58% (36,610; 36,760 a week later \u2014 the post's 36,944 is the same running total from a newer edition). As a share of all 206,756 criminal cases filed in Cook County in the period, the not-filed group is about 18%, and about 31% of the 118,572 cases held for a first appearance \u2014 not \"58% of all people arrested.\" Nor were those defendants simply \"let walk\": the dashboard records them as released by judges with pretrial conditions, and that group appeared for 92% of its scheduled court dates (33,324 of 36,186, October 24, 2026 edition). A petition is also not a courtesy prosecutors extend on request: under 725 ILCS 5/110-6.1 they may petition only on eligible charges and must prove a real and present threat or high likelihood of flight by clear and convincing evidence, and judges granted about 63% of the petitions filed. The current State's Attorney, Eileen O'Neill Burke, has in fact sharply increased petition volume \u2014 nearly 12,800 requests in her first 16 months in office. Whether prosecutors should petition more often is a fair policy argument, and Chicago's crime, though falling, remains serious \u2014 but in 2025 the city recorded 416 homicides, its fewest since 1965, down 29% from 2024, with shootings down about 35% and overall violent crime down 21.3% (CPD figures). This is Libs of TikTok's 17th entry on the Lie Counter.",
    sources: [
      { label: "Cook County Circuit Court \u2014 PFA dashboard", url: "https://www.cookcountycourt.org" },
      { label: "Chicago Police Department \u2014 2025 crime statistics", url: "https://www.chicagopolice.org" },
      { label: "Associated Press \u2014 Chicago crime coverage", url: "https://apnews.com" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 13, 2026",
    claim: "\"The FBI raided Mar-a-Lago and four days later a judge unsealed the search warrant\u2026 But a judge ruled Ilhan Omar's search warrant will stay sealed to protect her \"privacy\"??\"",
    context: "Posted on X, December 13, 2026, at 11:04 a.m. CT (2,739 likes, 541 reposts, 94 replies, 52,766 impressions at direct API read), contrasting the sealing of the Omar warrant records with the August 2022 unsealing of the Mar-a-Lago warrant.",
    reality: "The judge's stated deciding reason was not Omar's privacy. In his 21-page opinion of December 11, 2026, Chief Judge James Boasberg called the prejudice to the government \"the weightiest factor in this case\" and wrote that \"[t]he active nature of the Government's investigation into Omar is therefore dispositive,\" repeating the holding that \"[t]he public enjoys no constitutional right to obtain warrant materials relating to an ongoing investigation.\" He described Omar's privacy interest as \"undoubtedly 'attenuated'\"; Omar never intervened in the case to object to disclosure, and the party that asked to keep the records sealed was the Trump Justice Department (December 3, 2026 filing), against applications by Judicial Watch, The New York Times, and 14 news organizations. Nor is the file simply sealed: Boasberg ordered 169 pages of filings released on November 23, 2026, and on December 11 ordered Attachment C \u2014 the search protocol \u2014 unsealed, writing that \"nobody \u2013 not even Omar herself \u2013 has a plausible privacy interest in it.\" What remains sealed is the 67-page probable-cause affidavit, the statutes under investigation, execution details, and the seized-property inventory. The Mar-a-Lago comparison also omits the operative distinction: the warrant and property receipt unsealed on August 12, 2022, four days after the search, were documents Trump's lawyers already held, unsealed at the DOJ's request after Trump announced the search himself; the Mar-a-Lago probable-cause affidavit \u2014 the equivalent of the document sealed in Omar's case \u2014 stayed sealed on the DOJ's ongoing-investigation rationale and was released, heavily redacted, on August 26, 2022, eighteen days after the search. The breadth of the Omar sealing is genuinely open to criticism \u2014 103 of the 169 released pages were fully redacted, and Boasberg conceded the public interest was \"powerful\" \u2014 but the reason the judge gave was the live investigation, not a privacy favor for Omar. This is Libs of TikTok's 16th entry on the Lie Counter.",
    sources: [
      { label: "Associated Press \u2014 Omar warrant filings", url: "https://apnews.com" },
      { label: "USA Today \u2014 Omar search warrant coverage", url: "https://www.usatoday.com" },
      { label: "Washington Times \u2014 Boasberg opinion, Dec 11", url: "https://www.washingtontimes.com" }
    ]
  },
  {
    who: "Laura Loomer",
    date: "December 13, 2026",
    claim: "\"I hate to say it, but we have 100 million illegal aliens living in America and barely any of them have been deported.\"",
    context: "Posted on X, December 13, 2026, at 8:27 a.m. CT (404 likes, 101 reposts, 76 replies, 15,795 impressions at direct API read), in a post calling for the military to round up and mass deport unauthorized immigrants \"to restore sovereignty.\"",
    reality: "No published estimate places the U.S. unauthorized population anywhere near 100 million. Pew Research Center estimated a record 14.0 million in 2023 (August 21, 2025), and the Congressional Research Service (IF11806, updated September 22, 2026) summarizes the 2024 estimates as ranging from 14.6 million (Center for Migration Studies) to 15.8 million (Migration Policy Institute), with the restriction-leaning Center for Immigration Studies at 13.5 million for 2026. The claim is impossible on its own terms: the Census Bureau's 2024 American Community Survey counted 50.2 million foreign-born residents in total \u2014 every immigrant of every status, including 25.8 million naturalized U.S. citizens \u2014 out of a total population of 340.1 million, so 100 million unauthorized immigrants would be roughly double everyone born abroad and 29.4% of the country. The unauthorized population is genuinely at a record high after the fastest two-year growth in Pew's series (up 3.5 million from 2021 to 2023), and that record is credited in the article; the other 84-plus million people in the claim do not exist in any source. This is Laura Loomer's 8th entry on the Lie Counter.",
    sources: [
      { label: "Pew Research Center \u2014 unauthorized population, Aug 2025", url: "https://www.pewresearch.org" },
      { label: "Congressional Research Service IF11806", url: "https://www.congress.gov" },
      { label: "U.S. Census Bureau \u2014 2024 ACS", url: "https://www.census.gov" }
    ]
  },
  {
    who: "Laura Loomer",
    date: "December 11, 2026",
    claim: "\"When a Muslim supporter of @AbdulElSayed rammed a car through a Jewish day school, Abdul refused to condemn the Islamic terrorist and said: 'Hurt people hurt people.'\"",
    context: "Posted on X, December 11, 2026, at 6:50 p.m. CT (734 likes, 270 reposts, 22,212 impressions at direct API read), reviving the March 12, 2026 attack on Temple Israel in West Bloomfield Township, Michigan, in which Ayman Mohamed Ghazali rammed a truck into the synagogue and died by suicide after exchanging fire with security guards.",
    reality: "No FBI statement, court record, or news report describes Ghazali as a supporter of Abdul El-Sayed or links him to El-Sayed's campaign; the FBI determined the attack was a Hezbollah-inspired act of terrorism, and the documented motive was the deaths of four of Ghazali's relatives \u2014 two brothers, his niece and his nephew \u2014 in an Israeli strike on his hometown of Machghara, Lebanon, on March 5, 2026. Nor did El-Sayed refuse to condemn the attack: he issued a statement condemning it and, on video, called it \"heinous,\" said \"Antisemitism has no place in our communities, ever. Full stop,\" and said there is never a justification for attacking innocent people \u2014 before adding the \"hurt people hurt people\" context for which he apologized on August 29, 2026, telling the Michigan Democratic Jewish Caucus, \"I made a mistake,\" and that the condemnation \"just should have been it, full stop.\" The criticism that his context read as justification is real and is credited in the article; the refusal and the supporter are inventions. The building, Temple Israel, is a Reform synagogue with an early childhood center, not a day school. This is Laura Loomer's 7th entry on the Lie Counter.",
    sources: [
      { label: "FBI \u2014 Temple Israel attack determination", url: "https://www.fbi.gov" }
    ]
  },
  {
    who: "Catturd",
    date: "December 11, 2026",
    claim: "\"When Charlie Kirk was shot, none of the Democrat politicians called for gun control.\"",
    context: "Posted on X, December 11, 2026, at 4:43 p.m. CT, during coverage of the Milwaukee mosque shooting, in a sequence arguing Democrats invoke gun control selectively (508 likes, 84 reposts, 12,493 impressions at direct API read).",
    reality: "Charlie Kirk was assassinated on September 10, 2025, at Utah Valley University. That same evening, Rep. Jahana Hayes (D-Conn.) shouted \"Pass some gun laws!\" during the House moment of silence for Kirk; the same day, Rep. Alexandria Ocasio-Cortez (D-N.Y.) demanded action on the Capitol steps, citing universal background checks; Sen. Elizabeth Warren (D-Mass.) urged the country to follow Massachusetts's gun rules; Rep. Seth Moulton (D-Mass.) said on CNN it was \"probably an appropriate time to talk about guns\"; and Rep. Mike Thompson (D-Calif.) argued waiting for the right time was futile. Reuters' same-day analysis described Democrats as \"again calling for stronger gun laws,\" and the National Shooting Sports Foundation \u2014 the firearms industry's own trade association \u2014 catalogued the calls on September 18, 2025 in order to oppose them. The caucus was divided (Rep. Jared Golden objected to the push, and senior Democrats' first statements were condemnations without gun demands), and no legislation resulted \u2014 but \"none\" is falsified at least five times over on the day itself. This is Catturd's 1st entry on the Lie Counter.",
    sources: [
      { label: "Reuters \u2014 Sept 10, 2025", url: "https://www.reuters.com" },
      { label: "National Shooting Sports Foundation", url: "https://www.nssf.org" }
    ]
  },
  {
    who: "Laura Loomer",
    date: "December 11, 2026",
    claim: "\"Every Muslim lawmaker in America wants to take away your guns and ban the Second Amendment,\" and \"every single mosque in America is doing weapons training,\" concluding that \"Muslims want themselves to be the only people in America with protection.\"",
    context: "Posted on X, December 11, 2026, at 3:48 p.m. CT \u2014 roughly two and a half hours after a gunman attacked the Milwaukee Islamic Dawah Center during Friday prayer, killing one person and injuring another before dying himself (302 likes, 109 reposts, 12,985 impressions at direct API read). Her stated basis for the mosque claim, in her own earlier posts that day, was screenshots from that one center's Instagram.",
    reality: "There are four Muslim members of Congress \u2014 Reps. Carson, Omar, Tlaib and Simon \u2014 and while all four support gun-control measures (Tlaib has called to \"ban assault rifles like AR-15s\" and expand background checks; Omar, Simon and Tlaib co-sponsored a bill barring defense contractors from selling military-grade assault weapons to civilians), none has introduced or co-sponsored a constitutional amendment to repeal the Second Amendment, the only way to \"ban\" it, and none has proposed confiscating Americans' guns generally. The U.S. Mosque Survey 2020 counted 2,769 mosques in the United States; no news organization reporting the Milwaukee shooting (AP, Reuters, CNN, USA Today, WISN) has reported weapons training at the Dawah Center or any other mosque, and the only firearm the day's reporting places in the center's defense belonged to its armed security guard, who shot the man in fatigues who tried to enter \u2014 the center was the attack's target, not its source. Loomer's November 2026 claim that mosques nationwide were stockpiling military weapons was likewise found by The Crosscheck (Nov. 15, 2026) to have no supporting investigation, court record, or verified news report. This is Laura Loomer's 6th entry on the Lie Counter.",
    sources: [
      { label: "U.S. Mosque Survey 2020", url: "https://www.ispu.org" },
      { label: "Associated Press \u2014 Milwaukee coverage", url: "https://apnews.com" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 11, 2026",
    claim: "Sen. Mark Kelly was punished \"after he told troops to ignore orders from President Trump and Pete Hegseth.\"",
    context: "Posted on X, December 11, 2026, reporting the D.C. Circuit's 2\u20131 decision that day in Kelly v. Hegseth (878 likes, 281 reposts, 30,264 impressions at direct API read).",
    reality: "Kelly's line in the November 18, 2025 video was \"Our laws are clear. You can refuse illegal orders\" \u2014 repeated as \"You must refuse illegal orders\" and \"No one has to carry out orders that violate the law or our Constitution.\" The post deletes the qualifier \"illegal\" and substitutes a blanket instruction to ignore orders from two named men, which the video never contained. The very ruling the post reports rejects that characterization: Judge Pan's majority opinion holds the video's message is \"an accurate statement of military policy and the law,\" that Kelly's words were the opposite of counseling disobedience to lawful orders, and that the contrary position \"mischaracterizes Kelly's statements.\" Judge Henderson's dissent \u2014 that the video implicitly called for resistance to the president's orders \u2014 and the preliminary, appealable posture of the injunction are credited in the article; neither converts the implication argument into the quote the post published. This is Libs of TikTok's 15th entry on the Lie Counter.",
    sources: [
      { label: "D.C. Circuit \u2014 Kelly v. Hegseth, Dec 11, 2026", url: "https://www.cadc.uscourts.gov" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 11, 2026",
    claim: "\"Average rent for a two-bedroom apartment in Mamdani's New York just hit a new all-time high of $8,746 a month, up 18% from a year ago. Studios averaged $4,063 (+13%) and one-bedrooms hit $5,454 (+10%). Available listings dropped 21% year-over-year to 4,714.\"",
    context: "Posted on X, December 11, 2026, with two attached photos: a portrait of Mayor Zohran Mamdani and a page of The Corcoran Report, November 2026, headed \"MANHATTAN | RENTAL MARKET.\"",
    reality: "Every figure is The Corcoran Report's for Manhattan \u2014 one of the city's five boroughs \u2014 presented as the rent for \"New York.\" Citywide, RentReboot's December 2026 index (10,858 November listings across all five boroughs) puts the median two-bedroom asking rent at $4,559, the studio median at $3,662 and the one-bedroom median at $4,197; Apartments.com's December 2026 citywide average two-bedroom rent is $5,858. Even within Manhattan, the $8,746 is a luxury-skewed average: the Elliman Report's November 2026 median Manhattan two-bedroom rent was $6,300 (a record, +4.7%), with the luxury tier's $13,500 median pulling the average up. Manhattan's market is genuinely at record levels with the thinnest inventory since early 2022 \u2014 but that climb predates the mayor in the caption: the median first hit $5,000 in July 2025, inventory has fallen year over year every month since, and the +18% is measured from November 2025, when Mamdani was mayor-elect. This is Benny Johnson's 15th entry on the Lie Counter.",
    sources: [
      { label: "The Corcoran Report \u2014 Manhattan Rental Market, November 2026", url: "https://www.corcoran.com" },
      { label: "Elliman Report \u2014 Manhattan Rentals, November 2026", url: "https://www.elliman.com" },
      { label: "RentReboot \u2014 NYC Rent Index, December 2026", url: "https://rentrends.rentreboot.com" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 11, 2026",
    claim: "\"The new stained-glass windows feature Christ crucified upside down.\"",
    context: "Posted on X, December 11, 2026, about the six new Claire Tabouret windows unveiled at Notre-Dame Cathedral on December 7, 2026.",
    reality: "The six windows depict Pentecost \u2014 the Holy Spirit descending on the apostles, with the Virgin Mary at the center \u2014 as every published description of the unveiled works (Smithsonian Magazine, OSV News, the Catholic Herald) confirms. No crucifixion appears in them in any orientation. The post's companion claim is true and is credited in the article: the 19th-century Viollet-le-Duc windows the new glass replaced survived the 2019 fire largely undamaged and were removed over a unanimous rejection by France's National Commission for Heritage and Architecture and a petition of more than 355,000 signatures. This is Alex Jones's 15th entry on the Lie Counter.",
    sources: [
      { label: "Smithsonian Magazine \u2014 Notre-Dame's new windows", url: "https://www.smithsonianmag.com" },
      { label: "OSV News \u2014 Notre-Dame windows", url: "https://www.osvnews.com" }
    ]
  },
  {
    who: "Donald Trump",
    date: "December 10, 2026",
    claim: "\"Two percent of the population commits 90% of the crime. In a study of the prison population of 34 states, there were more inmates with OVER 30 arrests, than there were inmates with just ONE arrest.\" \u2014 posted by the official White House account. The president's own spoken versions (2026): \"Two percent of the people create 91 percent of the crime\" (July speech); \"2% of the people create 90% of the crime\" (The Dan Bongino Show).",
    context: "Posted on X by @WhiteHouse on December 10, 2026 (1,084 likes and 52,039 impressions at direct API read), repeating a claim the president has made in his own voice throughout 2026, citing no source in the post.",
    reality: "The only source the White House has offered for the 2 percent figure is the Prison Policy Initiative's count of about 5.6 million people booked into local jails each year \u2014 a bookings count, not a measure of crime committed, whose authors published a September 15, 2026 rebuttal calling the claim bogus; 79 million Americans have a criminal record. The 34-state study is the BJS report on persons admitted to state prison in 2014 (369,200 people, median nine prior arrests, 77 percent with five or more), whose published prior-arrest distribution stops at \"5 or more\" and contains no \"over 30 arrests\" category \u2014 and which measures prison admissions' histories, not any population's share of all crime. Real concentration findings are narrower: about 6 percent of Wolfgang's Philadelphia cohort accounted for about half its arrests, and about 1 percent of Sweden's population accounted for 63.2 percent of its violent crime convictions. This is Donald Trump's 7th entry on the Lie Counter.",
    sources: [
      { label: "Prison Policy Initiative \u2014 Note to President Trump", url: "https://www.prisonpolicy.org" },
      { label: "Bureau of Justice Statistics \u2014 2014 state prison admissions study", url: "https://bjs.ojp.gov" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 10, 2026",
    claim: "\"The percentage of violent offenders in NYC being kids more than DOUBLED in just the last few years. 2018: 9.8% 2025: 23.3%\"",
    context: "Posted on X by Libs of TikTok on December 10, 2026, citing figures from the NYC Mayor's Office of Criminal Justice report \"NYC Youth Crime in Context,\" and concluding that the kids in question should be tried as adults with mandatory minimum sentences.",
    reality: "The 9.8% and 23.3% figures are the under-18 share of arrests in the report's narrow \"Serious VFO\" subset only \u2014 assault in the first degree, murder, and attempted murder. For violent felony offenses generally, the under-18 share of arrests declined from 11.9% in 2018 to 10.9% in 2024 (12.5% at mid-year 2025), juveniles were 6.5% of all felony arrests in 2024 against 6.8% in 2018, and the report's headline finding is that the youth share of felony and violent felony arrests was the same in 2024 as in 2018. The figures are arrest shares, not \"offenders,\" and 23.3% is a mid-year 2025 snapshot, not the full year. The rise inside the narrow subset is real \u2014 under-18 Serious VFO arrests rose from 135 in 2018 to 328 in 2024 \u2014 but that is not the claim the post made. This is Libs of TikTok's 14th entry on the Lie Counter.",
    sources: [
      { label: "NYC Mayor's Office of Criminal Justice \u2014 NYC Youth Crime in Context", url: "https://www.nyc.gov" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 10, 2026",
    claim: "\"The Milwaukee County Committee just voted 3-0 to recommend a resolution which demands that Children's Wisconsin hospital RESUME the surgical and chemical castration of CHILDREN. This resolution will now go before the FULL county board tomorrow for an adoption vote.\"",
    context: "Posted on X by Libs of TikTok on December 10, 2026, about Milwaukee County Resolution 26-605, which asks Children's Wisconsin to resume pediatric gender-affirming care.",
    reality: "The committee vote was on December 3, 2026 \u2014 a week before the post \u2014 and was 3-0-1, with Supervisor Martin abstaining and Supervisor Vincent excused. The resolution requests that the hospital resume care; the County Board has no authority to compel the private health system to do anything. The care Children's Wisconsin paused in January 2026 was medication only \u2014 puberty blockers and hormone therapy, in the hospital's own words \"gender-affirming pharmacologic care\" \u2014 not surgery. And the resolution's next step is not the full County Board \"tomorrow\": it goes to a second committee, Intergovernmental Relations, on December 11, with the full Board scheduled to meet December 17 and no agenda yet confirming a vote. This is Libs of TikTok's 13th entry on the Lie Counter.",
    sources: [
      { label: "Milwaukee County \u2014 Resolution 26-605 record", url: "https://county.milwaukee.gov" },
      { label: "Children's Wisconsin \u2014 gender health care statement", url: "https://childrenswi.org" }
    ]
  },
  {
    who: "Donald Trump",
    date: "December 10, 2026",
    claim: "\"THERE IS NO REAL INFLATION, THERE IS DEFLATION.\" (Truth Social, December 6, 2026.) Follow-up version: \"There is no Inflation and, even if there is, we shouldn't stifle our Growth.\"",
    context: "Posted by President Trump on Truth Social on December 6, 2026, in an all-caps demand that the Federal Reserve make a \"giant\" rate cut ahead of its December 8\u20139 policy meeting; surfaced via the top r/Conservative thread of December 10, 2026 (787 upvotes) linking HuffPost's report.",
    reality: "Inflation is running at 3.7 percent year over year on the BLS's November CPI (released December 10, 2026), with core prices up 2.9 percent over the year and rising 0.2 percent in the month; the Fed's preferred core PCE gauge rose 3.3 percent in October, its fastest pace in three years. Fed Chair Kevin Warsh, Trump's own appointee, said October 29 that \"inflation is too high,\" and on December 9 the Fed raised rates a quarter point to 4.00\u20134.25 percent to fight it. November's headline index did dip 0.1 percent on the month on falling gasoline prices, and inflation is down from its June 2022 peak of 7 percent on the Fed's measure \u2014 but a one-month, gasoline-driven dip against a price level 3.7 percent higher than a year ago is not deflation, which is a sustained fall in the overall price level. This is Donald Trump's 6th entry on the Lie Counter.",
    sources: [
      { label: "BLS \u2014 Consumer Price Index, November 2026", url: "https://www.bls.gov" },
      { label: "Associated Press \u2014 fact check", url: "https://apnews.com" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 10, 2026",
    claim: "\"Michelle Obama is making excuses for criminals now: 'Why wouldn't I break down your house or rob you or try to take your car? Because I don't own any of this\u2026 This country is not mine.' This is exactly why we shouldn't mass import third-worlders into our communities.\"",
    context: "Posted on X by Johnson on December 10, 2026, clipping Michelle Obama's January 8, 2024 On Purpose interview with Jay Shetty, a clip recirculating that week.",
    reality: "Obama was not speaking for herself or excusing anyone. At 51:47 in the interview she introduces the lines as the inner voice of \"kids from communities that are under-invested in\" \u2014 \"none of this belongs to me, so why would I protect it?\u2026 This country is not mine. They don't see me, right?\" \u2014 inside an argument running the opposite way: at 51:12 she says giving people a stake \"ratchets down the anger, the explosiveness\" because people who feel seen \"don't have to break it, because they own it,\" and at 52:04 she concludes, \"We do better with kids if they feel like, 'I've got a chance here. This place is investing in me, so I'm invested in it.'\" The passage concerns American kids in under-invested communities and never mentions immigration. Johnson deleted the framing clause, presented a child's dramatized voice as Obama's own confession, labeled a prevention argument an excuse for criminals, and used it as an argument against importing \"third-worlders.\" This is Benny Johnson's 14th entry on the Lie Counter.",
    sources: [
      { label: "On Purpose with Jay Shetty \u2014 Jan 8, 2024 (transcript)", url: "https://www.youtube.com" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 10, 2026",
    claim: "\"Bill Gates REFUSES to answer questions after Elon Musk called USAID a 'Bill Gates Slush Fund' then claims his foundation has never received taxpayer money. USAID awarded $170+ BILLION in direct or pass-through grants to 621 different Gates Foundation grantees or partners.\" \u2014 presented as a contradiction of Gates's statement that his foundation never received taxpayer money.",
    context: "Posted on X by Benny Johnson on December 10, 2026, two days after Gates's December 8 Capitol Hill exchange with Fox News Digital, recycling the $170-plus billion figure from Mike Benz's December 5\u20136 table.",
    reality: "The figure is Benz's sum of all USAID grants from fiscal years 2000 through 2026 ($173,704,380,773.42) to 621 organizations that had at any point received a Gates Foundation grant \u2014 and Benz himself states USAID made no direct grants to the Gates Foundation, so the table does not contradict Gates's statement. Any grant qualifies an organization at full value: Palladium's $349,980 foundation grant (December 2017) enrolls its $1.12 billion in USAID awards. More than half the total ($92.9 billion) went to the World Bank, the World Food Programme, the Global Fund and Gavi; the World Bank's $38.96 billion includes $30.2 billion USAID provided in 2022\u20132024 for Ukraine's budget \u2014 pensions, salaries and displaced-person payments appropriated by Congress. And Gates did answer the taxpayer-money question, directly, on December 8 (\"Our foundation has never gotten [any] taxpayer money\"); the question he declined (\"not today\") was the \"slush fund\" characterization. This is Benny Johnson's 13th entry on the Lie Counter.",
    sources: [
      { label: "Mike Benz's USAID/Gates table (Dec 5\u20136, 2026)", url: "https://x.com" },
      { label: "GAO \u2014 Ukraine assistance", url: "https://www.gao.gov" },
      { label: "Fox News Digital \u2014 Gates, Dec 8, 2026", url: "https://www.foxnews.com" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 10, 2026",
    claim: "\"Trump just signed an executive order pushing every state to adopt: 30 YEARS minimum for drive-bys, armed robbery, carjacking and home invasions; life without parole on the third felony; no bail for repeat felons; violent teens tried as adults; fines for soft-on-crime.\"",
    context: "Posted on X by Libs of TikTok on December 10, 2026, about the executive order \"Establishing the National Compact to Defeat Violent Crime,\" signed the same day.",
    reality: "The order imposes none of those penalties in any state. It directs the Attorney General to develop model state legislation within 45 days and to work with \"every willing Governor and State legislature\" to enact it; the compact is expressly an arrangement with each participating state individually, and the order states it creates no enforceable right or benefit. Its provisions are also narrower than the post's list: pretrial detention only for people charged with serious offenses who have multiple prior felony convictions, \"subject to constitutionally required judicial findings and procedural safeguards\"; life without parole only for a third serious felony arising from a separate criminal incident; and \"substantial civil penalties\" only against officials and judges who knowingly engage in excessive leniency \u2014 all of it only in model legislation a state would still have to pass. This is Libs of TikTok's 12th entry on the Lie Counter.",
    sources: [
      { label: "Executive order text \u2014 whitehouse.gov", url: "https://www.whitehouse.gov" },
      { label: "Reuters", url: "https://www.reuters.com" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 10, 2026",
    claim: "\"125 Democrats just voted against banning members of Congress from trading stock. Big stock traders Nancy Pelosi and Ro Khanna, who are experts at beating the markets time and time again, voted no.\"",
    context: "Posted on X by Libs of TikTok on December 10, 2026, about the December 9, 2026 House votes on congressional stock-trading legislation.",
    reality: "The 125 Democratic no votes were cast against Rep. Bryan Steil's Stop Insider Trading Act \u2014 a bill that bans only new purchases of individual stocks and expressly lets members keep and sell everything they already own. Democratic leaders said they voted no because the bill \"actually puts into law the ability of members of Congress to continue to hold stock and trade stock,\" and promised a comprehensive ban with divestment in January. The bill passed anyway, 296\u2013126. And one of the two lawmakers the post names, Ro Khanna, had voted yea seven minutes earlier (Roll Call 345, 5:42 PM) on Rep. Luna's broader Banning Congressional, Presidential and Judicial Stock Trading Act, which failed 242\u2013177 for want of two-thirds. Pelosi voted no on both bills. Khanna-linked accounts do account for more than half of House Democrats' stock transactions in a recent Georgetown analysis \u2014 trades he says are made by trusts he does not control \u2014 but his votes that afternoon were for the broader ban and against the bill that preserves trading in existing portfolios, the opposite of the motive the post assigns.",
    sources: [
      { label: "Office of the Clerk, U.S. House of Representatives \u2014 Roll Call 345", url: "https://clerk.house.gov" },
      { label: "Office of the Clerk, U.S. House of Representatives \u2014 Roll Call 346", url: "https://clerk.house.gov" }
    ]
  },
  {
    who: "Donald Trump",
    date: "December 10, 2026",
    claim: "\"The lowest murder rate in 125 years\" \u2014 posted by the official White House account as part of \"After four years of lawlessness and out-of-control crime under Biden, President Donald J. Trump is delivering\u2026 LAW & ORDER IS BACK.\" The president's own spoken version (December 1, 2026): \"we have the lowest number of murders we've had in 125 years.\"",
    context: "Posted on X by @WhiteHouse on December 10, 2026, repeating a claim the president made at a November 20, 2026 news conference and a December 1, 2026 bilateral meeting, citing no source in the post.",
    reality: "The FBI's 2025 report puts the murder rate at 4.1 per 100,000 \u2014 tied with 1955 and 1956 for the lowest since its national estimates began in 1936, a 75-year low on a 90-year series. The FBI has no data reaching 1901, so a 125-year comparison cannot be made from the federal record, and the rate ties the old record rather than beating it. The number of murders in 2025 was roughly 14,000 (BJS: 14,660 victims), about double 1955's roughly 7,000. And the decline the post frames against \"four years of lawlessness\" under Biden began in 2022: murders fell 14.9 percent in 2024, while the largest one-year increase on record, roughly 30 percent, came in 2020.",
    sources: [
      { label: "FBI 2025 crime report", url: "https://www.fbi.gov" },
      { label: "Bureau of Justice Statistics", url: "https://bjs.ojp.gov" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 9, 2026",
    claim: "\"Washington Governor Bob Ferguson (D) just signed an executive order BANNING Customs and Border Protection from accessing state driver license and vehicle databases for immigration enforcement. This also restricts CBP access at airports and the border.\"",
    context: "Posted on X by Libs of TikTok on December 9, 2026, about Governor Ferguson's Executive Order 26-09, signed December 7 and announced December 8, restricting federal use of Washington driver and vehicle data.",
    reality: "The order does not ban CBP from the databases, and it does the opposite of restricting CBP access at airports and the border. It shuts down more than 1,000 CBP accounts that have \"no demonstrable connection with public safety, law enforcement functions and border and airport operations,\" and directs the State Patrol to shut down all CBP accounts \"except those actively associated with border-control functions, legitimate public safety purposes and Trusted Traveler programs\" \u2014 the governor's release is subtitled \"new order limits CBP access to public safety and law enforcement functions at border, airports,\" and says the state worked to preserve access CBP uses for human-trafficking investigations, returns from Canada and boarding flights. What the order restricts is use of the data for civil immigration enforcement without a valid judicial warrant or court order, a rule applying to federal, state and local accounts alike. Libs of TikTok converted a carve-out that preserves border and airport access into a restriction of it.",
    sources: [
      { label: "Governor Ferguson's press release (December 8, 2026)", url: "https://governor.wa.gov" },
      { label: "Washington Executive Order 26-09", url: "https://governor.wa.gov" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 9, 2026",
    claim: "\"Biden-appointed Federal Judge No\u00EBl Wise Was Just Caught LEAKING Sealed Bodycam Footage of an ICE arrest to the Media. She needs to be removed from all immigration cases immediately.\"",
    context: "Posted on X by Johnson on December 9, 2026, summarizing DHS's December 8 statement about the San Francisco Chronicle's November 25 publication of ICE body-camera footage from Guerrero Romo v. Albarran, the habeas case before Judge Wise in the Northern District of California.",
    reality: "DHS's statement does not say Wise leaked anything. It says the government asked for a hearing \"to determine who was responsible\" for the release, and DHS's general counsel said only that \"all of the available evidence suggests the court was behind the release\" and that \"the court owes DHS an explanation\" \u2014 an unproven allegation against the court as an institution, with no individual identified; the Chronicle said the footage was given to it by \"the Court,\" and no public evidence names Wise or shows she knew of any release. The footage was also only provisionally under seal \u2014 filed November 10 under a pending sealing request no judge had granted \u2014 and on November 26 Wise denied the motion to seal, holding under the presumption of public access that the government had shown no compelling reasons, and ordered the footage filed publicly. Johnson converted \"suggests the court\" into a named judge \"caught LEAKING,\" and prescribed her removal from all immigration cases.",
    sources: [
      { label: "DHS statement (December 8, 2026)", url: "https://www.dhs.gov" },
      { label: "Guerrero Romo v. Albarran court record", url: "https://www.cand.uscourts.gov" }
    ]
  },
  {
    who: "Matt Walsh",
    date: "December 8, 2026",
    claim: "\"The rich already pay almost all the taxes. The top 1 percent alone pay more than half. The bottom 50 percent pay close to nothing. In NYC a 'rich' person gives up more than half of their income already.\"",
    context: "Posted on X by Walsh on December 8, 2026, as a rebuttal to \"tax the rich,\" with no source named for any of the three figures.",
    reality: "The IRS's latest data (tax year 2023) puts the top 1 percent at 38.4 percent of federal individual income taxes paid \u2014 40.4 percent in 2022, with an all-time series peak of 45.8 percent in 2021; the share has never been more than half. Counted against all federal taxes, the CBO puts the top 1 percent at 27.3 percent (2022). The bottom half paid 3.3 percent of the income tax but pays payroll taxes of 7.65 percent on wages from the first dollar \u2014 the CBO's effective payroll rate for the lowest fifth of households is 9.5 percent of income, and the bottom 60 percent of households paid 12.8 percent of all federal taxes. And New York City's 51.8 percent is a combined top marginal rate \u2014 the tax on the last dollars of income, with the state tier applying only above $25 million \u2014 not a share of income: the IRS's average federal income tax rate for the top 1 percent is 26.3 percent, and the CBO's all-in average federal rate for the top 1 percent is 31.5 percent.",
    sources: [
      { label: "IRS Statistics of Income, via the Tax Foundation", url: "https://taxfoundation.org" },
      { label: "CBO, The Distribution of Household Income, 2022", url: "https://www.cbo.gov" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 7, 2026",
    claim: "Samantha Power is \"celebrating the ruling, calling for all the files to be removed and dismissing critics as 'Conspiracy Theorists'\"",
    context: "Posted on X, December 7, 2026, about 76 minutes after Power's own post about the USAID Files temporary restraining order.",
    reality: "Power's December 7 post says a federal judge \"has temporarily blocked the administration from releasing any more of the so-called 'USAID Files,' citing the risk of immediate and irreparable harm to those named in the documents,\" and thanks the Democracy Defenders Fund, AFSA, and the Jacobson Law Group. It contains no call to remove all the files and no use of \"Conspiracy Theorists.\" The removal language in the record is USAID Alumni Association co-chair Chris Milligan's, welcoming \"the court's order to remove the content on the recently relaunched USAID website.\" The order itself is a temporary restraining order, granted Sunday evening before the administration responded, on the ground that publishing unredacted personal information likely violated federal law and could cause lasting harm to named staff and partners.",
    sources: [
      { label: "Samantha Power post on X (December 7, 2026)", url: "https://x.com/SamanthaJPower" },
      { label: "USAID Alumni Association statement", url: "https://www.usaidalumni.org" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 7, 2026",
    claim: "\"Today Is The 85th Anniversary Of FDR Ordering A Stand Down To Japan's Attack On Pearl Harbor!\" \u2014 with the attack described as a \"False Flag.\"",
    context: "Posted on X by Jones on December 7, 2026, the 85th anniversary of the attack, as the headline of a Pearl Harbor Day broadcast promotion (49 likes and 16,024 impressions at direct API read).",
    reality: "No stand-down order exists in the record. Washington's final dispatches to Hawaii, on November 27, 1941, were war warnings: the Navy's told Admiral Kimmel negotiations had ceased, an aggressive move was expected within days, and directed him to \"execute an appropriate defensive deployment\"; the Army's told General Short \"hostile action is possible at any moment.\" Nine official investigations between 1941 and 1946 found no evidence that Roosevelt or any senior official knew Pearl Harbor was the target. The National World War II Museum's senior historian Rob Citino: \"There is not a shred of evidence that President Roosevelt knew about an attack on Pearl Harbor.\" The attack killed 2,403 Americans, 1,177 of them aboard USS Arizona.",
    sources: [
      { label: "National World War II Museum", url: "https://www.nationalww2museum.org" },
      { label: "Naval History and Heritage Command", url: "https://www.history.navy.mil" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 7, 2026",
    claim: "84% of all interracial Hate Crimes in America are commited by Africans. The vast majority of their targets are Whites & East Asians.",
    context: "Posted on X by Jones on December 7, 2026 (193 likes and 21,786 impressions at direct API read), opening with the claim that attacks on Asians in New York City and other blue cities are \"exploding in their frequency.\"",
    reality: "The FBI \u2014 the only publisher of national hate-crime statistics \u2014 has no \"interracial hate crimes\" category and no 84% figure; a hate crime requires bias motivation, not merely an interracial victim and offender. In the FBI's 2024 data, known hate-crime offenders were over half white and about one-fifth Black, and the most-targeted group was Black Americans: 3,004 anti-Black incidents, 51.2% of race-based incidents, against 815 anti-white and 379 anti-Asian. A 22-year study of FBI incident data (1992\u20132014) found 74.6% of anti-Asian hate-crime offenders were white. The ~85% figure in circulation is a 2012 Bureau of Justice Statistics share of non-homicide interracial violent victimizations \u2014 ordinary violent crime, not hate crimes. The NYPD counted 35 anti-Asian hate crimes in 2024, down 33% from 52 in 2023.",
    sources: [
      { label: "FBI Crime Data Explorer: Hate Crime Statistics 2024", url: "https://cde.ucr.cjis.gov" },
      { label: "Bureau of Justice Statistics", url: "https://bjs.ojp.gov" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 7, 2026",
    claim: "\"I'm raising taxes on the rich to pay for childcare for illegals\" (attributed to Gov. Kathy Hochul)",
    context: "Posted on X, December 7, 2026, the morning Hochul published her tax-and-child-care op-ed.",
    reality: "Hochul's December 7, 2026 New York Post op-ed proposes more than $3 billion a year in new taxes on large corporations (over $10 million in taxable income) and $2 million-plus earners to fund \"universal child care for every family that wants it, in every community across New York,\" through a Fair Share for Universal Child Care Fund. No immigration test, carve-out, or beneficiary appears in the op-ed or in coverage by the Wall Street Journal, Bloomberg, the New York Post, or Fox News. The post's other half is true \u2014 Hochul said \"I will not raise taxes\" a week before her November 3 re-election and reversed within days \u2014 which makes the invented beneficiary a choice, not a confusion.",
    sources: [
      { label: "Hochul op-ed, New York Post (December 7, 2026)", url: "https://nypost.com" },
      { label: "Wall Street Journal coverage", url: "https://www.wsj.com" }
    ]
  },
  {
    who: "Matt Walsh",
    date: "December 7, 2026",
    claim: "Well over 50% of adolescent school shooters and 45% of adult school shooters are black, compared to about 25% and 35% for whites respectively. This is in spite of the fact that blacks are only 13% of the population. So they commit significantly more school shootings.",
    context: "Posted on X by Walsh on December 7, 2026 (622 likes and 17,471 impressions at direct API read), as a flat statement about who school shooters are, with a link and no definition, study name or date range given in the post.",
    reality: "The figures are transcribed from one study \u2014 TASSS (Freilich et al., Journal of School Violence, 2022) \u2014 whose \"school shooting\" means any gun fired on K-12 school property causing an injury, at any hour, in any season, 1990\u20132016: a net its own abstract says mostly caught incidents outside school buildings, by non-students, after school hours, sometimes over gang disputes, and which also catalogued suicides, accidental discharges and legally justified shootings alongside 473 intentional shootings. For the attacks the phrase \"school shooter\" actually describes, the counts reverse: the U.S. Secret Service's study of 41 targeted school attacks (2008\u20132017), which expressly excludes gang and drug violence, found attackers 63% white and 15% Black; a 2025 Ethnic and Racial Studies study of 83 rampage school shootings (1966\u20132024) found 65% white and 10% Black. Walsh published the broad-net table with the definition stripped off and drew a population conclusion from the stripped number.",
    sources: [
      { label: "U.S. Secret Service NTAC: Protecting America's Schools (2019)", url: "https://www.secretservice.gov" },
      { label: "Freilich et al.: The American School Shooting Study (2022)", url: "https://www.tandfonline.com" }
    ]
  },
  {
    who: "Elon Musk",
    date: "December 6, 2026",
    claim: "DOGE is saving taxpayers $100 to $200 billion a year \u2014 \"I think it's probably saving the taxpayer $100 or $200 billion a year.\"",
    context: "Said in a Timcast interview clip posted on X by Benny Johnson on December 6, 2026 (332 likes and 16,410 impressions at direct API read), five months after DOGE ceased operating, as Musk summed up the department he had led: \"Overall, we did net good.\"",
    reality: "DOGE's operation formally ended on July 4, 2026, so nothing is saving anything in the present tense \u2014 and the savings record it left behind does not support the figure in any tense. The Government Accountability Office's August 2026 audit of DOGE's \"Wall of Receipts\" (GAO-26-108615) found that DOGE did not use its stated methodology for the majority of its claimed contract savings and provided too little information to verify the method behind 96 percent of its claimed grant savings (96.2 percent, $47.32 billion). About $34.6 billion of the claimed contract savings was attached to contracts never terminated or uncorroborated \u2014 almost 2,000 of 13,476 reported terminations never happened \u2014 and DOGE claimed $1.7 billion in savings on a Defense Health Agency contract that was never terminated, reduced or defunded: \"no savings were achieved.\" Even DOGE's own website claimed only $215 billion as a cumulative total for its entire existence, not $100\u2013200 billion per year.",
    sources: [
      { label: "GAO: DOGE Wall of Receipts audit (GAO-26-108615)", url: "https://www.gao.gov" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 6, 2026",
    claim: "Trump declassified an NSA email proving Obama was in the room for the secret 2016 Russia Hoax 'Small Group Task Force' Meeting",
    context: "Posted on X on December 6, 2026 (750 likes and 20,443 impressions at direct API read minutes later), presenting a newly declassified October 3, 2016 NSA email as proof of a secret 2016 \"Russia Hoax\" meeting attended by President Obama and the FBI, CIA and DNI directors.",
    reality: "The email is real but says far less: it records that a September 26, 2016 meeting \"involved POTUS and several advisors, D/FBI, DNI, and D/CIA,\" and the word \"Russia\" appears nowhere in its visible text, which names no one and records no decision or directive. Nor was the small group secret: the Senate Intelligence Committee's bipartisan Volume 3 report, released February 6, 2020 under Republican chairman Richard Burr, contains a section titled \"The 'Small Group'\" documenting Susan Rice's restricted Principals Committee meetings on the Russian interference response \u2014 and criticizing them for constraining the government's own response by sharing too little.",
    sources: [
      { label: "Senate Intelligence Committee: Russia Report, Volume 3", url: "https://www.intelligence.senate.gov" },
      { label: "Office of the Director of National Intelligence: declassified releases", url: "https://www.dni.gov" }
    ]
  },
  {
    who: "Elon Musk",
    date: "December 6, 2026",
    claim: "USAID was a Bill Gates slush fund",
    context: "Posted on X at 1:12 a.m. CST on December 6, 2026 (68,580 likes and 3.27 million impressions at direct API read), capping a two-day feud that began when Bill Gates called Musk's \"exactly zero people died\" claim about the USAID cuts \"a horrendous lie\" in an Economist interview; the day before, Musk had endorsed the claim that USAID sent more than $9 billion to Gates-founded or Gates-funded groups, adding, \"Correct, Bill Gates wants the USAID for himself.\"",
    reality: "USAID was a federal agency created in 1961 and funded entirely by congressional appropriations \u2014 more than $35 billion in fiscal 2024 \u2014 with an administrator answerable to the Secretary of State; Gates held no role in it. The roughly $9 billion in awards since 2008 went to Gavi, PATH, AGRA and GAIN, most of it to Gavi to buy childhood vaccines, and none of it reached Gates. At Gavi the money runs the other way: the Gates Foundation, a founding partner, has committed US$6.1 billion of its own money to the alliance since 2000. Congress voted the USAID\u2013Gavi funding under both parties; the largest single award, $4 billion, came from the relief bill President Trump signed in December 2020.",
    sources: [
      { label: "Congressional Research Service: USAID overview", url: "https://www.congress.gov" },
      { label: "Gavi: Gates Foundation commitments", url: "https://www.gavi.org" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 5, 2026",
    claim: "An innocent Chinese American was \"beaten to death by four black youth who have now been released by the leftist judge\"",
    context: "Posted on X on December 5, 2026, about the killing of Liang Jie Cai, a 42-year-old Chinese immigrant chef beaten on a Brooklyn D train on November 25, 2026, and the December 5 march across the Brooklyn Bridge demanding justice.",
    reality: "There were three suspects, not four \u2014 a 12-year-old boy, a 15-year-old girl and a 17-year-old boy \u2014 and none was released. All three are in custody: the 12-year-old was remanded to the custody of the Administration for Children's Services after entering a general denial, and a Brooklyn grand jury indicted the 17-year-old on second-degree attempted murder, with District Attorney Eric Gonzalez seeking a second-degree murder charge following Liang's December 4 death (the medical examiner ruled it a homicide December 5; next court date December 14). This is Jones's twelfth Lie Counter entry, extending his lead as the Counter's most frequent claimant.",
    sources: [
      { label: "Gothamist: suspects in custody, indictment", url: "https://gothamist.com" },
      { label: "Brooklyn District Attorney's Office", url: "https://www.brooklynda.org" }
    ]
  },
  {
    who: "Donald Trump",
    date: "December 4, 2026",
    claim: "He has cut BILLIONS of Dollars from the UN's Budget",
    context: "Posted on Truth Social, December 4, 2026, announcing that U.S. Ambassador to the United Nations Mike Waltz will become White House Press Secretary on January 1, 2027, and praising Waltz's team for doing more \"in one year\" than any administration \"in the 81 years the UN has existed.\"",
    reality: "Waltz's own sworn figure for the regular-budget cut is $570 million \u2014 a 15% cut he described identically to the House Appropriations subcommittee on March 20, 2026 and the Senate Foreign Relations Committee on April 15, 2026, reducing the U.S. contribution by $126 million. Even his later all-in tally to Fox News Digital was $1 billion, singular. The entire 2026 regular budget is $3.45 billion. The cut rode in on Secretary-General Guterres's UN80 Initiative, launched March 12, 2025 \u2014 over six months before Waltz took office on September 21, 2025 \u2014 and it was Guterres's October 2025 proposal that set the $577 million reduction. The billions actually attached to the U.S. at the UN are arrears: $2.19 billion owed to the regular budget, $2.4 billion for peacekeeping, per Reuters.",
    sources: [
      { label: "Reuters: U.S. arrears and Waltz interview", url: "https://www.reuters.com" },
      { label: "Senate Foreign Relations Committee: Waltz testimony", url: "https://www.foreign.senate.gov" }
    ]
  },
  {
    who: "Donald Trump",
    date: "December 4, 2026",
    claim: "We're announcing the launch of a 900-acre south campus here in Phoenix, bringing the total TSMC investment in Arizona to a staggering, well, now it's $365 billion. It was 265.",
    context: "Said by President Trump at TSMC's fifth-fab groundbreaking ceremony in Phoenix, December 4, 2026, repeated several times in the speech and again in a California address the next day; Trump also corrected Commerce Secretary Howard Lutnick on stage for using the $265 billion figure, and a White House official later reaffirmed the $365 billion total.",
    reality: "TSMC's official investment in Arizona remains US$265 billion, the company told Reuters in an email after the ceremony. The $100 billion Chairman C.C. Wei mentioned at the event was not new money: a TSMC spokesperson confirmed Wei had announced the same $100 billion on the company's July earnings call, and it is already included in the $265 billion total. Trump added the July installment a second time \u2014 apparently after Wei joked on stage, \"Every time if you meet with supporters, you need to add $100 billion.\"",
    sources: [
      { label: "Reuters: TSMC says Arizona investment remains $265 billion", url: "https://www.reuters.com" },
      { label: "Associated Press: TSMC groundbreaking account", url: "https://apnews.com" }
    ]
  },
  {
    who: "DC_Draino (Rogan O'Handley)",
    date: "December 5, 2026",
    claim: "We now have the Mayor of the largest city in America openly supporting the assassination of one of the biggest grassroots activists in US history.",
    context: "Posted on X, December 5, 2026, above a link to The Post Millennial's post carrying the @NYCMayor video of Mayor Zohran Mamdani singing one line of \"Bella Ciao\" in a Metropolitan Opera ticket-lottery promotion.",
    reality: "The mayor's \"support\" consists of singing three seconds of an Italian folk song \u2014 a 19th-century rice-field song whose partisan version is Italy's Liberation Day anti-fascist anthem \u2014 in an opera-ticket promo, next to Rome's mayor, who joked that he should leave the singing to the opera. The song reached the Kirk case only because the alleged shooter etched its refrain on an unfired casing, per Utah Governor Spencer Cox. Mamdani's actual position on the assassination is on the record from the day of the shooting, September 10, 2025: \"I'm horrified by the shooting of Charlie Kirk at a college event in Utah. Political violence has no place in our country.\" No statement by Mamdani supporting the assassination exists in any reporting.",
    sources: [
      { label: "Associated Press: reaction to the Kirk shooting", url: "https://apnews.com" },
      { label: "NPR: the history of 'Bella Ciao'", url: "https://www.npr.org" }
    ]
  },
  {
    who: "Laura Loomer",
    date: "December 4, 2026",
    claim: "I have seen probably 15 videos this week from inside Texas mosques of imams calling for infidels to be murdered. Sounds like the people of Texas are protecting themselves from Jihad.",
    context: "Posted on X, December 4, 2026, in response to the suspected-arson fires that destroyed the Al Khair Islamic Society mosque in Edinburg and damaged the Rio Grande Valley Islamic Center in Weslaco on December 1.",
    reality: "Investigators have named no suspect and announced no motive for the fires, so there is no \"people of Texas\" defending themselves on any record that exists: Edinburg and Weslaco police, the FBI, and ATF are investigating the fires as intentionally set arson, security video shows an unidentified masked person at the Weslaco mosque, no one was injured, and no source links either congregation to any call for violence. The \"15 videos this week\" do not exist in the news record: the only Texas-mosque video story is a single 42-second clip from a single 57-minute sermon livestreamed November 13 \u2014 three weeks earlier \u2014 by the North Austin Muslim Community Center, hundreds of miles away, and its translation is disputed: the center's own rendering reads \"scatter them in defeat,\" the Austin American-Statesman's full-sermon translation says \"oppressors and transgressors,\" and \"infidels\" is the characterization of the clip's promoters. That clip drew threats against the Austin mosque, including \"it would be a shame if a fire happened,\" cited in the center's December 1 retraction demands \u2014 the same day the Valley mosques burned.",
    sources: [
      { label: "Reuters: Texas mosque arson investigation", url: "https://www.reuters.com" },
      { label: "Austin American-Statesman: sermon translation", url: "https://www.statesman.com" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 4, 2026",
    claim: "Is the U.S. about to take over Cuba? Planes are dropping leaflets in the center of Havana titled \u2018The Declaration of Independence of the Cuban People\u2019 as the U.S. military encircles the island with warships and drones.",
    context: "Posted on X, December 4, 2026, hours after a small plane dropped pro-freedom leaflets over Havana, framing the drop as unfolding under a U.S. military encirclement on the road to an American takeover of Cuba.",
    reality: "The leaflet drop was real, but the plane was a Canadian private citizen's: USA TODAY identified the pilot as Steve Mylrea, 37, a social-media stunt personality (previously known for a houseboat he planned to sail around the globe), flying his Ontario-registered single-engine aircraft and livestreaming the flight he had announced on Facebook as \"Operation Meat Stick.\" The Associated Press reported it \"wasn't immediately clear who organized the operation\"; the State Department and the U.S. Embassy in Havana offered no comment, and no outlet has reported any U.S. connection to the flight. The only military jet seen over Havana that day was Cuba's own, scrambled in response (Reuters). The U.S. has increased surveillance flights near Cuba this year and examined military options with no operation announced, but no reporting describes warships and drones encircling the island.",
    sources: [
      { label: "USA TODAY: Canadian pilot in small plane drops 'independence' leaflets over Havana", url: "https://www.usatoday.com" },
      { label: "Associated Press: Planes drop leaflets over Havana calling for free Cuban elections", url: "https://apnews.com" },
      { label: "Reuters: Cuban military jet over Havana", url: "https://www.reuters.com" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 4, 2026",
    claim: "Bill Gates Just Called For A UN-Controlled Internet Kill Switch 'To Protect Us' From AI",
    context: "Posted twice on X on December 4, 2026 (17:07 and 17:15 UTC), about Gates's December 3 remarks at the Axios AI+ Summit in San Francisco.",
    reality: "Gates called for no switch and mentioned the UN not at all. He argued the opposite: that the idea AI-run critical systems have a kill switch is mistaken, because switching them off would shut down hospitals and cyber defense \u2014 \"Oh, we have an off switch, let's just hit that off switch, and every hospital is shut down, all the cyber defense is shut down.\" The cooperation he did endorse was the U.S. and China restricting AI's offensive capabilities. His weekly-cyberattack line was a prediction about attackers, not a threat conditioned on anyone submitting to him. This is Jones's eleventh Lie Counter entry, extending his lead as the Counter's most frequent claimant.",
    sources: [
      { label: "Axios AI+ Summit: Gates on the AI off switch", url: "https://www.axios.com" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 4, 2026",
    claim: "Foreign-born employment CRATERED in November while Native-born workers grew. Native: +167K Foreign: -357K",
    context: "Posted on X, December 4, 2026, minutes after BLS released the November 2026 Employment Situation, presenting one month of Table A-7 subgroup data as a collapse in foreign-born work.",
    reality: "The figures are the October-to-November differences in BLS Table A-7, which is not seasonally adjusted and comes from the household survey, where BLS's own FAQ puts the threshold for a statistically significant over-the-month change at about 600,000 \u2014 above both the \u2212357,000 foreign-born and +167,000 native-born moves. The same table rose 809,000 for the foreign-born in October (native-born \u221264,000), for a two-month net of +452,000 foreign-born. Year over year in the same table, foreign-born employment rose 903,000 (30,802,000 \u2192 31,705,000, Nov. 2025 \u2192 Nov. 2026) while native-born employment fell 976,000. \"Foreign-born\" also includes legally admitted immigrants, refugees, temporary residents, and naturalized citizens, and BLS states neither survey can identify workers' legal status; the payroll survey does not collect nativity at all and showed employment essentially unchanged (\u22126,000) in November.",
    sources: [
      { label: "Bureau of Labor Statistics: November 2026 Employment Situation, Table A-7", url: "https://www.bls.gov" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 4, 2026",
    claim: "California wants to decriminalize r*pe and get rid of the s*x offender registry",
    context: "Posted on X, December 4, 2026, with no bill, vote, or official proposal cited.",
    reality: "Neither half is true. Rape is a straight felony in California under Penal Code \u00A7261, punished by 3, 6, or 8 years in state prison (\u00A7264) \u2014 9, 11, or 13 years when the victim is under 14, and 15 or 25 years to life under the one-strike law for aggravated cases. No legislator has proposed decriminalizing it. The sex offender registry is in force under \u00A7290, with registration of 10 years (Tier 1), 20 years (Tier 2), or life (Tier 3) \u2014 and forcible rape is a lifetime-registration offense. The registry held 107,160 people as of December 2025 (CASOMB). The 2025\u201326 session's registry bills moved the other way: SB 680 would add mandatory registration for more statutory-rape cases, and AB 1568 (passed the Assembly 73-0) makes it harder to petition off the registry. The session's contested registry bills (AB 2753, AB 2691) concerned whether registrants may hold public office \u2014 not decriminalization or abolition.",
    sources: [
      { label: "California Penal Code \u00A7\u00A7261, 264, 290", url: "https://leginfo.legislature.ca.gov" },
      { label: "California Sex Offender Management Board: registry count", url: "https://casomb.org" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 3, 2026",
    claim: "The U.S. spends 47% of the budget on Welfare. -$264.2 billion goes to Non-Citizens. -$47.9 billion of it to ILLEGAL ALIENS. Meanwhile we spend 8% on defense and 4% on Veterans.",
    context: "Posted on X, December 3, 2026, contrasting welfare, defense, and veterans spending, followed by three services' military personnel figures.",
    reality: "In FY2025, the last closed fiscal year ($7.01 trillion in total outlays), national defense was $917 billion \u2014 13.1%, not 8% \u2014 and veterans' benefits and services were $377 billion \u2014 5.4%, not 4% (OMB/CBO). The Income Security function that contains SNAP, SSI, unemployment, housing, and the refundable tax credits was $702 billion \u2014 10.0%, not 47%; reaching the forties requires counting Social Security (22.5%) and Medicare (14.2%), retirement programs paid largely to American retirees, as \"welfare.\" FY2024 confirms the same shares (defense 13%, income security 10%, veterans 5%). The $264.2 billion figure is CIS's household total for calendar year 2023, of which $216.3 billion (81.9%) is attributed to legal-immigrant-headed households, including naturalized citizens; $47.9 billion is the illegal-immigrant-headed remainder, and the whole total is 3.8% of FY2025 outlays.",
    sources: [
      { label: "Congressional Budget Office: FY2025 federal outlays", url: "https://www.cbo.gov" },
      { label: "Office of Management and Budget: Historical Tables", url: "https://www.whitehouse.gov" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 3, 2026",
    claim: "The Los Gatos, CA, Town Council just voted to ALLOW a mosque expansion in a residential neighborhood despite numerous residents complaining about the disruptive call to prayer early in the morning not allowing them to sleep",
    context: "Posted on X, December 3, 2026, about the Los Gatos Town Council's December 2 vote on the West Valley Muslim Association mosque's conditional use permit.",
    reality: "The 4-1 vote approved no expansion. Per KRON, it extended the mosque's hours of operation until 10:30 p.m. (11:30 p.m. during Ramadan) \u2014 the 30-minute evening extension WVMA had requested more than two years earlier, on top of an existing permit that already ran to 10 p.m. (11 p.m. in Ramadan). There is no call to prayer for residents to hear: the mosque's president told KRON, \"We don't have any outside speakers. It's all indoor,\" and police measurements on the mosque's busiest Ramadan night in March 2025 showed no noise violation. The neighbors' documented complaints were about traffic, parking, and late-night activity.",
    sources: [
      { label: "KRON: Los Gatos council votes on mosque hours", url: "https://www.kron4.com" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 3, 2026",
    claim: "Immigrant households received more than $260 billion in welfare in 2024, per Center for Immigration Studies \u2014 \"$260 Billion of our tax dollars.\"",
    context: "Posted on X, December 3, 2026, citing the Center for Immigration Studies' cost report on welfare use by immigrant and native households.",
    reality: "The CIS report's spending year is 2023 \u2014 its 2024 SIPP survey \"covers welfare use in the calendar year 2023,\" and its $13,435 average is for 2023. Of its $264.2 billion household total, $216.3 billion (81.9%) is attributed to legal-immigrant-headed households, including households headed by naturalized U.S. citizens; illegal-immigrant-headed households account for $47.9 billion. The total counts benefits received on behalf of U.S.-born citizen children as immigrant-household costs, values Medicaid at estimated cost ($9,959 of the average household total), and includes the work-required Earned Income Tax Credit. CIS itself says the costs are \"not explained by an unwillingness to work.\" Per capita on the same survey data, Cato found immigrants and their U.S.-born children used 25% less welfare than natives ($8,144 vs. $10,878).",
    sources: [
      { label: "Center for Immigration Studies: welfare cost report", url: "https://cis.org" },
      { label: "Cato Institute: per-capita welfare use analysis", url: "https://www.cato.org" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 2, 2026",
    claim: "Trump defunded USAID and suddenly Rap music completely vanished from the top charts.",
    context: "Posted on X, December 2, 2026, with an attached video.",
    reality: "Rap has not vanished from the charts, and USAID's shutdown cannot explain a slump that the timeline contradicts. The current Billboard Hot 100 (dated December 5, 2026) lists fourteen rap songs. Kendrick Lamar and SZA's \"Luther\" spent 13 weeks at No. 1 (March\u2013May 2025) after the aid freeze began, and Drake held nine of the top ten in May 2026, ten months after USAID formally closed on July 1, 2025. Rap's single fall from the top 40 (chart dated October 25, 2025, the first since 1990) was attributed by Billboard to its own new recurrent rule, which removed \"Luther,\" and to Taylor Swift's album filling twelve top-40 slots; the gap lasted two weeks. The only documented U.S. government rap spending is USAID's covert promotion of a Cuban underground group circa 2009\u20132011, exposed by AP in 2014, which produced no chart entries.",
    sources: [
      { label: "Billboard Hot 100 (chart dated Dec 5, 2026)", url: "https://www.billboard.com" },
      { label: "AP: USAID's secret Cuban hip-hop operation (2014)", url: "https://apnews.com" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 2, 2026",
    claim: "2,567 ballots were just \u201Cfound\u201D in Lucas County, Ohio, FLIPPING the race in favor of Democrat candidate David Fournier.",
    context: "Posted on X, December 2, 2026, with \"found\" in scare quotes, a month after the November 3, 2026 general election.",
    reality: "The 2,567 ballots were legally cast during the first two days of in-person early voting and were never physically lost. A Swanton Library district ballot-configuration error forced a database rebuild; the first two days' tabulated results were saved to removable storage devices and never imported into the rebuilt database, so they were omitted from the certified results. The physical ballots were retained in secure storage, the discrepancy was found during automatic-recount preparation, and the amended certification moved David Fournier from 40 votes behind Edward Schimmel to 312 ahead. The board took full responsibility and Republican Secretary of State Frank LaRose ordered a recount with an increased hand count.",
    sources: [
      { label: "Lucas County Board of Elections statement (via Fox News)", url: "https://www.foxnews.com" },
      { label: "Democracy Docket: Lucas County recount", url: "https://www.democracydocket.com" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 2, 2026",
    claim: "The thing that Democrats say never happens is happening at MASSIVE scale \u2014 noncitizen voting, citing the arrest of Ernesto Gutierrez Ruvalcaba in Los Angeles.",
    context: "Posted on X, December 2, 2026, above the news that Ruvalcaba had been arrested by ICE after allegedly falsely claiming U.S. citizenship and voting twice in the 2024 election.",
    reality: "Ruvalcaba is a single lawful permanent resident who is charged \u2014 not convicted \u2014 with registering in February 2024 and voting in the March 2024 primary and the November 2024 general election; ICE says he self-surrendered on November 18, 2026. He is one of 28 people charged in California's Operation Protect the Vote. Nationally, the Heritage Foundation's own database records 89 proven cases of noncitizen voting since 2000 (less than 0.0001% of votes cast), and a 2026 Reuters analysis found 129 federal \"voting by aliens\" charges in 30 years, with 73 convictions. The documented scale is dozens of cases over decades, not a mass phenomenon.",
    sources: [
      { label: "American Immigration Council: Heritage database analysis", url: "https://www.americanimmigrationcouncil.org" },
      { label: "Reuters: federal noncitizen-voting charges (2026)", url: "https://www.reuters.com" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 2, 2026",
    claim: "The unelected European Union dictatorship has purposely shipped in 45 million military age men.",
    context: "Posted on X, December 2, 2026, attached to recycled video of a 2023 stabbing in Orrefors, Sweden, presented as a current random home invasion.",
    reality: "The 45 million figure is Eurostat's count of everyone born outside the EU living in it \u2014 46.7 million people of all ages and both sexes, accumulated over decades, many now EU citizens. Non-EU citizens total 30.6 million. Immigration from outside the EU in all of 2024 was 4.2 million people of every description, and men aged 20\u201349 make up roughly 29% of the non-national population \u2014 on the order of 12 million, including EU citizens abroad. No cut of the EU's own statistics contains 45 million military-age men, and no EU program \"shipped\" anyone: the foreign-born population arrived over generations through ordinary legal channels.",
    sources: [
      { label: "Eurostat: migration and migrant population statistics (2025)", url: "https://ec.europa.eu/eurostat" },
      { label: "Eurostat: EU population on 1 January 2025", url: "https://ec.europa.eu/eurostat" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "December 1, 2026",
    claim: "Mass Deportations are happening in Ceuta after the MASSIVE Nationalist Victory in Spain. There have reportedly been 300 deportation operations in just a few hours. Criminal invaders are being DRAGGED off the streets and sent back.",
    context: "Posted on X, December 1, 2026, the day after Spain's snap election gave the PP\u2013Vox bloc a parliamentary majority.",
    reality: "No new Spanish government exists: S\u00E1nchez is caretaker prime minister, the new parliament first meets December 23, and deportation (\"remigration\") is Vox's demand in coalition talks that have not concluded \u2014 not a policy being executed. EFE reports the actual Ceuta departures were voluntary: more than 150 migrants walked through the Tarajal gate back to Morocco after asylum denials, choosing to return specifically to avoid expulsion proceedings. The accompanying police operation (~400 officers at the Los Rosales centre, transferring people to a processing centre) is one the National Police has run for months under the outgoing government. The \"300 deportation operations\" figure is unconfirmed by any official source and contradicts the government's own ledger: 317 formal expulsions in Ceuta across the three and a half months to November 24, against 15,979 voluntary returns. The viral video shared as footage of the crackdown shows an October 11 settlement eviction, seven weeks before the election.",
    sources: [
      { label: "Reuters: Spain election and caretaker government (Dec 1, 2026)", url: "https://www.reuters.com" },
      { label: "EFE: voluntary returns from Ceuta (Dec 1, 2026)", url: "https://efe.com" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "December 1, 2026",
    claim: "50% of m*rder cases this year in Fairfax County, VA, involve illegal aliens as the suspected k*llers, per FOX. 50 PERCENT. This is what Democrats want for the entire country.",
    context: "Posted on X, December 1, 2026, citing FOX reporting on Fairfax County's 2026 homicide cases.",
    reality: "The FOX 5 DC figure is from August 2026 and covers eight homicide cases all year in a county of ~1.15 million people: four of the eight suspects were identified as undocumented. The same arithmetic produced 75% in April (three of the first four cases). Fairfax County recorded 13 homicides in all of 2025, its lowest murder rate since 2018. One of the four suspects entered the U.S. in 2012 and was under a removal order from 2020. All four are charged suspects, not convicted killers, and the report the post cites says nothing about what Democrats \"want.\"",
    sources: [
      { label: "FOX 5 DC: Fairfax County homicide suspects (August 2026)", url: "https://www.fox5dc.com" },
      { label: "Fairfax County Police 2025 crime data (March 2026)", url: "https://www.fairfaxcounty.gov" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 1, 2026",
    claim: "Netanyahu Is OUT \u2014 President Trump Called & Congratulated The New Prime Minister Gadi Eisenkot!",
    context: "Posted on X, December 1, 2026, after Trump spoke by phone with Gadi Eisenkot and Eisenkot announced coalition agreements with his three partner parties.",
    reality: "Netanyahu remains Israel's caretaker prime minister and no new government has been sworn in. Eisenkot's bloc holds 48 of the 120 Knesset seats \u2014 13 short of the 61 needed \u2014 and his mandate to form a government runs to December 6, with a possible 14-day extension. Reuters reported Trump said the two had a good conversation and were on the \"same wavelength\" on Iran, describing Eisenkot as the man seeking to replace Netanyahu. Trump congratulated no new prime minister, because there isn't one yet.",
    sources: [
      { label: "Reuters: Trump-Eisenkot call (Dec 1, 2026)", url: "https://www.reuters.com" },
      { label: "Knesset election results (October 27, 2026)", url: "https://www.knesset.gov.il" }
    ]
  },
  {
    who: "Alex Jones",
    date: "December 1, 2026",
    claim: "Congressional Task Force Releases More CIA Files That Confirm LBJ Ordered JFK Killed!",
    context: "Posted on X, December 1, 2026, summarizing the House task force's November 30 report publishing Jack Ruby's letter.",
    reality: "The task force authenticated Ruby's handwriting \u2014 forensic examiner Michael Weldon found nine matching features against Sixth Floor Museum samples \u2014 and passed no judgment on his allegation. The letter itself alleges Johnson knew about the assassination in advance and was \"behind all of this\"; it does not say Johnson ordered it, and nothing in the 73-page report says so either. The committee stressed its report was a review of historical records, not a criminal investigation, and did not establish who orchestrated the assassination. Congress authenticated a letter; it did not confirm a plot.",
    sources: [
      { label: "House Oversight Task Force report (Nov 30, 2026)", url: "https://oversight.house.gov" },
      { label: "The Sixth Floor Museum at Dealey Plaza", url: "https://www.jfk.org" }
    ]
  },
  {
    who: "Donald Trump",
    date: "December 1, 2026",
    claim: "Iran is in very bad shape right now. Their inflation is at 300%. Their currency is valueless.",
    context: "Said by President Trump and quoted in a Fox News post on X, December 1, 2026, as he doubled down on Iran's economic collapse under blockade and sanctions.",
    reality: "Iran's inflation is severe but nowhere near 300% economy-wide. The IMF's World Economic Outlook (October 2026) puts Iran's 2026 inflation at 78.6% \u2014 the world's second-highest \u2014 and the World Bank reports a peak average of 84.8% in April\u2013August 2026. Iran's own Statistical Center set the series' all-time record at 88.6% in June 2026. The triple-digit figures belong to individual food categories \u2014 food, beverages and tobacco at 108.8%, oils and fats up 219% in the year through March 2026 \u2014 not the consumer price index. The rial has collapsed to roughly 2,939,000 per dollar on Tehran's free market, a historic fall, but it trades at a quoted price; it is not valueless.",
    sources: [
      { label: "IMF World Economic Outlook (October 2026)", url: "https://www.imf.org" },
      { label: "Iran Statistical Center inflation series (2026)", url: "https://www.amar.org.ir" }
    ]
  },
  {
    who: "Elon Musk",
    date: "December 1, 2026",
    claim: "Deaths in Africa decreased after USAID regime change operations stopped being funded",
    context: "Posted on X, December 1, 2026.",
    reality: "No dataset, country, or period is cited in the post, and the measured record points the other way. In Zambia, an NBER study using every health facility's data found deaths among people on antiretroviral therapy were 26% higher a year after the 2025 aid freeze disrupted U.S. HIV funding. The Lancet's 133-country analysis found USAID funding associated with 15% lower all-cause mortality and projects more than 14 million additional deaths by 2030 if cuts continue, including about 4.5 million children under five. A Health Policy and Planning study estimates maternal deaths would rise about 45% in six West and Central African countries in a single year after withdrawal. The programs measured are HIV treatment, prevention, and maternal health \u2014 not a documented regime-change operation.",
    sources: [
      { label: "NBER: mortality after the 2025 aid freeze in Zambia (2026)", url: "https://www.nber.org" },
      { label: "The Lancet: USAID funding and mortality projections (2026)", url: "https://www.thelancet.com" }
    ]
  },
  {
    who: "Alex Jones",
    date: "November 30, 2026",
    claim: "Anthropic Set To Announce That Quantum Computing Has Been Achieved & That All Encryption Has Been BROKEN!",
    context: "Posted on X, November 30, 2026.",
    reality: "Anthropic's unpublished paper describes a theoretical attack on lattice-based (post-quantum) encryption only. Running it would require a quantum computer with at least 21,000 qubits \u2014 a machine requiring more atoms than exist in the observable universe, per researchers who reviewed the paper for NPR. The results do not affect RSA, the encryption used across the Internet, and a reviewing researcher said the speculation \"has created unnecessary alarm\" and \"this is not a concern right now.\" Reuters describes the planned announcement as a vulnerability in one of the many algorithms underpinning cybersecurity.",
    sources: [
      { label: "NPR: Anthropic has found a theoretical way to crack advanced encryption (Nov 30, 2026)", url: "https://www.npr.org" },
      { label: "Reuters: Anthropic plans announcement around the security of post-quantum encryption (Nov 30, 2026)", url: "https://www.reuters.com" }
    ]
  },
  {
    who: "Elon Musk",
    date: "November 30, 2026",
    claim: "USAID sent $2.5B of your money to the Taliban",
    context: "Posted on X, November 30, 2026.",
    reality: "The roughly $2.5 billion is the total U.S. funding for Afghanistan since August 2021 \u2014 about $2.6 billion provided through the UN, other international organizations, and NGOs for humanitarian aid to Afghan civilians, per SIGAR's January 2024 evaluation, with more than $1.7 billion of it from the State Department and USAID combined. The UN flew in at least $2.9 billion in pooled donor cash, deposited in private Afghan banks for aid operations. The Taliban's documented take, per SIGAR's May 2024 audit, is at least $10.9 million in taxes, fees, duties, and utilities paid by U.S.-funded aid partners \u2014 plus about $57.6 million in former-government funds the Taliban likely accessed when Kabul fell in 2021. No source records any U.S. payment to the Taliban, let alone $2.5 billion from USAID.",
    sources: [
      { label: "SIGAR 24-12: U.S. funding for Afghanistan (Jan 2024)", url: "https://www.sigar.mil" },
      { label: "SIGAR audit: Taliban taxes and fees on aid partners (May 2024)", url: "https://www.sigar.mil" }
    ]
  },
  {
    who: "Laura Loomer",
    date: "November 30, 2026",
    claim: "Washington Post now promoting Islamic rape of young boys as \u201Cculture\u201D.",
    context: "Posted on X, November 30, 2026, linking to the Washington Post's November 27, 2026 Style article \"An exuberant fashion subculture is flourishing in the mountains of Afghanistan.\"",
    reality: "The article is a fashion feature about a few dozen Pashayi boys in a remote eastern-Afghan village who wear vivid traditional dress, decorated hats, and surma eyeliner openly in daily life, photographed by Daniel Malikyar over several visits. It never mentions bacha bazi, rape, abuse, trafficking, or slavery, and no source identifies the boys as victims of anything. Bacha bazi, per the U.S. State Department, is sexual slavery in which powerful men exploit boys \u2014 a real crime with no documented connection to this village \u2014 and surma is a centuries-old cosmetic worn by Afghan men and boys generally.",
    sources: [
      { label: "Washington Post: Afghan fashion subculture (Nov 27, 2026)", url: "https://www.washingtonpost.com" },
      { label: "U.S. State Department: Trafficking in Persons Report", url: "https://www.state.gov" }
    ]
  },
  {
    who: "Libs of TikTok",
    date: "November 29, 2026",
    claim: "Maryland public library is advertising a free \"immigration clinic\" for illegals to get free legal services sponsored by our tax dollars",
    context: "Posted on X, November 29, 2026 (22:35 CST), over a screenshot of the Anne Arundel County Public Library's flyer for its December 5, 2026 Immigration Clinic at the Eastport-Annapolis Neck Library.",
    reality: "The library's own listing for the clinic names no clientele restriction and no taxpayer sponsor. The consultations are 20-minute sessions, in English or Spanish, open to adults who register on arrival, provided free by Waleska Casiano-Matos of Casiano Law Office, a private Annapolis immigration practice donating her time. The only public money involved is the public library itself and its community meeting room.",
    sources: [
      { label: "Anne Arundel County Public Library: Immigration Clinic listing", url: "https://www.aacpl.net" }
    ]
  },
  {
    who: "Alex Jones",
    date: "November 29, 2026",
    claim: "One year ago, the leftist ruling party literally said we \"want to replace white Spaniards\" and opened their borders to total invasion \u2014 posted alongside calling the defeated Prime Minister Pedro S\u00E1nchez a \"communist tyrant.\"",
    context: "Posted on X, November 29, 2026 (20:49 CST), on Spanish election night, minutes after S\u00E1nchez conceded defeat to the PP\u2013Vox right-wing majority.",
    reality: "No Spanish ruling party ever said it wanted to \"replace white Spaniards.\" The kernel is a January 2026 Zaragoza speech by Irene Montero of Podemos \u2014 not the ruling PSOE, and not in the governing coalition \u2014 who said she hoped to \"sweep this country of fascists and racists with migrant people and working people\" and wanted \"replacement of fascists, replacement of racists\"; her skin-color line described the working people, not a target group. Spain did not open its borders: the January 2026 regularisation applied only to an estimated 500,000 people already in Spain before December 31, 2025, with five months' residence and no criminal record. And S\u00E1nchez, leader of the centre-left Socialist Party, marked his \"tyranny\" by conceding on election night and congratulating the winner.",
    sources: [
      { label: "Reuters: Spain election results", url: "https://www.reuters.com" },
      { label: "El Pa\u00EDs: Montero Zaragoza speech", url: "https://elpais.com" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "November 29, 2026",
    claim: "Never forget that USAID funded the gain-of-function research that created COVID-19.",
    context: "Posted on X, November 29, 2026 (16:21 UTC); 822 likes, 306 reposts, and 21,348 impressions at the direct API read minutes after posting.",
    reality: "USAID's own May 2021 letter says it never authorized or funded gain-of-function research at the Wuhan Institute of Virology, and that its $1.1 million WIV sub-agreement (2009\u20132019) paid for PCR testing and antibody assays under the $212 million PREDICT surveillance program \u2014 a position Administrator Samantha Power repeated under oath in April 2023. And NIAID's genetic analysis says the bat coronaviruses studied under the separate NIH EcoHealth grant were too evolutionarily distant to have possibly been the source of SARS-CoV-2 \u2014 so no USAID-funded research is shown to have \"created COVID-19,\" and the viruses actually studied could not have.",
    sources: [
      { label: "USAID May 2021 letter on PREDICT/WIV funding", url: "https://www.usaid.gov" },
      { label: "NIAID: SARS-CoV-2 genetic analysis", url: "https://www.niaid.nih.gov" }
    ]
  },
  {
    who: "Elon Musk",
    date: "November 28, 2026",
    claim: "USAID bought thousands of journalists with your taxpayer dollars!",
    context: "Posted on X, November 28, 2026 (21:29 UTC), as a quote-post amplifying a list of alleged USAID payments to Reuters, AP, Politico, the New York Times, the BBC, and Internews; 5,790 likes and 471,539 impressions at the direct API read.",
    reality: "USAID's own fact sheet, via Reporters Without Borders, says the agency funded training and support for 6,200 journalists and assisted 707 non-state outlets in more than 30 countries in 2023 \u2014 a foreign media-development program, not a purchase of journalists. The amplified list misattributes the money: USAID paid Politico $44,000 in total (2023\u201324, for subscriptions), not $32 million; AP and the New York Times say USAID gave them nothing (federal payments were subscriptions); BBC News received no USAID funding (its separate charity, BBC Media Action, has); and Internews \u2014 a training nonprofit, not a newsroom \u2014 received $472.6 million in U.S. government funding over 17 years, not $404 million.",
    sources: [
      { label: "Reporters Without Borders: USAID media support fact sheet", url: "https://rsf.org" },
      { label: "FactCheck.org: Politico USAID payments", url: "https://www.factcheck.org" }
    ]
  },
  {
    who: "Ted Cruz",
    date: "November 28, 2026",
    claim: "Democrat governors across America (except two) are refusing to allow foster kids to receive Trump accounts\u2026 denying thousands of dollars\u2014including free shares of SpaceX every year\u2014to foster kids.",
    context: "Posted on X, November 28, 2026, amplifying First Lady Melania Trump's Fostering the Future Accounts post; 1,122 likes and 30,565 impressions at the direct API read.",
    reality: "Governors cannot allow or refuse Trump Accounts \u2014 a parent, guardian, or foster parent can open/claim one in any state; the pledge Cruz cites only commits a state child welfare agency to opening accounts for youth in its care. The program's $1,000 federal pilot is limited to children born 2025\u20132028 and, per IRS guidance, cannot be received by child welfare agencies for foster kids at all. SpaceX's announced gift is two shares total per active account ($254.88 at the Nov. 25 close, locked ~5 years), not thousands of dollars and not an announced annual share \u2014 and Musk replied in the same thread that he will try to get foster kids the shares anyway. The underlying pledge gap (only two Democratic governors have joined) is real; the permission, the sum, and the schedule are not.",
    sources: [
      { label: "IRS: Trump Accounts guidance", url: "https://www.irs.gov" },
      { label: "Reuters: Musk SpaceX shares pledge", url: "https://www.reuters.com" }
    ]
  },
  {
    who: "Alex Jones",
    date: "November 26, 2026",
    claim: "The U.K. has put 100,000 veterans on notice of military service recall in preparation for WAR with Russia. Legislation is in the final stages of passage that would forcefully recall all veterans up to age 62.",
    context: "Posted on X, November 26, 2026, minutes after UK reporting of the MoD's Strategic Reserve letters, and followed one second later by a companion post calling the UK government \"occupied by enemies of the people.\"",
    reality: "The ~100,000 letters ask Strategic Reserve members to update contact details and skills and invite them to volunteer for exercises; the Army chief's letter says \"we are not asking you to return to service,\" the Veterans Minister called it \"good housekeeping,\" and MoD guidance states such contact \"is not a mobilisation notice.\" The Armed Forces Bill proposes raising the maximum recall age from 55 to 65 (not 62), covers only the Strategic Reserve \u2014 most veterans have no recall liability \u2014 and under the government's proposal existing veterans would move to the new terms only by opting in, with effect from spring 2027.",
    sources: [
      { label: "GOV.UK: MoD Strategic Reserve guidance", url: "https://www.gov.uk" },
      { label: "The Telegraph: veterans recall letters", url: "https://www.telegraph.co.uk" }
    ]
  },
  {
    who: "Jack Posobiec",
    date: "November 26, 2026",
    claim: "Of course Mamdani cancelled the Macy's Day Parade for the first time in American history. The cultural vandalism is the point.",
    context: "Posted on X, November 26, 2026, the day the 100th Macy's Thanksgiving Day Parade was to have stepped off, and repeated in two follow-ups within the hour.",
    reality: "The parade was postponed, not cancelled \u2014 Macy's moved it to Saturday, November 28, at 8:30 a.m. ET. The decision was Macy's, made in consultation with city agencies and announced at a public press conference, because a nor'easter brought an NWS high wind warning with gusts forecast at 60\u201365 mph against city rules that ground the giant balloons above 34 mph gusts. Nor would a cancellation have been a first: the parade was suspended in 1942\u20131944 for World War II. Posobiec's own follow-up post seventeen minutes later described the event as \"postponed.\"",
    sources: [
      { label: "Reuters: Macy's parade postponed", url: "https://www.reuters.com" },
      { label: "USA Today: Macy's parade postponed to Saturday", url: "https://www.usatoday.com" }
    ]
  },
  {
    who: "DC_Draino (Rogan O'Handley)",
    date: "November 26, 2026",
    claim: "Mamdani says he's postponing NYC's Thanksgiving day parade for the 1st time in over 100 years due to \"weather\". How much you want to bet it's actually because of these leftist riots that he doesn't want seen by the entire country?",
    context: "Posted on X, November 26, 2026, the morning the 100th Macy's Thanksgiving Day Parade was to have stepped off, with a link attached as the only support for the riot claim.",
    reality: "The parade was postponed \u2014 by Macy's, not unilaterally by the mayor \u2014 because of a documented nor'easter: the National Weather Service had a high wind warning and coastal flood warning in effect for New York City, with gusts forecast at 50\u201365 mph, against city rules (in place since a 1997 balloon accident put a spectator in a coma) that ground the giant balloons above 34 mph gusts. The move to Saturday was announced a day in advance at a public press conference with the NYPD Commissioner present. Coverage by Reuters, AP, CNN, USA Today, the Wall Street Journal, and the New York Post mentions no riots, protests, or disorder in connection with the decision.",
    sources: [
      { label: "Reuters: Macy's parade postponed", url: "https://www.reuters.com" },
      { label: "USA Today: Macy's parade postponed to Saturday", url: "https://www.usatoday.com" }
    ]
  },
  {
    who: "Elon Musk",
    date: "November 26, 2026",
    claim: "Every child in America will receive two SpaceX shares, one from the company and one from me personally",
    context: "Posted on X, November 26, 2026, the morning after SpaceX announced its Trump Accounts donation; 336,949 likes and 13.4 million impressions at the direct read.",
    reality: "SpaceX's own announcement promises one share to every currently active Trump Account \u2014 an account only U.S.-citizen children under 18 with a Social Security number can have, which a parent or guardian must claim, and whose \"active\" count neither SpaceX nor the Treasury has published or defined. Non-citizen children in America get nothing. The second (matching) share cannot transfer until Musk's lockup expires in June 2027, and gifted shares generally cannot be sold for five years. The donation is real; \"every child in America\" is not what it says.",
    sources: [
      { label: "Reuters: Musk SpaceX shares pledge", url: "https://www.reuters.com" },
      { label: "FOX Business: SpaceX Trump Accounts donation", url: "https://www.foxbusiness.com" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "November 25, 2026",
    claim: "Democrats \"defended an MS-13 affiliated, wife beating, human trafficker\" \u2014 describing Kilmar Abrego Garcia, in a post announcing his voluntary departure from the United States.",
    context: "Posted on X, November 25, 2026, on the news of Abrego Garcia's flight to Spain; DHS's own statement the same day used the same three labels.",
    reality: "Abrego Garcia has never been convicted of a crime and never been charged with gang membership; the MS-13 claim rests on a 2019 police report citing an informant who placed him in a New York clique in a state he had never lived in. The only criminal charges ever filed against him, the Tennessee human-smuggling counts, were dismissed in May 2026 by a federal judge who found the prosecution vindictive. The abuse claims were civil protective-order petitions that produced no criminal charges and were dismissed without adjudication. The departure itself was real \u2014 the criminal r\u00E9sum\u00E9 attached to it is not.",
    sources: [
      { label: "USA Today: Abrego Garcia case", url: "https://www.usatoday.com" },
      { label: "CNN: Judge dismisses charges against Abrego Garcia", url: "https://www.cnn.com" }
    ]
  },
  {
    who: "Jack Posobiec",
    date: "November 25, 2026",
    claim: "A government study reportedly found a catastrophic loss of life associated with COVID. Examining data from an entire state, the study estimates that Pfizer's mRNA shots alone may have been linked to 331,500\u2013522,000 American deaths.",
    context: "Posted on X, November 25, 2026, linking to Nicolas Hulscher's explanation of the November 4, 2026 Florida Pfizer-vs.-Moderna mortality study (Levi et al., Global Epidemiology).",
    reality: "The study compared Pfizer recipients only to Moderna recipients \u2014 981,411 matched pairs, 7,690 vs. 5,519 deaths, hazard ratio 1.4 \u2014 with no unvaccinated group; it attributed no deaths to either vaccine and estimated no national toll. The 331,500 figure is Hulscher's extrapolation of the 221-per-100,000 between-vaccine gap across an assumed 150 million recipients, and 522,000 comes from substituting an assumed 0.87% baseline mortality for the study's measured 0.562%. FactCheck.org and CIDRAP both conclude the study cannot establish that Pfizer caused the deaths.",
    sources: [
      { label: "FactCheck.org (SciCheck): Florida vaccine study", url: "https://www.factcheck.org" },
      { label: "CIDRAP, University of Minnesota", url: "https://www.cidrap.umn.edu" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "November 25, 2026",
    claim: "2023 Chemical Detonation in East Palestine: -No Federal agencies on ground -No alerts to residents - No evacuations \u2026 -Tried to bribe residents to stay quiet",
    context: "Posted on X, November 25, 2026, contrasting the federal response to the Army detonation in Middletown, Iowa with the response to the February 2023 East Palestine derailment.",
    reality: "The U.S. EPA mobilized the night of the derailment and was monitoring air by February 4, 2023; troopers went door to door alerting residents within the first hour; a village evacuation order was enacted February 4, a one-mile evacuation ordered February 5, expanded February 6, and lifted February 8. The only payments on record are Norfolk Southern's $1,000 inconvenience/relocation payments and reimbursements \u2014 disaster relief with no documented condition of silence.",
    sources: [
      { label: "U.S. EPA: East Palestine Train Derailment Site", url: "https://www.epa.gov" },
      { label: "IRS: East Palestine disaster relief payments", url: "https://www.irs.gov" }
    ]
  },
  {
    who: "DC_Draino (Rogan O'Handley)",
    date: "November 25, 2026",
    claim: "The USAID files just dropped and it shows Democrats spent billions of our tax dollars on censoring free speech. After USAID funding stopped, right wing candidates have won in Bolivia, Chile, Colombia, Costa Rica, Ecuador, Honduras, and Peru.",
    context: "Posted on X, November 25, 2026, on the release of the USAID Files, with companion posts the same morning repeating the election claim.",
    reality: "The seven election results are real, but the causal story is impossible in three of them: Bolivia expelled USAID in 2013 and the Chile and Costa Rica missions closed in 1996, so there was no funding to stop. Audited explicitly-disinformation programs total roughly $24.6 million \u2014 not billions spent censoring speech \u2014 and the left's vote share fell hardest (avg. 19 points) where USAID spent least (under $0.35/person), the opposite of the post's mechanism.",
    sources: [
      { label: "Hudson Institute: Who's Afraid of USAID?", url: "https://www.hudson.org" },
      { label: "ForeignAssistance.gov", url: "https://foreignassistance.gov" }
    ]
  },
  {
    who: "Benny Johnson",
    date: "November 25, 2026",
    claim: "The real Constitutional crisis is finding out someone who isn't even a legitimate U.S. citizen has been serving in Congress. (The 'someone' is Rep. Ilhan Omar.)",
    context: "Posted on X, November 25, 2026, as a 'flashback' to Omar's criticism of the USAID shutdown, with media attached.",
    reality: "Ilhan Omar became a U.S. citizen in 2000 at age 17, after arriving as a refugee granted asylum in 1995 \u2014 a naturalized citizen for 25 years, nineteen of them before her first House term, which constitutionally requires only seven. No court has found her citizenship invalid and no denaturalization judgment exists. A 2026 Justice Department investigation into her family's documentation is an unproven allegation \u2014 its unsealed filings contain no charges \u2014 not a finding that she is not a citizen.",
    sources: [
      { label: "Encyclopaedia Britannica: Ilhan Omar", url: "https://www.britannica.com" },
      { label: "Biographical Directory of the United States Congress", url: "https://bioguide.congress.gov" }
    ]
  },
  {
    who: "Alex Jones",
    date: "November 25, 2026",
    claim: "Seven Somalians just convicted to be imprisoned for 40 years for sex slaving- trafficking girls aged 13 to 17 years old across Bristol England.",
    context: "Posted on X, November 25, 2026, with links, as current news; part of a wider recirculation of the same 2014 case's details across social media in the preceding days.",
    reality: "The seven men were convicted on November 26, 2014, and sentenced on November 28, 2014, in Operation Brooke at Bristol Crown Court \u2014 twelve years before the post. The '40 years' was the combined total of all seven sentences (40 years, six months), which individually ran from 2 to 11 years; no one was sentenced to 40 years. A separate Bristol case from November 2025 involved seven different men who were charged, not convicted.",
    sources: [
      { label: "BBC News: Bristol sex gangs jailed for grooming girls (Nov. 27, 2014)", url: "https://www.bbc.com" },
      { label: "The Guardian: 13 men jailed over Bristol sex-abuse ring (Nov. 28, 2014)", url: "https://www.theguardian.com" }
    ]
  },
  {
    who: "Donald Trump",
    date: "November 24, 2026",
    claim: "Just days ago, the Gov. of California, Gavin Newsom, granted clemency & mercy to 548 of the most EVIL monsters...",
    context: "Quoted by the White House (@WhiteHouse) on X, November 24, 2026, at an event standing with victims' families condemning Newsom's mass commutation.",
    reality: "Newsom announced the clemency on November 5, 2026 \u2014 19 days earlier, not 'just days ago.' The clemency commutes death sentences to life in prison without the possibility of parole: no one is released or paroled. And it has not simply been 'granted' for most of the 548 \u2014 382 of them (nearly 70%) were convicted of more than one felony and require California Supreme Court approval first; only 166 can be commuted by the governor alone.",
    sources: [
      { label: "USA Today: Newsom commutes California death sentences for 548 people (Nov. 5, 2026)", url: "https://www.usatoday.com" },
      { label: "Death Penalty Information Center: Largest Mass Commutation in U.S. History (Nov. 5, 2026)", url: "https://deathpenaltyinfo.org" }
    ]
  },
  {
    who: "Matt Margolis",
    date: "November 24, 2026",
    claim: "The investigation actually started in 1980 \u2014 before Omar was born \u2014 which is 'even more proof politics has nothing to do with this,' and 'the documents clearly show that the case against Omar is legitimate.'",
    context: "PJ Media article on the Nov. 23, 2026 unsealing of the Omar search-warrant records, amplified as a top r/Conservative thread.",
    reality: "1980 is the first year of the warrant's evidence window ('between 1980 to the present'), not the start date of an investigation. Omar was born Oct. 4, 1982 (Britannica), arrived in the U.S. in 1995, and became a citizen in 2000. The unsealed filings contain no charges, describe a pre-indictment investigation, redact every alleged offense, and keep the 67-page affidavit sealed \u2014 so they cannot 'clearly show' the case is legitimate, and a boilerplate date range proves nothing about politics either way.",
    sources: [
      { label: "New York Post: Omar search warrant cites alleged immigration fraud dating back to 1980 (Nov. 23, 2026)", url: "https://nypost.com" },
      { label: "Encyclopaedia Britannica: Ilhan Omar (born Oct. 4, 1982)", url: "https://www.britannica.com" }
    ]
  },
  {
    who: "Laura Loomer",
    date: "November 24, 2026",
    claim: "Turns out starvation in Gaza was one big hoax\u2026 They aren't exactly missing meals.",
    context: "Posted on X, November 24, 2026, dismissing documented starvation in Gaza on the ground that obesity is common in Palestinian Arab culture.",
    reality: "The IPC \u2014 the international famine-classification system \u2014 confirmed famine in Gaza Governorate on August 22, 2025, with over 500,000 people in Phase 5, 39% going days without eating, and over 12,000 children acutely malnourished in July 2025 alone. WHO reported 361 malnutrition deaths by September 5, 2025, including 130 children. The famine classification was lifted December 19, 2025 after ceasefire aid scale-up, and the July 2026 IPC still counted 1.2 million people in Crisis-level food insecurity or worse. Pre-war adult obesity (26.8%) coexists with undernutrition and does not measure wartime food access.",
    sources: [
      { label: "IPC / FAO-UNICEF-WFP-WHO: Famine confirmed for first time in Gaza (Aug. 22, 2025)", url: "https://www.ipcinfo.org" },
      { label: "WHO: Public Health Situation Analysis, occupied Palestinian territory (September 2025)", url: "https://www.who.int" }
    ]
  },
  {
    "who": "Kari Lake",
    "date": "November 24, 2026",
    "claim": "“80% of Americans support the work ICE is doing to remove illegal immigrants.”",
    "context": "Posted on X, November 24, 2026, arguing that opposition to ICE is a small group of “paid radicals” manufacturing a false impression.",
    "reality": "No national poll shows anything near 80% support for ICE's work. Marquette Law School (Jan. 2026) put approval of ICE's job performance at 40% of adults, with 60% disapproving; the 80% in that poll is Republicans only (independents 23%, Democrats 5%). Pew (fall 2026) found ICE 35% favorable / 56% unfavorable, and the NBC News midterm exit poll found 41% approval. The only other ~80% figure in the data is support for deporting violent criminals specifically — a different question.",
    "sources": [
      {
        "label": "Marquette Law School Poll — national survey (Jan 2026)",
        "url": "https://law.marquette.edu"
      },
      {
        "label": "Pew Research Center — How Americans View Federal Agencies (Oct 2026)",
        "url": "https://www.pewresearch.org"
      },
      {
        "label": "NBC News Exit Poll (Nov 3, 2026)",
        "url": "https://www.nbcnews.com"
      }
    ]
  },
  {
    "who": "Libs of TikTok",
    "date": "November 23, 2026",
    "claim": "“A federal appeals court just BLOCKED a Virginia law that restricts local police from cooperating with ICE and bans ICE from wearing masks.”",
    "context": "Posted on X, November 23, 2026, reporting the Fourth Circuit's decision that day in United States v. Virginia.",
    "reality": "The court split the two separate laws. It affirmed blocking only the mask/identification law as to federal officers, and it vacated the injunction against the cooperation law — letting Virginia enforce its limits on local ICE-cooperation (287(g)) agreements. The restriction the post says was blocked was in fact allowed to take effect.",
    "sources": [
      {
        "label": "Bloomberg Law — Virginia Can't Enforce ICE Mask Ban, Fourth Circuit Says (Nov 2026)",
        "url": "https://www.bloomberglaw.com"
      },
      {
        "label": "Reason / Volokh Conspiracy — Fourth Circuit Upholds Virginia's Law Terminating Agreements to Help With Immigration Enforcement (Nov 2026)",
        "url": "https://reason.com"
      }
    ]
  },
  {
    who: "Alex Jones",
    date: "November 22, 2026",
    claim: "\u201cAlmost 95% [of Somalis in Minnesota] Are On Some Form Of Welfare\u201d \u2014 and Somalis have \u201cCompletely\u201d taken over Minnesota and own it \u201cLock, Stock & Barrel.\u201d",
    context: "Posted on X, November 22, 2026, amplifying President Trump\u2019s latest remarks on Minnesota\u2019s Somali community.",
    reality: "No dataset reaches 95%. The Center for Immigration Studies\u2019 ACS analysis puts 81% of Somali immigrant households (89% of households with children) on at least one benefit; Minnesota\u2019s state demographer found 84% of Somali-ancestry individuals received assistance, mostly Medicaid (78%), with only 8% on public-assistance income. The community is ~108,000 people, about 2% of Minnesota, 95% of them U.S. citizens and 58% U.S.-born \u2014 and 72.2% of those 16+ are in the labor force (PolitiFact rated the companion \u201cdon\u2019t work\u201d claim Pants on Fire).",
    sources: [
      { label: "FactCheck.org \u2014 Probing Trump\u2019s Verbal Attack on Somalis (Dec 2025)", url: "https://www.factcheck.org" },
      { label: "Center for Immigration Studies \u2014 Somali Immigrants in Minnesota (Dec 2025)", url: "https://cis.org" },
      { label: "PolitiFact \u2014 Trump wrong that 92% of Minnesota Somalis don\u2019t work (Feb 2026)", url: "https://www.politifact.com" }
    ]
  },
  {
    who: "Laura Loomer",
    date: "November 21, 2026",
    claim: "\u201CAbdul El-Sayed is a Muslim Brotherhood operative. He signed a literal pledge in support of the Muslim Brotherhood, a designated Islamic terrorist organization.\u201D",
    context: "Posted on X, November 21, 2026, objecting to a possible White House meeting with Senator-elect Abdul El-Sayed.",
    reality: "No credible record shows El-Sayed is a member or operative of the Muslim Brotherhood, and he has repeatedly denied and disavowed it \u2014 on camera, \u201CSure, yeah, absolutely.\u201D The 2012 statement he is tied to backed Egypt\u2019s elected President Mohamed Morsi; PolitiFact and Bridge Michigan both concluded it was not a pledge to the Brotherhood as an organization, Bridge Michigan found no evidence of a pledge or ties, and PolitiFact rated the same \u201Cjihadist Muslim Brotherhood member\u201D claim \u201CPants on Fire\u201D during the campaign.",
    sources: [
      { label: "PolitiFact \u2014 El-Sayed Brotherhood fact checks (Oct 2026)", url: "https://www.politifact.com" },
      { label: "Bridge Michigan \u2014 fact check: no evidence of a pledge or ties", url: "https://www.bridgemi.com" },
      { label: "U.S. Department of State \u2014 Terrorist Designations of Muslim Brotherhood Chapters (Jan 13, 2026)", url: "https://www.state.gov" }
    ]
  },
  {
    who: "Alex Jones",
    date: "November 20, 2026",
    claim: "\u201CCHATGPT Confirms DHS/PENTAGON/FEMA Has Begun The National Forced Consolidation Of Emergency Food Stocks! Top Storable Food Companies Told To CEASE SALES TO THE AMERICAN PEOPLE Ahead Of A Major Foreseen Potential Crisis\u201D \u2014 and \u201Cour top food suppliers were ordered by the federal government to sell the remaining [food to the government].\u201D",
    context: "Posted on X, November 20, 2026, building on the Pentagon\u2019s real FORTRESS base-resilience program, amid a week of viral 90-day-blackout / stockpiling rumors that administration officials had publicly dismissed on November 15\u201316.",
    reality: "FORTRESS, announced September 30, 2026 (not \u201Cthree weeks\u201D before the post), is a plan for military bases to operate independently for 90 days \u2014 not an order to civilians and not a consolidation of the public food supply. No DHS/FEMA cease-sales order, company statement, or reputable report of one exists; the only source is Jones\u2019s own outlet. FEMA\u2019s Ready.gov guidance still says several days of food and water, and DHS Secretary Mullin (\u201CI\u2019m not stockpiling\u2026 panic\u2026 is unfounded,\u201D Nov 15) and Vice President Vance (\u201CWe don\u2019t see a crisis coming down,\u201D Nov 16) said the opposite of a foreseen-crisis food seizure on the record days earlier.",
    sources: [
      { label: "Ready.gov \u2014 Build A Kit", url: "https://www.ready.gov/kit" },
      { label: "CNN \u2014 Trump administration dismisses crisis fears, Nov 17, 2026", url: "https://www.cnn.com/2026/11/17/politics/vance-mullin-infrastructure-crisis-fears-intl-hnk" },
      { label: "The Despoiler \u2014 Fortress America, Fortress Pantry?", url: "https://despoiler.news/fortress-america-90-day-number" }
    ]
  },
  {
    who: "Mike Lindell",
    date: "November 19, 2026",
    claim: "\u201CWe\u2019ve uncovered thousands of examples of vote counts going BACKWARDS and hundreds of cases where reported votes exceed the number of voters\u201D \u2014 and \u201CTHEY STOLE TEXAS.\u201D",
    context: "Posted on X, November 19\u201320, 2026, announcing a class-action lawsuit against voting machine companies over the 2026 Texas midterm results.",
    reality: "9.85 million Texans voted out of ~19 million registered (51.6% turnout, below 2018) \u2014 no precinct reported more votes than voters, and the \u201C20 million found votes\u201D variant is arithmetically impossible. The marquee \u201Cbackwards\u201D count was a dropped digit in an NBC graphic (22,403 for 224,403), flagged on air and corrected within minutes. Governor Greg Abbott congratulated the Democratic winner of his own race, and both losing Texas Republicans conceded.",
    sources: [
      { label: "Lead Stories \u2014 KornackiCam fact check", url: "https://leadstories.com/hoax-alert/2026/11/fact-check-nbc-kornackicam-result-does-not-prove-fraud-talarico-briefly-shown-with-91-point-9-percent-of-tarrant-county-votes.html" },
      { label: "MEAWW \u2014 Did Texas find 20M new fraudulent votes?", url: "https://news.meaww.com/fact-check-did-texas-find-20m-new-fraudulent-votes-that-flipped-the-state-blue" },
      { label: "CandidDragon \u2014 How Texas Flipped Statewide in 2026", url: "https://candiddragon.com/texas-2026-midterm-turnout-oddity-why-its-being-questioned/" }
    ]
  },
  {
    who: "Marjorie Taylor Greene",
    date: "November 18, 2026",
    claim: "\u201CThe price of gas dropped after the election because you got whooped in the midterms BECAUSE YOU have been psychotically threatening to basically nuke Iran. So the market reacted.\u201D",
    context: "Posted on X, November 18, 2026.",
    reality: "Pump prices peaked September 21 at $4.478 (EIA) and fell for weeks before the election on the annual winter-blend switch, refinery output, and seasonal demand \u2014 a pattern GasBuddy\u2019s Patrick De Haan notes has repeated in the 30 days before nearly every election since 2006, and he calls the election framing \u2018a myth.\u2019 Crude\u2019s post-election drop was driven by expectations the Iran war would wind down \u2014 the opposite of the mechanism claimed.",
    sources: [
      { label: "IndyStar \u2014 Did midterm election results lower U.S. gas prices with \u2018blue wave\u2019?", url: "https://www.indystar.com/story/news/politics/2026/11/10/did-midterm-election-results-lower-us-gas-prices-with-blue-wave-usa-gas-prices-near-me-thanksgiving/92704225007/" },
      { label: "The Oklahoman \u2014 Gas prices are falling nationwide, but don\u2019t credit the election", url: "https://www.oklahoman.com/story/news/state/2026/11/12/gas-prices-in-oklahoma-falling-from-near-record-highs/92727987007/" },
      { label: "Energy News Beat \u2014 Gas Fell Below $4. The Slide Started in September.", url: "https://sandstonegroup.us/gas-fell-below-4-the-slide-started-in-september/" }
    ]
  },
  {
    who: "Marjorie Taylor Greene",
    date: "August 16, 2026",
    claim: "\u201CThey are discussing using nuclear weapons on Iran in strategy meetings. Yes you read that correctly. It\u2019s real. I\u2019m not speculating, I know.\u201D",
    context: "Posted on X, August 16, 2026.",
    reality: "No transcript, leaked memo, or official statement has ever supported this. It was not confirmed by the White House, the Pentagon, or any major news organization. The White House dismissed the claim as \u2018fake news.\u2019",
    sources: [
      { label: "The Raisina Hills — reporting the claim and its lack of corroboration", url: "https://theraisinahills.com/marjorie-taylor-greene-nuclear-weapons-iran-claim/" },
      { label: "WLT Report — White House response", url: "https://wltreport.com/2026/08/17/white-house-slams-marjorie-taylor-greene-for-spreading-fake-news-about-nuclear-option-in-iran/" }
    ]
  },
  {
    who: "Marjorie Taylor Greene",
    date: "May 2026",
    claim: "\u201CThose who refused COVID-19 vaccines and instead took \u2018horse paste\u2019 developed natural immunity\u201D — implying ivermectin would protect against hantavirus.",
    context: "Posted on X during an outbreak of hantavirus aboard the MV Hondius cruise ship.",
    reality: "Infectious disease experts say there is no evidence supporting ivermectin as a treatment for hantavirus, and warn that promoting it hinders public health efforts. No hantavirus cases were confirmed in the United States during the outbreak.",
    sources: [
      { label: "Enstarz — reporting the claim and expert pushback", url: "https://www.enstarz.com/articles/245157/20260508/marjorie-taylor-greene-sparks-outrage-debunked-hantavirus-cure-claim-despite-warnings.htm" }
    ]
  },
  {
    who: "Mike Lindell",
    date: "February 2021",
    claim: "\u201CDominion Voting Systems rigged the 2020 election for Joe Biden\u201D — claiming voting machines manipulated results to steal the election.",
    context: "Repeated across media appearances and in Lindell\u2019s self-produced \u2018documentary.\u2019",
    reality: "No evidence has ever supported this. Independent audits and paper-ballot recounts confirmed the results, and Trump\u2019s own attorney general found no evidence of machine fraud. A federal jury in Colorado ordered Lindell to pay $2.3 million to former Dominion employee Eric Coomer for defamation over the false claims.",
    sources: [
      { label: "Democracy Docket — the debunked Dominion conspiracy", url: "https://www.democracydocket.com/analysis/the-biggest-election-deniers-want-scotus-to-ban-voting-machines/" },
      { label: "TheWrap — Dominion\u2019s $1.3B defamation suit over the false claims", url: "https://www.thewrap.com/mike-lindell-dominion-lawsuit/" }
    ]
  },
  {
    who: "Laura Loomer",
    date: "September 2024",
    claim: "\u201CInteresting choice of earrings tonight, [Harris]\u201D — claiming Kamala Harris wore Nova H1 \u2018audio earrings\u2019 to be fed answers during the presidential debate.",
    context: "Posted on X on the night of the Harris\u2013Trump presidential debate.",
    reality: "The earrings were identified as Tiffany & Co. South Sea Pearl earrings, which Harris had worn at earlier public events. The Nova H1 design differs (it wraps around the earlobe), and earpieces were prohibited under the debate rules, which barred notes and props on stage.",
    sources: [
      { label: "Comic Sands — the claim, fact-checked", url: "https://www.comicsands.com/laura-loomer-harris-audio-earrings" }
    ]
  },
  {
    who: "Alex Jones",
    date: "2012\u20132022",
    claim: "\u201CThe Sandy Hook Elementary School shooting was a staged hoax, and the grieving parents were crisis actors.\u201D",
    context: "Repeated for years on Infowars. Jones admitted in court during the 2022 defamation trial that the attack was real.",
    reality: "The December 14, 2012 shooting in Newtown, Connecticut was real: 20 first graders and six educators were murdered. A Connecticut jury awarded roughly $965 million to the families, with punitive damages bringing it to about $1.4 billion; in October 2025 the U.S. Supreme Court declined to hear Jones\u2019s appeal, leaving the judgment in place.",
    sources: [
      { label: "Associated Press — Supreme Court rejects Jones\u2019s appeal, $1.4B judgment stands", url: "https://www.tricityrecordnm.com/articles/associated-press-new-mexico/supreme-court-rejects-alex-jones-appeal-of-1-4-billion-defamation-judgment-in-sandy-hook-shooting/" }
    ]
  }
];
