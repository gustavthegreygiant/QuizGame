// ===== QUESTION BANK: [category, question, [options], correctIndex] — add more freely =====
const Q=[
["Geography","Capital of Australia?",["Sydney","Canberra","Melbourne","Perth"],1],
["Geography","Longest river in the world (commonly cited)?",["Amazon","Yangtze","Nile","Mississippi"],2],
["Geography","Smallest country in the world?",["Monaco","Malta","Vatican City","San Marino"],2],
["Geography","Largest hot desert?",["Gobi","Sahara","Kalahari","Arabian"],1],
["Geography","Most populous country (2024)?",["India","USA","Indonesia","China"],0],
["Geography","Which country has the most islands?",["Philippines","Sweden","Japan","Canada"],1],
["Music","Which city were The Beatles from?",["London","Manchester","Liverpool","Dublin"],2],
["Music","Strings on a standard guitar?",["4","5","6","7"],2],
["Music","Who sang 'Thriller'?",["Prince","Michael Jackson","Stevie Wonder","Usher"],1],
["Music","Lead singer of Queen?",["Freddie Mercury","Mick Jagger","Robert Plant","Bono"],0],
["Music","How many keys on a standard piano?",["76","82","88","92"],2],
["Music","Mozart's home country?",["Germany","Austria","Italy","Hungary"],1],
["Science","Chemical symbol for gold?",["Ag","Au","Go","Gd"],1],
["Science","Which planet is the Red Planet?",["Venus","Jupiter","Mars","Mercury"],2],
["Science","Bones in an adult human body?",["186","206","226","256"],1],
["Science","Powerhouse of the cell?",["Nucleus","Ribosome","Mitochondria","Golgi"],2],
["Science","Hardest natural substance?",["Quartz","Diamond","Steel","Topaz"],1],
["Science","Gas plants absorb from the air?",["Oxygen","Nitrogen","Carbon dioxide","Helium"],2],
["History","First US president?",["Lincoln","Jefferson","Washington","Adams"],2],
["History","Year World War II ended?",["1943","1945","1947","1950"],1],
["History","Year the Berlin Wall fell?",["1985","1989","1991","1993"],1],
["History","Year the Titanic sank?",["1905","1912","1918","1921"],1],
["History","Ancient Romans spoke?",["Greek","Latin","Italian","Etruscan"],1],
["History","Who painted the Mona Lisa?",["Michelangelo","Raphael","Leonardo da Vinci","Botticelli"],2],
["Movies","Studio behind Toy Story?",["DreamWorks","Pixar","Illumination","Ghibli"],1],
["Movies","Director of Jaws?",["Lucas","Spielberg","Scorsese","Cameron"],1],
["Movies","Who played Jack in Titanic?",["Brad Pitt","Leonardo DiCaprio","Matt Damon","Tom Cruise"],1],
["Movies","Who co-starred with Adam Sandler in 50 First Dates?",["Jennifer Aniston","Drew Barrymore","Cameron Diaz","Julia Roberts"],1],
["Movies","Dorothy's dog in The Wizard of Oz?",["Toto","Benji","Beethoven","Lassie"],0],
["Movies","'I'll be back' is from?",["Predator","Terminator","Rambo","Total Recall"],1],
["Sports","2022 FIFA World Cup winner?",["France","Brazil","Argentina","Croatia"],2],
["Sports","Players per basketball team on court?",["4","5","6","7"],1],
["Sports","Marathon distance?",["38.195 km","40 km","42.195 km","45 km"],2],
["Sports","Wimbledon is played on?",["Clay","Grass","Hard court","Carpet"],1],
["Sports","How often are the Summer Olympics held?",["2 years","3 years","4 years","5 years"],2],
["Sports","Sport of the Super Bowl?",["Baseball","American football","Hockey","Rugby"],1]];

// ===== MORE QUESTIONS (format: [question, CORRECT, wrong, wrong, wrong]; options are shuffled in-game) =====
const A=(c,l)=>Q.push(...l.map(x=>[c,x[0],x.slice(1),0]));
A("Geography",[
["Capital of Canada?","Ottawa","Toronto","Vancouver","Montreal"],
["Capital of Japan?","Tokyo","Kyoto","Osaka","Seoul"],
["Largest ocean?","Pacific","Atlantic","Indian","Arctic"],
["Largest country by area?","Russia","Canada","China","USA"],
["Which country is shaped like a boot?","Italy","Greece","Spain","Chile"],
["Highest mountain above sea level?","Mount Everest","K2","Kilimanjaro","Denali"],
["Victoria Falls is on the Zambia border with which country?","Zimbabwe","Botswana","Namibia","Mozambique"],
["Durban is in which South African province?","KwaZulu-Natal","Western Cape","Gauteng","Eastern Cape"]]);
A("Music",[
["Which band made the album 'Abbey Road'?","The Beatles","The Rolling Stones","Pink Floyd","The Who"],
["Beyoncé was in which group?","Destiny's Child","TLC","Spice Girls","Fifth Harmony"],
["Yo-Yo Ma plays which instrument?","Cello","Violin","Viola","Double bass"],
["Known as the 'King of Rock and Roll'?","Elvis Presley","Chuck Berry","Little Richard","Buddy Holly"],
["Who sang 'Shape of You'?","Ed Sheeran","Sam Smith","Harry Styles","Shawn Mendes"],
["Which genre originated in Jamaica?","Reggae","Salsa","Jazz","Country"],
["Who made the hit 'Jerusalema'?","Master KG","Black Coffee","Cassper Nyovest","Distruction Boyz"]]);
A("Science",[
["Chemical formula for table salt?","NaCl","KCl","NaOH","CaCO3"],
["Planet closest to the Sun?","Mercury","Venus","Earth","Mars"],
["Largest organ of the human body?","Skin","Liver","Lungs","Heart"],
["Most abundant gas in Earth's atmosphere?","Nitrogen","Oxygen","Carbon dioxide","Argon"],
["Who developed the theory of relativity?","Albert Einstein","Isaac Newton","Niels Bohr","Galileo"],
["Speed of light is about?","300,000 km/s","30,000 km/s","3,000,000 km/s","3,000 km/s"],
["Universal donor blood type?","O negative","AB positive","A positive","B negative"]]);
A("History",[
["First person to walk on the Moon?","Neil Armstrong","Buzz Aldrin","Yuri Gagarin","John Glenn"],
["South Africa's first democratically elected president?","Nelson Mandela","F. W. de Klerk","Thabo Mbeki","Jacob Zuma"],
["Year of the first Moon landing?","1969","1965","1972","1975"],
["Who built the Colosseum?","The Romans","The Greeks","The Ottomans","The Byzantines"],
["Britain's wartime Prime Minister from 1940 to 1945?","Winston Churchill","Neville Chamberlain","Clement Attlee","Anthony Eden"],
["The French Revolution began in?","1789","1776","1804","1815"],
["Who sailed to the Americas in 1492 for Spain?","Christopher Columbus","Vasco da Gama","Ferdinand Magellan","Marco Polo"]]);
A("Movies",[
["Who played Harry Potter in the films?","Daniel Radcliffe","Rupert Grint","Tom Felton","Elijah Wood"],
["Which film features Simba?","The Lion King","Madagascar","Tarzan","Bambi"],
["Who directed Titanic?","James Cameron","Steven Spielberg","Christopher Nolan","Ridley Scott"],
["First non-English film to win Best Picture?","Parasite","Roma","Amélie","Life Is Beautiful"],
["Who plays Iron Man in the MCU?","Robert Downey Jr.","Chris Evans","Chris Hemsworth","Mark Ruffalo"],
["Which film stars Brad Pitt?","Fight Club","Gladiator","Titanic","Forrest Gump"]]);
A("Sports",[
["Most FIFA World Cup wins?","Brazil","Germany","Italy","Argentina"],
["Who won the 2023 Rugby World Cup?","South Africa","New Zealand","England","France"],
["Usain Bolt is famous in which sport?","Athletics","Swimming","Cycling","Boxing"],
["Points for a try in rugby union?","5","3","7","2"],
["Michael Phelps is famous in?","Swimming","Gymnastics","Rowing","Diving"],
["Which Grand Slam is played on clay in Paris?","French Open","Wimbledon","US Open","Australian Open"]]);
A("Food & Drink",[
["Main ingredient of guacamole?","Avocado","Tomato","Pea","Lime"],
["Sushi comes from which country?","Japan","China","Korea","Thailand"],
["Rice-shaped pasta?","Orzo","Penne","Fusilli","Farfalle"],
["Most expensive spice by weight?","Saffron","Cinnamon","Paprika","Turmeric"],
["Spiced minced meat dish with an egg topping?","Bobotie","Bunny chow","Boerewors","Potjiekos"],
["Bunny chow originated in which city?","Durban","Cape Town","Johannesburg","Pretoria"],
["Drink made from fermented tea?","Kombucha","Kefir","Mead","Sake"],
["Cheese in a traditional Greek salad?","Feta","Mozzarella","Cheddar","Brie"],
["Main ingredient of hummus?","Chickpeas","Lentils","Black beans","Peanuts"]]);
A("Animals & Nature",[
["Largest land animal?","African elephant","White rhino","Hippo","Giraffe"],
["Fastest land animal?","Cheetah","Lion","Pronghorn","Greyhound"],
["How many legs does a spider have?","8","6","10","12"],
["Which mammal lays eggs?","Platypus","Bat","Dolphin","Sloth"],
["Tallest animal?","Giraffe","Elephant","Ostrich","Camel"],
["Flightless bird that lives in Antarctica?","Penguin","Ostrich","Kiwi","Emu"],
["Largest animal ever?","Blue whale","Whale shark","Sperm whale","Elephant seal"],
["Which is NOT one of Africa's Big Five?","Giraffe","Lion","Leopard","Buffalo"],
["A group of lions is called a?","Pride","Pack","Herd","Troop"]]);
A("Technology",[
["Who co-founded Microsoft?","Bill Gates","Steve Jobs","Mark Zuckerberg","Larry Page"],
["HTML stands for?","HyperText Markup Language","High Transfer Machine Language","HyperText Machine Language","Home Tool Markup Language"],
["CPU stands for?","Central Processing Unit","Computer Personal Unit","Central Program Utility","Core Processing Utility"],
["Which language styles web pages?","CSS","Python","SQL","Java"],
["Year the first iPhone launched?","2007","2004","2010","2012"],
["Bluetooth is named after?","A Viking king","A colour","A dental company","A Greek god"],
["Who owns Instagram?","Meta","Google","Snap","Microsoft"],
["Which company develops Android?","Google","Apple","Microsoft","Nokia"]]);
A("Art & Literature",[
["Who wrote Romeo and Juliet?","William Shakespeare","Charles Dickens","Jane Austen","Geoffrey Chaucer"],
["Who painted 'The Starry Night'?","Vincent van Gogh","Claude Monet","Pablo Picasso","Salvador Dalí"],
["Who wrote the Harry Potter books?","J.K. Rowling","J.R.R. Tolkien","Roald Dahl","Suzanne Collins"],
["Who wrote '1984'?","George Orwell","Aldous Huxley","Ray Bradbury","H.G. Wells"],
["Who wrote 'Long Walk to Freedom'?","Nelson Mandela","Desmond Tutu","Steve Biko","Trevor Noah"],
["Picasso co-founded which movement?","Cubism","Impressionism","Surrealism","Pop Art"],
["Who sculpted 'David'?","Michelangelo","Donatello","Bernini","Rodin"],
["In which city is the Louvre?","Paris","London","Rome","Madrid"]]);
A("TV & Pop Culture",[
["How many main characters are in Friends?","6","5","4","7"],
["Which show features Walter White?","Breaking Bad","The Wire","Dexter","Ozark"],
["Which show features a girl called Eleven?","Stranger Things","Dark","The OA","Black Mirror"],
["Homer Simpson's wife?","Marge","Lisa","Maggie","Patty"],
["Batman's home city?","Gotham","Metropolis","Star City","Central City"],
["Which show features the Iron Throne?","Game of Thrones","The Witcher","Vikings","The Rings of Power"],
["Which Johannesburg-born comedian hosted The Daily Show?","Trevor Noah","Jon Stewart","Jimmy Kimmel","Seth Meyers"],
["Where does SpongeBob live?","A pineapple","A conch shell","A rock","A boot"],
["Mario's brother?","Luigi","Wario","Toad","Yoshi"]]);
A("Space",[
["Largest planet?","Jupiter","Saturn","Neptune","Uranus"],
["Which galaxy is Earth in?","Milky Way","Andromeda","Triangulum","Whirlpool"],
["Which planet has the most prominent rings?","Saturn","Jupiter","Mars","Venus"],
["Earth's natural satellite?","The Moon","Phobos","Titan","Europa"],
["First human in space?","Yuri Gagarin","Neil Armstrong","Alan Shepard","Buzz Aldrin"],
["Closest star to Earth?","The Sun","Proxima Centauri","Sirius","Betelgeuse"],
["Earth orbits the Sun in about?","365 days","30 days","180 days","24 hours"],
["Which planet has the Great Red Spot?","Jupiter","Mars","Saturn","Neptune"]]);
