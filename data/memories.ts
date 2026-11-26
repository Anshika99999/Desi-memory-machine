export interface Memory {
  id: string;
  archiveNumber: string;
  title: string;
  hindiTitle?: string;
  slug: string;
  category: 'PEOPLE' | 'PLACES' | 'FOOD' | 'MUSIC' | 'FILMS' | 'OBJECTS' | 'CHILDHOOD' | '90s' | '80s' | 'EVERYDAY';
  era: string;
  location: string;
  description: string;
  story: string;
  image: string;
  stickers: string[];
  tags: string[];
  relatedMemoryIds: string[];
  audioAmbiance: 'radio' | 'cassette' | 'chai' | 'horn' | 'bangles' | 'paper' | 'stamp' | 'ticket';
  quote: string;
  foundNote: string;
  tapeColor?: string;
  rotation?: number;
}

export const MEMORIES: Memory[] = [
  {
    id: 'mem-001',
    archiveNumber: 'MEMORY #001',
    title: 'The Red Philips Valve Radio & Sunday Rangoli',
    hindiTitle: 'फ़िलिप्स रेडियो और अमीन सयानी',
    slug: 'red-philips-valve-radio',
    category: 'MUSIC',
    era: '1988',
    location: 'Varanasi / Lucknow',
    description: 'When the dial held the entire cosmos and Ameen Sayani was the family elder.',
    story: `Every Sunday morning at 8:00 AM sharp, before the temple bells had even finished their morning aarti, the red Philips valve radio on top of the steel Godrej almirah would begin to hum with a warm tube glow.

Brijesh Uncle would approach it with surgical reverence, turning the serrated tuning knob a quarter-millimeter to the left, then two millimeters right, until the crackling hiss parted like the Red Sea. Then came the magic words:

"Namashkar bhaiyo aur behno... main aapka dost Ameen Sayani bol raha hoon!"

The scent of mustard oil puris being fried in the rasoi, the cool terrazzo floor under bare feet, and Geeta Dutt singing through warm monophonic frequencies. Nobody was allowed to speak until the countdown reached song number one.`,
    image: '/assets/stickers_v2/philips_radio.png',
    stickers: [
      '/assets/stickers_v2/marigold_twins.png',
      '/assets/stickers_v2/vinyl_record_mood.png',
      '/assets/stickers_v2/chai_hindi_badge.png',
    ],
    tags: ['Ameen Sayani', 'Vividh Bharati', 'Godrej Almirah', 'Sunday Ritual'],
    relatedMemoryIds: ['mem-002', 'mem-003', 'mem-008'],
    audioAmbiance: 'radio',
    quote: '‘Bhaiyo aur behno... geetmala ka paanchwa number!’',
    foundNote: 'Found tucked behind the transistor user manual in Maa’s iron trunk.',
    rotation: -2,
  },
  {
    id: 'mem-002',
    archiveNumber: 'MEMORY #002',
    title: 'Meri Playlist & The Nataraj Pencil Rewind',
    hindiTitle: 'मेरी प्लेलिस्ट और कैसेट का दौर',
    slug: 'meri-playlist-90s-cassette',
    category: '90s',
    era: '1994',
    location: 'Room 14, Lajpat Nagar, Delhi',
    description: 'Side A had Kumar Sanu. Side B got chopped off because the tape ran out.',
    story: `Recorded at the local cassette dubbing shop for fifteen rupees, using a blank TDK D-90 tape. You handed the shopkeeper a handwritten slip torn from a Classmate notebook with fifteen song titles scribbled in Reynolds blue ink.

Side A had Kumar Sanu, Alka Yagnik, and Bally Sagoo’s remix. Side B had two songs cut off midway right before the guitar solo because 45 minutes ran out.

When your walkman batteries died, you inserted a hexagonal red-and-black Nataraj pencil into the cassette cog wheel and spun it frantically with your wrist to rewind to track three, saving two precious Eveready pencil cells.`,
    image: '/assets/stickers_v2/cassette_meri_playlist.png',
    stickers: [
      '/assets/stickers_v2/dil_mila_cassette.png',
      '/assets/stickers_v2/filmi_hai_hum.png',
      '/assets/stickers_v2/retro_sunglasses.png',
    ],
    tags: ['Cassette Culture', 'Walkman', 'Nataraj Pencil', 'Bollywood 90s'],
    relatedMemoryIds: ['mem-001', 'mem-004', 'mem-014'],
    audioAmbiance: 'cassette',
    quote: '‘Bhaiya, do gaane aur daal do Side B mein!’',
    foundNote: 'Found inside a shoebox under the study table with cracked plastic case.',
    rotation: 3,
  },
  {
    id: 'mem-003',
    archiveNumber: 'MEMORY #003',
    title: 'The Cutting Chai That Reset The Universe',
    hindiTitle: 'गरमा-गरम कड़क कटिंग चाय',
    slug: 'cutting-chai-cardamom',
    category: 'FOOD',
    era: '1998',
    location: 'Fort / Churchgate, Bombay',
    description: 'Half-boiled in a dented brass pan, poured from three feet high into ribbed glass.',
    story: `The tapri stood under a battered blue tarpaulin tied to a banyan trunk. Rameshwar poured milk from a dented aluminium kettle into a blackened pan, tossed in freshly crushed adrak, crushed green cardamom pods hit with a heavy brass pestle, and three spoonfuls of coarse brown sugar.

The tea was boiled four times until it turned the shade of antique teakwood. Poured from a staggering height of three feet into six ribbed glass tumblers standing in a wire caddy without spilling a single drop.

You held the glass by the very rim because the bottom was hot enough to solder circuit boards. You dipped two Parle-G biscuits for exactly 1.5 seconds—a microsecond longer and the soggy biscuit drowned to the bottom forever.`,
    image: '/assets/stickers_v2/chai_glass.png',
    stickers: [
      '/assets/stickers_v2/classic_tea_badge.png',
      '/assets/stickers_v2/chai_sutta_dosti.png',
      '/assets/stickers_v2/cutting_chai_tall.png',
    ],
    tags: ['Tapri', 'Cutting Chai', 'Parle-G', 'Adrak Elaichi'],
    relatedMemoryIds: ['mem-006', 'mem-010', 'mem-012'],
    audioAmbiance: 'chai',
    quote: '‘Rameshwar, do cutting kadak maar ke!’',
    foundNote: 'Stained with a circular tea ring on 70 GSM ruled paper.',
    rotation: -3,
  },
  {
    id: 'mem-004',
    archiveNumber: 'MEMORY #004',
    title: 'Balcony Class at Chanakya Talkies',
    hindiTitle: 'चाणक्य टॉकीज़ का बालकनी टिकट',
    slug: 'matinee-ticket-chanakya-talkies',
    category: 'FILMS',
    era: '1991',
    location: 'Chanakyapuri, New Delhi',
    description: 'Ticket #037842. Price ₹12.50. Samosa in greaseproof butter paper.',
    story: `Ticket No. 037842. Yellow cardstock with perforated torn edge, printed on a clanking Heidelberg letterpress machine. Balcony Class, Row J, Seat 14.

The cinema hall smelled of cigarette smoke, cold air-conditioning, phenyl, and deep-fried triangle samosas wrapped in greaseproof butter paper that became transparent the moment oil touched it.

When the heavy red velvet curtains parted with a mechanical rumble and the opening brass fanfare of the distributor logo played on the giant curved silver screen, eight hundred people erupted into whistling and coin-tossing.`,
    image: '/assets/stickers_v2/cinema_ticket_yellow.png',
    stickers: [
      '/assets/stickers_v2/cinema_hall_red.png',
      '/assets/stickers_v2/shabash_mere_yaar.png',
      '/assets/stickers_v2/retro_sunglasses.png',
    ],
    tags: ['Single Screen', 'Balcony Ticket', 'Interval Samosa', 'Housefull'],
    relatedMemoryIds: ['mem-002', 'mem-014'],
    audioAmbiance: 'ticket',
    quote: '‘Housefull ka board lag gaya, black mein le le!’',
    foundNote: 'Found tucked inside a 1991 diary between pages of October.',
    rotation: 4,
  },
  {
    id: 'mem-005',
    archiveNumber: 'MEMORY #005',
    title: 'Dadi’s Chhan-Chhan Lac & Glass Bangles',
    hindiTitle: 'दादी की खनकती लाख की चूड़ियाँ',
    slug: 'dadis-chhan-chhan-bangles',
    category: 'OBJECTS',
    era: '1982',
    location: 'Johari Bazaar, Jaipur',
    description: 'Twelve ruby-red lac bangles that tracked Dadi across the four-courtyard haveli.',
    story: `Dadi never needed a wristwatch or an intercom. You could map her exact coordinates through the old courtyard house simply by following the rhythmic clink and chime of her glass and lac bangles.

Twelve crimson bangles on each forearm, embedded with mirror chips and golden zari dust. When she rolled round rotis on the marble chakla, they sang in tempo. When she reached up to the high kitchen shelf to grab the hidden jar of mango achaar, they chimed like temple bells.

When we fell asleep on the rooftop charpai under open stars, she would gently brush our hair, the cool glass edges pressing against our temples like blessings.`,
    image: '/assets/stickers_v2/bangles_stack.png',
    stickers: [
      '/assets/stickers_v2/marigold_twins.png',
      '/assets/stickers_v2/jutti_shoes.png',
      '/assets/stickers_v2/lota_brass.png',
    ],
    tags: ['Jaipur Lac', 'Haveli', 'Chhan-Chhan', 'Dadi Ke Nuskhe'],
    relatedMemoryIds: ['mem-007', 'mem-009', 'mem-015'],
    audioAmbiance: 'bangles',
    quote: '‘Kaan laga ke sun, Dadi chhat pe sooji sukha rahi hain.’',
    foundNote: 'Preserved wrapped in red muslin cloth with camphor balls.',
    rotation: -4,
  },
  {
    id: 'mem-006',
    archiveNumber: 'MEMORY #006',
    title: 'The Green Auto Rickshaw & The Mechanical Meter',
    hindiTitle: 'ऑटो रिक्शा और मीटर डाउन का रोमांच',
    slug: 'bajaj-auto-rickshaw-meter-down',
    category: 'EVERYDAY',
    era: '1996',
    location: 'Connaught Place to Daryaganj, Delhi',
    description: 'Meter down! The Bajaj two-stroke bumblebee that navigated monsoons.',
    story: `The driver slammed the red mechanical flag downwards with an echoing snap: "METER DOWN!"

The green-and-yellow three-wheeled Bajaj RE buzzed like an oversized hornet trapped in a tin can. On the dashboard sat a plastic lotus with an LED that never worked, a portrait of Sherawali Mata flanked by fake marigold garland, and a printed sticker that warned: "Hans Mat Pagli, Pyar Ho Jayega."

Every pothole on Bahadur Shah Zafar Marg sent passengers airborne by three inches. The driver steered with one hand while flicking the manual side-wiper across the windshield with the other. A ride was not transportation—it was an amusement park roller-coaster that cost six rupees.`,
    image: '/assets/stickers_v2/auto_rickshaw_green.png',
    stickers: [
      '/assets/stickers_v2/horn_please_truck.png',
      '/assets/stickers_v2/nimbu_mirchi.png',
      '/assets/stickers_v2/mast_plaque.png',
    ],
    tags: ['Bajaj RE', 'Meter Down', 'Delhi Traffic', 'Two Stroke'],
    relatedMemoryIds: ['mem-003', 'mem-011'],
    audioAmbiance: 'horn',
    quote: '‘Bhaiya, meter se chaloge kya?’',
    foundNote: 'Folded bus ticket stamped with blue ink kept inside wallet flap.',
    rotation: 2,
  },
  {
    id: 'mem-007',
    archiveNumber: 'MEMORY #007',
    title: 'The Gateway Postcard with Wavy Postmarks',
    hindiTitle: 'गेटवे ऑफ़ इंडिया का पुराना पोस्टकार्ड',
    slug: 'gateway-of-india-postcard-1986',
    category: 'PLACES',
    era: '1986',
    location: 'Apollo Bunder, Bombay',
    description: '‘Poojya Pitaji, reached Bombay safely. The sea looks like boiling milk.’',
    story: `Price: 15 paise. Printed on fibrous light buff paper with Gateway of India towering over the Arabian Sea.

"Poojya Pitaji, charan sparsh. Reached Bombay safely by Paschim Express. The sea in front of Gateway looks like boiling milk during high tide. The tram lines are gone but double-decker buses look like moving red houses. Please send ₹250 by Money Order for hostel mess deposit. Your son, Ramesh."

The postmark is dated 14-OCT-1986, Bombay G.P.O., with wavy cancellation lines running across the Re. 1 elephant stamp. It travelled four days across central India by steam railway mail van.`,
    image: '/assets/stickers_v2/bombay_postcard.png',
    stickers: [
      '/assets/stickers_v2/bombay_postmark.png',
      '/assets/stickers_v2/elephant_red_stamp.png',
      '/assets/stickers_v2/air_india_ticket.png',
    ],
    tags: ['Postcard', 'Dak Ghar', 'Bombay GPO', 'Handwritten Letter'],
    relatedMemoryIds: ['mem-005', 'mem-013'],
    audioAmbiance: 'paper',
    quote: '‘Daakiya daak laya, khushi ka sandesa laya.’',
    foundNote: 'Discovered in a tin biscuit box tied with yellow jute string.',
    rotation: -5,
  },
  {
    id: 'mem-008',
    archiveNumber: 'MEMORY #008',
    title: 'Sunday Morning Newspaper & Veranda Tea',
    hindiTitle: 'रविवार का अख़बार और चबूतरे की धूप',
    slug: 'sunday-newspaper-times-of-india',
    category: 'CHILDHOOD',
    era: '1989',
    location: 'Mall Road, Shimla / Civil Lines, Kanpur',
    description: 'Unfolded like giant wings across the rattan table while tea steam rose.',
    story: `The morning paper boy threw the folded newspaper onto the first-floor balcony with pinpoint aerodynamic accuracy. It hit the floor with a satisfying slap.

The paper was massive—twenty-four broadsheet columns printed on ink that rubbed off on your thumbs. Babuji claimed the main front page and editorial; Chacha grabbed the sports column to check Kapil Dev’s county score; children fought fiercely for the colour comic supplement featuring Mandrake the Magician, Phantom, and Bahadur.

Nobody moved from the wicker chairs until the second round of adrak chai was finished and the sun reached the edge of the bougainvillea trellis.`,
    image: '/assets/stickers_v2/times_of_india.png',
    stickers: [
      '/assets/stickers_v2/hindustan_times.png',
      '/assets/stickers_v2/safety_matches_yellow.png',
      '/assets/stickers_v2/chai_glass.png',
    ],
    tags: ['Sunday Routine', 'Phantom Comic', 'Chai & News', 'Black Ink'],
    relatedMemoryIds: ['mem-001', 'mem-003', 'mem-016'],
    audioAmbiance: 'paper',
    quote: '‘Pehle comics mujhe dekhne do, phir tum padhna!’',
    foundNote: 'Yellowed clipping found flattened between encyclopedia volumes.',
    rotation: 3,
  },
  {
    id: 'mem-009',
    archiveNumber: 'MEMORY #009',
    title: 'Nimbu-Mirchi on The Sea-Green Priya Scooter',
    hindiTitle: 'नींबू-मिर्ची और नई प्रिया स्कूटर',
    slug: 'nimbu-mirchi-protective-charm',
    category: 'OBJECTS',
    era: '1993',
    location: 'Jayanagar, Bangalore',
    description: 'One plump yellow lemon, seven fiery green chillies, threaded on black nylon.',
    story: `After a nine-month waiting list and two bank visits, the brand new sea-green Priya 150cc scooter finally arrived home. Before anyone was allowed to sit on the foam seat, Ma emerged from the kitchen carrying a needle and heavy black thread.

One plump yellow lemon, seven fiery green chillies, pierced through their crowns and knotted with ritual accuracy. Tied securely underneath the front suspension horn-cast.

Papa kicked the start lever with a decisive thud. The two-stroke engine let out a cloud of aromatic blue Castrol oil smoke. The front wheel rolled forward, crushing an auspicious coconut on the driveway. Nazar averted. The universe was safe.`,
    image: '/assets/stickers_v2/nimbu_mirchi.png',
    stickers: [
      '/assets/stickers_v2/evil_eye.png',
      '/assets/stickers_v2/sun_face_folk.png',
      '/assets/stickers_v2/lotus_double_pink.png',
    ],
    tags: ['Nazar Battu', 'Priya Scooter', 'Nimbu Mirchi', 'Totka'],
    relatedMemoryIds: ['mem-006', 'mem-011'],
    audioAmbiance: 'stamp',
    quote: '‘Nazar na lage kisi ki, pehle dahi-cheeni khao!’',
    foundNote: 'Note scribbled on back of a 1993 insurance receipt.',
    rotation: -2,
  },
  {
    id: 'mem-010',
    archiveNumber: 'MEMORY #010',
    title: 'The Chilled Limca Bottle at Nagpur Platform',
    hindiTitle: 'रेलवे प्लेटफ़ॉर्म पर ठंडी लिम्का',
    slug: 'chilled-limca-crown-cap',
    category: 'FOOD',
    era: '1995',
    location: 'Nagpur Junction, Platform 2',
    description: 'The loud ‘TSHHH’ hiss that brought relief in 44-degree summer heat.',
    story: `The Grand Trunk Express screeched to a halt at Nagpur station for a twenty-minute halt. Outside, the May afternoon thermometer hit 44°C; the concrete platform radiated heat like an oven floor.

We dashed to the blue Western Railway catering stall. The vendor reached deep into a chest-freezer filled with crushed ice blocks and pulled out a heavy ribbed glass bottle of Limca.

He hooked the tin crown cap onto the cast iron churchkey opener: ‘TSHHH!’ Condensation immediately ran down the green-embossed glass. That first sip of icy lemon cloudiness stung your throat with carbonated fury and restored the human will to live.`,
    image: '/assets/stickers_v2/limca_cap.png',
    stickers: [
      '/assets/stickers_v2/haldirams_badge.png',
      '/assets/stickers_v2/good_vibes_only.png',
      '/assets/stickers_v2/chai_glass.png',
    ],
    tags: ['Limca Fizz', 'Indian Railways', 'Nagpur Platform', 'Summer Travel'],
    relatedMemoryIds: ['mem-003', 'mem-013'],
    audioAmbiance: 'chai',
    quote: '‘Bhaiya, do thandi Limca jaldi, gaadi chhoot jayegi!’',
    foundNote: 'Dented bottle cap collected and kept inside a brass pencil tin.',
    rotation: 5,
  },
  {
    id: 'mem-011',
    archiveNumber: 'MEMORY #011',
    title: 'Grand Trunk Road: HORN PLEASE OK',
    hindiTitle: 'हॉर्न प्लीज और ढाबे की दाल मखनी',
    slug: 'horn-please-grand-trunk-truck',
    category: 'EVERYDAY',
    era: '1997',
    location: 'GT Road, Ambala to Jalandhar',
    description: 'A 16-wheel painted beast blaring musical air horns under midnight stars.',
    story: `Highways in India are not roads; they are moving open-air art galleries. The rear tailgate of the sixteen-wheel Tata truck was a symphony of enamel sign-painting: two radiant peacocks guarding the number plate, lotus vines framing the mud flaps, and the iconic typography:

‘H O R N   P L E A S E’
‘B U R R A A A H !’

At 2:00 AM outside a roadside dhaba near Murthal, twelve trucks rested with their diesel engines gently idling. Charpais made of woven jute were laid out under 100-watt bare lightbulbs. Thick tandoori rotis with yellow butter melting in pools, hot dal makhani, and the deep bellow of an air horn in the dark distance.`,
    image: '/assets/stickers_v2/horn_please_truck.png',
    stickers: [
      '/assets/stickers_v2/auto_rickshaw_green.png',
      '/assets/stickers_v2/shabash_mere_yaar.png',
      '/assets/stickers_v2/peacock.png',
    ],
    tags: ['Truck Art', 'GT Road', 'Dhaba Culture', 'Horn Please'],
    relatedMemoryIds: ['mem-006', 'mem-012'],
    audioAmbiance: 'horn',
    quote: '‘Has mat pagli, dil toot jayega!’',
    foundNote: 'Receipt from a midnight highway petrol pump stamped in red ink.',
    rotation: -3,
  },
  {
    id: 'mem-012',
    archiveNumber: 'MEMORY #012',
    title: 'Crispy Aloo Tikki Behind the Girls’ College',
    hindiTitle: 'गरमा-गरम करारी आलू टिक्की',
    slug: 'aloo-tikki-street-cart',
    category: 'FOOD',
    era: '1992',
    location: 'Hazratganj, Lucknow / Sadar Bazaar',
    description: 'Sizzling on a giant convex iron tawa, served in dried leaf donas.',
    story: `The wooden pushcart had red-and-white striped canvas awnings. On top sat a three-foot convex cast-iron tawa where forty thick spiced potato patties sizzled together in golden desi ghee.

The master pressed each tikki down with a flat brass spatula—‘CHHHH!’—letting the crust turn impossibly crisp and crackled.

Transferred swiftly into a bowl made of dried sal leaves (dona), smothered in whipped sweetened yogurt, tangy tamarind sonth, fiery mint-coriander chutney, roasted cumin powder, and wafer-thin slivers of fresh ginger. You ate standing up on one foot, guarding your bowl from hungry cousins.`,
    image: '/assets/stickers_v2/aloo_tikki_stall.png',
    stickers: [
      '/assets/stickers_v2/aloo_tikki_plate.png',
      '/assets/stickers_v2/desi_girl.png',
      '/assets/stickers_v2/haldirams_badge.png',
    ],
    tags: ['Street Food', 'Aloo Tikki', 'Dona', 'Desi Ghee'],
    relatedMemoryIds: ['mem-003', 'mem-010'],
    audioAmbiance: 'chai',
    quote: '‘Bhaiya, thodi meethi chutney aur thoda masala upar se!’',
    foundNote: 'Note written on greasy parchment paper with pencil.',
    rotation: 4,
  },
  {
    id: 'mem-013',
    archiveNumber: 'MEMORY #013',
    title: 'The Maharajah’s Flight: Air India Boeing 747',
    hindiTitle: 'महाराजा की उड़ान और लाल बॉर्डर टिकट',
    slug: 'air-india-boarding-pass-1984',
    category: 'PLACES',
    era: '1984',
    location: 'Palam Airport, Delhi to Santa Cruz, Bombay',
    description: 'Flight AI-102. Printed red borders and the smiling Maharajah bowing politely.',
    story: `Back when flying was an event of cosmic significance, the entire extended family—uncles, aunts, three neighbours, and two scooters—drove to Palam Airport just to wave from the open visitor’s gallery.

The boarding pass was an orange-and-cream card with perforated counterfoils. The smiling Maharajah bowed with folded hands in his red sherwani.

Inside the Queen of the Skies Boeing 747: plush crimson carpet, windows framed like Rajasthani jharokhas, air hostesses dressed in crimson Kanjeevaram sarees offering roasted salted cashews from silver-lined foil pouches. Stepping off the mobile staircase onto the tarmac felt like entering another planet.`,
    image: '/assets/stickers_v2/air_india_ticket.png',
    stickers: [
      '/assets/stickers_v2/tiger_stamp.png',
      '/assets/stickers_v2/india_lotus_stamp_blue.png',
      '/assets/stickers_v2/bombay_postcard.png',
    ],
    tags: ['Air India', 'The Maharajah', 'Vintage Aviation', 'Boeing 747'],
    relatedMemoryIds: ['mem-007', 'mem-010'],
    audioAmbiance: 'paper',
    quote: '‘Yatriyon se nivedan hai kursi ki peti baandh lein.’',
    foundNote: 'Stowed inside an antique passport jacket with faded gold lettering.',
    rotation: -4,
  },
  {
    id: 'mem-014',
    archiveNumber: 'MEMORY #014',
    title: 'The 70s Bollywood Calendar Queen',
    hindiTitle: 'सत्तर के दशक की फ़िल्मी हीरोइन',
    slug: '70s-bollywood-calendar-lady',
    category: 'FILMS',
    era: '1978',
    location: 'Novelty Cinema / Chandni Chowk, Delhi',
    description: 'Winged eyeliner, heavy jhumkas, and the golden era of hand-painted posters.',
    story: `Before Photoshop existed, every cinema hoarding, barbershop calendar, and firecracker box was painted by hand by masters working on scaffolds with giant bristle brushes.

Winged eyeliner drawn with kohl that extended towards the temples, a fragrant gajra of fresh jasmine pinned into a bouffant bun, and heavy silver filigree jhumkas that swayed with dramatic fury.

Her painted gaze watched over chai shops, tailor counters, and scooter repair shops for three straight decades without ever aging a single second.`,
    image: '/assets/stickers_v2/retro_lady.png',
    stickers: [
      '/assets/stickers_v2/kiss_lips.png',
      '/assets/stickers_v2/bas_yahi_zindagi.png',
      '/assets/stickers_v2/filmi_hai_hum.png',
    ],
    tags: ['Calendar Art', 'Bollywood 70s', 'Handpainted Poster', 'Filmi'],
    relatedMemoryIds: ['mem-002', 'mem-004'],
    audioAmbiance: 'radio',
    quote: '‘Hum sab filmi hain, bas background music ki kami hai!’',
    foundNote: 'Ripped calendar page preserved inside a steel trunk lid.',
    rotation: 3,
  },
  {
    id: 'mem-015',
    archiveNumber: 'MEMORY #015',
    title: 'Tilla-Embroidered Juttis & Marigold Petals',
    hindiTitle: 'तिल्ले वाली जूती और गेंदे के फूल',
    slug: 'punjabi-tilla-juttis-wedding',
    category: 'OBJECTS',
    era: '1990',
    location: 'Old City, Amritsar',
    description: 'Camel leather, real copper tilla wire, and four hours of dancing on carpets.',
    story: `Hand-stitched in the narrow alleys behind the Golden Temple by craftsmen whose grandfathers made footwear for royalty. Real copper and silver tilla wire woven into intricate floral jalis on soft camel hide.

Every elder warned: "Put coconut oil inside the heel overnight, or the jutti will bite your ankles by midnight!"

Worn proudly through four hours of energetic bhangra, dhol beats that rattled your ribcage, and showers of fragrant orange marigold petals thrown over the wedding procession. When you finally slipped them off under the dining tent, your feet were red, but your soul was glowing.`,
    image: '/assets/stickers_v2/jutti_shoes.png',
    stickers: [
      '/assets/stickers_v2/marigold_twins.png',
      '/assets/stickers_v2/aao_kabhi_haveli_pe.png',
      '/assets/stickers_v2/lantern.png',
    ],
    tags: ['Amritsari Jutti', 'Tilla Work', 'Desi Wedding', 'Marigold Shower'],
    relatedMemoryIds: ['mem-005', 'mem-009'],
    audioAmbiance: 'bangles',
    quote: '‘Jutti le de ve saunkaaneya, cham cham kardi aawan!’',
    foundNote: 'Wrapped in butter paper inside a shoe box marked 1990.',
    rotation: -3,
  },
  {
    id: 'mem-016',
    archiveNumber: 'MEMORY #016',
    title: 'The Safety Matchbox Multi-Storey Castle',
    hindiTitle: 'माचिस की डिब्बियों का आलीशान महल',
    slug: 'safety-matches-box-castle',
    category: 'CHILDHOOD',
    era: '1985',
    location: 'Sivakasi / Allahabad',
    description: 'Yellow box with running man, sulfur smell, and homemade maida glue.',
    story: `Forty-eight empty matchboxes collected over eight months from kitchen corners and Chacha’s cigarette packets. Glued together with homemade maida flour paste cooked over the kitchen gas burner.

Each drawer pulled out with a thread handle to house a secret treasure: a shiny tamarind seed, two red lucky abrus beans, a bent brass safety pin, an expired bus ticket, and a dead moth’s golden wing.

The side striking strip with red phosphorus had that intoxicating, sharp sulfur fragrance that meant Diwali was only three months away.`,
    image: '/assets/stickers_v2/safety_matches_yellow.png',
    stickers: [
      '/assets/stickers_v2/safety_matches_elephant.png',
      '/assets/stickers_v2/elephant_blue.png',
      '/assets/stickers_v2/lantern.png',
    ],
    tags: ['Matchbox Art', 'Sivakasi', 'Childhood Craft', 'Maida Gond'],
    relatedMemoryIds: ['mem-008', 'mem-009'],
    audioAmbiance: 'stamp',
    quote: '‘Maachis ki dibbi fekna mat, meri car ka garage banega!’',
    foundNote: 'Drawn in pencil on back of an empty matchbox slide tray.',
    rotation: 4,
  },
];
