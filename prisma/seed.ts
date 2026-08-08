import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const DEMO_PASSWORD = "password123";

async function upsertDemoUser(
  email: string,
  name: string,
  role: "ADMIN" | "CAMPER" | "HOST" | "LENDER"
) {
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
  return prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name, role, passwordHash },
  });
}

const CAMPSITES = [
  {
    name: "Taman Negara Riverside Camp",
    state: "Pahang",
    town: "Kuala Tahan",
    latitude: 4.3833,
    longitude: 102.4,
    pricePerNightCents: 6000,
    maxGuests: 6,
    amenities: "toilet,water,firepit,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200",
    tags: ["Waterfall", "Beginner", "Family"],
    description:
      "Camp beside the Tembeling River at the edge of one of the world's oldest rainforests. A great base for jungle trekking and canopy walk day trips.",
  },
  {
    name: "Cameron Highlands Tea Valley Camp",
    state: "Pahang",
    town: "Tanah Rata",
    latitude: 4.472,
    longitude: 101.38,
    pricePerNightCents: 5500,
    maxGuests: 4,
    amenities: "toilet,water,firepit",
    coverImageUrl: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=1200",
    tags: ["Cool Climate", "Family"],
    description:
      "Cool-weather camping overlooking rolling tea plantations. Nights get chilly, so bring warm layers.",
  },
  {
    name: "Fraser's Hill Highland Retreat",
    state: "Pahang",
    town: "Fraser's Hill",
    latitude: 3.7133,
    longitude: 101.7381,
    pricePerNightCents: 7000,
    maxGuests: 5,
    amenities: "toilet,water,firepit,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1487730116645-74489c95b41b?w=1200",
    tags: ["Cool Climate", "Birdwatching"],
    description:
      "A colonial-era hill station known for birdwatching and misty mornings. RV-friendly access road.",
  },
  {
    name: "Bukit Larut Cloud Forest Camp",
    state: "Perak",
    town: "Taiping",
    latitude: 4.863,
    longitude: 100.777,
    pricePerNightCents: 4500,
    maxGuests: 4,
    amenities: "toilet,firepit",
    coverImageUrl: "https://images.unsplash.com/photo-1508873696983-2dfd5898f08b?w=1200",
    tags: ["Cool Climate", "Beginner"],
    description:
      "Malaysia's oldest hill station, blanketed in cloud forest. Steep access road — 4WD or RV recommended.",
  },
  {
    name: "Gunung Ledang Waterfall Base Camp",
    state: "Johor",
    town: "Tangkak",
    latitude: 2.376,
    longitude: 102.591,
    pricePerNightCents: 4000,
    maxGuests: 8,
    amenities: "toilet,water,firepit,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1476041800959-2f6bb412c8ce?w=1200",
    tags: ["Waterfall", "Group", "RV-friendly"],
    description:
      "Legendary mountain steeped in folklore, with waterfalls and swimming pools a short walk from camp.",
  },
  {
    name: "Kuala Selangor Riverside RV Park",
    state: "Selangor",
    town: "Kuala Selangor",
    latitude: 3.348,
    longitude: 101.254,
    pricePerNightCents: 8000,
    maxGuests: 6,
    amenities: "toilet,water,electricity,parking,rv-hookup",
    coverImageUrl: "https://images.unsplash.com/photo-1517824806704-9040b037703b?w=1200",
    tags: ["RV-friendly", "Fireflies", "Family"],
    description:
      "Purpose-built RV hookups by the river, close to the famous Kuala Selangor firefly colonies.",
  },
  {
    name: "Langkawi Beachfront Camp",
    state: "Kedah",
    town: "Pantai Cenang",
    latitude: 6.35,
    longitude: 99.8,
    pricePerNightCents: 9000,
    maxGuests: 6,
    amenities: "toilet,water,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1476041800959-2f6bb412c8ce?w=1200",
    tags: ["Beach", "Family", "RV-friendly"],
    description:
      "Fall asleep to the sound of waves on this UNESCO Geopark island. Sunset views over the Andaman Sea.",
  },
  {
    name: "Kundasang Highland Camp (near Mt. Kinabalu)",
    state: "Sabah",
    town: "Kundasang",
    latitude: 6.0167,
    longitude: 116.5667,
    pricePerNightCents: 6500,
    maxGuests: 5,
    amenities: "toilet,water,firepit,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1496545672447-f699b503d270?w=1200",
    tags: ["Mountain View", "Cool Climate"],
    description:
      "Wake up to views of Mount Kinabalu, Southeast Asia's tallest peak. Vegetable farms and cool mountain air.",
  },
  {
    name: "Bako National Park Coastal Camp",
    state: "Sarawak",
    town: "Kuching",
    latitude: 1.7167,
    longitude: 110.4667,
    pricePerNightCents: 5000,
    maxGuests: 4,
    amenities: "toilet,water",
    coverImageUrl: "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=1200",
    tags: ["Wildlife", "Beginner"],
    description:
      "Sea stacks, mangroves, and proboscis monkeys in Sarawak's oldest national park. Boat-in access only.",
  },
  {
    name: "Endau-Rompin Rainforest Camp",
    state: "Johor",
    town: "Kahang",
    latitude: 2.4667,
    longitude: 103.3833,
    pricePerNightCents: 5500,
    maxGuests: 8,
    amenities: "toilet,water,firepit",
    coverImageUrl: "https://images.unsplash.com/photo-1445308394109-4ec2920981b1?w=1200",
    tags: ["Waterfall", "Group", "Wildlife"],
    description:
      "One of the oldest tropical rainforests on Earth, home to waterfalls, rapids, and rare wildlife.",
  },
  {
    name: "Tasik Kenyir Lakeside Camp",
    state: "Terengganu",
    town: "Kuala Berang",
    latitude: 4.9833,
    longitude: 102.75,
    pricePerNightCents: 6500,
    maxGuests: 6,
    amenities: "toilet,water,firepit,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200",
    tags: ["Family", "Equipment Rental"],
    description:
      "Camp on the shores of Malaysia's largest man-made lake, with houseboats, fishing, and jungle waterfalls a short boat ride away.",
  },
  {
    name: "Setiu Wetlands Eco Camp",
    state: "Terengganu",
    town: "Setiu",
    latitude: 5.6833,
    longitude: 102.7333,
    pricePerNightCents: 5000,
    maxGuests: 4,
    amenities: "toilet,water",
    coverImageUrl: "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=1200",
    tags: ["Wildlife", "Beginner"],
    description:
      "A rare lagoon-river-forest wetland system home to terrapins and migratory birds — a quiet, eco-focused alternative to Terengganu's beach camps.",
  },
  {
    name: "Merang Jetty Beach Camp",
    state: "Terengganu",
    town: "Merang",
    latitude: 5.4667,
    longitude: 103.0167,
    pricePerNightCents: 7000,
    maxGuests: 6,
    amenities: "toilet,water,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200",
    tags: ["Beach", "Family"],
    description:
      "A mainland base camp near the jetty for the Redang and Perhentian islands — calm beach camping with an island-hopping trip just a boat ride away.",
  },
  {
    name: "Gunung Stong Waterfall Camp",
    state: "Kelantan",
    town: "Dabong",
    latitude: 5.4333,
    longitude: 101.8667,
    pricePerNightCents: 5500,
    maxGuests: 8,
    amenities: "toilet,firepit",
    coverImageUrl: "https://images.unsplash.com/photo-1515444744559-7be63e1600de?w=1200",
    tags: ["Waterfall", "Group"],
    description:
      "Base camp for the multi-tier Baha and Saok waterfalls, and the trailhead for summiting Gunung Stong itself.",
  },
  {
    name: "Dabong Riverside Camp",
    state: "Kelantan",
    town: "Dabong",
    latitude: 5.3667,
    longitude: 101.9667,
    pricePerNightCents: 4500,
    maxGuests: 6,
    amenities: "toilet,water,firepit",
    coverImageUrl: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200",
    tags: ["Beginner", "Family"],
    description:
      "A relaxed riverside camp accessible by the scenic jungle railway, popular for tubing and cave exploration nearby.",
  },
  {
    name: "Gunung Datuk Base Camp",
    state: "Negeri Sembilan",
    town: "Rembau",
    latitude: 2.6167,
    longitude: 102.05,
    pricePerNightCents: 4000,
    maxGuests: 6,
    amenities: "toilet,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1521292270410-a8c4d716d518?w=1200",
    tags: ["Beginner", "Mountain View"],
    description:
      "A popular near-Klang-Valley hiking base camp at the foot of one of Negeri Sembilan's signature short, steep peaks.",
  },
  {
    name: "Port Dickson Beach Camp",
    state: "Negeri Sembilan",
    town: "Port Dickson",
    latitude: 2.5222,
    longitude: 101.7967,
    pricePerNightCents: 8000,
    maxGuests: 6,
    amenities: "toilet,water,electricity,parking,rv-hookup",
    coverImageUrl: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200",
    tags: ["Beach", "RV-friendly", "Family"],
    description:
      "A straightforward, family-friendly Straits of Malacca beach camp, popular for weekend RV getaways from the Klang Valley.",
  },
  {
    name: "Gunung Angsi Forest Camp",
    state: "Negeri Sembilan",
    town: "Kuala Pilah",
    latitude: 2.7167,
    longitude: 102.0333,
    pricePerNightCents: 4500,
    maxGuests: 5,
    amenities: "toilet,firepit",
    coverImageUrl: "https://images.unsplash.com/photo-1516214104703-d870798883c5?w=1200",
    tags: ["Mountain View", "Beginner"],
    description:
      "A quieter forest-reserve camp at the base of Gunung Angsi, with a network of waterfalls along the ascent trail.",
  },
  {
    name: "Sungai Congkak Riverside Camp",
    state: "Selangor",
    town: "Hulu Langat",
    latitude: 3.2667,
    longitude: 101.8667,
    pricePerNightCents: 4500,
    maxGuests: 6,
    amenities: "toilet,water,firepit,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=1200",
    tags: ["Family", "Beginner", "Equipment Rental"],
    description:
      "One of the most accessible river-camping spots from Kuala Lumpur, with shallow pools that make it popular with first-time campers and families.",
  },
  {
    name: "Sekeping Serendah Forest Retreat",
    state: "Selangor",
    town: "Serendah",
    latitude: 3.3667,
    longitude: 101.5833,
    pricePerNightCents: 9000,
    maxGuests: 4,
    amenities: "toilet,water,electricity",
    coverImageUrl: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=1200",
    tags: ["Glamping", "Cool Climate"],
    description:
      "A design-forward glamping retreat set among reclaimed timber structures in a quiet forest clearing — a step up from traditional tent camping.",
  },
  {
    name: "Broga Hill Sunrise Camp",
    state: "Selangor",
    town: "Semenyih",
    latitude: 2.9333,
    longitude: 101.85,
    pricePerNightCents: 4000,
    maxGuests: 8,
    amenities: "toilet,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1517824806704-9040b037703b?w=1200",
    tags: ["Group", "Beginner"],
    description:
      "Base camp for Selangor's most popular sunrise hiking hill — arrive the evening before to beat the day-trip crowds to the summit.",
  },
  {
    name: "Royal Belum Rainforest Camp",
    state: "Perak",
    town: "Gerik",
    latitude: 5.6667,
    longitude: 101.3167,
    pricePerNightCents: 7500,
    maxGuests: 8,
    amenities: "toilet,water,firepit",
    coverImageUrl: "https://images.unsplash.com/photo-1487730116645-74489c95b41b?w=1200",
    tags: ["Wildlife", "Group", "Waterfall"],
    description:
      "A boat-access camp deep inside one of the world's oldest rainforests, home to elephants, hornbills, and the giant Rafflesia flower.",
  },
  {
    name: "Gopeng River Tubing Camp",
    state: "Perak",
    town: "Gopeng",
    latitude: 4.4167,
    longitude: 101.1833,
    pricePerNightCents: 5000,
    maxGuests: 6,
    amenities: "toilet,water,firepit,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200",
    tags: ["Family", "Equipment Rental", "Beginner"],
    description:
      "A well-established adventure-tourism town camp, known for river tubing, caving, and white-water rafting day trips.",
  },
  {
    name: "Gunung Mulu Cave Country Camp",
    state: "Sarawak",
    town: "Mulu",
    latitude: 4.05,
    longitude: 114.8167,
    pricePerNightCents: 9500,
    maxGuests: 6,
    amenities: "toilet,water,electricity",
    coverImageUrl: "https://images.unsplash.com/photo-1546587348-d12660c30c50?w=1200",
    tags: ["Wildlife", "Group"],
    description:
      "Gateway camp for the UNESCO World Heritage-listed Mulu Caves and the Pinnacles — flights or a long river journey required to reach it.",
  },
  {
    name: "Kubah Rainforest Camp",
    state: "Sarawak",
    town: "Kuching",
    latitude: 1.6167,
    longitude: 110.1833,
    pricePerNightCents: 5000,
    maxGuests: 4,
    amenities: "toilet,water",
    coverImageUrl: "https://images.unsplash.com/photo-1502786129293-79981df4e689?w=1200",
    tags: ["Wildlife", "Beginner"],
    description:
      "A short drive from Kuching, home to one of the richest palm collections in the world and frog-watching night walks.",
  },
  {
    name: "Tip of Borneo Coastal Camp",
    state: "Sabah",
    town: "Kudat",
    latitude: 6.9667,
    longitude: 116.75,
    pricePerNightCents: 6000,
    maxGuests: 6,
    amenities: "toilet,water,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?w=1200",
    tags: ["Beach", "Family"],
    description:
      "Camp at the northernmost point of Borneo, where the South China Sea meets the Sulu Sea — dramatic sunsets, minimal crowds.",
  },
  {
    name: "Poring Hot Springs Camp",
    state: "Sabah",
    town: "Ranau",
    latitude: 6.05,
    longitude: 116.7,
    pricePerNightCents: 7000,
    maxGuests: 5,
    amenities: "toilet,water,electricity",
    coverImageUrl: "https://images.unsplash.com/photo-1516214104703-d870798883c5?w=1200",
    tags: ["Cool Climate", "Family"],
    description:
      "Natural sulphur hot springs and a canopy walkway near the base of Mount Kinabalu — a relaxing add-on after a Kinabalu summit attempt.",
  },
  {
    name: "Gunung Belumut Forest Camp",
    state: "Johor",
    town: "Kluang",
    latitude: 2.2667,
    longitude: 103.2833,
    pricePerNightCents: 4500,
    maxGuests: 6,
    amenities: "toilet,water,firepit",
    coverImageUrl: "https://images.unsplash.com/photo-1476231682828-37e571bc172f?w=1200",
    tags: ["Waterfall", "Beginner"],
    description:
      "A forest-reserve camp with a waterfall and natural pools at the base of Johor's second-highest peak.",
  },
  {
    name: "Desaru Beach Camp",
    state: "Johor",
    town: "Desaru",
    latitude: 1.5833,
    longitude: 104.2333,
    pricePerNightCents: 8500,
    maxGuests: 8,
    amenities: "toilet,water,electricity,parking,rv-hookup",
    coverImageUrl: "https://images.unsplash.com/photo-1502786129293-79981df4e689?w=1200",
    tags: ["Beach", "RV-friendly", "Group", "Pet Friendly"],
    description:
      "A long, easygoing stretch of beach on Johor's east coast, popular with RV groups and pet owners looking for space to roam.",
  },
  // ---------- Additional real Malaysian campsites & hiking sites, covering every state ----------
  {
    name: "Perlis State Park Wang Kelian Camp",
    state: "Perlis",
    town: "Kaki Bukit",
    latitude: 6.4667,
    longitude: 100.1833,
    pricePerNightCents: 4000,
    maxGuests: 6,
    difficulty: "LV2",
    amenities: "toilet,water,firepit",
    coverImageUrl: "https://images.unsplash.com/photo-1521292270410-a8c4d716d518?w=1200",
    tags: ["Wildlife", "Beginner"],
    description:
      "Malaysia's smallest state park, straddling limestone hill forest on the Thai border near the Gua Kelam show cave. Home to hornbills and a genuinely rugged, less-visited trail network.",
  },
  {
    name: "Penang National Park Pantai Kerachut Camp",
    state: "Penang",
    town: "Teluk Bahang",
    latitude: 5.4667,
    longitude: 100.2,
    pricePerNightCents: 5000,
    maxGuests: 6,
    difficulty: "LV2",
    amenities: "toilet,water",
    coverImageUrl: "https://images.unsplash.com/photo-1476041800959-2f6bb412c8ce?w=1200",
    tags: ["Beach", "Wildlife", "Birdwatching"],
    description:
      "Officially the world's smallest national park. A coastal jungle trail leads to Pantai Kerachut, a turtle-nesting beach with a meromictic lake behind the dunes.",
  },
  {
    name: "Penang Hill Moongate Forest Camp",
    state: "Penang",
    town: "Air Itam",
    latitude: 5.4233,
    longitude: 100.2743,
    pricePerNightCents: 6500,
    maxGuests: 4,
    difficulty: "LV1",
    amenities: "toilet,water,electricity,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1516214104703-d870798883c5?w=1200",
    tags: ["Cool Climate", "Family", "Beginner"],
    description:
      "A hill-station camp above George Town, reachable by funicular railway. Cooler nights, colonial bungalow ruins nearby, and easy forest walks around the summit.",
  },
  {
    name: "Gunung Jerai Summit Camp",
    state: "Kedah",
    town: "Yan",
    latitude: 5.7889,
    longitude: 100.4325,
    pricePerNightCents: 4500,
    maxGuests: 6,
    difficulty: "LV2",
    amenities: "toilet,water,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1516214104703-d870798883c5?w=1200",
    tags: ["Mountain View", "Cool Climate"],
    description:
      "Kedah's tallest peak and a solitary landmark visible from across the northern rice plains. Ancient candi ruins near the summit reward the steady climb up.",
  },
  {
    name: "Lata Kinjang Waterfall Camp",
    state: "Perak",
    town: "Sungkai",
    latitude: 4.1667,
    longitude: 101.35,
    pricePerNightCents: 3500,
    maxGuests: 8,
    difficulty: "LV1",
    amenities: "toilet,water,firepit,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200",
    tags: ["Waterfall", "Family", "Beginner"],
    description:
      "One of Peninsular Malaysia's tallest waterfalls, tumbling down the Titiwangsa foothills beside a well-marked picnic and camping ground — an easy first waterfall camp.",
  },
  {
    name: "Gunung Korbu Titiwangsa Camp",
    state: "Perak",
    town: "Kampar",
    latitude: 4.6667,
    longitude: 101.35,
    pricePerNightCents: 5500,
    maxGuests: 4,
    difficulty: "LV3",
    amenities: "water",
    coverImageUrl: "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?w=1200",
    tags: ["Mountain View", "Wildlife"],
    description:
      "Base camp for Peninsular Malaysia's second-highest peak. A multi-day ridge trek through mossy forest for experienced hikers only — no shortcuts, no easy exit.",
  },
  {
    name: "Gunung Nuang Death March Camp",
    state: "Selangor",
    town: "Hulu Langat",
    latitude: 3.1167,
    longitude: 101.85,
    pricePerNightCents: 3000,
    maxGuests: 4,
    difficulty: "LV3",
    amenities: "water",
    coverImageUrl: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=1200",
    tags: ["Mountain View"],
    description:
      "Selangor's highest peak and the trail every KL hiker eventually tests themselves against — river crossings, a brutal false summit, and a reputation that precedes it.",
  },
  {
    name: "Templer's Park Rainforest Camp",
    state: "Selangor",
    town: "Rawang",
    latitude: 3.2833,
    longitude: 101.6167,
    pricePerNightCents: 4000,
    maxGuests: 8,
    difficulty: "LV1",
    amenities: "toilet,water,firepit,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=1200",
    tags: ["Waterfall", "Family", "Beginner"],
    description:
      "One of the oldest gazetted forest reserves in the country, minutes from the city. Waterfall pools and gentle trails make this a reliable first-timer's overnight.",
  },
  {
    name: "Kenaboi Forest Reserve Camp",
    state: "Negeri Sembilan",
    town: "Jelebu",
    latitude: 2.9333,
    longitude: 102.0333,
    pricePerNightCents: 4500,
    maxGuests: 4,
    difficulty: "LV3",
    amenities: "water",
    coverImageUrl: "https://images.unsplash.com/photo-1508873696983-2dfd5898f08b?w=1200",
    tags: ["Wildlife", "Mountain View"],
    description:
      "One of the last stands of virgin lowland dipterocarp forest in the state. Remote, largely unmarked trails — a serious trip for campers who already know what they're doing.",
  },
  {
    name: "Ayer Keroh Forest Recreation Camp",
    state: "Melaka",
    town: "Ayer Keroh",
    latitude: 2.2667,
    longitude: 102.2667,
    pricePerNightCents: 3500,
    maxGuests: 8,
    difficulty: "LV1",
    amenities: "toilet,water,firepit,parking,electricity",
    coverImageUrl: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=1200",
    tags: ["Family", "Beginner", "Group"],
    description:
      "A managed forest-recreation ground on the edge of Melaka city — flat pitches, a canopy walk, and paved paths that make it a comfortable first solo trip.",
  },
  {
    name: "Pulau Besar Island Camp",
    state: "Melaka",
    town: "Umbai",
    latitude: 2.15,
    longitude: 102.3667,
    pricePerNightCents: 6500,
    maxGuests: 6,
    difficulty: "LV1",
    amenities: "toilet,water",
    coverImageUrl: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200",
    tags: ["Beach", "Family"],
    description:
      "A short boat ride from Umbai jetty to a quiet island beach with none of Melaka mainland's crowds — bring everything you need, the island keeps it simple.",
  },
  {
    name: "Gunung Panti Forest Camp",
    state: "Johor",
    town: "Kota Tinggi",
    latitude: 1.75,
    longitude: 103.9667,
    pricePerNightCents: 4000,
    maxGuests: 6,
    difficulty: "LV2",
    amenities: "toilet,water,firepit",
    coverImageUrl: "https://images.unsplash.com/photo-1476041800959-2f6bb412c8ce?w=1200",
    tags: ["Wildlife", "Mountain View"],
    description:
      "A forest reserve popular with Singaporean and Johorean hikers for its network of interconnecting ridge trails and genuine jungle immersion without a multi-day commitment.",
  },
  {
    name: "Tanjung Piai Coastal Camp",
    state: "Johor",
    town: "Pontian",
    latitude: 1.2667,
    longitude: 103.5167,
    pricePerNightCents: 4000,
    maxGuests: 6,
    difficulty: "LV1",
    amenities: "toilet,water,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200",
    tags: ["Wildlife", "Family", "Birdwatching"],
    description:
      "Camp near the southernmost tip of continental Asia, a mangrove and mudflat reserve facing the Strait of Malacca — flat, easy walking and excellent birdlife.",
  },
  {
    name: "Gunung Tahan Summit Trek Camp",
    state: "Pahang",
    town: "Kuala Tahan",
    latitude: 4.6333,
    longitude: 102.2333,
    pricePerNightCents: 7000,
    maxGuests: 4,
    difficulty: "LV3",
    amenities: "water",
    coverImageUrl: "https://images.unsplash.com/photo-1517824806704-9040b037703b?w=1200",
    tags: ["Mountain View", "Wildlife"],
    description:
      "Base for the multi-day trek up Peninsular Malaysia's highest peak, deep inside Taman Negara. A serious 4–7 day expedition, not a weekend outing.",
  },
  {
    name: "Janda Baik Riverside Camp",
    state: "Pahang",
    town: "Bentong",
    latitude: 3.3667,
    longitude: 101.85,
    pricePerNightCents: 5500,
    maxGuests: 6,
    difficulty: "LV1",
    amenities: "toilet,water,firepit,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
    tags: ["Cool Climate", "Family", "Fireflies"],
    description:
      "A cool, hilly retreat just past Genting's foothills, threaded by clear streams — a favourite low-effort weekend escape from the Klang Valley.",
  },
  {
    name: "Genting Highlands Awana Camp",
    state: "Pahang",
    town: "Genting Highlands",
    latitude: 3.4167,
    longitude: 101.7833,
    pricePerNightCents: 6000,
    maxGuests: 6,
    difficulty: "LV1",
    amenities: "toilet,water,electricity,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
    tags: ["Cool Climate", "Family", "Group"],
    description:
      "Cool highland camping just below the resort, with forest trails through the Awana skyway area and genuinely chilly nights year-round.",
  },
  {
    name: "Tasik Chini Lakeside Camp",
    state: "Pahang",
    town: "Pekan",
    latitude: 3.4167,
    longitude: 102.8833,
    pricePerNightCents: 5000,
    maxGuests: 6,
    difficulty: "LV2",
    amenities: "toilet,water",
    coverImageUrl: "https://images.unsplash.com/photo-1521292270410-a8c4d716d518?w=1200",
    tags: ["Wildlife", "Birdwatching"],
    description:
      "Malaysia's second-largest natural lake and a UNESCO biosphere reserve, ringed by Orang Asli settlements — famous for its lotus blooms in the dry season.",
  },
  {
    name: "Cherating Beach Camp",
    state: "Pahang",
    town: "Kuantan",
    latitude: 4.1333,
    longitude: 103.4,
    pricePerNightCents: 5500,
    maxGuests: 6,
    difficulty: "LV1",
    amenities: "toilet,water,firepit,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1502786129293-79981df4e689?w=1200",
    tags: ["Beach", "Family", "Beginner"],
    description:
      "A laid-back east-coast fishing-village-turned-surf-town beach camp, known for firefly river tours and one of the most relaxed camping vibes on this coast.",
  },
  {
    name: "Perhentian Kecil Beach Camp",
    state: "Terengganu",
    town: "Besut",
    latitude: 5.9083,
    longitude: 102.7167,
    pricePerNightCents: 7000,
    maxGuests: 4,
    difficulty: "LV1",
    amenities: "toilet,water",
    coverImageUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200",
    tags: ["Beach", "Wildlife"],
    description:
      "Clear-water island camping reached by boat from Kuala Besut, with reef snorkelling steps from your tent and turtles nesting on the quieter beaches.",
  },
  {
    name: "Sekayu Waterfall Camp",
    state: "Terengganu",
    town: "Hulu Terengganu",
    latitude: 4.95,
    longitude: 103.0167,
    pricePerNightCents: 4000,
    maxGuests: 8,
    difficulty: "LV1",
    amenities: "toilet,water,firepit,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1487730116645-74489c95b41b?w=1200",
    tags: ["Waterfall", "Family", "Beginner"],
    description:
      "A well-maintained tiered waterfall recreation forest, a short drive from Kenyir — reliable, family-friendly, and one of the easiest waterfall camps in the state.",
  },
  {
    name: "Jelawang Waterfall Camp",
    state: "Kelantan",
    town: "Gua Musang",
    latitude: 5.05,
    longitude: 101.75,
    pricePerNightCents: 4500,
    maxGuests: 6,
    difficulty: "LV2",
    amenities: "toilet,water,firepit",
    coverImageUrl: "https://images.unsplash.com/photo-1445308394109-4ec2920981b1?w=1200",
    tags: ["Waterfall", "Mountain View"],
    description:
      "At the foot of the Gunung Stong massif, one of the tallest waterfalls in Southeast Asia drops through seven tiers — the lower pools make an achievable overnight.",
  },
  {
    name: "Maliau Basin Lost World Expedition Camp",
    state: "Sabah",
    town: "Tongod",
    latitude: 4.75,
    longitude: 116.9833,
    pricePerNightCents: 9500,
    maxGuests: 4,
    difficulty: "LV3",
    amenities: "water",
    coverImageUrl: "https://images.unsplash.com/photo-1516132006923-6cf348e5dee2?w=1200",
    tags: ["Wildlife", "Mountain View"],
    description:
      "Borneo's 'Lost World' — a near-perfect circular basin ringed by escarpment, reachable only by multi-day guided expedition into some of the least-disturbed rainforest left on the planet.",
  },
  {
    name: "Danum Valley Rainforest Camp",
    state: "Sabah",
    town: "Lahad Datu",
    latitude: 4.9667,
    longitude: 117.8,
    pricePerNightCents: 9000,
    maxGuests: 4,
    difficulty: "LV3",
    amenities: "water",
    coverImageUrl: "https://images.unsplash.com/photo-1533873984035-25970ab07461?w=1200",
    tags: ["Wildlife", "Mountain View"],
    description:
      "One of the world's most studied primary rainforests, home to orangutans and pygmy elephants. Serious, remote camping deep in a protected conservation area.",
  },
  {
    name: "Kinabalu Park Timpohon Gate Camp",
    state: "Sabah",
    town: "Ranau",
    latitude: 6.0833,
    longitude: 116.5333,
    pricePerNightCents: 8000,
    maxGuests: 4,
    difficulty: "LV3",
    amenities: "toilet,water,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1487730116645-74489c95b41b?w=1200",
    tags: ["Mountain View", "Cool Climate"],
    description:
      "The trailhead camp for Mount Kinabalu — Southeast Asia's highest peak outside the Himalayas — before the climb to Laban Rata and the pre-dawn summit push.",
  },
  {
    name: "Bario Kelabit Highlands Camp",
    state: "Sarawak",
    town: "Bario",
    latitude: 3.7333,
    longitude: 115.4667,
    pricePerNightCents: 7500,
    maxGuests: 4,
    difficulty: "LV3",
    amenities: "water,firepit",
    coverImageUrl: "https://images.unsplash.com/photo-1546587348-d12660c30c50?w=1200",
    tags: ["Mountain View", "Wildlife"],
    description:
      "A remote highland plateau accessible mainly by light aircraft, home to the Kelabit people. Cool climate, longhouse trekking routes, and true off-grid camping.",
  },
  {
    name: "Similajau National Park Coastal Camp",
    state: "Sarawak",
    town: "Bintulu",
    latitude: 3.3667,
    longitude: 113.2667,
    pricePerNightCents: 5000,
    maxGuests: 6,
    difficulty: "LV1",
    amenities: "toilet,water,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=1200",
    tags: ["Beach", "Wildlife", "Beginner"],
    description:
      "Undeveloped golden beaches backed by rainforest, with a gentle coastal trail — a quiet, easy coastal camp far from the tourist circuit.",
  },
  {
    name: "Gunung Santubong Camp",
    state: "Sarawak",
    town: "Kuching",
    latitude: 1.7333,
    longitude: 110.3167,
    pricePerNightCents: 4500,
    maxGuests: 4,
    difficulty: "LV2",
    amenities: "toilet,water,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1517824806704-9040b037703b?w=1200",
    tags: ["Mountain View", "Wildlife"],
    description:
      "A dramatic jungle-clad peak rising straight from the South China Sea near Kuching, with a demanding but well-marked summit trail and proboscis monkeys along the lower slopes.",
  },
  {
    name: "Niah National Park Cave Camp",
    state: "Sarawak",
    town: "Miri",
    latitude: 3.825,
    longitude: 113.7667,
    pricePerNightCents: 4500,
    maxGuests: 6,
    difficulty: "LV2",
    amenities: "toilet,water,parking",
    coverImageUrl: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200",
    tags: ["Wildlife", "Beginner"],
    description:
      "Camp near the Great Cave of Niah, one of Southeast Asia's most significant archaeological sites — plankwalk trails through rainforest to caves alive with swiftlets and bats.",
  },
];

const TAG_ACTIVITIES: Record<string, string[]> = {
  Beach: ["swimming", "beach volleyball"],
  Family: ["picnicking"],
  "RV-friendly": ["campfire cooking"],
  Beginner: ["guided hiking"],
  "Mountain View": ["sunrise hiking"],
  "Cool Climate": ["trekking"],
  Birdwatching: ["birdwatching"],
  "Equipment Rental": ["kayaking"],
  Glamping: ["stargazing"],
  Group: ["campfire games"],
  Fireflies: ["firefly watching"],
  Waterfall: ["waterfall swimming"],
  Wildlife: ["wildlife spotting"],
  "Pet Friendly": ["dog walking trails"],
};

function activitiesFromTags(tags: string[]): string {
  const activities = new Set<string>();
  for (const tag of tags) {
    for (const activity of TAG_ACTIVITIES[tag] ?? []) {
      activities.add(activity);
    }
  }
  return [...activities].join(",");
}

// Deterministic spread across difficulty tiers so the booking-gate feature has real
// data to exercise: ~57% Lv1 (rookie-friendly), ~28% Lv2, ~14% Lv3.
const DIFFICULTY_CYCLE = ["LV1", "LV1", "LV1", "LV2", "LV1", "LV2", "LV3"] as const;

async function seedCampsites(hostId: string) {
  for (const [index, site] of CAMPSITES.entries()) {
    const existing = await prisma.campsite.findFirst({ where: { name: site.name } });
    if (existing) continue;

    const { tags, difficulty, ...data } = site as typeof site & {
      difficulty?: (typeof DIFFICULTY_CYCLE)[number];
    };
    await prisma.campsite.create({
      data: {
        ...data,
        difficulty: difficulty ?? DIFFICULTY_CYCLE[index % DIFFICULTY_CYCLE.length],
        activities: activitiesFromTags(tags),
        hostId,
        images: { create: [{ url: data.coverImageUrl, sortOrder: 0 }] },
        tags: {
          create: tags.map((name) => ({
            tag: { connectOrCreate: { where: { name }, create: { name } } },
          })),
        },
      },
    });
  }
}

async function seedSampleBookings(camperId: string) {
  const sites = await prisma.campsite.findMany({ take: 3 });
  if (sites.length === 0) return;

  const existingBookings = await prisma.booking.count({ where: { camperId } });
  if (existingBookings > 0) return;

  const now = new Date();
  const inDays = (n: number) => new Date(now.getTime() + n * 24 * 60 * 60 * 1000);

  const bookingsData = [
    { site: sites[0], checkIn: inDays(20), checkOut: inDays(22), status: "CONFIRMED" as const },
    { site: sites[1], checkIn: inDays(45), checkOut: inDays(47), status: "PENDING" as const },
  ];

  for (const b of bookingsData) {
    const nights = 2;
    const totalPriceCents = nights * b.site.pricePerNightCents;
    const booking = await prisma.booking.create({
      data: {
        campsiteId: b.site.id,
        camperId,
        checkIn: b.checkIn,
        checkOut: b.checkOut,
        guestCount: 2,
        totalPriceCents,
        status: b.status,
      },
    });
    if (b.status === "CONFIRMED") {
      await prisma.payment.create({
        data: {
          bookingId: booking.id,
          amountCents: totalPriceCents,
          status: "SIMULATED_SUCCESS",
          provider: "mock",
          simulatedNote: "Simulated — no Stripe keys configured",
        },
      });
    }
  }
}

const GEAR_LISTINGS = [
  {
    title: "4-Person Dome Tent",
    category: "Tent",
    dailyRateCents: 2500,
    coverImageUrl: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200",
    description: "Spacious weatherproof dome tent, easy 15-minute setup. Sleeps 4 comfortably.",
  },
  {
    title: "60L Trekking Backpack",
    category: "Backpack",
    dailyRateCents: 1500,
    coverImageUrl: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=1200",
    description: "Ergonomic 60L pack with rain cover, ideal for multi-day treks.",
  },
  {
    title: "Portable Butane Camping Stove",
    category: "Stove",
    dailyRateCents: 1000,
    coverImageUrl: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=1200",
    description: "Compact two-burner stove, great for group cooking at a basecamp.",
  },
  {
    title: "Cold-Weather Sleeping Bag (-5°C)",
    category: "Sleeping Bag",
    dailyRateCents: 1200,
    coverImageUrl: "https://images.unsplash.com/photo-1445308394109-4ec2920981b1?w=1200",
    description: "Mummy-style sleeping bag rated to -5°C, perfect for highland camping.",
  },
  {
    title: "LED Camping Lantern (Rechargeable)",
    category: "Lighting",
    dailyRateCents: 500,
    coverImageUrl: "https://images.unsplash.com/photo-1517824806704-9040b037703b?w=1200",
    description: "Bright rechargeable lantern with 3 brightness modes, USB power bank output.",
  },
  {
    title: "RV Solar Panel Kit (100W)",
    category: "RV Accessory",
    dailyRateCents: 3000,
    coverImageUrl: "https://images.unsplash.com/photo-1508873696983-2dfd5898f08b?w=1200",
    description: "Portable 100W solar panel with charge controller for RV/camper battery top-ups.",
  },
];

async function seedGearListings(lenderId: string) {
  const created = [];
  for (const item of GEAR_LISTINGS) {
    let listing = await prisma.gearListing.findFirst({ where: { title: item.title } });
    if (!listing) {
      const { coverImageUrl, ...data } = item;
      listing = await prisma.gearListing.create({
        data: {
          ...data,
          lenderId,
          images: { create: [{ url: coverImageUrl, sortOrder: 0 }] },
        },
      });
    }
    created.push(listing);
  }
  return created;
}

async function seedChatAndRental(
  camperId: string,
  lenderId: string,
  listingId: string
) {
  const existingThread = await prisma.chatThread.findFirst({
    where: { listingId },
  });
  if (existingThread) return;

  const [userAId, userBId] = camperId < lenderId ? [camperId, lenderId] : [lenderId, camperId];
  const thread = await prisma.chatThread.create({
    data: { userAId, userBId, listingId },
  });

  const now = Date.now();
  const messages = [
    { senderId: camperId, body: "Hi! Is this still available next weekend?", offsetMin: 60 },
    { senderId: lenderId, body: "Yes it is! What dates do you need it for?", offsetMin: 55 },
    { senderId: camperId, body: "Saturday to Sunday, just 1 night.", offsetMin: 50 },
    { senderId: lenderId, body: "Sounds good, I'll accept your rental request.", offsetMin: 45 },
    { senderId: camperId, body: "Great, thank you!", offsetMin: 40 },
  ];
  for (const m of messages) {
    await prisma.chatMessage.create({
      data: {
        threadId: thread.id,
        senderId: m.senderId,
        body: m.body,
        createdAt: new Date(now - m.offsetMin * 60 * 1000),
      },
    });
  }

  const existingRental = await prisma.rentalBooking.findFirst({ where: { listingId, renterId: camperId } });
  if (!existingRental) {
    const listing = await prisma.gearListing.findUniqueOrThrow({ where: { id: listingId } });
    const now2 = new Date();
    const start = new Date(now2.getTime() + 10 * 24 * 60 * 60 * 1000);
    const end = new Date(now2.getTime() + 11 * 24 * 60 * 60 * 1000);
    await prisma.rentalBooking.create({
      data: {
        listingId,
        renterId: camperId,
        startDate: start,
        endDate: end,
        totalPriceCents: listing.dailyRateCents,
        status: "ACCEPTED",
      },
    });
  }
}

const GUIDE_ENTRIES = [
  {
    slug: "water-procurement-purification",
    title: "Water Procurement & Purification",
    category: "Water",
    dangerLevel: "CAUTION" as const,
    summary: "How to find natural water sources and purify them safely — boiling, filtration, and chemical treatment compared.",
    coverImageUrl: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200",
    quiz: [
      {
        prompt: "Which purification method is considered the most reliable when fuel is available?",
        explanation: "Boiling for at least 1 minute kills nearly all waterborne pathogens and requires no special equipment beyond a fire and container.",
        choices: [
          { label: "Boiling", isCorrect: true },
          { label: "Improvised charcoal filtration alone", isCorrect: false },
          { label: "Letting it settle overnight", isCorrect: false },
        ],
      },
      {
        prompt: "Is clear, fast-flowing stream water automatically safe to drink untreated?",
        explanation: "Clarity and flow reduce but do not eliminate risk — invisible bacteria, protozoa, and upstream contamination can still be present.",
        choices: [
          { label: "Yes, if it's flowing and looks clean", isCorrect: false },
          { label: "No, all natural water should be treated first", isCorrect: true },
        ],
      },
      {
        prompt: "Which terrain feature is the best clue for finding a natural water source?",
        explanation: "Water flows downhill, so valleys, ravines, and lush green vegetation are the most reliable natural indicators.",
        choices: [
          { label: "Valleys, ravines, and healthy green vegetation", isCorrect: true },
          { label: "Exposed rocky ridgelines", isCorrect: false },
          { label: "Open grassland far from any slope", isCorrect: false },
        ],
      },
      {
        prompt: "How long should water be kept at a rolling boil to purify it at normal elevations?",
        explanation: "At least 1 minute of a rolling boil kills nearly all waterborne pathogens (3 minutes is recommended above 2,000m elevation).",
        choices: [
          { label: "At least 1 minute", isCorrect: true },
          { label: "A few seconds is enough", isCorrect: false },
          { label: "It must boil for at least 30 minutes", isCorrect: false },
        ],
      },
      {
        prompt: "What size of filter is generally rated to remove bacteria and protozoa from water?",
        explanation: "A portable filter rated around 0.2 microns removes bacteria and protozoa, though it does not remove viruses.",
        choices: [
          { label: "Around 0.2 microns", isCorrect: true },
          { label: "Any mesh strainer", isCorrect: false },
        ],
      },
      {
        prompt: "Does improvised charcoal filtration alone make water safe to drink?",
        explanation: "Charcoal filtration removes sediment and some contaminants but does not reliably remove pathogens — always boil or chemically treat water afterward.",
        choices: [
          { label: "No — it should be followed by boiling or chemical treatment", isCorrect: true },
          { label: "Yes, charcoal alone is sufficient", isCorrect: false },
        ],
      },
      {
        prompt: "What is a major downside of using a solar still for water collection?",
        explanation: "A solar still produces very little water for the effort involved and should be treated as a last resort, not a primary water plan.",
        choices: [
          { label: "It produces very little water for the effort required", isCorrect: true },
          { label: "It requires electricity to operate", isCorrect: false },
        ],
      },
      {
        prompt: "What natural container in Malaysian forests sometimes holds trapped rainwater?",
        explanation: "Bamboo stems near a joint can hold trapped rainwater — tapping the stem and listening for a hollow, liquid-filled sound helps locate it.",
        choices: [
          { label: "Bamboo stems", isCorrect: true },
          { label: "Tree bark", isCorrect: false },
          { label: "Dry leaf litter", isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: "primitive-firecraft-basics",
    title: "Primitive Firecraft Basics",
    category: "Fire",
    dangerLevel: "CAUTION" as const,
    summary: "Building and managing a safe campfire: gathering tinder/kindling/fuel, fire structures, and leaving no permanent scar.",
    coverImageUrl: "https://images.unsplash.com/photo-1533873984035-25970ab07461?w=1200",
    quiz: [
      {
        prompt: "What are the three components of the fire triangle?",
        explanation: "Fire requires heat, fuel, and oxygen together — removing any one of the three will extinguish it, which is also how you safely put a fire out.",
        choices: [
          { label: "Heat, fuel, oxygen", isCorrect: true },
          { label: "Smoke, ash, wind", isCorrect: false },
          { label: "Tinder, water, rocks", isCorrect: false },
        ],
      },
      {
        prompt: "What should you keep next to every campfire without exception?",
        explanation: "A ready source of water or sand lets you extinguish the fire immediately if it spreads unexpectedly.",
        choices: [
          { label: "A container of water or sand", isCorrect: true },
          { label: "Extra dry leaves", isCorrect: false },
        ],
      },
      {
        prompt: "What are the three stages of fire-building material described in this guide?",
        explanation: "Tinder catches a spark, kindling builds the flame from tinder, and fuel wood sustains the fire once established.",
        choices: [
          { label: "Tinder, kindling, fuel wood", isCorrect: true },
          { label: "Ash, smoke, ember", isCorrect: false },
          { label: "Bark, leaves, sand", isCorrect: false },
        ],
      },
      {
        prompt: "Which fire structure burns hot and fast, best for starting a fire?",
        explanation: "The teepee structure — kindling leaned into a cone around the tinder bundle — burns hot and fast, ideal for getting a fire going.",
        choices: [
          { label: "Teepee", isCorrect: true },
          { label: "Log cabin", isCorrect: false },
        ],
      },
      {
        prompt: "Why should you look for dead branches still attached to trees rather than fallen deadwood in humid Malaysian forest?",
        explanation: "Branches still attached to the tree, off the wet ground, dry out faster and are less likely to be waterlogged than deadwood lying on humid soil.",
        choices: [
          { label: "They dry out faster since they're off the wet ground", isCorrect: true },
          { label: "They burn slower and last longer", isCorrect: false },
        ],
      },
      {
        prompt: "What should you clear before lighting a fire if there's no existing fire ring or pan?",
        explanation: "Clear a 1-metre radius down to bare soil — never light a fire directly on dry leaf litter or peat soil, which can smoulder and spread underground.",
        choices: [
          { label: "A 1-metre radius down to bare soil", isCorrect: true },
          { label: "Just the immediate spot under the flame", isCorrect: false },
        ],
      },
      {
        prompt: "How should you properly extinguish a campfire before leaving it?",
        explanation: "Let it burn down to ash, douse thoroughly, stir the ashes, and douse again until the pit is cool to the touch.",
        choices: [
          { label: "Douse, stir, and douse again until cool to the touch", isCorrect: true },
          { label: "Cover it with dry leaves to smother it", isCorrect: false },
          { label: "Leave it to burn out naturally overnight", isCorrect: false },
        ],
      },
      {
        prompt: "What should you check before striking a match in a forest reserve?",
        explanation: "Some areas have official burn bans or require permits — check campsite and forest reserve rules before starting any fire.",
        choices: [
          { label: "Whether there's a burn ban or permit requirement in effect", isCorrect: true },
          { label: "Nothing — fires are always allowed in forest reserves", isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: "foraging-edible-vs-toxic-lookalikes",
    title: "Foraging: Edible vs. Toxic Lookalikes",
    category: "Foraging",
    dangerLevel: "DEADLY" as const,
    summary: "Why foraging is high-risk, common dangerous lookalikes in Malaysian forests, and the golden rule: when in doubt, don't eat it.",
    coverImageUrl: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=1200",
    quiz: [
      {
        prompt: "What is the golden rule of foraging described in this guide?",
        explanation: "There is no shortcut test for safety — if identification isn't 100% certain, the only safe choice is not to eat it.",
        choices: [
          { label: "If you're not 100% certain, don't eat it", isCorrect: true },
          { label: "If animals eat it, it's safe for humans too", isCorrect: false },
          { label: "Cooking neutralizes all toxins", isCorrect: false },
        ],
      },
      {
        prompt: "Why are wild mushrooms considered especially dangerous compared to most plants?",
        explanation: "Many mushroom toxins survive cooking, and symptoms can be delayed 6–24 hours, allowing serious organ damage before the danger is even recognized.",
        choices: [
          { label: "Their toxins often aren't destroyed by cooking and symptoms can be delayed", isCorrect: true },
          { label: "They are always brightly colored", isCorrect: false },
        ],
      },
      {
        prompt: "Does an animal safely eating a plant or berry mean it's safe for humans too?",
        explanation: "Birds and some mammals can safely eat things that are toxic to humans — animal consumption is not a reliable safety test.",
        choices: [
          { label: "No, this is not a reliable test", isCorrect: true },
          { label: "Yes, if wildlife eats it regularly, it's safe", isCorrect: false },
        ],
      },
      {
        prompt: "What is required to safely eat some wild yam species, even edible varieties?",
        explanation: "Some wild yam species are toxic raw and require specific multi-stage processing such as soaking and boiling, discarding the water, before they're safe.",
        choices: [
          { label: "Specific multi-stage processing like soaking and boiling", isCorrect: true },
          { label: "Nothing — all wild yams are safe raw", isCorrect: false },
        ],
      },
      {
        prompt: "How many independent features should you use to identify a wild plant before considering it safe?",
        explanation: "Positive identification requires multiple independent features (leaf shape, stem, root, smell, habitat) — never rely on a single trait.",
        choices: [
          { label: "Multiple independent features, never just one", isCorrect: true },
          { label: "One clear feature is enough", isCorrect: false },
        ],
      },
      {
        prompt: "What should you do if you suspect someone has eaten a poisonous plant or mushroom?",
        explanation: "Seek emergency medical attention immediately — don't wait for symptoms to worsen, and bring a sample or photo of what was eaten if safe to do so.",
        choices: [
          { label: "Seek emergency medical attention immediately", isCorrect: true },
          { label: "Wait to see if symptoms appear before acting", isCorrect: false },
        ],
      },
      {
        prompt: "Is the in-app AI plant/fungus identification tool trained specifically on plants and fungi?",
        explanation: "The tool is a general-purpose image classification demo, not trained specifically on plants or fungi — it should never be used to verify safety.",
        choices: [
          { label: "No — it's a general-purpose demo, not a safety tool", isCorrect: true },
          { label: "Yes — it's specifically trained for foraging safety", isCorrect: false },
        ],
      },
      {
        prompt: "What is Malaysia's emergency number to call in a suspected poisoning case?",
        explanation: "Call 999 for emergency services in Malaysia in any suspected poisoning or medical emergency.",
        choices: [
          { label: "999", isCorrect: true },
          { label: "112 only", isCorrect: false },
          { label: "There is no general emergency number", isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: "wildlife-regulations-and-ethics",
    title: "Wildlife Regulations & Ethical Interaction",
    category: "Regulations",
    dangerLevel: "SAFE" as const,
    summary: "Malaysian wildlife protection laws, forest reserve permits, and ethical guidelines for interacting with wildlife responsibly.",
    coverImageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
    quiz: [
      {
        prompt: "What law protects most native wildlife species in Malaysia?",
        explanation: "The Wildlife Conservation Act 2010 makes hunting, capturing, or disturbing protected species without a permit a criminal offence.",
        choices: [
          { label: "Wildlife Conservation Act 2010", isCorrect: true },
          { label: "Local campsite house rules only", isCorrect: false },
        ],
      },
      {
        prompt: "Why shouldn't you feed wild animals you encounter while camping?",
        explanation: "Feeding wildlife habituates them to humans, which often leads to aggression, culling, or malnutrition from an unnatural diet.",
        choices: [
          { label: "It habituates them to humans, which usually harms the animal", isCorrect: true },
          { label: "It's fine as long as you use natural food scraps", isCorrect: false },
        ],
      },
      {
        prompt: "What must you obtain before camping inside a forest reserve in most Malaysian states?",
        explanation: "State forestry department permits are typically required for camping inside forest reserves — check with the relevant state forestry department before a trip.",
        choices: [
          { label: "A permit from the relevant state forestry department", isCorrect: true },
          { label: "Nothing — forest reserves are always open access", isCorrect: false },
        ],
      },
      {
        prompt: "Under Taman Negara's national park rules, can you remove a rock, plant, or artifact from the park?",
        explanation: "National Park rules prohibit removing any plant, animal, rock, or artifact from the park, and require permits for camping outside designated zones.",
        choices: [
          { label: "No, removal of any natural item is prohibited", isCorrect: true },
          { label: "Yes, as long as it's a small souvenir", isCorrect: false },
        ],
      },
      {
        prompt: "Why is it important to check fishing and hunting seasons before a trip?",
        explanation: "Fishing and hunting are seasonally restricted in many areas — always check local regulations before bringing fishing gear or hunting equipment.",
        choices: [
          { label: "Because they are seasonally restricted in many areas", isCorrect: true },
          { label: "Because they are banned everywhere in Malaysia year-round", isCorrect: false },
        ],
      },
      {
        prompt: "What is the recommended way to store food while camping to avoid attracting wildlife?",
        explanation: "Use sealed containers or hang food away from camp — this protects both you and the animals from a dangerous, habit-forming encounter.",
        choices: [
          { label: "Sealed containers or hanging it away from camp", isCorrect: true },
          { label: "Leaving it in an open cooler near the tent", isCorrect: false },
        ],
      },
      {
        prompt: "What is the Leave No Trace principle regarding trash while camping?",
        explanation: "Pack out all trash, including food scraps and micro-trash like bottle caps and cigarette butts.",
        choices: [
          { label: "Pack out everything, including micro-trash", isCorrect: true },
          { label: "Burying food scraps is acceptable", isCorrect: false },
        ],
      },
      {
        prompt: "Who should you report suspected wildlife trafficking or poaching to?",
        explanation: "Report concerns to the Department of Wildlife and National Parks (Perhilitan) or the relevant state forestry department rather than intervening directly.",
        choices: [
          { label: "Perhilitan or the relevant state forestry department", isCorrect: true },
          { label: "You should confront the individuals directly", isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: "wild-camping-safety-basics",
    title: "Wild Camping Safety Basics",
    category: "Safety",
    dangerLevel: "CAUTION" as const,
    summary: "Planning, on-trip habits, and emergency response for camping outside regulated campsites without cellular coverage.",
    coverImageUrl: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200",
    quiz: [
      {
        prompt: "What is the recommended first step if you realize you're lost?",
        explanation: "Stopping and staying calm prevents you from wandering further from your last known position, making rescue and self-recovery easier.",
        choices: [
          { label: "Stop moving, stay calm, retrace your last known position", isCorrect: true },
          { label: "Keep walking quickly in one direction", isCorrect: false },
        ],
      },
      {
        prompt: "What is Malaysia's general emergency services number?",
        explanation: "999 connects to police, ambulance, and fire/rescue (Bomba) services across Malaysia.",
        choices: [
          { label: "999", isCorrect: true },
          { label: "911", isCorrect: false },
          { label: "112 only", isCorrect: false },
        ],
      },
      {
        prompt: "What should you always share with someone before a wild camping trip?",
        explanation: "Share your exact route, campsite coordinates, and expected return date with someone not on the trip, in case something goes wrong.",
        choices: [
          { label: "Your exact route, coordinates, and expected return date", isCorrect: true },
          { label: "Nothing — it's unnecessary if you're experienced", isCorrect: false },
        ],
      },
      {
        prompt: "What is a 'turnaround time' on a day hike, and why does it matter?",
        explanation: "A turnaround time is a fixed point at which you head back regardless of how close you feel to the destination — it prevents getting caught out after dark or in worsening weather.",
        choices: [
          { label: "A fixed time to head back regardless of proximity to the destination", isCorrect: true },
          { label: "The time you expect to arrive at the destination", isCorrect: false },
        ],
      },
      {
        prompt: "What is the universal distress signal mentioned in this guide?",
        explanation: "Blowing a whistle in sets of three is the universal distress signal, useful if you believe others may be nearby.",
        choices: [
          { label: "Three whistle blasts in a set", isCorrect: true },
          { label: "One long continuous whistle blast", isCorrect: false },
        ],
      },
      {
        prompt: "Should you rely solely on your phone signal for navigation while wild camping?",
        explanation: "Carry a paper map and compass, or download offline maps in advance — cellular signal is often unavailable in the wild.",
        choices: [
          { label: "No, carry a paper map/compass or offline maps as backup", isCorrect: true },
          { label: "Yes, phone signal is reliable enough in most forests", isCorrect: false },
        ],
      },
      {
        prompt: "If you're injured and cannot self-evacuate, what should you do?",
        explanation: "Stabilize the injury with your first-aid kit and stay put in a visible location rather than wandering further, which makes rescue harder.",
        choices: [
          { label: "Stabilize the injury and stay in a visible location", isCorrect: true },
          { label: "Keep moving toward the trailhead no matter what", isCorrect: false },
        ],
      },
      {
        prompt: "Does this website provide true offline GPS tracking or map caching like the original mobile-app concept?",
        explanation: "Unlike the original mobile-app concept, this website does not provide true offline GPS or map caching — read and print relevant guide pages ahead of a trip instead.",
        choices: [
          { label: "No — plan to read/print guide content ahead of time instead", isCorrect: true },
          { label: "Yes, it fully replicates offline mobile GPS tracking", isCorrect: false },
        ],
      },
    ],
  },
];

async function seedSurvivalGuideAndQuizzes() {
  for (const entry of GUIDE_ENTRIES) {
    const { quiz, ...data } = entry;

    const guideEntry = await prisma.survivalGuideEntry.upsert({
      where: { slug: entry.slug },
      update: {},
      create: data,
    });

    const existingQuestions = await prisma.quizQuestion.findMany({
      where: { guideEntryId: guideEntry.id },
      select: { prompt: true },
    });
    const existingPrompts = new Set(existingQuestions.map((q) => q.prompt));

    for (const q of quiz) {
      if (existingPrompts.has(q.prompt)) continue;
      await prisma.quizQuestion.create({
        data: {
          guideEntryId: guideEntry.id,
          prompt: q.prompt,
          explanation: q.explanation,
          choices: { create: q.choices },
        },
      });
    }
  }
}

async function seedSampleQuizAttempt(userId: string) {
  const existing = await prisma.quizAttempt.count({ where: { userId } });
  if (existing > 0) return;

  const questions = await prisma.quizQuestion.findMany({ take: 2, include: { choices: true } });
  if (questions.length === 0) return;

  const answers = questions.map((q) => {
    const correctChoice = q.choices.find((c) => c.isCorrect)!;
    return { questionId: q.id, choiceId: correctChoice.id, correct: true };
  });

  await prisma.quizAttempt.create({
    data: {
      userId,
      score: answers.length,
      totalQuestions: answers.length,
      answersJson: JSON.stringify(answers),
    },
  });
}

const NEWS_ARTICLES: {
  slug: string;
  title: string;
  category: "GEAR_RELEASE" | "COMMUNITY" | "COMPETITION" | "SAFETY_ALERT";
  region: string;
  summary: string;
  body: string;
  coverImageUrl: string;
  authorName: string;
  publishedAt: Date;
}[] = (() => {
  const now = Date.now();
  const daysAgo = (n: number) => new Date(now - n * 24 * 60 * 60 * 1000);

  return [
    {
      slug: "snow-peak-titanium-cookset-2026",
      title: "Snow Peak launches ultralight titanium cookset for 2026",
      category: "GEAR_RELEASE",
      region: "International",
      summary: "A redesigned nesting cookset shaves 120g off the previous generation without sacrificing capacity.",
      body: `## A familiar shape, lighter than ever

Snow Peak's latest titanium cookset refines a design the brand has iterated on for over a decade. The new set nests a 1.4L pot, a shallow fry pan lid, and two cups into a package weighing just under 380g — about 120g lighter than the previous generation.

## What's changed

The biggest change is a thinner-gauge titanium alloy in the pot walls, paired with a redesigned handle-lock mechanism that Snow Peak says is more secure when the pot is full. The fry-pan lid now has a slight lip, letting it double as a small plate.

## Availability

The cookset is expected to reach Malaysian outdoor retailers in the coming months at a premium price point consistent with Snow Peak's titanium line. For backpackers who count grams, it's a meaningful upgrade; for basecamp cooking, heavier stainless steel sets remain the more practical (and cheaper) choice.

*This is a demo article for a student project and does not represent an actual product announcement from Snow Peak.*`,
      coverImageUrl: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(3),
    },
    {
      slug: "the-north-face-monsoon-shell-malaysia",
      title: "The North Face debuts a monsoon-specific rain shell built for Southeast Asia",
      category: "GEAR_RELEASE",
      region: "Malaysia",
      summary: "A new rain jacket targets the sudden, heavy downpours common on Malaysian trails during monsoon season.",
      body: `## Built for a specific kind of rain

Most rain shells are designed around steady, moderate rainfall. The North Face's newest jacket is instead tuned for the short, intense downpours typical of Malaysia's monsoon season — rain that can drop 30mm in under an hour.

## Key features

The shell uses a higher hydrostatic-head fabric rating than the brand's standard hiking jacket, along with pit zips sized for the region's heat and humidity, and a helmet-compatible hood for river crossings and waterfall approaches.

## Local reception

Early feedback from Malaysian hiking communities has focused on breathability — a common complaint with waterproof shells in tropical climates. The North Face says the fabric's higher air permeability is a direct response to that feedback.

*This is a demo article for a student project and does not represent an actual product announcement from The North Face.*`,
      coverImageUrl: "https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(7),
    },
    {
      slug: "coleman-portable-fridge-camping",
      title: "Coleman's new 12V portable fridge aims squarely at Malaysia's RV boom",
      category: "GEAR_RELEASE",
      region: "Malaysia",
      summary: "As RV camping grows in Malaysia, Coleman releases a compressor-based fridge designed for long roadside stays.",
      body: `## Riding the RV wave

Since RVs were licensed for wider commercial use in Malaysia, demand for vehicle-camping gear has grown quickly. Coleman's new portable fridge is aimed directly at this market — a compressor-based unit that runs efficiently off a vehicle's 12V outlet or a portable power station.

## What sets it apart

Unlike thermoelectric coolers, the compressor design can hold temperatures well below ambient even in Malaysia's heat, making it suitable for multi-day stays without a nearby ice supply. A low-battery cutoff protects vehicle batteries from being drained overnight.

## Price and availability

Coleman positions the fridge as a mid-range option, sitting between basic cooler boxes and premium dual-zone units from specialist brands. Local camping retailers are expected to stock it ahead of the year-end travel season.

*This is a demo article for a student project and does not represent an actual product announcement from Coleman.*`,
      coverImageUrl: "https://images.unsplash.com/photo-1517824806704-9040b037703b?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(12),
    },
    {
      slug: "msr-water-filter-firmware-recall",
      title: "MSR issues advisory on a batch of its popular gravity water filters",
      category: "GEAR_RELEASE",
      region: "International",
      summary: "MSR advises customers to check filter serial numbers after identifying a manufacturing inconsistency in one production batch.",
      body: `## What happened

MSR has issued a customer advisory covering a specific production batch of its widely used gravity-fed water filter. The company says a small number of units may not meet its usual flow-rate specification, though it stresses there is no indication of a safety or filtration-quality issue.

## What to check

Affected customers are being asked to check the serial number printed on the filter housing against a list MSR has published. Owners of affected units are eligible for a free replacement cartridge.

## Why this matters for Malaysian campers

Gravity filters are a popular choice for group camping trips in Malaysia's national parks, where water sources are plentiful but require treatment. Anyone relying on an MSR gravity filter for an upcoming trip is advised to check their unit in advance rather than discovering an issue in the field.

*This is a demo article for a student project and does not represent an actual product advisory from MSR.*`,
      coverImageUrl: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(18),
    },
    {
      slug: "osprey-daylite-backpack-refresh",
      title: "Osprey refreshes its best-selling daypack with a redesigned hip belt",
      category: "GEAR_RELEASE",
      region: "International",
      summary: "A small but popular daypack gets its first major update in several years, focused entirely on comfort.",
      body: `## Small changes, big usage

Osprey's daypack line is one of the most commonly recommended "first backpack" options for new hikers, and this update focuses on refinements rather than a redesign. The hip belt padding has been reshaped for a wider range of body types, and the shoulder straps now use a slightly more breathable mesh.

## Capacity and use cases

The pack remains in the 20-26L range, suitable for day hikes and short overnight trips when paired with a separate sleeping bag stuff sack. It remains a popular entry point for campers upgrading from generic hiking bags.

## Availability

Osprey products are distributed through several outdoor retailers in Malaysia, and the refreshed model is expected to gradually replace the previous version on shelves.

*This is a demo article for a student project and does not represent an actual product announcement from Osprey.*`,
      coverImageUrl: "https://images.unsplash.com/photo-1622260614153-03223fb72052?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(25),
    },
    {
      slug: "black-diamond-headlamp-brightness",
      title: "Black Diamond's newest headlamp claims longer battery life at the same brightness",
      category: "GEAR_RELEASE",
      region: "International",
      summary: "An updated chip design promises more consistent output as the battery drains, a common complaint with older headlamps.",
      body: `## The problem with dimming

Most headlamps get noticeably dimmer as their batteries drain, which can be dangerous on technical terrain at night. Black Diamond's newest model uses a regulated circuit that keeps brightness consistent for longer before a final rapid drop-off — giving users a clearer warning before the light fails.

## Why it matters for night hikes

For campers doing early starts to catch a sunrise summit, or navigating back to camp after dark, predictable light output matters as much as raw lumens. This update targets exactly that use case rather than chasing a higher peak brightness number.

## Local availability

Black Diamond headlamps are commonly available through specialist hiking retailers in Malaysia, and this model is expected to follow the brand's usual regional rollout timeline.

*This is a demo article for a student project and does not represent an actual product announcement from Black Diamond.*`,
      coverImageUrl: "https://images.unsplash.com/photo-1517824806704-9040b037703b?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(32),
    },
    {
      slug: "nemo-tent-tropical-ventilation",
      title: "Nemo unveils a tent design optimized for hot, humid climates",
      category: "GEAR_RELEASE",
      region: "International",
      summary: "A new mesh-heavy tent architecture targets campers in tropical regions where airflow matters more than insulation.",
      body: `## Designing for heat, not cold

Most tent marketing focuses on cold-weather performance, but Nemo's newest release flips that priority. The tent uses a significantly higher mesh-to-fabric ratio on the inner tent, paired with a rainfly that can be pitched high off the ground for maximum airflow during dry weather, or pegged low for full monsoon protection.

## A good fit for Malaysian conditions

Reviewers testing the tent in similarly hot, humid climates have praised the reduced condensation build-up compared to standard three-season tents — a common complaint among campers in Malaysia's rainforest and coastal campsites.

## Pricing

The tent sits in the mid-to-premium range, reflecting the more complex two-mode rainfly design.

*This is a demo article for a student project and does not represent an actual product announcement from Nemo.*`,
      coverImageUrl: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(40),
    },
    {
      slug: "klang-valley-camper-meetup-2026",
      title: "Klang Valley campers organize their biggest meetup yet at Sungai Congkak",
      category: "COMMUNITY",
      region: "Malaysia",
      summary: "Over 150 campers gathered for a weekend of shared meals, gear swaps, and beginner workshops.",
      body: `## A growing scene

What started three years ago as a small group chat among a dozen hiking friends has grown into one of the Klang Valley's largest recurring camping meetups. This year's gathering at Sungai Congkak drew more than 150 campers across a single weekend.

## What happened

The meetup featured a communal potluck dinner, a gear-swap table where campers traded unused equipment, and beginner-friendly workshops on tent pitching and basic fire safety led by more experienced members of the group.

## Why it matters

Organizers say the event reflects a broader trend: camping in Malaysia has shifted from a niche hobby to a mainstream weekend activity, partly driven by growing RV ownership and more accessible campsite booking platforms.

## What's next

A follow-up meetup is being planned for the next school holiday period, with organizers hoping to expand to a two-night format.`,
      coverImageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
      authorName: "Aiman Rosli",
      publishedAt: daysAgo(5),
    },
    {
      slug: "sabah-trail-cleanup-drive",
      title: "Volunteers remove over 300kg of trash from Kinabalu foothill trails",
      category: "COMMUNITY",
      region: "Malaysia",
      summary: "A community-organized cleanup drive tackled litter accumulated along popular hiking routes near Kundasang.",
      body: `## A weekend of cleanup

A group of around 40 volunteers, many of them local hikers and campsite operators, spent a weekend clearing litter from trails near Kundasang, close to the base of Mount Kinabalu. Organizers estimate over 300kg of trash was collected, most of it plastic packaging and bottles.

## Community-led, not top-down

Unlike government-organized cleanups, this drive was started informally by a group of local guides frustrated with the state of popular trailheads. Word spread through camping community chat groups, and the turnout exceeded expectations.

## A recurring effort

Organizers say they intend to make the cleanup a quarterly event, and are working with local campsite operators to set up permanent recycling points near trailheads to reduce the need for large-scale cleanups in the future.`,
      coverImageUrl: "https://images.unsplash.com/photo-1496545672447-f699b503d270?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(15),
    },
    {
      slug: "solo-female-campers-network-malaysia",
      title: "A new network connects solo female campers across Malaysia",
      category: "COMMUNITY",
      region: "Malaysia",
      summary: "The group organizes shared trips and safety check-ins for women who prefer not to camp entirely alone.",
      body: `## Filling a gap

Several members say they enjoyed camping but were hesitant to go entirely solo, particularly to more remote sites. A new informal network has emerged to connect solo female campers who want the independence of planning their own trips, paired with a buddy-system safety net.

## How it works

Members share planned trip details in a private group before departure, with a designated check-in contact who expects an update by a set time. The group also organizes occasional joint trips for members who want company without fully merging travel plans.

## Growing quickly

The network has grown mostly through word of mouth and now spans several states, with informal regional sub-groups forming around Selangor, Penang, and Johor.`,
      coverImageUrl: "https://images.unsplash.com/photo-1516132006923-6cf348e5dee2?w=1200",
      authorName: "Nur Aisyah",
      publishedAt: daysAgo(22),
    },
    {
      slug: "patagonia-camper-community-us",
      title: "A US van-life and camping community hits half a million members",
      category: "COMMUNITY",
      region: "International",
      summary: "An online forum for van dwellers and dispersed campers has grown steadily since the pandemic-era camping boom.",
      body: `## From niche to mainstream

A once-niche online community for van-dwelling and dispersed campers in the United States has crossed half a million registered members, according to its moderators. The community, which started as a small forum, now spans multiple social platforms and regional in-person meetups.

## What's driving growth

Moderators point to a broader post-pandemic shift toward outdoor recreation and remote work flexibility as key drivers. The community has also become a resource for practical advice — route planning, vehicle maintenance, and etiquette around dispersed camping on public land.

## A cautionary note

Alongside its growth, the community has also had to address overcrowding at a handful of popular dispersed-camping spots that went viral on social media, prompting some land managers to introduce permit systems.`,
      coverImageUrl: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(28),
    },
    {
      slug: "japan-camping-boom-continues",
      title: "Japan's camping boom shows no signs of slowing, industry survey finds",
      category: "COMMUNITY",
      region: "International",
      summary: "A yearly industry survey shows continued growth in outdoor gear sales and new campsite openings across Japan.",
      body: `## A sustained trend, not a fad

Japan's camping boom, which accelerated sharply in recent years, appears to be holding steady rather than fading, according to a recent industry survey of outdoor retailers and campsite operators. New campsite openings continued at a steady pace, alongside sustained gear sales.

## What's changed

The survey notes a shift toward "glamping"-style facilities and family-oriented campsites with rental gear, lowering the barrier to entry for newcomers. Solo camping also remains a distinct and growing segment, often associated with a slower, more minimalist style of trip.

## Relevance to Malaysia

Malaysian camping platforms and gear retailers have cited Japan's market as an example of how camping culture can mature from a niche hobby into a mainstream leisure activity with dedicated retail and rental infrastructure.`,
      coverImageUrl: "https://images.unsplash.com/photo-1440342359743-84fcb8c21f21?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(35),
    },
    {
      slug: "family-camping-rise-post-pandemic",
      title: "Family camping trips are up sharply across Malaysia, survey finds",
      category: "COMMUNITY",
      region: "Malaysia",
      summary: "More Malaysian families are choosing camping over hotel stays for short holidays, according to a recent travel survey.",
      body: `## A shift in holiday habits

A recent local travel survey found a notable increase in the share of Malaysian families choosing camping trips over traditional hotel stays for short holidays, citing cost and a desire for outdoor time with children.

## What families are looking for

Family-friendly campsites with amenities like clean toilets, parking, and nearby water access rank highest in survey respondents' priorities — a trend reflected in growing demand for exactly these kinds of listings on camping platforms.

## What this means for campsite operators

Several campsite hosts have reported adjusting their offerings to accommodate families, including adding simple playground equipment and offering gear rental for first-time campers who don't yet own their own equipment.`,
      coverImageUrl: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(9),
    },
    {
      slug: "gunung-stong-orienteering-championship",
      title: "Gunung Stong hosts national orienteering championship finals",
      category: "COMPETITION",
      region: "Malaysia",
      summary: "Competitors navigated the waterfall-studded terrain of Kelantan's Gunung Stong State Park in this year's finals.",
      body: `## A challenging course

This year's national orienteering championship finals were held in Gunung Stong State Park, known for its multi-tier waterfalls and steep jungle terrain. Competitors navigated a course combining checkpoint-based orienteering with technical stream crossings.

## A test of navigation, not just fitness

Unlike a straightforward trail race, orienteering rewards accurate map-reading and route selection as much as physical fitness — a distinction organizers say makes it a valuable skill-building event for the wider camping and hiking community.

## Community turnout

Alongside the competitive categories, the event included a beginner-friendly course, drawing families and first-time participants who wanted to try orienteering without competing seriously.`,
      coverImageUrl: "https://images.unsplash.com/photo-1515444744559-7be63e1600de?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(6),
    },
    {
      slug: "malaysia-outdoor-photography-contest",
      title: "Annual outdoor photography contest draws record entries this year",
      category: "COMPETITION",
      region: "Malaysia",
      summary: "This year's camping and wilderness photography contest received its highest entry count yet.",
      body: `## Growing interest

An annual photography contest focused on camping and wilderness scenes across Malaysia received a record number of entries this year, organizers say, reflecting both the growth of camping as a hobby and wider access to capable smartphone cameras.

## Categories

The contest features categories for landscapes, wildlife, and "camp life" candid shots, with a separate youth category introduced this year for photographers under 18.

## Judging criteria

Judges say they weighed technical composition alongside a story or sense of place, rather than favoring the most dramatic or heavily edited images.`,
      coverImageUrl: "https://images.unsplash.com/photo-1516571748831-5d81767b788d?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(20),
    },
    {
      slug: "borneo-adventure-race-2026",
      title: "Borneo Adventure Race returns with a multi-day jungle and river format",
      category: "COMPETITION",
      region: "Malaysia",
      summary: "Teams raced across Sabah's rainforest terrain combining trekking, river crossings, and navigation checkpoints.",
      body: `## A demanding multi-day format

The Borneo Adventure Race returned this year with a multi-day format combining jungle trekking, river crossings, and mountain-bike sections across Sabah's rainforest terrain. Teams of four navigated between checkpoints with minimal outside support.

## A test of endurance and teamwork

Unlike single-discipline races, adventure racing rewards teams that can balance different skill sets — organizers noted that several strong individual athletes were eliminated early after underestimating the navigation and teamwork components.

## Growing regional interest

Organizers reported entries from several neighboring countries this year, a sign of growing regional interest in adventure racing as a competitive camping-adjacent sport.`,
      coverImageUrl: "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(30),
    },
    {
      slug: "international-bushcraft-skills-cup",
      title: "International Bushcraft Skills Cup crowns this year's champion",
      category: "COMPETITION",
      region: "International",
      summary: "Competitors from a dozen countries tested fire-starting, shelter-building, and navigation skills in a timed format.",
      body: `## Skills over speed

The International Bushcraft Skills Cup tests a different kind of competitive camping — rather than racing between checkpoints, competitors are judged on the quality and speed of practical bushcraft skills like fire-starting without matches, shelter construction, and water procurement.

## A global field

This year's competition drew entrants from a dozen countries, with judges noting a rising skill level across the board compared to previous years, partly attributed to the growing popularity of bushcraft content online.

## A safety-first competition

Organizers emphasized that all foraging-related tasks in the competition use pre-verified, judge-supplied plant samples rather than requiring competitors to forage independently — directly avoiding the real-world risks of wild foraging under competitive time pressure.`,
      coverImageUrl: "https://images.unsplash.com/photo-1550439062-609e1531270e?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(45),
    },
    {
      slug: "monsoon-season-camping-advisory",
      title: "Advisory: Plan around monsoon season before booking east coast campsites",
      category: "SAFETY_ALERT",
      region: "Malaysia",
      summary: "Seasonal monsoon patterns significantly affect trail conditions and river levels on Malaysia's east coast.",
      body: `## Seasonal risk, not a one-off warning

Malaysia's northeast monsoon season brings heavy rainfall to the east coast states of Kelantan, Terengganu, and Pahang, typically peaking toward the end of the year. Campers planning trips to riverside or coastal sites in these states should check seasonal forecasts well before booking.

## What to watch for

River levels can rise quickly during sustained heavy rain, and low-lying campsites near riverbanks carry a real flash-flood risk during this period. Some campsite operators close seasonally rather than accept bookings during peak monsoon weeks.

## What campers should do

Check both the immediate weather forecast (available on each campsite's page via this platform's live weather widget) and broader seasonal monsoon advisories from the Malaysian Meteorological Department before committing to a trip during this period.`,
      coverImageUrl: "https://images.unsplash.com/photo-1445308394109-4ec2920981b1?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(2),
    },
    {
      slug: "trail-closure-gunung-belumut",
      title: "Temporary trail closure at Gunung Belumut following a landslide",
      category: "SAFETY_ALERT",
      region: "Malaysia",
      summary: "A section of the main summit trail is closed for repair after heavy rain triggered a small landslide.",
      body: `## What happened

Following a period of sustained heavy rain, a small landslide affected a section of the main summit trail at Gunung Belumut in Johor. No injuries were reported, but the affected section has been closed while forestry authorities assess and repair the trail.

## What campers should know

Campers with existing bookings near the affected area should check with their campsite host for the latest access status before departing, as alternate routes may add significant time to a summit attempt.

## A reminder on trail conditions after rain

This closure is a useful reminder that trail conditions can change quickly after heavy rain in hilly terrain — always check for recent trail reports before a hike, particularly during and after the monsoon season.`,
      coverImageUrl: "https://images.unsplash.com/photo-1621600411688-4be93cd68504?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(4),
    },
    {
      slug: "wildlife-encounter-safety-reminder",
      title: "Safety reminder issued after a string of macaque encounters at popular campsites",
      category: "SAFETY_ALERT",
      region: "Malaysia",
      summary: "Several campsites have reported increased macaque activity around food storage areas in recent weeks.",
      body: `## What's happening

A number of campsites near forest reserves have reported an uptick in macaque activity around campsites, with monkeys becoming increasingly bold around food storage areas — a pattern typically linked to previous instances of campers feeding wildlife.

## Why this matters

Habituated wildlife poses a safety risk to both campers and the animals themselves — bold macaques are more likely to be involved in conflict incidents, which can lead to authorities culling problem animals.

## What campers should do

Store all food in sealed containers, never feed wildlife under any circumstances, and report increasingly bold animal behavior to campsite hosts or the relevant wildlife department rather than attempting to handle it directly. See the [Wildlife Regulations & Ethical Interaction guide](/survival/wildlife-regulations-and-ethics) for more detail.`,
      coverImageUrl: "https://images.unsplash.com/photo-1508873696983-2dfd5898f08b?w=1200",
      authorName: "Camp Freaks Editorial",
      publishedAt: daysAgo(1),
    },
  ];
})();

async function seedNewsArticles() {
  for (const article of NEWS_ARTICLES) {
    const existing = await prisma.newsArticle.findUnique({ where: { slug: article.slug } });
    if (existing) continue;
    await prisma.newsArticle.create({ data: article });
  }
}

const PRODUCT_IMAGE_POOL = [
  "1520639888713-7851133b1ed0",
  "1595950653106-6c9ebd614d3a",
  "1542291026-7eec264c27ff",
  "1520975916090-3105956dac38",
  "1470468969717-61d5d54fd036",
  "1622260614153-03223fb72052",
  "1517686469429-8bdb88b9f907",
  "1607522370275-f14206abe5d3",
  "1522204523234-8729aa6e3d5f",
  "1504280390367-361c6d9f38f4",
  "1523987355523-c7b5b0dd90a7",
  "1517824806704-9040b037703b",
  "1590523277543-a94d2e4eb00b",
  "1541625602330-2277a4c46182",
  "1478131143081-80f7f84ca84d",
  "1496545672447-f699b503d270",
  "1533105079780-92b9be482077",
  "1516571748831-5d81767b788d",
  "1550439062-609e1531270e",
  "1621600411688-4be93cd68504",
  "1454496522488-7a8e488e8606",
  "1440342359743-84fcb8c21f21",
  "1519681393784-d120267933ba",
  "1522163182402-834f871fd851",
  "1544984243-ec57ea16fe25",
  "1508873696983-2dfd5898f08b",
  "1445308394109-4ec2920981b1",
  "1523712999610-f77fbcfc3843",
  "1470114716159-e389f8712fda",
  "1510312305653-8ed496efae75",
  "1515444744559-7be63e1600de",
  "1516132006923-6cf348e5dee2",
  "1522199755839-a2bacb67c546",
];

function productImage(index: number) {
  return `https://images.unsplash.com/photo-${PRODUCT_IMAGE_POOL[index % PRODUCT_IMAGE_POOL.length]}?w=1200`;
}

const PRODUCTS: {
  name: string;
  brand: string;
  category: string;
  description: string;
  priceCents: number;
  stock: number;
}[] = [
  // Snow Peak
  { name: "Snow Peak Titanium Trek 1400 Cookset", brand: "Snow Peak", category: "Cookware", description: "Nesting titanium pot and cup set, built to last a lifetime of trips.", priceCents: 45000, stock: 15 },
  { name: "Snow Peak Amenity Dome Tent (2P)", brand: "Snow Peak", category: "Tents", description: "A compact 2-person dome tent with Snow Peak's signature clean, minimalist design.", priceCents: 180000, stock: 6 },
  { name: "Snow Peak LED Lantern", brand: "Snow Peak", category: "Lighting", description: "A rechargeable lantern with warm and cool light modes for basecamp evenings.", priceCents: 32000, stock: 20 },
  { name: "Snow Peak Field Backpack 20L", brand: "Snow Peak", category: "Backpacks", description: "A minimalist day pack built from durable, weather-resistant fabric.", priceCents: 55000, stock: 12 },
  { name: "Snow Peak Takibi Fire & Grill Stand", brand: "Snow Peak", category: "Cookware", description: "A versatile fire base and grill stand for basecamp cooking over an open flame.", priceCents: 90000, stock: 8 },
  // The North Face
  { name: "The North Face Stormbreak 2 Tent", brand: "The North Face", category: "Tents", description: "A reliable 2-person, 3-season tent built for beginner-to-intermediate campers.", priceCents: 65000, stock: 10 },
  { name: "The North Face Wawona 6 Tent", brand: "The North Face", category: "Tents", description: "A spacious 6-person family tent with a large vestibule for gear storage.", priceCents: 145000, stock: 5 },
  { name: "The North Face Eco Trail Bed Sleeping Bag", brand: "The North Face", category: "Sleeping Bags", description: "A recycled-insulation sleeping bag rated for mild tropical nights.", priceCents: 42000, stock: 18 },
  { name: "The North Face Terra 65 Backpack", brand: "The North Face", category: "Backpacks", description: "A 65L expedition backpack with an adjustable torso length for multi-day treks.", priceCents: 85000, stock: 9 },
  { name: "The North Face Vectiv Hiking Boots", brand: "The North Face", category: "Footwear", description: "Lightweight waterproof hiking boots with an aggressive grip sole for wet trails.", priceCents: 68000, stock: 14 },
  // Coleman
  { name: "Coleman Sundome 4-Person Tent", brand: "Coleman", category: "Tents", description: "An easy-pitch family tent, a long-time favorite for beginner campers in Malaysia.", priceCents: 42000, stock: 22 },
  { name: "Coleman Classic Propane Stove", brand: "Coleman", category: "Cookware", description: "A dependable two-burner propane stove for basecamp and RV cooking.", priceCents: 38000, stock: 16 },
  { name: "Coleman Quad LED Lantern", brand: "Coleman", category: "Lighting", description: "A four-panel LED lantern with adjustable brightness and long battery life.", priceCents: 21000, stock: 25 },
  { name: "Coleman Comfort Sleeping Bag", brand: "Coleman", category: "Sleeping Bags", description: "An affordable, roomy sleeping bag suited to Malaysia's warmer camping nights.", priceCents: 18000, stock: 30 },
  { name: "Coleman Camp Kitchen Cookware Set", brand: "Coleman", category: "Cookware", description: "A full cookware set with pots, pans, and utensils for group basecamp cooking.", priceCents: 29000, stock: 14 },
  // MSR
  { name: "MSR Hubba Hubba NX 2-Person Tent", brand: "MSR", category: "Tents", description: "A lightweight backpacking tent trusted by trekkers for multi-day trips.", priceCents: 210000, stock: 4 },
  { name: "MSR PocketRocket 2 Stove", brand: "MSR", category: "Cookware", description: "An ultralight canister stove that boils water in under 3 minutes.", priceCents: 25000, stock: 20 },
  { name: "MSR Guardian Gravity Water Filter", brand: "MSR", category: "Cookware", description: "A high-flow gravity water filter for treating water for a full group.", priceCents: 75000, stock: 10 },
  { name: "MSR Camp Lantern", brand: "MSR", category: "Lighting", description: "A collapsible camp lantern that packs flat and diffuses light evenly.", priceCents: 24000, stock: 15 },
  { name: "MSR Trail Daypack", brand: "MSR", category: "Backpacks", description: "A minimalist daypack designed to pair with MSR's trekking gear lineup.", priceCents: 39000, stock: 12 },
  // Osprey
  { name: "Osprey Talon 22 Daypack", brand: "Osprey", category: "Backpacks", description: "A best-selling lightweight daypack with a ventilated back panel.", priceCents: 62000, stock: 16 },
  { name: "Osprey Ariel 65 Backpack", brand: "Osprey", category: "Backpacks", description: "A women's-specific 65L expedition pack with a adjustable hip belt.", priceCents: 110000, stock: 7 },
  { name: "Osprey Trailrunner Hiking Boots", brand: "Osprey", category: "Footwear", description: "Fast-and-light hiking shoes built for warm-weather day treks.", priceCents: 54000, stock: 13 },
  { name: "Osprey Trek 20 Sleeping Bag", brand: "Osprey", category: "Sleeping Bags", description: "A compact 3-season sleeping bag that packs down small for backpacking.", priceCents: 47000, stock: 11 },
  { name: "Osprey Micro Tent 2P", brand: "Osprey", category: "Tents", description: "A packable, ultra-compact 2-person tent for fast-and-light trips.", priceCents: 98000, stock: 6 },
  // Black Diamond
  { name: "Black Diamond Spot 400 Headlamp", brand: "Black Diamond", category: "Lighting", description: "A 400-lumen headlamp with a regulated circuit for consistent brightness.", priceCents: 22000, stock: 28 },
  { name: "Black Diamond Storm 500 Headlamp", brand: "Black Diamond", category: "Lighting", description: "A waterproof, high-output headlamp built for serious night hiking.", priceCents: 31000, stock: 20 },
  { name: "Black Diamond Trail Hiking Boots", brand: "Black Diamond", category: "Footwear", description: "Sturdy mid-cut hiking boots with reinforced ankle support.", priceCents: 71000, stock: 10 },
  { name: "Black Diamond Speed 30 Backpack", brand: "Black Diamond", category: "Backpacks", description: "A streamlined 30L pack built for fast alpine-style day missions.", priceCents: 58000, stock: 9 },
  { name: "Black Diamond Cold Forge Sleeping Bag", brand: "Black Diamond", category: "Sleeping Bags", description: "A cold-weather sleeping bag rated for highland camping conditions.", priceCents: 89000, stock: 8 },
  // Nemo
  { name: "Nemo Dagger OSMO 2P Tent", brand: "Nemo", category: "Tents", description: "A double-door 2-person backpacking tent with excellent interior space.", priceCents: 195000, stock: 5 },
  { name: "Nemo Hornet Elite OSMO 1P Tent", brand: "Nemo", category: "Tents", description: "An ultralight solo tent for minimalist backpackers who count every gram.", priceCents: 220000, stock: 4 },
  { name: "Nemo Disco Sleeping Bag", brand: "Nemo", category: "Sleeping Bags", description: "A spoon-shaped sleeping bag designed for side-sleepers who want more room.", priceCents: 76000, stock: 10 },
  { name: "Nemo Moonwalk Sleeping Bag", brand: "Nemo", category: "Sleeping Bags", description: "A hybrid quilt-and-bag design that lets you sleep like you would at home.", priceCents: 82000, stock: 8 },
  { name: "Nemo Camp Percolator Cookware Set", brand: "Nemo", category: "Cookware", description: "A compact percolator and nesting cookware set for basecamp coffee runs.", priceCents: 36000, stock: 12 },
];

async function seedProducts() {
  for (let i = 0; i < PRODUCTS.length; i++) {
    const item = PRODUCTS[i];
    const existing = await prisma.product.findFirst({ where: { name: item.name } });
    if (existing) continue;

    await prisma.product.create({
      data: {
        ...item,
        images: { create: [{ url: productImage(i), sortOrder: 0 }] },
      },
    });
  }
}

const ONBOARDING_QUESTIONS: {
  prompt: string;
  explanation: string;
  choices: { label: string; isCorrect: boolean }[];
}[] = [
  {
    prompt: "What's the safest way to purify water from a stream before drinking it?",
    explanation: "Boiling for at least 1 minute (3 minutes at high elevation) kills nearly all pathogens and is the gold standard when fuel is available.",
    choices: [
      { label: "Boil it for at least 1 minute", isCorrect: true },
      { label: "It's fine to drink straight from a fast-moving stream", isCorrect: false },
      { label: "Letting it sit in a bottle for an hour makes it safe", isCorrect: false },
    ],
  },
  {
    prompt: "Before heading out, what should you always leave with someone at home?",
    explanation: "A trip plan (route, dates, expected return) lets rescuers know where to look if you don't check in.",
    choices: [
      { label: "Your planned route and expected return time", isCorrect: true },
      { label: "Nothing — it's not necessary for short trips", isCorrect: false },
    ],
  },
  {
    prompt: "You smell gas near your camp stove before lighting it. What should you do?",
    explanation: "Never light a stove if you smell gas — check connections and ventilate the area first; a leak near an open flame is a serious fire/explosion risk.",
    choices: [
      { label: "Stop, don't light it, and check for leaks first", isCorrect: true },
      { label: "Light it quickly to burn off the smell", isCorrect: false },
    ],
  },
  {
    prompt: "What does 'Leave No Trace' mean in practice?",
    explanation: "Leave No Trace means packing out everything you bring in, including food scraps and trash, so the site looks untouched after you leave.",
    choices: [
      { label: "Pack out all trash and leftover food", isCorrect: true },
      { label: "Bury your trash so it's out of sight", isCorrect: false },
      { label: "Leaving biodegradable food scraps is fine", isCorrect: false },
    ],
  },
  {
    prompt: "What's the primary danger of hiking in cotton clothing in wet, cold weather?",
    explanation: "Cotton retains moisture and loses its insulating value when wet, significantly raising the risk of hypothermia.",
    choices: [
      { label: "It stays wet and stops insulating, risking hypothermia", isCorrect: true },
      { label: "It's too lightweight to be warm even when dry", isCorrect: false },
    ],
  },
  {
    prompt: "How should you store food at a campsite with wildlife in the area?",
    explanation: "Food should be stored in a sealed container away from your sleeping area (or hung/locked) to avoid attracting animals.",
    choices: [
      { label: "In a sealed container away from your tent", isCorrect: true },
      { label: "Inside your tent so it doesn't get rained on", isCorrect: false },
    ],
  },
  {
    prompt: "What is the first thing you should do if you realize you're lost on a trail?",
    explanation: "Stopping and staying put (or backtracking on a known path) prevents you from wandering further from where searchers would expect you to be.",
    choices: [
      { label: "Stop, stay calm, and avoid wandering further", isCorrect: true },
      { label: "Keep walking quickly in one direction to find a way out", isCorrect: false },
    ],
  },
  {
    prompt: "What's a reliable low-tech way to start a fire in damp conditions?",
    explanation: "Dry tinder (like fatwood, dry bark, or a fire starter) carried from home is far more reliable than relying on finding perfectly dry material in wet conditions.",
    choices: [
      { label: "Bring dry tinder/fire starter prepared in advance", isCorrect: true },
      { label: "Wet leaves catch fire just as easily as dry ones", isCorrect: false },
    ],
  },
  {
    prompt: "You encounter a wild animal on the trail. What's the generally recommended response?",
    explanation: "Keep a safe distance, don't approach or feed it, and back away slowly — most wildlife incidents happen when humans get too close.",
    choices: [
      { label: "Keep distance, don't feed it, back away slowly", isCorrect: true },
      { label: "Approach slowly to get a closer look", isCorrect: false },
    ],
  },
  {
    prompt: "What's the main reason to check the weather forecast before a multi-day trip?",
    explanation: "Weather drives what gear you need (rain protection, warm layers) and can determine whether a trip is safe to attempt at all.",
    choices: [
      { label: "It determines what gear to bring and whether it's safe to go", isCorrect: true },
      { label: "It's mostly just useful for photos", isCorrect: false },
    ],
  },
  {
    prompt: "How far should a campfire be from your tent and overhanging branches?",
    explanation: "A safe distance (typically several meters, clear of overhanging branches) prevents sparks from igniting your tent or nearby vegetation.",
    choices: [
      { label: "Several meters, clear of branches and tents", isCorrect: true },
      { label: "As close as possible for warmth", isCorrect: false },
    ],
  },
  {
    prompt: "What is a 'flash flood' risk factor campers should watch for near rivers?",
    explanation: "Heavy rain upstream (even out of sight) can cause water levels to rise suddenly, so camping right next to a riverbed in wet season carries real risk.",
    choices: [
      { label: "Heavy rain upstream, even if it's not raining at camp", isCorrect: true },
      { label: "Flash floods only happen during visible rainstorms overhead", isCorrect: false },
    ],
  },
  {
    prompt: "What's the purpose of a first-aid kit's importance on any camping trip?",
    explanation: "Even short trips can involve cuts, blisters, or insect bites — basic first aid supplies let you treat minor issues before they become serious.",
    choices: [
      { label: "To treat minor injuries before they become serious", isCorrect: true },
      { label: "It's only needed for multi-week expeditions", isCorrect: false },
    ],
  },
  {
    prompt: "Why is it risky to rely only on your phone for navigation in the wild?",
    explanation: "Cellular/GPS signal can be unreliable in dense forest or remote areas, and batteries die — a paper map/compass or offline maps are essential backups.",
    choices: [
      { label: "Signal and battery life aren't reliable in remote areas", isCorrect: true },
      { label: "Phones are always more accurate than paper maps", isCorrect: false },
    ],
  },
  {
    prompt: "What should you do with used toilet paper/waste when camping without facilities?",
    explanation: "Proper waste disposal (burying human waste at the recommended depth and distance from water, packing out toilet paper) prevents contamination and environmental damage.",
    choices: [
      { label: "Bury waste properly, away from water sources, and pack out paper", isCorrect: true },
      { label: "Leave it on the surface, it will decompose quickly", isCorrect: false },
    ],
  },
  {
    prompt: "What is 'layering' in outdoor clothing meant to achieve?",
    explanation: "Layering lets you add or remove clothing to regulate body temperature as activity level and weather change throughout the day.",
    choices: [
      { label: "Adjustable warmth as conditions and activity change", isCorrect: true },
      { label: "It's purely a fashion choice for hikers", isCorrect: false },
    ],
  },
  {
    prompt: "Why should you avoid pitching a tent in a low-lying depression?",
    explanation: "Low ground collects rainwater and cold air, increasing the risk of your tent flooding or being uncomfortably cold overnight.",
    choices: [
      { label: "It collects water and cold air, risking flooding/cold nights", isCorrect: true },
      { label: "It's actually the best spot for wind protection", isCorrect: false },
    ],
  },
  {
    prompt: "What's a reasonable minimum amount of extra food/water to pack beyond your planned needs?",
    explanation: "Carrying a margin beyond exact planned consumption accounts for delays, getting lost, or an extra night out unexpectedly.",
    choices: [
      { label: "Enough extra to cover an unexpected delay or extra night", isCorrect: true },
      { label: "Exactly what you'll eat/drink, no more", isCorrect: false },
    ],
  },
  {
    prompt: "What does a UV index above 8 mean for your trip preparation?",
    explanation: "A UV index of 8+ is 'very high' — sun protection (sunscreen, hat, UV clothing) becomes important to avoid sunburn and heat-related issues.",
    choices: [
      { label: "Sun protection like sunscreen and a hat becomes important", isCorrect: true },
      { label: "It only matters for people with fair skin", isCorrect: false },
    ],
  },
  {
    prompt: "Why is it important to know a campsite's difficulty tier before booking?",
    explanation: "Higher-tier campsites tend to have less infrastructure, tougher terrain, or fewer safety nets — matching the site to your real experience level keeps trips safe.",
    choices: [
      { label: "Harder sites usually mean less infrastructure and more risk", isCorrect: true },
      { label: "Difficulty tiers are just a pricing gimmick", isCorrect: false },
    ],
  },
];

const LEVEL_UP_QUESTIONS: {
  prompt: string;
  explanation: string;
  choices: { label: string; isCorrect: boolean }[];
}[] = [
  {
    prompt: "You're navigating with map and compass and need to account for magnetic declination. What is declination?",
    explanation: "Declination is the angular difference between magnetic north (what your compass points to) and true north (what maps are drawn to) — ignoring it causes navigation drift over distance.",
    choices: [
      { label: "The angle between magnetic north and true north", isCorrect: true },
      { label: "The distance between two waypoints on a map", isCorrect: false },
    ],
  },
  {
    prompt: "A member of your group shows early signs of hypothermia (shivering, slurred speech). What's the priority action?",
    explanation: "Get them dry, insulated, and warm as quickly as possible (dry clothes, shelter from wind, warm drinks) — hypothermia escalates fast if untreated.",
    choices: [
      { label: "Get them dry, insulated, and warm immediately", isCorrect: true },
      { label: "Have them keep moving to generate body heat first", isCorrect: false },
    ],
  },
  {
    prompt: "What's the '30-30-30' rule sometimes referenced in wildfire risk near campsites?",
    explanation: "A common rule of thumb: 30°C+ temperatures, 30% or lower humidity, and 30+ km/h winds together sharply raise wildfire risk — campfire caution should increase accordingly.",
    choices: [
      { label: "High temp, low humidity, and strong wind together raise fire risk", isCorrect: true },
      { label: "It's a rule for how long to boil water at altitude", isCorrect: false },
    ],
  },
  {
    prompt: "When crossing a fast-flowing river on foot, what technique reduces the risk of being swept away?",
    explanation: "Unclipping your pack's hip/chest straps (so you can shed it if swept away), facing upstream at an angle, and using a pole for a third point of contact all reduce risk.",
    choices: [
      { label: "Unclip pack straps and use a pole for extra stability", isCorrect: true },
      { label: "Cross as fast as possible in a straight line", isCorrect: false },
    ],
  },
  {
    prompt: "What's the main risk of ascending too quickly at high altitude?",
    explanation: "Acute Mountain Sickness (AMS) results from ascending faster than your body can acclimatize, and can progress to life-threatening pulmonary or cerebral edema.",
    choices: [
      { label: "Acute Mountain Sickness, which can become life-threatening", isCorrect: true },
      { label: "It only causes minor, short-lived dizziness", isCorrect: false },
    ],
  },
  {
    prompt: "Why might an experienced camper still choose to boil water even when using a filter rated for bacteria and protozoa?",
    explanation: "Most portable filters don't remove viruses; boiling is more universally effective, especially in areas with uncertain water quality.",
    choices: [
      { label: "Filters often don't remove viruses, unlike boiling", isCorrect: true },
      { label: "Filters make water taste worse than boiling", isCorrect: false },
    ],
  },
  {
    prompt: "What is a 'bail-out point' in trip planning for a remote multi-day route?",
    explanation: "A bail-out point is a pre-identified spot along the route where the group can safely exit early if conditions, injury, or weather force a change of plan.",
    choices: [
      { label: "A pre-planned early-exit location along the route", isCorrect: true },
      { label: "The final campsite of the trip", isCorrect: false },
    ],
  },
  {
    prompt: "How should you treat a suspected snake bite in a remote area with no antivenom access nearby?",
    explanation: "Keep the patient calm and still, immobilize the limb below heart level, and evacuate immediately — avoid cutting, sucking, or applying a tight tourniquet, which can worsen outcomes.",
    choices: [
      { label: "Immobilize the limb, keep calm, and evacuate immediately", isCorrect: true },
      { label: "Cut the wound and suck out the venom", isCorrect: false },
    ],
  },
  {
    prompt: "What's the main advantage of a bearing-and-pace-count navigation method over relying purely on GPS in dense jungle?",
    explanation: "GPS accuracy can degrade under thick canopy; compass bearings plus counting paces gives a reliable backup for estimating distance and direction traveled.",
    choices: [
      { label: "It works reliably even when GPS signal is degraded by canopy", isCorrect: true },
      { label: "It's faster than reading a GPS device", isCorrect: false },
    ],
  },
  {
    prompt: "In a lightning storm while exposed on a ridge, what's the safest immediate action?",
    explanation: "Descend from exposed high ground quickly, avoid isolated tall trees, and crouch low with minimal ground contact if caught in the open — ridgelines are among the highest-risk spots.",
    choices: [
      { label: "Descend from exposed high ground as quickly as is safe", isCorrect: true },
      { label: "Shelter under the tallest nearby tree", isCorrect: false },
    ],
  },
  {
    prompt: "Why do experienced campers avoid cotton base layers even on warm-weather trips with a chance of rain?",
    explanation: "Cotton loses insulating value and dries very slowly once wet, so even in warm weather an unexpected rain shower plus wind can create a real hypothermia risk.",
    choices: [
      { label: "It stays wet and dries slowly, risking hypothermia even in warm weather", isCorrect: true },
      { label: "Cotton is fine as long as the trip is in summer", isCorrect: false },
    ],
  },
  {
    prompt: "What's the purpose of a 'trip itinerary buffer day' on a challenging multi-day route?",
    explanation: "A buffer day absorbs delays from weather, injury, or slower-than-expected pace without forcing the group to rush the final stretch or run short on supplies.",
    choices: [
      { label: "It absorbs delays without forcing the group to rush or run short", isCorrect: true },
      { label: "It's just extra time to relax at the destination", isCorrect: false },
    ],
  },
  {
    prompt: "What is the '3-3-3 rule' used for triaging survival priorities in an emergency?",
    explanation: "A rough rule of thumb: you can survive about 3 minutes without air, 3 hours without shelter in harsh conditions, 3 days without water, and 3 weeks without food — it helps rank what to secure first.",
    choices: [
      { label: "It ranks survival priorities: air, shelter, water, then food", isCorrect: true },
      { label: "It's a rule for how many people should be in a hiking group", isCorrect: false },
    ],
  },
  {
    prompt: "Why might an experienced navigator choose to 'aim off' deliberately when using a bearing to find a specific point, like a river confluence?",
    explanation: "Aiming intentionally to one side of the target means that when you hit the linear feature (like a river), you know which direction to turn — rather than not knowing if you're left or right of the target if you aimed straight at it and missed slightly.",
    choices: [
      { label: "It removes the guesswork of which way to turn if the bearing is slightly off", isCorrect: true },
      { label: "It makes the route shorter", isCorrect: false },
    ],
  },
  {
    prompt: "What is a key sign that a river crossing has become too dangerous to attempt?",
    explanation: "Water above knee-to-thigh height combined with fast current, or visibly turbid/rising water, are strong signs to turn back and find another route or wait it out.",
    choices: [
      { label: "Fast current with water above knee-to-thigh height", isCorrect: true },
      { label: "The water looks cold", isCorrect: false },
    ],
  },
  {
    prompt: "In wilderness first aid, what does the 'golden hour' concept refer to?",
    explanation: "It refers to the critical early window after a serious injury or trauma where getting the patient to proper medical care most significantly affects survival odds — it shapes how urgently a group should evacuate.",
    choices: [
      { label: "The critical early window where reaching real medical care matters most", isCorrect: true },
      { label: "The best hour of the day to start hiking", isCorrect: false },
    ],
  },
  {
    prompt: "Why do experienced campers avoid setting up camp directly under a large dead tree or dead branches ('widowmakers')?",
    explanation: "Dead branches or trees can fall without warning, especially in wind or rain — camping underneath them is a real and often underestimated hazard.",
    choices: [
      { label: "Dead branches/trees can fall without warning, especially in wind", isCorrect: true },
      { label: "It's only a concern during storms with lightning", isCorrect: false },
    ],
  },
  {
    prompt: "What's the main reason to carry a signaling device (whistle, mirror, or PLB) on a remote solo trip?",
    explanation: "Sound and visual signals travel farther and require less energy than shouting, and a Personal Locator Beacon can summon rescue even with no phone signal at all.",
    choices: [
      { label: "They carry further than shouting and work without phone signal", isCorrect: true },
      { label: "They're only useful for scaring off wildlife", isCorrect: false },
    ],
  },
  {
    prompt: "When planning a route through terrain prone to sudden weather changes, why is checking multiple forecast sources more reliable than one?",
    explanation: "Individual forecast models can disagree, especially in mountainous or tropical terrain with localized weather; cross-checking sources reduces the risk of being caught out by a model that underestimated a system.",
    choices: [
      { label: "Different models can disagree, especially in complex terrain", isCorrect: true },
      { label: "It's not actually more reliable, one good source is enough", isCorrect: false },
    ],
  },
  {
    prompt: "Why do experienced trip leaders assign a 'sweep' position (last person in the line) on a group hike?",
    explanation: "A sweep ensures no one falls behind unnoticed — it's a basic group-safety role that becomes essential once a group is large enough that the leader can't see everyone at once.",
    choices: [
      { label: "So no one falls behind the group unnoticed", isCorrect: true },
      { label: "It's just a rotating chore with no safety purpose", isCorrect: false },
    ],
  },
];

async function seedSkillQuiz() {
  const existing = await prisma.quizQuestion.count({ where: { stage: { not: "GUIDE" } } });
  if (existing > 0) return;

  for (const q of ONBOARDING_QUESTIONS) {
    await prisma.quizQuestion.create({
      data: {
        stage: "ONBOARDING",
        prompt: q.prompt,
        explanation: q.explanation,
        choices: { create: q.choices },
      },
    });
  }

  for (const q of LEVEL_UP_QUESTIONS) {
    await prisma.quizQuestion.create({
      data: {
        stage: "LEVEL_UP",
        prompt: q.prompt,
        explanation: q.explanation,
        choices: { create: q.choices },
      },
    });
  }
}

async function main() {
  console.log("Seeding demo accounts...");

  await upsertDemoUser("admin@campfreaks.demo", "Admin Demo", "ADMIN");
  const camper = await upsertDemoUser("camper@campfreaks.demo", "Camper Demo", "CAMPER");
  const host = await upsertDemoUser("host@campfreaks.demo", "Host Demo", "HOST");
  const lender = await upsertDemoUser("lender@campfreaks.demo", "Lender Demo", "LENDER");
  await upsertDemoUser("camper2@campfreaks.demo", "Second Camper Demo", "CAMPER");

  console.log("Demo accounts ready. Shared password:", DEMO_PASSWORD);

  console.log("Seeding campsites...");
  await seedCampsites(host.id);

  console.log("Seeding sample bookings...");
  await seedSampleBookings(camper.id);

  console.log("Seeding gear listings...");
  const gearListings = await seedGearListings(lender.id);

  console.log("Seeding chat thread and rental...");
  await seedChatAndRental(camper.id, lender.id, gearListings[0].id);

  console.log("Seeding survival guide entries and quizzes...");
  await seedSurvivalGuideAndQuizzes();
  await seedSampleQuizAttempt(camper.id);

  console.log("Seeding news articles...");
  await seedNewsArticles();

  console.log("Seeding shop products...");
  await seedProducts();

  console.log("Seeding skill-assessment quiz questions...");
  await seedSkillQuiz();
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
