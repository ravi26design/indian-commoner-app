/* ==========================================================================
   Indian Commoner - mobile app content layer.
   Every title, name, bio and count below comes from the web prototype
   (content-inventory.md + the HTML pages). Spam/junk registrations flagged
   in BUILD_GUIDE.md are intentionally left out.
   ========================================================================== */
const U = 'https://indiancommoner.org/wp-content/uploads/';
const yt = id => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

/* ---------- Eight forum themes ---------- */
const THEMES = [
  { key:'conversion', name:'Conversion of Commons', short:'Conversion', color:'#5b6470', soft:'#eceff2', icon:'repeat',
    img:U+'2022/12/Conversion-of-Commons-card-picture-1.jpg',
    lead:'How shared resources shift out of common tenure - and what that costs the communities who depended on them.',
    text:['Conversion of commons involves two distinct kinds of processes - one is a conversion in the status of the resource from being held in common to being transformed into privately held or state-controlled resources. Second is the change in the nature of the utilisation or use for which the resource is employed. These processes of change invariably have consequences for resource users in terms of access, as well as the institutional context in which they function.','These processes can have a critical impact on the livelihoods and well-being of the primary users. Evidence also suggests that in cases where state-held or privately held resources have been successfully converted to common tenures with adequate institutional safeguards, these have favourably impacted community livelihoods and resource status.'],
    subs:[['Infrastructural Projects','2022/12/Infrastructural-Projects.jpg'],['Mining','2022/12/Mining.jpg'],['Industrial & Domestic Waste','2022/12/Industrial-and-Domestic-Waste.jpg'],['Encroachment & Land Redistribution','2022/12/Land-encroachment.jpg'],['Water Resources','2022/12/water-resources.jpg'],['Conservation Projects','2022/12/conservation-projects.jpg']],
    videos:['XDSs1PeAaRc','JQztIHee_tQ','A-Xh0Hy7dTY'], pods:[5,6,7], lit:[0,5,8] },
  { key:'culture', name:'Commons as Culture', short:'Culture', color:'#7a4fa3', soft:'#f1eaf7', icon:'landmark',
    img:U+'2022/12/sacred-sites-and-cultural-landscape.jpg',   /* the live card photo is an industrial scene; this sub-theme photo fits the theme better */
    lead:'Cultural artefacts, craft traditions and aesthetic practices are properties that have historically been held in common.',
    text:['Cultural artefacts, craft traditions and aesthetic practices are properties that have historically been held in common across societies and in time. It is only in recent times that notions of exclusivity and privatized ownership of these productions have become widespread.','Even today, in the nature of everyday life, most rural societies and communities hold some of the most precious cultural productions in common. These may range from ways of treating illnesses, practices of managing child birth, construction of dwellings, temple building, as well as craft and art traditions that are handed down across generations.'],
    subs:[['Traditional Constructions','2022/12/Traditional-Structures.jpg'],['Sacred Sites and Cultural Landscapes','2022/12/sacred-sites-and-cultural-landscape.jpg'],['Traditional Knowledge, Customs and Practices','2022/12/Traditional-knowledge-customs-and-Practices.jpg']],
    videos:['lh6LSiGK9Wc','JQztIHee_tQ','fqI0qKFWugo'], pods:[3,7], lit:[] },
  { key:'micro', name:'Commons as Micro Habitats', short:'Micro Habitats', color:'#3d8a4f', soft:'#e6f3e8', icon:'bird',
    img:U+'2022/12/Micro-habitat-flipcard.jpg',
    lead:'Commons frequently constitute small-scale refugia and support survival of certain biota.',
    text:['Commons frequently constitute specific small-scale refugia and support survival of certain biota. Common pool resources contribute significantly to enhancing the patchiness of landscapes and thereby play an important role in sustaining diversity of species.','Consequently, at a broader level of the habitat, common pool resources provide stability to and enhance the resilience of biophysical communities during disturbances. So also, the nature of interactions between people’s institutions and patterns of resource use also influence the resilience of ecosystems.'],
    subs:[['Biodiversity','2022/12/Biodiversity.jpg'],['Invasive Species','2022/12/Invasive-species.jpg'],['Fire Ecology','2022/12/Fire-Ecology.jpg'],['Regulatory Functions','2022/12/Regulatory-functions-1.jpg'],['Restoration Ecology','2022/12/Restoration-ecology.jpg']],
    videos:['XDSs1PeAaRc','fqI0qKFWugo','uYKHyzqd-U4'], pods:[0], lit:[] },
  { key:'governing', name:'Governing the Commons', short:'Governing', color:'#01796f', soft:'#e6f3f1', icon:'scale',
    img:U+'2022/12/Governing-the-commons-flipcard.jpg',
    lead:'Governing the commons necessitates pluralistic approaches, not restricted to legal conventions.',
    text:['Governing the commons necessitate pluralistic approaches, not restricted to legal conventions. Customs are interfaces between law and practice; they originate from practice, grow and spread amongst communities.','Various laws govern access, use, management and ownership of common pool resources and legitimise these customary institutions. An important point of contestation with respect to commons is negotiating from customary practices and entitlements to legal provisions.'],
    subs:[['Laws and Enactments','2022/12/Laws-and-enactments-1.jpg'],['Policies','2022/12/Policies-1.jpg'],['Tenure Arrangements','2022/12/Tenure-arrangements-1.jpg'],['Institutional Arrangements','2022/12/Institutional-arrangements-and-cash-income.jpg']],
    videos:['lh6LSiGK9Wc','A-Xh0Hy7dTY','X_VxX4Nsf8U'], pods:[1,2,3], lit:[0,1,2] },
  { key:'livelihoods', name:'Livelihoods, Subsistence & Valuation of Commons', short:'Livelihoods', color:'#9a7b1c', soft:'#f6f3e1', icon:'wheat',
    img:U+'2022/12/Livelihoods_flipcard.jpg',
    lead:'One of the major hurdles in understanding commons has been translating their usefulness into economic value.',
    text:['One of the major hurdles in understanding commons has been translating the usefulness of commons into economic value. Valuation of commons is an approach that is widely seen to be informing policy decisions regarding the commons. Valuation is not limited to products, stocks and resources, but may also extend to different processes (social, cultural, ecological, etc.) and their outcomes.','Under present conditions of increasing uncertainty and risk, strengthening strategies and institutions that contribute to ensuring the security of livelihoods are of critical importance. Commons are thus an important element for coping with variability, and contribute in securing livelihoods, including but not restricted to cash incomes.'],
    subs:[['Cash Income','2022/12/cash-income-subtheme.jpg'],['Valuation of Commons','2022/12/Valuation-of-commons.jpg'],['Reciprocity and Embodied Exchange','2022/12/Reciprocity-and-embodied-exchange.jpg'],['Security and Subsistence','2022/12/Subsistence-and-security.jpg']],
    videos:['k8EyOxAw75I','lh6LSiGK9Wc','X_VxX4Nsf8U'], pods:[0,2,4], lit:[4] },
  { key:'gender', name:'Gender and Commons', short:'Gender', color:'#c2416b', soft:'#fdecf1', icon:'users-round',
    img:U+'2022/12/Gender-and-commons-flipcard.jpg',
    lead:'Gendered differences in how people relate to commons shape claims, entitlements and the power to influence decisions.',
    text:['One of the important aspects of commons is the different ways in which groups of people interact with resources and with each other. The gendered differences in such relationships need a special focus, because, even taking into account variation in social context, gender is a fundamental and pervasive element.','These differences may be perceived in terms of the extent of claims, entitlements and the power to influence decisions. These also influence the nature and criticality of dependence on commons. Gendered dynamics also mediate a society’s “understanding” of commons and processes of commoning.'],
    subs:[['Differential Access, Dependence and Impacts','2022/12/Differential-access.jpg'],['Gender-Specific Knowledge Systems','2022/12/Genderspecific-knowledge-systems.jpg']],
    videos:[], pods:[7], lit:[] },
  { key:'power', name:'Power and Commons', short:'Power', color:'#2f6fb0', soft:'#e8f0fa', icon:'megaphone',
    img:U+'2022/12/Power-and-commons-flipcard.jpg',
    lead:'How communities negotiate with authority and power in local contexts - through institutions, struggles and everyday acts of resistance.',
    text:['The collective and communal nature of common pool resources mark them out as distinct from resources that may be owned privately or controlled by governments. Commons are spaces where intervention necessarily involves engaging with collective expressions of power within communities, enabling marginalized and vulnerable groups to negotiate with authority and power in local contexts.','At the present time, apart from leveraging the existing channels and institutions, these negotiations can also take the form of struggles, movements, and everyday acts of resistance. Alongside community-driven initiatives, such efforts can also involve a wider set of actors such as civil society organizations, activists and citizen groups.'],
    subs:[['Differences Within Communities','2022/12/Difference-within-communities.jpg'],['Social Movements','2022/12/Social-Movements.jpg']],
    videos:['JQztIHee_tQ'], pods:[0,5], lit:[1,6] },
  { key:'others', name:'Others', short:'Others', color:'#6b6e62', soft:'#f3f4ec', icon:'ellipsis',
    img:U+'2023/03/Others-scaled.jpg',
    lead:'Discussions and ideas that don’t fit into any of the sub-thematic areas in the forum can be added here.',
    text:['Discussions and ideas that don’t fit into any of the sub-thematic areas in the forum, could be added here.'],
    subs:[], videos:[], pods:[], lit:[] }
];
const THEME = Object.fromEntries(THEMES.map(t => [t.key, t]));
const themeByName = n => THEMES.find(t => t.name === n || t.short === n || t.name.replace('&','and') === n.replace('&','and')) || THEME.others;

/* ---------- Discussion threads (forum.html + state.html + home) ---------- */
const THREADS = [
  { id:'gbbc', t:'Andhra Pradesh-Culture and Commons: Great Backyard Bird Count (GBBC)', by:'Indu', th:'culture', st:'Andhra Pradesh', sub:'Sacred Sites and Cultural Landscapes', r:4, v:5, when:'2 months ago', ai:true },
  { id:'handpumps', t:'Our village handpumps run dry every summer - where has the groundwater gone?', by:'Sunita', th:'governing', st:'Rajasthan', r:6, v:7, when:'3 days ago' },
  { id:'gauchar', t:'Gauchar grazing land being encroached for private construction', by:'Prakash', th:'conversion', st:'Gujarat', r:9, v:8, when:'1 week ago' },
  { id:'boar', t:'Wild boar and elephants destroying our standing crops near the forest', by:'Gopal', th:'micro', st:'Karnataka', r:12, v:10, when:'4 days ago' },
  { id:'tank', t:'Village tank silted and drying - who is responsible for desilting?', by:'Meena', th:'governing', st:'Madhya Pradesh', r:5, v:6, when:'2 weeks ago' },
  { id:'sandmining', t:'Illegal sand mining is eating into our riverbank commons', by:'Arjun', th:'conversion', st:'Punjab', r:8, v:9, when:'5 days ago' },
  { id:'overgrazing', t:'Overgrazing has left the village pasture bare - can we set grazing rules?', by:'Kamla', th:'livelihoods', st:'Rajasthan', r:4, v:5, when:'1 week ago' },
  { id:'deforest', t:'Rapid deforestation of our community forest for timber', by:'Ravi', th:'conversion', st:'Chhattisgarh', r:7, v:6, when:'6 days ago' },
  { id:'arsenic', t:'Arsenic in our drinking water - the village well is unsafe', by:'Fatima', th:'governing', st:'Assam', r:6, v:5, when:'3 weeks ago' },
  { id:'fra', t:'Forest Rights Act titles pending for years - no response from officials', by:'Bhima', th:'power', st:'Odisha', r:11, v:9, when:'2 days ago' },
  { id:'mgnrega', t:'MGNREGA wages for pond-deepening delayed by months', by:'Devi', th:'livelihoods', st:'Jharkhand', r:5, v:4, when:'4 days ago' },
  { id:'garbage', t:'Garbage and plastic dumped on our common land - no sanitation plan', by:'Mohan', th:'governing', st:'Uttar Pradesh', r:3, v:3, when:'1 week ago' },
  { id:'women', t:'Women have no say in how the village commons are managed', by:'Sarita', th:'gender', st:'Maharashtra', r:8, v:7, when:'5 days ago' },
  { id:'lantana', t:'Lantana and Prosopis are choking our grazing grounds', by:'Anil', th:'micro', st:'Karnataka', r:4, v:3, when:'2 weeks ago' },
  { id:'grove', t:'Our sacred grove is being cleared for a road - how do we protect it?', by:'Indu', th:'culture', st:'Meghalaya', r:9, v:8, when:'3 days ago' },
  { id:'migrate', t:'Youth are migrating and no one is left to care for the common lands', by:'Rani', th:'livelihoods', st:'Uttarakhand', r:6, v:6, when:'1 week ago' },
  { id:'fishing', t:'Conflict over fishing rights in the village tank', by:'Lakshmi', th:'power', st:'Andhra Pradesh', r:5, v:5, when:'4 days ago' },
  { id:'guardians', t:'Guardians of Forests in the Changing World – A Story of a Women NTFP Collector', by:'Ramesh Babu', th:'livelihoods', st:'Andhra Pradesh', r:1, v:1, when:'3 years ago' },
  { id:'tokenistic', t:'Tokenistic Representation of Women in Village Institutions', by:'Malavika', th:'governing', st:'Andhra Pradesh', r:3, v:3, when:'3 years ago' },
  { id:'plantingtrees', t:'Keeping Alive Ancient Tradition of Planting Trees and Worshiping Them', by:'Ramesh Babu', th:'culture', st:'Andhra Pradesh', r:2, v:0, when:'3 years ago' },
  { id:'fireecology', t:'Fire Ecology', by:'Lakshmi', th:'micro', st:'Andhra Pradesh', r:1, v:1, when:'3 years ago' },
  { id:'legalmethods', t:'Legal Methods to Protect Common Land', by:'Anonymous', th:'governing', st:'Andhra Pradesh', r:1, v:0, when:'3 years ago' },
  { id:'burning', t:'Burning the Commons: Forest Fires and Their Effects', by:'Aditya', th:'livelihoods', st:'Andhra Pradesh', r:1, v:0, when:'3 years ago' },
  { id:'symbiotic', t:'The Symbiotic Relationship Between Commons And Culture', by:'Charan.A', th:'culture', st:'Andhra Pradesh', r:1, v:0, when:'3 years ago' },
  { id:'playground', t:'Commons as Playground', by:'Ayush', th:'power', st:'Andhra Pradesh', r:1, v:0, when:'3 years ago' },
  { id:'quarantine', t:'Quarantining in the Commons: A Unique Practice in Enamaravaripalle', by:'Vishno', th:'culture', st:'Andhra Pradesh', r:1, v:0, when:'3 years ago' },
  { id:'restoration', t:'An Account of the Impact of Restoration Projects in Common Lands', by:'Yazhini', th:'micro', st:'Andhra Pradesh', r:2, v:0, when:'3 years ago' },
  { id:'siddeshwara', t:'Andhra Pradesh-Culture and Commons: The Temple of Sri Siddeshwara Swami', by:'Indu', th:'culture', st:'Andhra Pradesh', r:1, v:0, when:'3 years ago' },
  { id:'jatres', t:'Jatres and the Culture of Commons', by:'Vishno', th:'culture', st:'Andhra Pradesh', r:3, v:0, when:'3 years ago' },
  { id:'seeds', t:'Seed Preservation Methods Practiced by Women in Andhra Pradesh', by:'Lakshmi', th:'gender', st:'Andhra Pradesh', r:2, v:0, when:'3 years ago' },
  { id:'ecofeminist', t:'Eco-Feminist Movements', by:'Malavika', th:'power', st:'Andhra Pradesh', r:2, v:0, when:'3 years ago' },
  { id:'santhals', t:'Cultural traditions linked with Sustainable harvesting principles among Santhals', by:'anjali', th:'others', st:'Odisha', r:0, v:1, when:'1 month ago' },
  { id:'khasi', t:'Customary Tenure and land management of the Khasi people in Meghalaya', by:'anjali', th:'others', st:'Meghalaya', r:0, v:1, when:'1 month ago' },
  { id:'revegetation', t:'Low-cost Revegetation', by:'Anil', th:'micro', st:'', r:0, v:1, when:'1 month ago' },
  { id:'horizon', t:'The Golden Horizon of Bahardanri', by:'Sujata', th:'conversion', st:'', r:0, v:1, when:'1 month ago' }
];
const THREAD = Object.fromEntries(THREADS.map(t => [t.id, t]));

/* ---------- States (home tag-cloud counts + coordinates for the map) ---------- */
const STATES = [
  ['Andhra Pradesh',22,15.9,79.7],['Jharkhand',11,23.6,85.3],['Karnataka',11,15.3,75.7],['Rajasthan',7,27.0,74.2],
  ['Maharashtra',4,19.7,75.7],['Madhya Pradesh',3,23.5,78.0],['Gujarat',2,22.3,71.8],['Kerala',2,10.5,76.3],
  ['Odisha',2,20.5,84.4],['Punjab',2,31.1,75.3],['Arunachal Pradesh',1,28.2,94.7],['Assam',1,26.2,92.9],
  ['Chhattisgarh',1,21.3,81.9],['Meghalaya',1,25.5,91.4],['Nagaland',1,26.1,94.5],['Uttarakhand',1,30.1,79.0],['Uttar Pradesh',1,26.8,80.9]
].map(([n,c,lat,lng]) => ({ n, c, lat, lng }));

/* ---------- Home: Promise of the Commons ---------- */
const FIGURES = [
  ['Anil Kumar Agarwal','1947–2002','Environmentalist','Anil-Kumar-Agarwal-1.jpg'],
  ['Anupam Mishra','1948–2016','Gandhian, Author, Journalist, Environmentalist and Water Conservationist','Anupam-Mishra.jpg'],
  ['Wangari Maathai','1940–2011','Social, Environmental and Political Activist; first African woman to win the Nobel Peace Prize','Wangari-maathai.jpg'],
  ['Chinua Achebe','1930–2013','Novelist, Poet and Critic','Chinua-Achebe.jpg'],
  ['E.F. Schumacher','1911–1977','Statistician and Economist','E.F.Schumacher.jpg'],
  ['Elinor Ostrom','1933–2012','Political Economist and Nobel Prize winner','Elinor-Ostrom.jpg'],
  ['Garrett James Hardin','1915–2003','Ecologist, coined the phrase “Tragedy of the Commons”','Garett-Hardin1.jpg'],
  ['Guru Das Agrawal','1932–2018','Environmentalist, Engineer, Religious Leader, Monk, Environmental Activist and Professor','gurudas-agarwal.jpg'],
  ['J.C. Kumarappa','1892–1960','Indian Economist, close associate of Mahatma Gandhi','J.C-Kumarappa.jpg'],
  ['Madeleine Slade (Mirabehn)','1892–1982','Supporter of the Indian Independence Movement','Madeliene-slade.jpg'],
  ['Mahasweta Devi','1926–2016','Writer and Activist','Mahasweta-devi.jpg'],
  ['Mohandas Karamchand Gandhi','1869–1948','Indian Lawyer, Anti-colonial Nationalist and Political Ethicist','Mohandas-Karamchand-gandhi.jpg'],
  ['Munshi Premchand','1880–1936','Indian Writer, famous for modern Hindustani literature','munshi-premchand.jpg'],
  ['N.S. Jodha','1937–2020','Agricultural Economist, influential writer on Commons','NS-Jodha.jpg'],
  ['Pyotr Kropotkin','1842–1921','Russian Anarchist, Philosopher and Naturalist','Peter-Kropotkin.jpg'],
  ['Rachel Carson','1907–1964','Marine Biologist, Author and Conservationist','Rachel-Carson.jpg'],
  ['Sundar Lal Bahuguna','1927–2021','Indian Environmentalist, Chipko Movement leader','Sundar-lal-Bahuguna.jpg'],
  ['Vinoba Bhave','1895–1982','Advocate of Non-violence and Human Rights','Vinoba-Bhave.jpg']
].map(([n,d,r,f]) => ({ n, d, r, img: U + '2022/12/' + f }));

/* ---------- Resources ---------- */
const VIDEOS = [
  { id:'XDSs1PeAaRc', t:'Safeguarding the Global Commons', src:'Global Environment Facility', th:['conversion','micro'] },
  { id:'k8EyOxAw75I', t:'Reclaiming the Credit Commons', src:'Thomas H Greco Jr', th:['livelihoods'] },
  { id:'KQxA16vwi48', t:'Knowledge Forum with Prof Elinor Ostrom', src:'ICIMOD', th:['governing'] },
  { id:'lh6LSiGK9Wc', t:'Community Management of Common Property Resources', src:'Vidya-mitra', th:['governing','livelihoods','culture'] },
  { id:'JQztIHee_tQ', t:'LSE Events | Plunder of the Commons: a manifesto for sharing public wealth', src:'LSE', th:['power','conversion','culture'] },
  { id:'fqI0qKFWugo', t:'Andreas Weber: “Life, Meaning and Spirituality in the Commons: Towards a Cultural Paradigm Shift”', src:'Heinrich-Böll-Stiftung', th:['micro','culture'] },
  { id:'A-Xh0Hy7dTY', t:'Andrew Wardell – Who owns the rights to the World’s Common Resources?', src:'Center for International Forestry Research', th:['governing','conversion'] },
  { id:'X_VxX4Nsf8U', t:'Module 28 – Governing Forests as Common Property – Part C', src:'YouTube', th:['governing','livelihoods'] },
  { id:'upBCmMyaq64', t:'Module 28 – Governing Forests as Common Property – Part B', src:'YouTube', th:['governing'] },
  { id:'uYKHyzqd-U4', t:'Reclaiming the Commons', src:'Foundation For Ecological Security', th:['micro','governing','livelihoods'] },
  { id:'sZC0yeA_kzg', t:'A Conversation with Sanchit Sant | Shepherds of the Deccan', src:'Indian Commoner', th:[] },
  { id:'4MTHIHpHT_M', t:'Commons, the Panchayati Raj, and the Civil Society', src:'Indian Commoner', th:['governing'] }
];
const PODCASTS = [
  { t:'Commoning #6: The Urban Commons', th:['micro','power','livelihoods'], lv:'beginner', url:'https://www.incommonpodcast.org/podcast/commoning-6-the-urban-commons/' },
  { t:'Commoning #8: Water Commons with Ruth Meinzen Dick, Tomás Olivier, and Edella Schlager', th:['governing'], lv:'intermediate', url:'https://www.incommonpodcast.org/podcast/commoning-8-water-commons-with-ruth-meinzen-dick-tomas-olivier-and-edella-schlager/' },
  { t:'The Commons: Reclaiming Our Humanity – with David Bollier', th:['governing','livelihoods'], lv:'beginner', url:'https://archive.org/details/podcast_irresistible-fiction_the-commons-reclaiming-our-hu_1000416179195' },
  { t:'Common Tragedy', th:['governing','culture'], lv:'beginner', url:'https://podcasts.apple.com/us/podcast/common-tragedy/id594459933?i=1000164049620' },
  { t:'Episode 113: Interview with Jagdeesh Rao, Curator – Promise of Commons initiative, and former CEO FES', th:['livelihoods'], lv:'intermediate', url:'http://www.thesustainabilityagenda.com/podcast/episode-113-interview-with-jagdeesh-rao/' },
  { t:'David Bollier: Week 6: Land as a Commons/Water as a Commons', th:['governing','conversion','livelihoods','power'], lv:'advanced', url:'http://www.bollier.org/week-6-land-commons-water-commons' },
  { t:'David Bollier: Week 5: The Dynamics of Modern Enclosure/Governing the Commons', th:['governing','conversion','livelihoods'], lv:'advanced', url:'http://www.bollier.org/week-5-dynamics-modern-enclosure-governing-commons' },
  { t:'David Bollier: Week 4: The History of Commons and Enclosure', th:['conversion','gender','culture'], lv:'intermediate', url:'http://www.bollier.org/week-4-history-commons-and-enclosure' },
  { t:'David Bollier: Week 3: Property & Commons, and The Gift Economy', th:['livelihoods'], lv:'intermediate', url:'http://www.bollier.org/week-3-property-commons-and-gift-economy' }
];
const WEBINARS = [
  { t:'World Commons Week: Celebrating Community Stewardship', th:['governing','livelihoods'], lv:'beginner' },
  { t:'Promise of Commons: Securing Community Tenure over the Commons', th:['power','governing'], lv:'intermediate' },
  { t:'Reviving Groundwater as a Common Pool Resource', th:['governing','micro'], lv:'intermediate' },
  { t:'The Forest Rights Act and Community Forest Resource Rights', th:['power','livelihoods'], lv:'advanced' },
  { t:'Women and the Governance of the Commons', th:['gender','governing'], lv:'beginner' },
  { t:'Governing the Commons: Revisiting Elinor Ostrom’s Design Principles', th:['governing','culture'], lv:'advanced' }
];
const LITERATURE = [
  { t:'The Commons and Development: Unanswered Sociological Questions', th:['governing','conversion'], lv:'intermediate', url:'https://thecommonsjournal.org/articles/10.18352/ijc.248' },
  { t:'States, Social Capital and Cooperation: Looking Back on ‘Governing the Commons’', th:['power','governing'], lv:'advanced', url:'https://www.thecommonsjournal.org/articles/10.18352/ijc.250/' },
  { t:'Design Principles For Global Commons: Natural Resources and Emerging Technologies', th:['governing'], lv:'advanced', url:'https://www.thecommonsjournal.org/articles/10.18352/ijc.305/' },
  { t:'Information, Networks, and The Complexity of Trust in Commons Governance', th:['governing'], lv:'advanced', url:'' },
  { t:'Diversity of Resource Use and Property Rights in Tam Giang Lagoon, Vietnam', th:['livelihoods','governing'], lv:'advanced', url:'https://www.thecommonsjournal.org/articles/10.18352/ijc.236/' },
  { t:'Land Use, Environmental Change, and Sustainable Development: The Role of Institutional Diagnostics', th:['governing','conversion'], lv:'advanced', url:'https://www.thecommonsjournal.org/articles/10.18352/ijc.244/' },
  { t:'Curse or Blessing? Local Elites in Joint Forest Management in India’s Shiwaliks', th:['governing','power'], lv:'advanced', url:'https://www.thecommonsjournal.org/articles/10.18352/ijc.217/' },
  { t:'Change in Forest Governance in Developing Countries – in Search of Sustainable Governance Arrangements', th:['governing'], lv:'intermediate', url:'' },
  { t:'“Hybrid Institutions”: Applications of Common Property Theory Beyond Discrete Tenure Regimes', th:['governing'], lv:'advanced', url:'' },
  { t:'Livestock and Commons: Policy Perspectives for Rainfed Regions of India', th:['conversion','livelihoods','governing','micro'], lv:'intermediate', url:'' },
  { t:'Pastoralism in India: The Warp and The Weft', th:['governing','culture','livelihoods'], lv:'beginner', url:'' },
  { t:'Fading Lifestyle, Shrinking Commons', th:['livelihoods','culture','conversion'], lv:'beginner', url:'' }
];
const NEWS = [
  { t:'How a village in Bastar is stopping forest fires', src:'Mongabay India', date:'September 2026', lv:'beginner', url:'https://india.mongabay.com/video/2026/09/how-a-village-in-bastar-is-stopping-forest-fires/' },
  { t:'When a spring sings again: How a Himalayan village revived its lifeline', src:'Down To Earth', date:'December 2025', lv:'beginner', url:'https://www.downtoearth.org.in/water/when-a-spring-sings-again-how-a-himalayan-village-revived-its-lifeline' },
  { t:'Hilly villages trap runoff to tackle water scarcity amid plenty', src:'Mongabay India', date:'February 2026', lv:'intermediate', url:'https://india.mongabay.com/2026/02/hilly-villages-trap-runoff-to-tackle-water-scarcity-amid-plenty/' },
  { t:'How map scales impact coastal communities', src:'Mongabay India', date:'May 2026', lv:'advanced', url:'https://india.mongabay.com/2026/05/how-map-scales-impact-coastal-communities/' },
  { t:'More than 15 years on, implementation of Forest Rights Act is lagging, new report finds', src:'Mongabay India', date:'April 2024', lv:'intermediate', url:'https://india.mongabay.com/2024/04/more-than-15-years-on-implementation-of-forest-right-act-is-lagging-new-report-finds/' }
];
const LAWS = [
  ['Tamil Nadu State Water Policy, 1994','Tamil Nadu','Water & Irrigation','Policy'],
  ['Tamil Nadu State Forest Policy, 2018','Tamil Nadu','Forests','Policy'],
  ['Karnataka Land Revenue Act, 1964','Karnataka','Land Revenue & Tenure','Act'],
  ['General Rules to Regulate the Grazing of Cattle in Government Forest in Times of Drought','Tamil Nadu','Grazing & Pastures','Rules'],
  ['Tamil Nadu Timber Transit Rules, 1968','Tamil Nadu','Forests','Rules'],
  ['Tamil Nadu Farmers Management of Irrigation Systems Act, 2000','Tamil Nadu','Water & Irrigation','Act'],
  ['West Bengal Trees (Protection and Conservation in Non Forest Areas) Act, 2006','West Bengal','Forests','Act'],
  ['Telangana Land Encroachment Act, 1905','Telangana','Encroachment','Act'],
  ['Tamil Nadu Protection of Tanks and Eviction of Encroachment Act, 2007','Tamil Nadu','Encroachment','Act'],
  ['Tripura Panchayats Act, 1993','Tripura','Panchayati Raj','Act'],
  ['Tripura Tribal Areas Autonomous District (Establishment of Village Committee) Act, 1994','Tripura','Panchayati Raj','Act'],
  ['Uttarakhand Plantation Policy, 2005','Uttarakhand','Forests','Policy'],
  ['Uttarakhand Transit of Timber and Other Forest Produce Rules, 2012','Uttarakhand','Forests','Rules'],
  ['Uttarakhand Fisheries Act, 2003','Uttarakhand','Fisheries','Act'],
  ['Uttarakhand Flood Plain Zoning Act, 2012','Uttarakhand','Water & Irrigation','Act'],
  ['Tamil Nadu Forest Act, 1882','Tamil Nadu','Forests','Act'],
  ['Tamil Nadu Panchayats Act, 1994','Tamil Nadu','Panchayati Raj','Act'],
  ['Land Bank Scheme','Sikkim','Land Revenue & Tenure','Scheme'],
  ['UP Panchayati Forest Rules, 1972','Uttar Pradesh','Forests','Rules'],
  ['Sikkim Fisheries Act, 1980','Sikkim','Fisheries','Act'],
  ['Uttar Pradesh Village Joint Management Rules, 1997','Uttar Pradesh','Panchayati Raj','Rules'],
  ['Uttar Pradesh Revenue Code Rules, 2016','Uttar Pradesh','Land Revenue & Tenure','Rules'],
  ['Sikkim Panchayat Act, 1993','Sikkim','Panchayati Raj','Act'],
  ['Sikkim Land Act, 2014','Sikkim','Land Revenue & Tenure','Act'],
  ['Rajasthan Water Policy, 2010','Rajasthan','Water & Irrigation','Policy'],
  ['Rajasthan State Forest Policy, 2010','Rajasthan','Forests','Policy'],
  ['Gazette Notification regarding Tendu Patta (22.11.2012)','Rajasthan','Forests','Notification'],
  ['Rajasthan Panchayati Raj Rules, 1996','Rajasthan','Panchayati Raj','Rules'],
  ['Rajasthan Fisheries Rules, 1958','Rajasthan','Fisheries','Rules'],
  ['Rajasthan Protected Forest Rules, 1957','Rajasthan','Forests','Rules'],
  ['Rajasthan Tenancy (Government) Rules, 1955','Rajasthan','Land Revenue & Tenure','Rules'],
  ['Rajasthan Land Revenue (Allotment of Tank Bed Lands for Cultivation) Rules, 1961','Rajasthan','Land Revenue & Tenure','Rules'],
  ['Rajasthan Land Revenue (Eviction of Trespasser) Rules, 1975','Rajasthan','Land Revenue & Tenure','Rules'],
  ['Rajasthan Panchayati Raj Act, 1994','Rajasthan','Panchayati Raj','Act']
].map(([t,region,subject,type]) => ({ t, region, subject, type }));
const LAW_FACETS = {
  region:['Rajasthan','Tamil Nadu','Uttarakhand','Sikkim','Uttar Pradesh','Telangana','Tripura','Karnataka','West Bengal'],
  subject:['Forests','Land Revenue & Tenure','Water & Irrigation','Panchayati Raj','Encroachment','Fisheries','Grazing & Pastures'],
  type:['Act','Rules','Policy','Scheme','Notification']
};

/* ---------- People ---------- */
const TEAM = {
  core:[
    ['Himani Sharma','Core Team','Himani holds master’s degree in Forestry from Forest Research Institute, Dehradun.','WhatsApp-Image-2022-02-01-at-4.11.02-PM-1.jpeg'],
    ['Khanjan Ravani','Core Team','Khanjan holds a bachelor’s degree in journalism and M.A in Development from Azim Premji University.','WhatsApp-Image-2022-02-01-at-3.46.13-PM.jpeg'],
    ['Naveen Isarapu','Core Team','Naveen holds a Masters’ degree in Public Policy & Governance from Tata Institute of Social Sciences.','WhatsApp-Image-2022-02-01-at-3.46.13-PM-2.jpeg'],
    ['Nayantara Lakshman','Core Team','Nayantara holds a M.A in Development from Azim Premji University.','nnn.jpg'],
    ['Pooja Chandran','Core Team','Pooja holds an LLM degree in environment & natural resources laws from TERI School of Advanced Studies.','WhatsApp-Image-2022-02-01-at-4.11.03-PM.jpeg'],
    ['Purnendu Kavoori','Forum Coordinator','Purnendu Kavoori has worked extensively in the field of pastoralism and common-pool resources. He holds a Ph.D. in Development Studies from ISS Netherlands. He is presently Director of Center for Social Ecology, Jaipur, and is the coordinator of the Indian Commoner Forum.','Purnendu-Kavoori.png'],
    ['Saurabh','Core Team','Saurabh is a Bangalore-based designer and researcher whose work touches on the commons, environmental data, and sound. After graduating from Srishti School of Art, Design & Technology in 2012, he worked with various organizations to develop open-source tools for water and soil testing, and was one of the founders of Foundation for Environmental Monitoring.','img1-3.jpg']
  ],
  dev:[
    ['Hemalatha Reddy','Development Team','Hemalatha Reddy holds MBA, Sri Venkateswara University, Tirupathi and M.A in English, Periyar University, Salem.','WhatsApp-Image-2022-02-01-at-4.11.02-PM.jpeg'],
    ['Pratiti Priyadarshini','Development Team','Pratiti Priyadarshini focuses on action research initiatives at Foundation for Ecological Security (FES).','Pratiti-Priyadarshini1.png'],
    ['Raksha Balakrishna','Development Team','Raksha has a Masters in Development from Azim Premji University. She has worked with the studies and policy advocacy team at the Foundation for Ecological Security (FES), on natural resource management.','02.jpg'],
    ['Saneesh C S.','Development Team','Saneesh has a Masters in Geography from Madras University. He has worked with the studies and policy advocacy team at FES, on natural resource management. He is currently pursuing a PhD in Spatial Interaction Ecology from iDiv and the Helmholtz Centre for Environmental Research – UFZ.','WhatsApp-Image-2022-02-01-at-4.11.03-PM-1.jpeg'],
    ['Sanoop V.','Development Team','Sanoop holds a M.A in Social Work from Tata Institute of Social Sciences.','WhatsApp-Image-2022-02-01-at-4.11.04-PM.jpeg']
  ],
  advisory:[
    ['Jagdeesh Rao','Advisory Board','Jagdeesh was part of the founding team of Foundation for Ecological Security from 2001 till 2020. His focus is on the conservation of natural resources, the interrelated issues of poverty and environmental degradation.','img2-2.jpg'],
    ['Ashok Sircar','Advisory Board','Ashok Sircar is a Professor from Azim Premji University (APU). He teaches on Political Economy of Land and Development in India, and Local Democracy and Development in India.','img4-1.jpg'],
    ['Neema Pathak','Advisory Board','Neema Pathak coordinates the Conservation and Livelihoods programme at Kalpavriksh. Her main interest area is conservation governance, with special focus on ICCAs (Indigenous Peoples and Local Communities Conserved Territories and Areas).','img3-2.jpg'],
    ['Ruth Mienzen-Dick','Advisory Board','Ruth Mienzen-Dick is a transdisciplinary researcher with over 25 years of experience. She focuses on water resource management, land, forests, property rights, collective action, and the impact of agricultural research on poverty.','img5-1.jpg']
  ]
};
Object.values(TEAM).forEach(a => a.forEach(p => p[3] = U + '2023/01/' + p[3]));

/* Genuine contributors only (spam registrations omitted) */
const MEMBERS = [
  ['Anjali','@anjali1989'],['Anil','@anilsarsavan'],['Sujata','@sujata18'],['Indu','@indu'],['Ramesh Babu','@rameshbabu'],
  ['Malavika','@malavika'],['Lakshmi','@lakshmi'],['Aditya','@aditya'],['Charan.A','@charana'],['Ayush','@ayush'],
  ['Vishno','@vishno'],['Yazhini','@yazhini'],['Wijay','@wijaykumar'],['Khanjan','@khanjan'],['Raghunathan','@raghunathan'],
  ['Varadarajan','@varad1975'],['Rita','@ritak'],['Sourya','@souryadas'],['Jagveer','@jagveersingh'],['Abel','@abeljobabraham']
].map(([n,h]) => ({ n, h }));

/* ---------- Taxonomy used by "Chat with us" ---------- */
const THEME_SUBS = Object.fromEntries(THEMES.map(t => [t.key, t.subs.map(s => s[0])]));
const THEME_KEYWORDS = [
  ['gender', [/\bwom[ae]n\b/, /\bgender/, /\bgirls?\b/, /\bmahila/, /\bwidow/, /\bfemale/]],
  ['conversion', [/encroach/, /\bmining\b|\bquarry|sand mining/, /acquisition|acquire/, /\bconvert|conversion/, /\bindustr/, /\bconstruction|\bhighway|\broad\b/, /\bgrab/]],
  ['power', [/\belite/, /\bcaste/, /\bpower/, /\bdominan/, /\bmovement/, /exclu(de|sion)/, /\bofficials?\b/, /forest rights act|\bfra\b|\btitles?\b/, /\bdalit|\badivasi/]],
  ['culture', [/festival/, /ritual/, /sacred/, /\bculture|\bcultural/, /\bcraft/, /tradition/, /temple|deity|\bgrove/, /\bfolk|\bsong|\boral\b/]],
  ['micro', [/\bbirds?\b/, /habitat/, /wildlife|\bfauna|\bflora/, /biodiversity|\bspecies/, /ecolog/, /wetland/, /lantana|prosopis|invasive/, /\bforests?\b/, /\btrees?\b/, /elephant|\bboar\b|leopard/]],
  ['livelihoods', [/\bpond|\btank\b|\bwater|irrigat|groundwater|\bwells?\b|handpump/, /fodder|grazing|livestock|\bcattle/, /\bincome|\bwages?\b|mgnrega/, /\bntfp|\bharvest/, /\bmarket|\bprice/, /\bfish/, /firewood|\bfuel/, /\bmigrat/]],
  ['governing', [/governance|\bgovern/, /gram sabha|\bpanchayat/, /\brules?\b|bylaw|regulat/, /committee|institution/, /management|\bmanage/, /dispute|conflict/, /\bcommunity|\bvillage/, /\bprotect|\bconserv/, /\blaw\b|\blegal/]]
];
function classifyTheme(text) {
  const t = (text || '').toLowerCase(); let best = 'governing', score = 0;
  // distinctive themes (gender, power, culture) weigh double so a clear signal beats generic "village / manage" words
  const W = { gender: 2.5, power: 1.5, culture: 1.5 };
  THEME_KEYWORDS.forEach(([k, res]) => { const s = res.reduce((n, re) => n + (re.test(t) ? 1 : 0), 0) * (W[k] || 1); if (s > score) { best = k; score = s; } });
  return best;
}
function detectLang(text) {
  const sc = [['हिन्दी',/[ऀ-ॿ]/g],['తెలుగు',/[ఀ-౿]/g],['ಕನ್ನಡ',/[ಀ-೿]/g],['தமிழ்',/[஀-௿]/g],['ଓଡ଼ିଆ',/[଀-୿]/g],['English',/[A-Za-z]/g]];
  let best = 'English', n = 0;
  sc.forEach(([l, re]) => { const c = (text.match(re) || []).length; if (c > n) { best = l; n = c; } });
  return best;
}
function detectState(text) {
  const t = text.toLowerCase();
  const all = STATES.map(s => s.n).concat(['Tamil Nadu','Telangana','Sikkim','Tripura','West Bengal']);
  return all.find(s => t.includes(s.toLowerCase())) || '';
}

/* ---------- Quiz ---------- */
const QUIZ = [
  ['Do you use or depend on any shared natural resource - a village pond, grazing land, forest, or river?',['Yes, regularly','Sometimes, or indirectly','No, not really']],
  ['Have you ever helped manage or protect a shared resource - joining a clean-up, shramdaan, or a community meeting about it?',['Yes, more than once','Once or twice','Never']],
  ['How do you feel about rules a community makes together to share a common resource fairly?',['They are essential - I would help shape and follow them','Useful, as long as they are reasonable','I would rather decide for myself']],
  ['When a common resource is threatened - polluted, grabbed, or over-used - you …',['Speak up and try to rally others to act','Feel concerned and support those who act','Assume someone else will handle it']],
  ['Do you believe some resources should be held and governed by communities, not just owned privately or by the state?',['Strongly agree','It depends on the resource','Not really']]
];
const QUIZ_RESULTS = [
  [8, 'You’re a true Commoner!', 'You live the commons every day - using, protecting and helping govern shared resources. Your voice belongs in the forum. Share what you know and learn from commoners across the country.'],
  [4, 'You’re a Commoner at heart', 'You value shared resources and the rules that keep them fair, and you step up when it matters. Dive into the discussions to deepen your role in the commons.'],
  [0, 'You’re a Commoner-in-the-making', 'The commons may be new to you - but every commoner starts somewhere. Explore the stories and conversations here to discover how shared resources shape all our lives.']
];

/* ---------- Static pages ---------- */
const PAGES = {
  commons: { title:'What Are Commons', img:'assets/img/about-hero.jpg', body:[
    'We live in a world today where it has become intuitive to think of property as something owned and controlled by individuals, corporate bodies and governments. For most of human history however, resources both natural and human made (including knowledge, cultures, and values) have been controlled and managed in ways that cannot be captured in any of the above categories.',
    'Common properties and institutions are sometimes misunderstood as state of nature or free for all, where there is no restraint on exploitation. In practice, it is now widely understood that this is far from the case. Institutions, cultures, values and practices governing and enabling collectivities of people to utilise resources are now widely recognized in different parts of the world. Most frequently these institutions take the form of customary rules and regulations that are locally acknowledged and passed on orally. Their presence in legal statute is limited. Consequently they often get ignored in policy making and thinking about development and well being.',
    'Institutions of commoning are widespread in managing resources in diverse social contexts (such as rural, urban), and may be found in all parts of the world. In India too cultures of commoning are well-known and play a vital part in securing the livelihoods of communities and managing the resources in a potentially sustainable way.'] },
  commoner: { title:'Who Is a Commoner', img:'assets/img/ic-panel-who.jpg', body:[
    'While the significance and impact of common property institutions is most prominent amongst communities living in rural areas engaged in primary production, it is important to recognise that many who are otherwise disengaged with the world of subsistence and primary production are also indebted to the values of commoning and resources maintained through common property institutions.',
    'At the heart of commoning lie a value system based on relations of usefulness and sharing. However, not only do commons have an important role to play in subsistence production, resources produced through commoning contribute importantly to livelihoods and production for the market. Even though there will be great variation in the degrees to which individuals will be dependent on the commons and resources, the cultures and values of commoning are hidden but continue to be inseparable and essential part of our everyday lives.','In a sense, we are all enjoying the legacies of commoning!'] },
  purpose: { title:'Purpose of the Indian Commoner', img:'assets/img/purpose-hero.jpg', body:[
    'This forum on the commons seeks to encourage conversations around the way human societies and communities can control, manage and use resources based on practices that are co-created/shared by people as part of larger communities. Questions of commons concern not only the communities using, managing and deriving benefits from these resources, but also different groups of people including civil society, academicians, activists, political thinkers, policy-makers, corporates, governments, so on and so forth.',
    'Consequently, the way commons are perceived is significantly influenced by their understanding of development. There are few platforms which bring out this diversity in the perspectives around commons. The intent of the forum is to provide a platform in which individuals from diverse backgrounds including workers and members of communities, academicians, people from government departments, civil society organisations and all those interested can be part of these conversations.'] }
};

/* ---------- Demo accounts, notification seeds, moderation seeds ---------- */
const ME = { name:'Priya Sharma', initials:'PS', email:'priya@fes.org', phone:'+91 98765 43210', loc:'Bengaluru, India', org:'Foundation for Ecological Security', desig:'GIS Analyst', since:'March 2024' };
const USERS = [
  ['Rajesh Nair','Admin User','rajesh@indiaobservatory.org','2026-05-27','Active'],
  ['Kavita Menon','Admin User','kavita@indiaobservatory.org','2026-05-26','Active'],
  ['Priya Sharma','Admin User','priya@indiaobservatory.org','2026-05-25','Active'],
  ['Sarah Johnson','Registered User','sarah@mpforest.gov.in','2026-05-24','Active'],
  ['Michael Chen','Registered User','mchen@atree.org','2026-05-23','Active'],
  ['Emma Davis','Admin User','edavis@pccf.odisha.gov.in','2026-05-21','Active'],
  ['Robert Wilson','Registered User','rwilson@jtri.ac.in','2026-05-19','Pending'],
  ['Lisa Park','Registered User','lpark@greensoil.in','2026-04-30','Inactive']
];
const SUBMISSIONS = [
  { id:1, page:'Newsfeed', t:'How a village in Bastar is stopping forest fires', src:'Mongabay India', by:'Wijay', st:'pending', ago:'2 h ago' },
  { id:2, page:'Videos', t:'Reclaiming the Commons', src:'Foundation For Ecological Security', by:'Khanjan', st:'pending', ago:'Yesterday' },
  { id:3, page:'Laws and Regulations', t:'Rajasthan Panchayati Raj Act, 1994', src:'bareactslive.com', by:'Sourya', st:'pending', ago:'2 days ago' },
  { id:4, page:'Podcasts', t:'Common Tragedy', src:'Apple Podcasts', by:'Rita', st:'approved', ago:'1 week ago' },
  { id:5, page:'Literature', t:'Hybrid Institutions: Applications of Common Property Theory', src:'The Commons Journal', by:'Raghunathan', st:'rejected', ago:'2 weeks ago', reason:'Duplicate of an existing resource' }
];

/* The signed-in demo member's own posts (shown first in Discuss). Text from the Indian Commoner site. */
const SEED_MINE = [
  { id:'mine1', t:'how to measure village water level', body:'', by:'You', th:'livelihoods', sub:'Security and Subsistence', st:'Uttar Pradesh', r:0, v:1, when:'1 month ago', mine:1, lang:'English',
    snip:'They move fastest when the gram sabha records a clear, written resolution - a verbal agreement is easy to dispute later, while a resolution gives the village standing to act and to escalate if needed.' },
  { id:'mine2', t:'Hey how to measure village water level', body:'', by:'You', th:'livelihoods', sub:'Security and Subsistence', st:'Uttar Pradesh', r:0, v:1, when:'1 month ago', mine:1, lang:'English',
    snip:'They move fastest when the gram sabha records a clear, written resolution - a verbal agreement is easy to dispute later, while a resolution gives the village standing to act and to escalate if needed.' }
];

/* external links from the original website (Resources opens these in the in-app viewer) */
(function(){const LU={"Tamil Nadu State Water Policy, 1994": "http://www.ielrc.org/content/e9424.pdf", "Tamil Nadu State Forest Policy, 2018": "https://www.forests.tn.gov.in/app/webroot/img/document/publications/gotn/SFP_2018-Eng.pdf", "Karnataka Land Revenue Act, 1964": "https://dpal.karnataka.gov.in/storage/pdf-files/12%20of%201964(E).pdf", "General Rules to Regulate the Grazing of Cattle in Government Forest in Times of Drought": "http://www.bareactslive.com/TN/tn475.htm", "Tamil Nadu Timber Transit Rules, 1968": "https://www.forests.tn.gov.in/tnforest/app/webroot/img/document/legislations/Timber%20Transit%20Rules.pdf", "Tamil Nadu Farmers Management of Irrigation Systems Act, 2000": "http://ielrc.org/content/e0001.pdf", "West Bengal Trees (Protection and Conservation in Non Forest Areas) Act, 2006": "https://www.latestlaws.com/bare-acts/state-acts-rules/west-bengal-state-laws/west-bengal-trees-protection-and-conservation-in-non-forest-areas-act-2006/", "Disposal of Government land parcels which are not required for any public purpose and cannot be kept idle for encroachments located in various prime areas scattered throughout the state by open public auction": "https://tsiic.telangana.gov.in/wp-content/uploads/2017/09/51_2016.pdf", "Telangana Land Encroachment Act, 1905": "http://ccla.telangana.gov.in/pdf/actsManuals/37_The%20Telangana%20Land%20Encroachment%20Act,%201905.pdf", "Tamil Nadu Protection of Tanks and Eviction of Encroachment Act, 2007": "http://www.bareactslive.com/TN/tn964.htm", "Tripura Panchayats Act, 1993": "https://thc.nic.in/Tripura%20State%20Lagislation%20Acts/Tripura%20panchayat%20Act,1993.pdf", "Tripura Tribal Areas Autonomous District (Establishment of Village Committee) Act, 1994": "https://sec.tripura.gov.in/sites/default/files/Uploaded%20Files/TTAADC%20Village%20Committee%20Establishment%20of%20VC%20Act.1994.pdf", "Uttarakhand Plantation Policy, 2005": "https://forest.uk.gov.in/uploads/policy/1617094435.pdf", "Uttarakhand Transit of Timber and Other Forest Produce Rules, 2012": "https://forest.uk.gov.in/uploads/general_rules/1616585397.pdf", "Tamil Nadu Hill Areas (Preservation of Trees) Act, 1955": "http://www.bareactslive.com/TN/tn498.htm", "Uttarakhand Fisheries Act, 2003": "http://www.ielrc.org/content/e0334.pdf", "Uttarakhand Flood Plain Zoning Act, 2012": "http://www.ielrc.org/content/e1230.pdf", "Tamil Nadu Preservation of Private Forests Act, 1949": "https://www.forests.tn.gov.in/tnforest/app/webroot/img/document/legislations/03_Tamilnadu%20Preservation%20of%20Private%20Forest%20Act%201949.pdf", "Tamil Nadu Forest Act, 1882": "http://extwprlegs1.fao.org/docs/pdf/IND171118.pdf", "Tamil Nadu Panchayats Act, 1994": "http://www.bareactslive.com/TN/tn793.htm", "Indian Forest (Uttaranchal Amendment) Act, 2002": "https://forest.uk.gov.in/uploads/policy/details/1616587595.pdf", "Tamil Nadu Land Encroachment Act, 1905": "https://lawsofindia.blinkvisa.com/pdf/tamil_nadu/1905/1905TN3.pdf", "Land Bank Scheme": "https://southsikkim.nic.in/scheme/land-bank-scheme/", "Tree Protection Act, 1976": "http://extwprlegs1.fao.org/docs/pdf/IND171175.pdf", "UP Panchayati Forest Rules, 1972": "https://www.latestlaws.com/bare-acts/state-acts-rules/state-laws/u-p-panchayati-forest-rules-1972/", "UP Protected Forest Rules, 1960": "https://upload.indiacode.nic.in/showfile?actid=AC_UP_88_464_00003_00003_1595331814493&type=rule&filename=up_protected_forest_rules_1960.pdf", "Sikkim Fisheries Act, 1980": "http://www.ielrc.org/content/e8013.pdf", "Uttar Pradesh Village Joint Management Rules, 1997": "http://www.bareactslive.com/ALL/up492.htm", "Uttar Pradesh Revenue Code Rules, 2016": "http://bor.up.nic.in/pdf/ENGLISH_UPLAD.pdf", "Sikkim Panchayat Act, 1993": "http://www.bareactslive.com/SIK/sik018.htm", "Sikkim Regulation of Transfer of Land Act, 2005": "https://www.latestlaws.com/wp-content/uploads/2015/07/Sikkim-Regulation-of-Transfer-of-Land-Act-2005.pdf", "Sikkim Land Act, 2014": "https://www.indiacode.nic.in/bitstream/123456789/11264/1/2014-2.pdf", "Rajasthan Water Policy, 2010": "https://water.rajasthan.gov.in/content/dam/water/water-resources-department/Miscellaneous/WaterPolicy/Rajya%20Jal%20Neti_English.pdf", "Rajasthan State Forest Policy, 2010": "https://forest.rajasthan.gov.in/content/dam/raj/forest/Rajasthan%20State%20Forest%20Policy%202010.pdf", "Gazette Notification regarding Tendu Patta (22.11.2012)": "https://forest.rajasthan.gov.in/content/dam/raj/forest/ForestDepartment/PDFs/Public%20Information/Orders%20%26%20Circulars/Gazette%20Notification%20Nov.%2C2012%20regarding%20Tandu%20Patta.pdf", "Rajasthan Panchayati Raj Rules, 1996": "http://www.bareactslive.com/Raj/rj040.htm", "Rajasthan Water (Prevention and Control of Pollution) (Amendment) Rules, 2010": "http://www.ielrc.org/content/e1037.pdf", "Rajasthan Water (Prevention and Control of Pollution) Rules, 1975": "https://www.latestlaws.com/bare-acts/state-acts-rules/rajasthan-state-laws/rajasthan-water-prevention-and-control-of-pollution-rules-1975-2/", "Rajasthan Fisheries Rules, 1958": "http://bareactslive.com/Raj/rj087.htm#0", "Rajasthan Protected Forest (Exercise of Consessions) Rules, 1960": "http://bareactslive.com/Raj/rj081.htm#0", "Rajasthan Protected Forest (Exercise of Rights) Rules, 1960": "http://bareactslive.com/Raj/rj082.htm#0", "Rajasthan Protected Forest Rules, 1957": "http://bareactslive.com/Raj/rj080.htm#0", "Rajasthan Forest Settlement Rules, 1958": "http://bareactslive.com/Raj/rj079.htm#0", "Rajasthan Tenancy (Government) Rules, 1955": "https://environment.rajasthan.gov.in/content/dam/landrevenue/revenuedepartment/Rules/Rajasthan%20Tenancy%20(Government)%20Rules,%201955.pdf", "Rajasthan Land Revenue (Allotment of Unculturable Waste Land for Development of Private Forests) Rules, 1986": "https://www.latestlaws.com/bare-acts/state-acts-rules/rajasthan-state-laws/rajasthan-land-revenue-act-1956/rajasthan-land-revenue-allotment-of-unculturable-waste-land-for-development-of-private-forest-rules-1986/", "Rajasthan Land Revenue (Allotment of Tank Bed Lands for Cultivation) Rules, 1961": "https://www.latestlaws.com/bare-acts/state-acts-rules/rajasthan-state-laws/rajasthan-land-revenue-act-1956/rajasthan-land-revenue-allotment-of-tank-bed-lands-for-cultivation-rules-1961/", "Rajasthan Land Revenue (Allotment of Tube Well Land) Rules, 1968": "https://www.legitquest.com/act/the-rajasthan-land-revenue-allotment-of-tube-well-land-rules-1968/A66C", "Rajasthan Land Revenue (Allotment of Land for Digging of Wells and Installation of Pumping Sets for Irrigation Purposes) Rules, 1979": "https://www.latestlaws.com/bare-acts/state-acts-rules/rajasthan-state-laws/rajasthan-land-revenue-act-1956/rajasthan-land-revenue-allotment-of-land-for-digging-of-wells-and-installing-of-pumping-sets-for-irrigation-purposes-rules-1979/", "Rajasthan Land Revenue (Eviction of Trespasser) Rules, 1975": "https://www.latestlaws.com/bare-acts/state-acts-rules/rajasthan-state-laws/rajasthan-land-revenue-act-1956/rajasthan-land-revenue-eviction-of-trespasser-rules-1975/", "Rajasthan Panchayati Raj Act, 1994": "http://www.bareactslive.com/RAJ/RJ038.HTM", "Commons Platform": "https://commonsplatform.in/", "": "https://www.linkedin.com/company/indian-commoner-forum"},WU=["https://www.youtube.com/results?search_query=world+commons+week+fes", "https://www.youtube.com/results?search_query=promise+of+commons+webinar", "https://www.youtube.com/results?search_query=commons+groundwater+governance+webinar", "https://www.youtube.com/results?search_query=forest+rights+act+commons+webinar", "https://www.youtube.com/results?search_query=women+commons+governance+webinar", "https://www.youtube.com/results?search_query=elinor+ostrom+governing+the+commons+lecture"];
  LAWS.forEach(x=>{ if(!x.url) x.url = LU[x.t] || ''; }); WEBINARS.forEach((x,i)=>{ if(!x.url) x.url = WU[i] || ''; });
})();
