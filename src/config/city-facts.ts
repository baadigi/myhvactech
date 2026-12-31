// Local facts for the city pages, keyed by "<state-slug>/<city-slug>". Every rule,
// number and date links to the official page it came from and was opened on `checked`.
// If something could not be sourced it is left out; never write "no such law exists".
// Text supports [anchor](url) links. `{n}` becomes the live listing count.

export interface CityFacts {
  checked: string      // YYYY-MM-DD
  description: string  // meta description, 155 characters or fewer
  answer: string       // answer-first passage, 40 to 60 words
  localPrice?: string  // a published price from the same state or metro, if we have one
  sections: { h2: string; text: string[] }[]
  faqs: { q: string; a: string }[]
}

const ZONES = 'https://www.osti.gov/servlets/purl/1893981'
const noaa = (id: string) => `https://www.ncei.noaa.gov/data/normals-annualseasonal/1991-2020/access/${id}.csv`
const TDLR = 'https://www.tdlr.texas.gov/acr/contractor-apply.htm'
const TDLR_LOOKUP = 'https://www.tdlr.texas.gov/LicenseSearch/'
const C20 = 'https://www.cslb.ca.gov/about_us/library/licensing_classifications/Licensing_Classifications_Detail.aspx?Class=C20'
const CSLB_LOOKUP = 'https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx'
const DOE_LIFE = 'https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/ARC_Business_Case.pdf'

export const CITY_FACTS: Record<string, CityFacts> = {
  'texas/dallas': {
    checked: '2026-12-31',
    description: 'Need a commercial HVAC contractor in Dallas, TX? Compare {n} by Google rating and system type. Replacements need a city permit and a Texas license.',
    answer: 'Compare {n} commercial HVAC contractors in Dallas, TX by Google rating and the systems they work on. Replacing a unit takes a Commercial Mechanical Permit from the City of Dallas, pulled by a registered air conditioning contractor. For larger equipment, ask for a Texas Class A license, which covers any size of unit.',
    localPrice: 'One contractor serving Dallas-Fort Worth publishes $360 to $520 a year to maintain a single 3 to 5 ton rooftop unit with two visits, and $520 to $780 with four.',
    sections: [
      {
        h2: 'Do you need a permit to replace a commercial HVAC unit in Dallas?',
        text: [
          'Yes. The City of Dallas requires a [Commercial Mechanical Permit](https://dallascityhall.com/departments/sustainabledevelopment/guide/Pages/default.aspx) for “installing, replacing, or modifying” heating, ventilation and air conditioning systems. Only a registered air conditioning contractor can pull it, so the company you hire should do this and not you.',
          'The same city guide lists an inspection fee of $125 per trade. A rooftop swap that also needs new wiring or gas work can involve more than one trade, so ask each bidder which permits and inspections the price includes.',
        ],
      },
      {
        h2: 'What license should a Dallas commercial HVAC contractor have?',
        text: [
          `A Texas air conditioning and refrigeration contractor license from the state licensing department, TDLR. Class matters: [Class A lets the holder work on any size of unit](${TDLR}), so it is the one to ask for on large rooftop units and chillers.`,
          `Type the company or license number into [the TDLR license search](${TDLR_LOOKUP}) before you sign. It shows active licenses only, so a missing result is a reason to stop and ask.`,
        ],
      },
      {
        h2: 'How does Dallas weather affect a commercial HVAC system?',
        text: [
          `Cooling is the bigger job. Dallas County is in [climate zone 2A, hot and humid](${ZONES}), and Love Field averages [3,125 cooling degree days a year against 1,992 heating degree days](${noaa('USW00013960')}). Degree days measure how much cooling or heating the weather calls for.`,
          'Book the main visit for early spring: coils, refrigerant leak check, belts and condensate drains. Humid air makes a unit shed a lot of water, and a blocked drain on a flat roof soon becomes a ceiling leak. Add a shorter heating check in the fall.',
        ],
      },
    ],
    faqs: [
      { q: 'When should you schedule commercial HVAC maintenance in Dallas?', a: 'Book the main cooling visit for February or March and a heating check for October. Love Field averages 3,125 cooling degree days a year, well above its 1,992 heating degree days, so the long cooling season is what wears equipment out. Early booking also avoids the first hot weeks, when repair calls fill contractors’ schedules. Rooftop units should have filters, coils and drains checked every quarter.' },
      { q: 'Who offers industrial HVAC maintenance in Dallas, TX?', a: 'Start with the table of systems above and pick companies that list the equipment your plant has, such as chillers, boilers or large rooftop units. Then ask three questions: which local plants they maintain now, whether they hold a Texas Class A license, and how they work around production hours. Warehouses and factories often need work done on nights or weekends, so get that rate in writing too.' },
    ],
  },

  'california/san-diego': {
    checked: '2026-12-31',
    description: 'Need a commercial HVAC contractor in San Diego, CA? Compare {n} by Google rating, then check the C-20 license, permit and 400 lb roof rule.',
    answer: 'Compare {n} commercial HVAC contractors in San Diego, CA by Google rating and the systems they work on. The city requires a mechanical permit to install, replace or repair equipment, and units over 400 pounds need structural calculations. The company should hold a California C-20 license, which you can check online in a minute.',
    sections: [
      {
        h2: 'Do you need a permit to replace a rooftop unit in San Diego?',
        text: [
          'Yes. San Diego says heating and cooling equipment may not be “installed, altered, replaced or repaired” [without a mechanical permit](https://www.sandiego.gov/development-services/permits/mechanical-permit). That covers a straight swap as well as a new system.',
          'Weight adds a step. The city’s [bulletin IB-103](https://www.sandiego.gov/sites/default/files/dsdib103.pdf) asks for structural calculations when equipment weighs more than 400 pounds, and many commercial rooftop units do. Ask bidders whether the engineer’s fee is in their price.',
        ],
      },
      {
        h2: 'Does your San Diego building have to report its energy use?',
        text: [
          'If it is a commercial building over 50,000 square feet, yes. The city’s [Building Energy Benchmarking Ordinance](https://www.sandiego.gov/benchmark) asks owners to report energy use every year by June 1.',
          'Heating and cooling is usually one of the largest lines in that report. A contractor who logs readings at each visit makes the yearly report easier and shows you which unit is dragging the score down.',
        ],
      },
      {
        h2: 'What does coastal air do to HVAC equipment in San Diego?',
        text: [
          `It shortens its life. The US Department of Energy says rooftop units usually last 15 to 20 years, but [closer to 10 years in highly corrosive environments](${DOE_LIFE}). Near the water, ask for coated coils on a new unit and coil rinsing at every visit.`,
          `The weather itself is gentle. The airport averages [893 cooling and 990 heating degree days a year](${noaa('USW00023188')}), so units run at part load for much of the year. That makes the economizer, the damper that cools with outside air, the part most worth testing.`,
        ],
      },
      {
        h2: 'What license does a San Diego HVAC contractor need?',
        text: [
          `A California [C-20 license](${C20}), for warm-air heating, ventilating and air-conditioning. Look the company up on [the state license board’s site](${CSLB_LOOKUP}). The result shows whether the license is active, the bond, and the workers’ compensation status.`,
          'Retail, office and wholesale buildings can also ask about [SDG&E’s business equipment incentives](https://www.sdge.com/businesses/savings-center/rebates-incentives/non-lighting-rebates) before ordering.',
        ],
      },
    ],
    faqs: [
      { q: 'What HVAC companies in San Diego are known for good maintenance and tune-ups?', a: 'The companies above are sorted by number of Google reviews, with the rating beside each one. Read past the score: look for reviews from property managers, restaurants or offices that mention rooftop units and repeat visits. Then ask two or three companies for a sample visit report from a building like yours. A good one lists readings for each unit, photos, and what needs attention next.' },
      { q: 'When should you schedule commercial HVAC maintenance in San Diego?', a: 'Spread it through the year. San Diego’s airport averages almost the same heating and cooling need, 990 and 893 degree days, so there is no single peak to prepare for. Quarterly visits suit rooftop units, with filters, coils and drains checked each time. Within a mile or two of the ocean, add a coil rinse to every visit, because salt is a bigger threat here than heat.' },
    ],
  },

  'california/san-jose': {
    checked: '2026-12-31',
    description: 'Need a commercial HVAC contractor in San Jose, CA? Compare {n} by Google rating. New 2026 energy rules change small rooftop swaps, so ask first.',
    answer: 'Compare {n} commercial HVAC contractors in San Jose, CA by Google rating and the systems they work on. Replacing equipment needs a city mechanical permit. Since January 2026, small rooftop units also have to meet California’s 2025 Energy Code, so a like-for-like swap may no longer be allowed. Ask bidders how they will comply.',
    sections: [
      {
        h2: 'Can you still replace a small rooftop unit like for like in San Jose?',
        text: [
          'Often not. For permits applied for from January 1, 2026, [California’s 2025 Energy Code](https://www.energy.ca.gov/sites/default/files/2026-07/CEC-400-2025-010-F.pdf) sets new rules for single-zone rooftop units under 65,000 Btu per hour, roughly 5 tons. In San Jose’s climate zone, stores, schools, offices and libraries need either a heat pump with an economizer, or an air conditioner with a variable speed fan and economizer.',
          'There is an exception when the change would overload the building’s main electrical service, and an engineer has to show the calculation. State air rules also limit [new air conditioners to refrigerants with a warming potential below 750](https://ww2.arb.ca.gov/our-work/programs/california-significant-new-alternatives-policy-snap/air-conditioning-equipment), so older-refrigerant equipment is off the table.',
        ],
      },
      {
        h2: 'What permits does a commercial HVAC replacement need in San Jose?',
        text: [
          'A [mechanical permit](https://www.sanjoseca.gov/businesses/development-services-permit-center/start-your-project/mechanical-projects), for installation or replacement. The city’s instant online permits [are not open to commercial buildings](https://www.sanjoseca.gov/business/development-services-permit-center/online-permits-at-sjpermits-org/building-online-permits) for this work, so allow time for plan review.',
          'Roof equipment also follows [a weight chart](https://www.sanjoseca.gov/businesses/development-services-permit-center/start-your-project/equipment-suspended-or-mounted-on-roofs-floors-or-walls), even for like-for-like swaps. Above 400 pounds, a licensed engineer or architect has to prepare plans and calculations. A unit that stands taller than the parapet or roof screen needs planning clearance as well.',
        ],
      },
      {
        h2: 'Does your San Jose building have to report energy and water use?',
        text: [
          'Yes, if it is a nonresidential building of 20,000 square feet or more. San Jose’s [Building Performance Ordinance](https://www.sanjoseca.gov/your-government/departments-offices/energy/climate-smart-san-jose/energy-and-water-building-performance-ordinance) wants a full year of data by May 1. The report due May 1, 2027 covers 2026.',
          'Each year a group of those buildings also has to [prove it is efficient or act to improve](https://www.sanjoseca.gov/your-government/departments-offices/energy/climate-smart-san-jose/energy-and-water-building-performance-ordinance/beyond-benchmarking). Audits, retuning existing equipment and targeted upgrades all count, so check your year before you spend on new units.',
        ],
      },
      {
        h2: 'What should a San Jose maintenance plan focus on?',
        text: [
          `Heating and fresh-air controls. The airport averages [2,184 heating degree days a year and only 624 cooling](${noaa('USW00023293')}), so economizers can cool many buildings with outside air for much of the year. If the damper sticks, you pay for cooling you did not need.`,
          `Hire a company with a California [C-20 license](${C20}) and confirm it is active on [the state license board’s lookup](${CSLB_LOOKUP}).`,
        ],
      },
    ],
    faqs: [
      { q: 'Who does commercial HVAC maintenance in San Jose?', a: 'Many of the companies listed above do. The systems table shows which ones list rooftop units, VRF, chillers or boilers on their profile. Call two or three and ask who will do the visits, whether economizer testing is part of the plan, and whether the report gives you readings you can use for the city’s yearly energy filing. Buildings of 20,000 square feet or more need that data by May 1.' },
      { q: 'When should you schedule commercial HVAC maintenance in San Jose?', a: 'Book the main heating visit for September or October and a cooling visit for April. San Jose’s weather calls for about three times as much heating as cooling, by degree days, so the fall visit does the heavier work. Rooftop units still need filters, coils and drains checked every quarter. If your building files the city energy report, a spring visit also lets you fix problems before the May 1 deadline.' },
    ],
  },

  'texas/san-antonio': {
    checked: '2026-12-31',
    description: 'Need a commercial HVAC contractor in San Antonio, TX? Compare {n} by Google rating. Check the state license, city registration and CPS rebates.',
    answer: 'Compare {n} commercial HVAC contractors in San Antonio, TX by Google rating and the systems they work on. The city requires a permit to replace mechanical equipment, and the contractor’s state license must be registered with the city to get one. CPS Energy pays incentives on efficient commercial cooling, so ask before you order.',
    localPrice: 'Two Texas contractors publish prices: one in Midland charges $85 per ton a year with a $450 minimum per unit, and one serving Dallas-Fort Worth charges $360 to $520 for a single 3 to 5 ton rooftop unit with two visits.',
    sections: [
      {
        h2: 'Can you get a rebate on commercial HVAC in San Antonio?',
        text: [
          'Yes, if the building has a commercial or industrial electric account with CPS Energy. On December 31, 2026, its [commercial program](https://commercial-savenow.cpsenergy.com/c-i/info) listed $350 per kilowatt saved for packaged cooling or controls and $525 for chillers, plus $0.05 per kilowatt-hour, up to 75% of the project cost.',
          'Programs like this usually need approval before the work starts, and rates change with the program year. Have your contractor confirm the current terms with CPS Energy before you sign a purchase order.',
        ],
      },
      {
        h2: 'Do you need a permit to replace a commercial HVAC unit in San Antonio?',
        text: [
          'Yes. [City code section 10-6](https://docsonline.sanantonio.gov/DSDUploads/2024Ch10Building-RelatedCodesFinal.pdf) requires a permit to “convert or replace” a mechanical system. Swapping a motor or valve does not need one when a licensed mechanical contractor does it.',
          'If a unit fails in July you do not have to wait. For emergency replacements the code lets the contractor start work and send in the permit application within the next business day.',
        ],
      },
      {
        h2: 'What license and registration should a San Antonio HVAC contractor have?',
        text: [
          `Two things. The state license comes from TDLR, and [Class A covers any size of unit](${TDLR}). Then the contractor has to [register that license with the city](https://www.sa.gov/Directory/Departments/DSD/Contractor/Mechanical) every year, with proof of insurance, to be able to pull a permit.`,
          `Check the first on [the TDLR license search](${TDLR_LOOKUP}). For the second, ask for the city registration. A company from out of town may hold one and not the other.`,
        ],
      },
      {
        h2: 'How does San Antonio weather affect commercial cooling?',
        text: [
          `Expect a long season. San Antonio is in [hot-humid climate zone 2A](${ZONES}), and its airport averages [3,148 cooling degree days a year, more than twice its 1,438 heating degree days](${noaa('USW00012921')}).`,
          'Compressors and condenser coils carry most of that load. Dirty coils make a unit run longer for the same cooling, so quarterly cleaning pays back faster here than in a mild city. Winter work can be a single short heating check.',
        ],
      },
    ],
    faqs: [
      { q: 'When should you schedule commercial HVAC maintenance in San Antonio?', a: 'Book the main cooling visit for late winter, before March, and a short heating check for November. San Antonio’s airport averages 3,148 cooling degree days a year and 1,438 heating, so cooling equipment does more than twice the work. Coils, filters and condensate drains should be checked every quarter. If you plan to replace a unit, use the cooler months, when you can wait for the permit and rebate paperwork.' },
      { q: 'What happens if a commercial AC unit fails in San Antonio in summer?', a: 'Call a company that offers emergency service and ask for its arrival time and after-hours rate before you agree. If the unit has to be replaced at once, city code allows the work to start and the permit application to follow within the next business day. That is for real emergencies. Keep photos and the contractor’s written notes, and ask for the permit number once it is issued.' },
    ],
  },

  'massachusetts/boston': {
    checked: '2026-12-31',
    description: 'Need a commercial HVAC contractor in Boston, MA? Compare {n} by Google rating. Systems of 10 tons or more need a state refrigeration license.',
    answer: 'Compare {n} commercial HVAC contractors in Boston, MA by Google rating and the systems they work on. Massachusetts requires a refrigeration license for work on systems of 10 tons or more. Boston splits permits by trade, and buildings of 20,000 square feet or more must report energy use to the city each May.',
    sections: [
      {
        h2: 'What does Boston’s BERDO law mean for your heating and cooling?',
        text: [
          'It puts a price on emissions. [BERDO](https://www.boston.gov/departments/environment/berdo) covers nonresidential buildings of 20,000 square feet or more. Owners report last year’s energy and water use by May 15.',
          'Emissions limits apply too: from 2025 for nonresidential buildings of 35,000 square feet or more, and from 2030 for those between 20,000 and 35,000. Going over costs [$234 for each metric ton](https://www.boston.gov/sites/default/files/file/2024/02/Complying%20with%20BERDO%20Emissions%20Standards.pdf). An old boiler is often the largest single source, so price that payment into any repair-or-replace decision.',
        ],
      },
      {
        h2: 'What license does a commercial HVAC contractor need in Boston?',
        text: [
          'It depends on the size of the system and the kind of work. Massachusetts requires [a refrigeration license](https://www.mass.gov/how-to/apply-for-an-apprentice-refrigeration-license) to install, repair, replace or maintain air conditioning systems of 10 tons or more. The company itself needs [a refrigeration contractor license](https://www.mass.gov/how-to/apply-for-a-refrigeration-contractor-license).',
          'Ductwork is separate: everyone doing [sheet metal work needs a current license](https://www.mass.gov/doc/sheet-metal-regulatory-reminders/download). You can check a refrigeration license on [the state’s lookup page](https://www.mass.gov/how-to/check-a-license-issued-by-the-office-of-public-safety-and-inspections-opsi).',
        ],
      },
      {
        h2: 'Which permits does a rooftop unit replacement need in Boston?',
        text: [
          'Usually more than one, because Boston issues permits by trade. Ductwork needs [a sheet metal permit](https://www.boston.gov/permitting/permits/sheet-metal-permit), gas-fired equipment needs [a gas permit](https://www.boston.gov/permitting/permits/gas-permit), and wiring needs [an electrical permit](https://www.boston.gov/permitting/permits/electrical-permit).',
          'If a crane will stand in the street, add [a street occupancy permit](https://www.boston.gov/permitting/permits/street-occupancy-permit) and apply at least seven business days ahead. Ask who files each permit and put the crane date in the contract.',
        ],
      },
      {
        h2: 'How should you plan maintenance for a Boston winter?',
        text: [
          `Put heating first. Logan Airport averages [5,545 heating degree days a year against 802 cooling](${noaa('USW00014739')}), nearly seven to one. Boilers, burners and freeze protection deserve the longest visit, in September or early October.`,
          'If you are thinking about heat pumps, [Mass Save’s commercial program](https://www.masssave.com/en/Rebates-and-Incentives/Business/air-source-heat-pumps) requires a commitment letter before installation. Check the 2027 terms before you order equipment.',
        ],
      },
    ],
    faqs: [
      { q: 'When should you schedule commercial HVAC maintenance in Boston?', a: 'Book the heating visit for September and the cooling visit for April or May. Logan Airport averages 5,545 heating degree days a year and only 802 cooling, so a boiler or heating fault in January is the failure to prevent. Rooftop units still need filters, coils and drains checked every quarter. Buildings covered by BERDO can use the spring visit to gather readings before the May 15 report.' },
      { q: 'Does a small commercial AC unit need a licensed contractor in Boston?', a: 'The state refrigeration license applies to systems of 10 tons or more, so a small split system can fall below it. Other rules still apply: ductwork needs a licensed sheet metal worker, gas and electrical work need their own licensed trades, and Boston permits go to licensed contractors. Ask which license covers each part of the job, and get the numbers in writing with the quote.' },
    ],
  },

  'indiana/indianapolis': {
    checked: '2026-12-31',
    description: 'Need a commercial HVAC contractor in Indianapolis, IN? Compare {n} by Google rating. Indiana has no state license, so check the city’s list.',
    answer: 'Compare {n} commercial HVAC contractors in Indianapolis, IN by Google rating and the systems they work on. Indiana does not license HVAC contractors at the state level, so Indianapolis does it, and the city publishes the list. Any heating, cooling or refrigeration construction work on a commercial building needs a city permit.',
    sections: [
      {
        h2: 'Is a commercial HVAC license required in Indianapolis?',
        text: [
          'Yes, from the city. [Indianapolis explains](https://www.indy.gov/activity/contractor-licenses) that Indiana has no state license for HVAC contractors and leaves it to each municipality. A business needs the city license to install, replace, service or repair heating, cooling and refrigeration equipment.',
          'Check the company on [the city’s licensed contractor list](https://www.indy.gov/activity/licensed-contractors). Lawrence, Beech Grove, Speedway and Southport are outside this license, so ask those towns directly if your building is there.',
        ],
      },
      {
        h2: 'Do you need a permit to replace HVAC equipment in Indianapolis?',
        text: [
          'Yes. The city says [“any construction activity related to a heating, venting, air conditioning, or refrigeration system requires a permit.”](https://www.indy.gov/activity/commercial-development-permits)',
          'The state is more relaxed. Commercial projects can need a state design release, but [Indiana’s rules](https://iar.iga.in.gov/code/2025/675/12) exempt replacing mechanical equipment with a similar type and rating in the same place. Move the unit or go up in size and that exemption may no longer fit, so settle the size before you apply.',
        ],
      },
      {
        h2: 'Does Indianapolis make buildings report energy use?',
        text: [
          'Not now. The city’s [benchmarking program is voluntary](https://www.indy.gov/activity/benchmarking-and-transparency) and open to buildings of all sizes. Older city documents still describe fines, and those are out of date.',
          'Joining can still help. A year of energy data shows whether a unit is worth repairing, and gives bidders something firmer than a guess at the load.',
        ],
      },
      {
        h2: 'What does Indianapolis weather mean for HVAC maintenance?',
        text: [
          `Both seasons matter, and winter matters more. The airport averages [5,250 heating degree days and 1,139 cooling degree days a year](${noaa('USW00093819')}). Gas burners and heat exchangers should be checked in September, and coils and refrigerant in April.`,
          'Planning a replacement? AES Indiana’s 2026 window for [business HVAC rebates](https://www.aesindiana.com/prescriptive-rebates) closed on December 15, 2026. Ask your contractor whether the 2027 form is out before you order.',
        ],
      },
    ],
    faqs: [
      { q: 'When should you schedule commercial HVAC maintenance in Indianapolis?', a: 'Book heating work for September and cooling work for April. The airport averages 5,250 heating degree days and 1,139 cooling degree days a year, so the fall visit protects you from the more likely and more costly failure. Rooftop units need filters, coils and drains checked every quarter in between. Fix anything found in September before November, when contractors get busy with no-heat calls.' },
      { q: 'How do you check an HVAC contractor’s license in Indiana?', a: 'Ask the city or town, not the state. Indiana has no statewide HVAC contractor license. In Indianapolis the Department of Business and Neighborhood Services licenses HVAC contractors and posts the current list online. Each licensed business must have at least one license holder who has passed the exam. If your building is in Lawrence, Beech Grove, Speedway or Southport, check with that municipality, because the Indianapolis license does not cover it.' },
    ],
  },

  'nevada/las-vegas': {
    checked: '2026-12-31',
    description: 'Need a commercial HVAC contractor in Las Vegas, NV? Compare {n} by Google rating. City or county permit? It depends on the address.',
    answer: 'Compare {n} commercial HVAC contractors in Las Vegas, NV by Google rating and the systems they work on. The contractor needs a Nevada C-21 license. Check the address before applying for a permit: the whole Strip is in unincorporated Clark County, not the city, and the county requires a permit even for an equal swap.',
    sections: [
      {
        h2: 'Who issues HVAC permits in Las Vegas, the city or the county?',
        text: [
          'It depends which side of the line the building is on. [The entire Strip is in unincorporated Clark County](https://clarkcountynv.gov/adobe/assets/urn:aaid:aem:f62600b8-8219-4fe7-9003-90c5a584ca37/original/as/cc-govt.pdf), so those permits come from the county. Buildings inside city limits go through the City of Las Vegas.',
          'The county is blunt about replacements: [“All change outs require a permit and inspection of the final installation,”](https://www.clarkcountynv.gov/government/departments/building___fire_prevention/how-do-i) even one equal unit for another. The city lists [exact HVAC change-outs](https://files.lasvegasnevada.gov/building-safety/OnlinePermits-no-plans.pdf) among the permits you can get online without plans.',
        ],
      },
      {
        h2: 'Can you still use evaporative cooling in a Las Vegas building?',
        text: [
          'Not in most new commercial projects. The [Las Vegas Valley Water District](https://www.lvvwd.com/assets/pdf/service-rules-chapter3.pdf) will not serve a new development with evaporative cooling unless it met a set of deadlines that began with a permit application by September 1, 2023. [Its definition](https://www.lvvwd.com/assets/pdf/service-rules-chapter1.pdf) includes cooling towers as well as swamp coolers.',
          'Existing buildings can replace a permitted system if the evaporative load does not grow and the Southern Nevada Water Authority approves it first. If your building has a cooling tower, get that approval before you order the replacement.',
        ],
      },
      {
        h2: 'What license should a Las Vegas HVAC contractor have?',
        text: [
          'A Nevada [C-21 refrigeration and air-conditioning license](https://www.leg.state.nv.us/NAC/NAC-624.html). It has parts: C-21b is air conditioning, C-21c is sheet metal, and C-21f is chilled and hot water systems. A company with only one part may not be able to do all of a chiller or duct job.',
          'Look the company up with [the Nevada State Contractors Board](https://app.nvcontractorsboard.com/Clients/NVSCB/Public/ContractorLicenseSearch/ContractorLicenseSearch.aspx) and read which classes are listed.',
        ],
      },
      {
        h2: 'How hard does the desert work a rooftop unit?',
        text: [
          `Very. The airport averages [3,720 cooling degree days a year](${noaa('USW00023169')}), about twice its 1,836 heating degree days. A roof in July is far hotter than the weather report, and dust loads up filters and coils.`,
          'Ask for coil cleaning before May and again in mid-summer, and check filters monthly from June to September. Test capacitors and contactors in spring, since heat is hard on electrical parts.',
        ],
      },
    ],
    faqs: [
      { q: 'When should you schedule commercial HVAC maintenance in Las Vegas?', a: 'Get the main cooling visit done in March or April. The airport averages 3,720 cooling degree days a year, and once summer starts, a failed unit is an emergency and not an inconvenience. Ask for a second coil and filter visit in July, then a short heating check in October. For restaurants, casinos and server rooms that never shut down, agree on response times in writing before June.' },
      { q: 'Do casinos and resorts on the Strip need a separate HVAC permit each time?', a: 'Not always. Clark County offers resort hotels an Annual Facility Permit that covers some routine interior work, and like-for-like HVAC unit replacement is on its list. It does not cover exterior work, so do not assume it includes rooftop equipment. Other buildings need a permit and a final inspection for each change-out. Ask the county building department which route fits your property.' },
    ],
  },

  'new-mexico/albuquerque': {
    checked: '2026-12-31',
    description: 'Need a commercial HVAC contractor in Albuquerque, NM? Compare {n} by Google rating. Check for an MM-3 or MM-98 license and a city permit.',
    answer: 'Compare {n} commercial HVAC contractors in Albuquerque, NM by Google rating and the systems they work on. Look for a New Mexico MM-3 or MM-98 mechanical license. The city requires a permit for heating and cooling equipment. At about 5,300 feet, ask every bidder to size new units for altitude as well as heat.',
    sections: [
      {
        h2: 'What should you ask about altitude before buying HVAC in Albuquerque?',
        text: [
          `Ask whether the capacity on the quote is corrected for elevation. The airport weather station sits at [about 5,310 feet](${noaa('USW00023050')}). Thinner air carries less heat, so a unit delivers less than its sea-level rating, and gas burners may need different parts.`,
          'The city plans for this in its own buildings: its [design standards](https://cabq.gov/municipaldevelopment/documents/cip-building-design-standards-2023-rev-15.pdf) call for high-altitude orifice kits and factory hail guards. Those standards apply to city projects, not yours, but they make a good checklist for a private one.',
        ],
      },
      {
        h2: 'What license does an Albuquerque HVAC contractor need?',
        text: [
          'A state license from the Construction Industries Division. [MM-3 covers heating, ventilation and air conditioning](https://rld.nm.gov/wp-content/uploads/2022/03/14.6.6_Classifications-and-Scopes_APPROVEDdb.pdf), including packaged units, evaporative coolers and ductwork. MM-98 covers all mechanical work. Boilers, chilled water and cooling towers fall under MM-4 or MM-98.',
          'Search the company on [the state’s license lookup](https://public.psiexams.com/search.jsp) and match the class to your equipment.',
        ],
      },
      {
        h2: 'Do you need a permit for commercial HVAC work in Albuquerque?',
        text: [
          'Yes. The city lists heating and cooling among the projects that [require a plumbing and mechanical permit](https://cabq.gov/planning/building-safety-division/permits), and says a licensed contractor has to install equipment or ductwork.',
          'Replacing a part inside a unit [can be exempt](https://www.cabq.gov/planning/documents/2024-uac-adopted.pdf). Replacing the whole unit is not on the exempt list, so plan on a permit and confirm with the Building Safety Division if you are unsure.',
        ],
      },
      {
        h2: 'Which season is harder on Albuquerque equipment?',
        text: [
          `Winter, by the numbers. The airport averages [3,996 heating degree days a year and 1,438 cooling](${noaa('USW00023050')}). Give burners and heat exchangers a full check in September, and start cooling equipment in April.`,
          'Business customers can also look at PNM’s [retrofit rebate program](https://pnmenergyefficiency.com/retrofit-rebate), which covers efficient packaged and split cooling, heat pumps and chillers. Swamp coolers are not included.',
        ],
      },
    ],
    faqs: [
      { q: 'When should you schedule commercial HVAC maintenance in Albuquerque?', a: 'Book heating work for September and cooling start-up for April. The airport averages 3,996 heating degree days and 1,438 cooling degree days a year. Evaporative coolers need their own schedule: start-up and new pads in spring, then draining and covering before the first freeze. Rooftop units should have filters, coils and drains checked every quarter, and more often on dusty sites or after spring winds.' },
      { q: 'Who services evaporative coolers on commercial buildings in Albuquerque?', a: 'Contractors with a New Mexico MM-3 license, which covers evaporative cooling units along with packaged units and ductwork, or an MM-98 license for all mechanical work. Ask the companies above whether they service your make and whether pads, pumps and winter shut-down are part of the plan. If you are thinking of switching to refrigerated air, ask for both prices, plus any electrical upgrade the change needs.' },
    ],
  },

  'georgia/columbus': {
    checked: '2026-12-31',
    description: 'Need a commercial HVAC contractor in Columbus, GA? Compare {n} by Google rating. A new unit needs a city permit and a Georgia Class II license.',
    answer: 'Compare {n} commercial HVAC contractors in Columbus, GA by Google rating and reviews. The city requires a permit to replace a mechanical system and charges $75 per unit. For larger commercial equipment, the company needs a Georgia Conditioned Air Class II license, because Class I stops at 60,000 BTU of cooling, or 5 tons.',
    sections: [
      {
        h2: 'Do you need a permit to replace a commercial HVAC unit in Columbus?',
        text: [
          'Yes. [The city code](https://library.municode.com/ga/columbus/codes/code_of_ordinances?nodeId=PTIICOOR_CH8BU_ARTIIIBUCO_S8-14.4PE) requires a permit to “remove, convert or replace” any mechanical system it regulates. The [Inspections and Code Department](https://columbusga.gov/InsCode) issues it, and [the fee schedule](https://resources.columbusga.gov/inscode/Forms/ScheduleOfFees.pdf) lists heating and cooling work at $75 per unit.',
          'If a unit fails and cannot wait, the code lets the work go ahead, but the permit application is due within the next working business day. Starting other work without a permit adds a penalty equal to the full permit fee.',
        ],
      },
      {
        h2: 'What license should a Columbus commercial HVAC contractor have?',
        text: [
          'A Georgia Conditioned Air Contractor license, and the class matters. [Class II has no limit on project size or equipment type](https://sos.ga.gov/page/board-conditioned-air-faq), apart from installing boilers. Class I covers residential and light commercial systems of 60,000 BTU of cooling or less.',
          'Many rooftop units are bigger than that, so ask for Class II by name. You can look the company up in [the state license search](https://goals.sos.ga.gov/GASOSOneStop/s/licensee-search). Boiler installation is licensed by a different state office, so ask who will do it.',
        ],
      },
      {
        h2: 'Can you get a rebate on a new rooftop unit in Columbus?',
        text: [
          'You may, if Georgia Power is your electric provider. Its [2026 to 2028 business program](https://www.georgiapower.com/content/dam/georgia-power/pdfs/programs/ceep/57401_GP_Commercial_26-28_Heating_and_Cooling_v05_Release_Web.pdf) lists $60 a ton for packaged units from 65,000 to under 135,000 Btu per hour, $50 a ton up to 240,000, and $40 a ton up to 760,000.',
          'The unit has to meet a minimum efficiency for its size, and the rebate is capped at half the equipment cost. Ask each bidder to quote a qualifying model next to the standard one, so you can see what the rebate really saves.',
        ],
      },
      {
        h2: 'How does Columbus weather affect a commercial HVAC system?',
        text: [
          `Cooling leads, but heating still counts. Muscogee County is in [climate zone 3A, warm and humid](${ZONES}), and the airport averages [2,534 cooling degree days a year against 1,942 heating degree days](${noaa('USW00093842')}). Degree days measure how much cooling or heating the weather calls for.`,
          'Humidity makes drains matter as much as refrigerant. Ask for drain pans and lines to be cleared at every visit, and for the heating side to be tested in the fall and not left for the first cold morning.',
        ],
      },
    ],
    faqs: [
      { q: 'Which commercial HVAC maintenance companies in Columbus, GA have good reviews?', a: 'The companies above are sorted by number of Google reviews, with the rating beside each one. A high score from only a few reviews tells you less than a slightly lower score from hundreds. Read what offices, restaurants and property managers say, since many reviews come from homeowners. Then check that the company holds a Georgia Class II license and ask for two commercial customers you can call.' },
      { q: 'When should you schedule commercial HVAC maintenance in Columbus, GA?', a: 'Book cooling work for March or April and heating work for October. The airport averages 2,534 cooling degree days a year and 1,942 heating degree days, so both seasons need a proper visit. Rooftop units should also have filters, coils and drains checked every quarter. Restaurants and dusty sites need filter changes more often, so ask the contractor to set the schedule by building and not by habit.' },
    ],
  },

  'florida/miami': {
    checked: '2026-12-31',
    description: 'Need a commercial HVAC contractor in Miami, FL? Compare {n} by Google rating, then check the state license class, permit and hurricane rules.',
    answer: 'Compare {n} commercial HVAC contractors in Miami, FL by Google rating and reviews. A unit replacement needs a city permit, and rooftop equipment must be secured to the structure under hurricane rules. For any system over 25 tons of cooling, hire a Florida Class A air conditioning contractor or a mechanical contractor.',
    localPrice: 'For another Florida example, one contractor in Pinellas County publishes $500 to $1,200 a year for a small building with one or two units.',
    sections: [
      {
        h2: 'Do you need a permit to replace a commercial AC unit in Miami?',
        text: [
          'Yes. The City of Miami lists air conditioning change-outs among its typical [Easy Permits](https://www.miami.gov/Permits-Construction/Get-an-Easy-Permit), a faster route for small jobs that need no plan review. Its mechanical Easy Permits cover “like for like” replacements only, so ask which permit applies if the new unit is a different size or type.',
          'An Easy Permit is not available when the work is part of a master building permit that is still open. Check your address too: many buildings with a Miami mailing address sit in another city or in the county, and those have their own permit offices.',
        ],
      },
      {
        h2: 'What do hurricane rules mean for rooftop units in Miami?',
        text: [
          'Every rooftop unit and its supports must be secured to the structure to meet the hurricane-zone wind loads. The [Florida Building Code edition that took effect on December 31, 2026](https://codes.iccsafe.org/content/FLBC2026V1.0/chapter-15-roof-assemblies-and-rooftop-structures) also bans wood “sleepers”, the loose timbers some older units rest on.',
          'Ask bidders to show the new curb or stand and the anchoring as separate lines. Before each storm season, have someone check that access panels, straps and fasteners are tight and not rusted through.',
        ],
      },
      {
        h2: 'What license does a Miami commercial HVAC contractor need?',
        text: [
          '[Florida law](http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0400-0499/0489/Sections/0489.105.html) sets two air conditioning classes. Class A has no size limit. Class B stops at 25 tons of cooling and 500,000 Btu of heating in any one system. A mechanical contractor license has no size limit either.',
          'Use “Verify a License” on [the state’s licensing site](https://www.myfloridalicense.com) and match the class to your equipment before you compare prices.',
        ],
      },
      {
        h2: 'Does your Miami building have to report its energy use?',
        text: [
          'Yes, if it is a covered commercial property in the City of Miami with more than 20,000 square feet. [Building Efficiency 305](https://www.benchmark305.com/how-to-comply) reports are due every year on June 30. Industrial buildings are excluded.',
          'If you are replacing equipment anyway, look at [FPL’s business HVAC rebates](https://www.fpl.com/content/dam/fplgp/us/en/business/pdfs/HVAC-Program-Standards.pdf). They run from $200 to $800 per unit under 20 tons and $820 per summer kilowatt saved above that. You need an active FPL business account and a unit that meets the minimum efficiency.',
        ],
      },
      {
        h2: 'How do Miami heat and salt air wear out equipment?',
        text: [
          `By never letting it rest. Miami is in [climate zone 1A, very hot and humid](${ZONES}), and the airport averages [4,656 cooling degree days a year and only 104 heating](${noaa('USW00012839')}). Compressors, belts and drains get little time off.`,
          `Salt adds corrosion. The US Department of Energy says rooftop units usually last 15 to 20 years, but [closer to 10 years in highly corrosive environments](${DOE_LIFE}). Near the water, ask for coated coils and a coil rinse at every visit.`,
        ],
      },
    ],
    faqs: [
      { q: 'How often should commercial AC be serviced in Miami?', a: 'At least every quarter, and monthly for filters in restaurants, gyms and other busy buildings. Miami’s airport averages 4,656 cooling degree days a year against 104 heating degree days, so there is no real off season for the equipment to recover. Each visit should cover filters, coils, drain pans and lines, belts and refrigerant pressures. Add a storm check of straps, panels and curbs before June.' },
      { q: 'Can a Class B contractor work on a large rooftop unit in Miami?', a: 'Only up to the limit in Florida law: 25 tons of cooling and 500,000 Btu of heating in any one system. Many small shops and offices fit under that. A large packaged unit or a chiller plant usually does not, so ask for a Class A air conditioning contractor or a mechanical contractor. The limit applies to each system, so a building with several smaller units can still use Class B.' },
    ],
  },
}
