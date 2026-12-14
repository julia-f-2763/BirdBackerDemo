{
/* ---------------- Data ---------------- */
const A = 'assets/';
const BIRDS = {
  robin:{name:'American Robin',sci:'Turdus migratorius',img:A+'robin.jpg',large:A+'robin-large.jpg',map:A+'robin-map.jpg',
    range:'Breeds across most of North America; many stay year-round in the US, wintering south into Mexico.',
    basic:'The American robin is a common North American songbird found in forests, parks, and backyards. They eat worms and insects in warmer months before switching to berries in the winter, and females famously lay bright blue eggs each spring.',
    id:'To identify an American robin, look for a plump, medium-sized bird with a warm orange-red breast, a grayish-brown back, and a yellow bill. Males have dark black heads and bright chests with white eye-rings, while females are paler with gray heads. You can also spot them hopping across lawns to hunt for worms and singing a cheerful, rolling dawn song.',
    adv:['Despite their reputation as a quintessential harbinger of spring, the migration ecology of the American robin is far more nomadic than many realize. Rather than following a strict schedule, winter movements are driven primarily by food availability. As frozen soil makes earthworms inaccessible, robins shift to eating fruit, wandering unpredictably in search of berry-producing trees and gathering at night in massive communal roosts for warmth and protection.',
      'Taxonomically, the species encompasses seven recognized subspecies that vary in size and plumage across North America, from larger, paler birds in the arid West to smaller, duller populations in the Southeast. When hunting on lawns, robins rely on acute monocular vision rather than hearing—cocking their heads to scan the grass for tiny worm castings or subtle soil movements rather than listening underground.',
      'Robins are among the first birds to sing at dawn and often the last heard at dusk, especially during the spring breeding season.'],
    advImg:A+'robin-juvenile.jpg',advCap:'Juvenile robins have spotted breasts.',
    song:[[2200,2700,.18,.06],[2700,2300,.16,.12],[2400,2900,.18,.06],[2900,2500,.16,.14],[2300,2800,.18,.06],[2800,2200,.2,0]]},
  dove:{name:'Mourning Dove',sci:'Zenaida macroura',img:A+'dove.jpg',
    range:'Year-round across most of the lower 48 states and Mexico; summer breeder in southern Canada.',
    basic:'The mourning dove is one of the most widespread birds in North America, common on farmland, roadsides, and backyard feeders. It eats almost entirely seeds, picking them from the ground, and pairs may raise several broods in a single season.',
    id:'Look for a slender, tan-gray dove with a small round head, a long pointed tail edged in white, and black spots on the wings. Its wings make a sharp whistle on takeoff, and its soft, mournful “coo-OO-oo, oo, oo” song gives the bird its name.',
    adv:['Mourning doves can drink by suction, keeping their bills in the water rather than tipping their heads back, which lets them water quickly at exposed sites. Both parents feed nestlings “crop milk,” a protein-rich secretion produced in the crop lining during the first days after hatching.',
      'The species is among the most heavily hunted game birds in North America, yet populations remain large thanks to a long breeding season and a fast nesting cycle—roughly two weeks from laying to hatching and another two weeks to fledging.',
      'Mourning doves are swift, direct fliers that can reach about 55 miles per hour. During nest building the male gathers twigs and delivers them to the female, who arranges them into the nest. In warm southern regions, a single pair may nest as many as six times in one year.',
      'Mourning doves usually lay just two eggs per clutch, but they make up for it by nesting again and again through the season. Both parents share incubation, with the male typically sitting during the day and the female overnight. The young grow quickly and can leave the nest in about two weeks, though they often stay nearby while the parents continue to feed them.'],
    song:[[560,620,.35,.05],[620,480,.55,.25],[500,460,.45,.12],[490,450,.45,.12],[480,440,.5,0]],wave:'sine'},
  jay:{name:'Blue Jay',sci:'Cyanocitta cristata',img:A+'bluejay.jpg',
    range:'Year-round across the eastern and central US and southern Canada; some northern birds move south in fall.',
    basic:'The blue jay is a bold, noisy member of the crow family found in oak woodlands, parks, and neighborhoods. It eats acorns, seeds, insects, and occasionally eggs, and is famous for caching acorns—helping oak forests spread.',
    id:'Identify it by its blue crest, bright blue back with white and black barring on the wings and tail, a whitish-gray underside, and a black “necklace” across the throat. Listen for a loud, harsh “jeer” call and a squeaky, pump-handle “toolool.”',
    adv:['Blue jays are skilled mimics and frequently imitate Red-shouldered and Red-tailed Hawk calls, possibly to warn other jays or to scare competitors away from food. Their blue color is structural rather than pigment-based: light scattering inside feather barbs creates the hue, and a crushed feather looks brown.',
      'Jays carry up to five acorns at once in a throat pouch and bill, and a single bird may cache thousands each autumn. Because many caches are never recovered, blue jays are credited with the rapid northward spread of oaks after the last glacial period.',
      'Blue jays live in close family groups and are known for mobbing hawks and owls, gathering in noisy crowds to drive predators away. Their crest works as a mood signal: raised high when the bird is excited or aggressive, and flattened when it is relaxed or feeding quietly with its flock.',
      'Blue jays are partial migrants: on some autumn mornings, loose flocks of hundreds move along the Great Lakes shorelines, yet many jays stay near home all winter. Scientists still do not fully understand why an individual may migrate one year and remain the next, though food supply and weather likely play a role.'],
    song:[[3200,2400,.22,.08],[3200,2400,.22,.08],[3100,2300,.24,0]],wave:'sawtooth'},
  oriole:{name:'Baltimore Oriole',sci:'Icterus galbula',img:A+'oriole.jpg',
    range:'Breeds in eastern and central North America (May–August); winters in Central America and northern South America.',
    basic:'The Baltimore oriole is a brightly colored summer songbird of open woodlands, riversides, and shade trees. It eats insects, fruit, and nectar, and is easily drawn to feeders with orange halves or grape jelly.',
    id:'Adult males are flame orange with a solid black head, back, and wings marked with white wing bars. Females and young birds are duller yellow-orange with gray-brown wings. Look high in tall trees for a hanging, sock-shaped woven nest.',
    adv:['Orioles weave remarkably strong pendant nests from plant fibers, hair, and synthetic strings, usually near the tips of drooping elm, maple, or cottonwood branches out of predators’ reach. Females do almost all of the building over about a week.',
      'Baltimore orioles “gape”—stabbing a closed bill into fruit and then opening it to drink the juice. They hybridize with Bullock’s orioles where ranges overlap on the Great Plains, and the two were once lumped as a single species, the Northern oriole.',
      'Male orioles sing rich, flute-like songs from the treetops, and each male’s song differs slightly from his neighbors’. Females sing too, usually in shorter phrases. In fall they migrate at night to Central America and northern South America, where they feed heavily on fruit and nectar before returning in early May.',
      'The Baltimore oriole is the official state bird of Maryland, and its name comes from the orange and black colors on the coat of arms of Lord Baltimore, an early colonial proprietor. In Wisconsin it favors tall elms, cottonwoods, and maples near rivers, parks, and farmsteads, and it quickly returns to feeders that offer orange halves or grape jelly each spring.'],
    song:[[1800,2200,.16,.05],[2200,1900,.14,.05],[1700,1700,.22,.08],[2100,2400,.14,.05],[2000,1600,.24,0]],wave:'sine'},
  goldfinch:{name:'American Goldfinch',sci:'Spinus tristis',img:A+'goldfinch.jpg',
    range:'Year-round across much of the US; summer breeder in the north, winter visitor to the far South.',
    basic:'The American goldfinch is a small, cheerful finch of weedy fields, gardens, and feeders. It eats almost only seeds—especially thistle, sunflower, and coneflower—and nests later than most songbirds to match the midsummer seed supply.',
    id:'In summer, males are brilliant lemon yellow with a black cap and black wings with white bars; females are duller olive-yellow. In winter both turn drab brown-olive. Watch for a bouncy, roller-coaster flight while it calls “po-ta-to-chip.”',
    adv:['Goldfinches molt twice a year, one of few finches to do so, which explains the dramatic shift from bright breeding plumage to subdued winter colors. Their strict seed diet is unusual even among finches; they feed nestlings regurgitated seeds rather than insects.',
      'Because of that diet, cowbird chicks placed in goldfinch nests rarely survive, making the goldfinch a poor host for this brood parasite. Late nesting also lets them line nests with thistle down, woven so tightly that it can hold water.',
      'American goldfinches are social birds that travel in flocks outside the nesting season, often mixing with pine siskins and redpolls at winter feeders. Their bills change from dull pinkish-brown in winter to bright orange in spring, matching the male’s brilliant breeding plumage.',
      'Goldfinches are among the latest-nesting songbirds in Wisconsin, often waiting until late June or July, when thistles and other plants have gone to seed. The female builds the nest alone and incubates the eggs for about two weeks while the male feeds her on the nest. Outside the breeding season the species wanders in search of good seed crops, so numbers at backyard feeders can rise and fall sharply from one winter to the next.'],
    song:[[3600,4200,.06,.06],[3800,4400,.06,.06],[3600,4200,.06,.06],[4000,3500,.12,0]],wave:'triangle'},
  cardinal:{name:'Northern Cardinal',sci:'Cardinalis cardinalis',img:A+'cardinal.jpg',pos:'center 12%',
    range:'Year-round in the eastern and central US, southern Canada, Mexico, and the desert Southwest.',
    basic:'The northern cardinal is a familiar backyard bird of thickets, gardens, and forest edges. It eats seeds, fruit, and insects and does not migrate, so its red color brightens snowy winter feeders.',
    id:'Males are bright red all over with a pointed crest and a black mask around a thick, cone-shaped orange-red bill. Females are warm buff-brown with red tinges on the crest, wings, and tail. Both sing loud, clear whistles like “cheer, cheer, cheer” or “birdy, birdy.”',
    adv:['Unlike most North American songbirds, female cardinals sing—often from the nest—and pairs may perform song duets that appear to coordinate nesting duties. Males feed females beak-to-beak during courtship, a behavior called mate feeding.',
      'The red color comes from carotenoid pigments in the diet; brighter males tend to hold territories with more vegetation and achieve better nesting success. The species has expanded its range northward over the last century, helped by bird feeders and suburban shrubs.',
      'Cardinals are fiercely territorial in spring and early summer, and males are known to attack their own reflections in windows and car mirrors for hours. In winter they relax their territories and may gather in flocks of a dozen or more at feeders and in dense cover.',
      'The northern cardinal is the state bird of seven U.S. states, more than any other species. The female builds the nest over three to nine days while the male guards the territory and brings her food. After the first brood fledges, the male often takes over feeding the young so the female can start a second nest, and some pairs raise as many as three broods in a single season.'],
    song:[[3800,1900,.26,.08],[3800,1900,.26,.08],[3800,1900,.26,.16],[2400,3400,.12,.04],[2400,3400,.12,.04],[2400,3400,.12,0]],wave:'sine'},
  downy:{name:'Downy Woodpecker',sci:'Dryobates pubescens',tone:'#2b2b2b',
    range:'Year-round across most of the US and Canada, except the far North and desert Southwest.',
    basic:'The downy woodpecker is North America’s smallest woodpecker and a regular at suet feeders. It forages on twigs, weed stems, and tree bark for insect larvae and also eats seeds and berries.',
    id:'Look for a small black-and-white woodpecker with a white back stripe, spotted wings, and a short bill—much shorter than its head. Males have a small red patch on the back of the head. Calls include a soft “pik” and a descending whinny.',
    adv:['Downies often forage on thin branches and even plant galls where larger woodpeckers cannot balance, which reduces competition with the look-alike Hairy Woodpecker. In winter they commonly join mixed flocks of chickadees and nuthatches, gaining extra eyes for predator detection.',
      'Males and females divide foraging sites: males tend to use smaller branches and weed stems, while females work larger limbs and trunks. Their drumming—short, rapid bursts on resonant wood—serves as territorial advertisement rather than feeding.',
      'In winter, downy woodpeckers often pick at goldenrod stems to pry out the larvae of gall flies hidden inside. They excavate a fresh roosting cavity each fall, and the pale wood chips scattered on the ground below are often the first clue that one is nearby.',
      'Downy woodpeckers live in nearly every wooded habitat in North America, from city parks and orchards to forest edges and streamside thickets. Both parents feed the nestlings, which hatch after about twelve days and leave the nest roughly three weeks later. Young birds may follow their parents to feeders for several weeks while they learn to forage on their own.'],
    drum:true,song:[[1700,1700,.05,.25],[1600,1200,.08,.04],[1500,1100,.08,.04],[1400,1000,.08,.04],[1300,900,.1,0]],wave:'square'},
  hairy:{name:'Hairy Woodpecker',sci:'Dryobates villosus',tone:'#2b2b2b',
    range:'Year-round across forests of North America from Alaska and Canada to Central America.',
    basic:'The hairy woodpecker is a medium-sized woodpecker of mature forests, woodlots, and suburbs with large trees. It digs into bark for beetle larvae and ants and will visit suet feeders.',
    id:'It looks like a larger version of the downy woodpecker, but its bill is about as long as its head, and its white outer tail feathers lack black spots. Listen for a sharp, loud “peek!” and a rattling call that does not descend in pitch.',
    adv:['Hairy woodpeckers follow Pileated Woodpeckers to feed on insects exposed in their large excavations, and they respond quickly to bark-beetle outbreaks and burned forests. They have been recorded drilling into sapsucker wells to drink sap.',
      'Body size varies strongly with latitude: northern birds are much larger than tropical ones, an example of Bergmann’s rule. Plumage also varies regionally, with Pacific Northwest birds showing dusky brownish underparts.',
      'Hairy woodpeckers are generally warier than downies and often call loudly before landing at a feeder. Pairs may stay together for several years, and both sexes help excavate the nest cavity, a job that can take one to three weeks to complete.',
      'Across its huge range, the hairy woodpecker lives in everything from boreal spruce forests to the pine woodlands of Central America. It helps control forest insects by eating large numbers of wood-boring beetle larvae and bark beetles. In Wisconsin it is most often found in larger woodlots and mature forests, though it readily visits suet feeders in wooded backyards.'],
    drum:true,song:[[2400,2400,.06,.2],[2200,2200,.06,0]],wave:'square'},
  redbellied:{name:'Red-bellied Woodpecker',sci:'Melanerpes carolinus',tone:'#c0392b',
    range:'Year-round in the eastern US, expanding north into Wisconsin, Minnesota, and southern Ontario.',
    basic:'The red-bellied woodpecker is a common, noisy woodpecker of eastern woodlands and suburbs. It eats insects, nuts, acorns, and fruit and readily visits feeders for suet and peanuts.',
    id:'Look for a pale, gray-faced woodpecker with a black-and-white “zebra” barred back and a red cap—full red from bill to nape on males, just the nape on females. The reddish belly patch that names it is faint and hard to see. Its call is a rolling “kwirr.”',
    adv:['Red-bellied woodpeckers have a barbed tongue extending about two inches past the bill tip, which they use to spear insects in crevices. They frequently store food in bark cracks and often lose nest holes to European Starlings.',
      'The species has expanded its range northward considerably since the mid-1900s, likely helped by bird feeders and maturing forests, and is now a common resident of southern Wisconsin.',
      'Red-bellied woodpeckers will eat almost anything they can reach, from insects and spiders to seeds, fruit, and occasionally small lizards or nestlings. In spring the male starts several possible nest holes, and the female chooses one and helps him finish it.',
      'Despite its name, the red on this bird’s belly is only a faint blush that is rarely visible in the field, which often confuses beginning birders. Because the male’s red cap reaches all the way to the bill, many people mistake it for a red-headed woodpecker. The two are easy to tell apart, though: the red-headed woodpecker has a solid crimson head and large white wing patches, while the red-bellied has a pale face and a black-and-white barred back.'],
    drum:true,song:[[1100,1400,.18,.1],[1100,1400,.18,.1],[1100,1400,.18,0]],wave:'sawtooth'},
  redheaded:{name:'Red-headed Woodpecker',sci:'Melanerpes erythrocephalus',tone:'#b3122a',
    range:'Breeds across the eastern and central US; northern birds move south in fall depending on acorn crops.',
    basic:'The red-headed woodpecker lives in open woodlands, savannas, and areas with dead trees. It catches insects in the air more than most woodpeckers and stores acorns and beechnuts for winter.',
    id:'Adults are unmistakable: an entirely crimson head, a white belly, and jet-black back with large white wing patches that flash in flight. Young birds have brown heads. Listen for a harsh “tchur” call.',
    adv:['This species is one of the few woodpeckers that regularly cover cached food with wood or bark to hide it. It is also among the most aggressive, removing other birds’ eggs and defending caches vigorously.',
      'Populations have declined sharply since the 1960s due to loss of dead trees and open oak savanna, and it remains a species of conservation concern. Prescribed burning and leaving standing snags help it recover.',
      'Unlike most woodpeckers, the red-headed woodpecker regularly catches flying insects in midair, launching from a perch the way a flycatcher does. It is also one of the few North American woodpeckers known to store live insects, wedging grasshoppers into cracks in wood so tightly that they cannot escape.',
      'Red-headed woodpeckers favor open woodlands with scattered large trees, such as oak savannas, river bottoms, golf courses, and the edges of farm fields. They are among the most omnivorous woodpeckers, eating insects, spiders, earthworms, nuts, seeds, berries, and even corn. In Wisconsin they are uncommon and local, so a sighting is a special find; look for them perched on dead snags and fence posts in sunny, open areas.'],
    drum:true,song:[[1800,1300,.2,.1],[1800,1300,.2,0]],wave:'sawtooth'},
  pileated:{name:'Pileated Woodpecker',sci:'Dryocopus pileatus',tone:'#1b1b1b',
    range:'Year-round in mature forests across eastern North America, southern Canada, and the Pacific Northwest.',
    basic:'The pileated woodpecker is the largest woodpecker in most of North America, almost crow-sized. It digs deep rectangular holes in dead trees to reach carpenter ants, its favorite food.',
    id:'Look for a big black woodpecker with a flaming red crest, white stripes on the face and neck, and large white underwing patches in flight. Males have a red “mustache.” Its call is a loud, wild “kuk-kuk-kuk.”',
    adv:['Abandoned pileated roost and nest cavities provide homes for many other species, including owls, ducks, and bats, making the bird a keystone excavator. Their rectangular foraging holes can be so deep that small trees break in half.',
      'Pairs hold territories year-round and drum with slow, powerful bursts that accelerate and trail off. The species declined with 19th-century logging but recovered as forests regrew.',
      'Although shy, pileated woodpeckers are noisy, and their deep, slow drumming carries across large stretches of forest. Pairs stay together on their territory all year and will defend it against other pileated woodpeckers in every season.',
      'A pileated woodpecker’s feeding excavations are easy to spot: large rectangular or oblong holes, often several inches long, low on the trunks of dead or dying trees. The nest cavity is usually dug into a dead tree and can take three to six weeks to finish. Pairs typically excavate a brand-new nest hole each year rather than reusing an old one, creating a steady supply of cavities for other forest animals.'],
    drum:true,song:[[1000,1000,.1,.06],[1050,1050,.1,.06],[1100,1100,.1,.06],[1050,1050,.1,.06],[1000,1000,.1,.06],[950,950,.12,0]],wave:'square'},
  flicker:{name:'Northern Flicker',sci:'Colaptes auratus',tone:'#8a5a33',
    range:'Throughout North America; northern birds migrate, while southern populations stay year-round.',
    basic:'The northern flicker is a large brown woodpecker that often feeds on the ground, where it digs for ants and beetles with its curved bill. It lives in open woods, parks, and yards.',
    id:'Identify it by its brownish body with black bars and spots, a black crescent on the chest, and a white rump patch that shows in flight. Eastern birds have yellow underwings and tail; western birds have salmon red. Its call is a loud “wick-wick-wick.”',
    adv:['Ants can make up nearly half of a flicker’s diet, and its tongue reaches about two inches beyond the bill to lap them up. Flickers also “anting”—letting ants crawl over their feathers—possibly to control parasites with formic acid.',
      'Eastern “Yellow-shafted” and western “Red-shafted” forms meet and interbreed in a broad hybrid zone across the Great Plains, one of the best-studied hybrid zones in North American birds.',
      'Flickers are among the few North American woodpeckers that migrate, and northern birds often move south in loose flocks in fall. Courting flickers perform a lively “fencing” display, pointing their bills at each other and swinging their heads while calling a rhythmic “wick-a-wick-a.”',
      'Northern flickers spend more time on the ground than any other North American woodpecker, often hopping across lawns and fields in search of ant colonies. Their slightly curved bills help them hammer into soil and anthills. Once abandoned, flicker cavities become homes for many birds that cannot excavate their own, including American kestrels, eastern bluebirds, and screech-owls.'],
    drum:true,song:[[1500,1700,.07,.05],[1500,1700,.07,.05],[1500,1700,.07,.05],[1500,1700,.07,.05],[1500,1700,.07,.05],[1500,1700,.07,0]],wave:'square'},
  chickadee:{name:"Black-capped Chickadee",sci:"Poecile atricapillus",tone:"#2b2b2b",accent:"#f2efe9",shape:"songbird",range:"Year-round across the northern half of the US and most of Canada and Alaska.",basic:"The black-capped chickadee is a tiny, curious songbird found in woodlands, parks, and backyards across Wisconsin all year. It eats insects, seeds, and berries, and is often the first bird to discover a new feeder.",id:"Look for a small, round bird with a black cap and bib, bright white cheeks, a soft gray back, and buffy sides. Its namesake call is a scolding “chick-a-dee-dee-dee,” and its clear two-note “fee-bee” whistle is a sign of late winter.",adv:["Chickadees hide thousands of seeds and insects each fall, tucking them behind bark and into clusters of needles, and can remember where they placed many of them for weeks. Each autumn their brains add new neurons in the region linked to spatial memory, helping them keep track of these stores.", "On cold winter nights, chickadees can lower their body temperature by several degrees to save energy, entering a controlled state of torpor. The number of “dee” notes in their alarm call rises with the danger level, and other species such as nuthatches and titmice respond to these warnings.","Black-capped chickadees nest in cavities, either excavating their own in soft, rotting wood or using old woodpecker holes and nest boxes. Both members of a pair help dig, carrying the wood chips away from the nest so predators are less likely to find it.","In winter, chickadees form small flocks with a clear social ranking, and these flocks become the core of larger mixed groups that include nuthatches, titmice, woodpeckers, and kinglets. Following a chickadee flock is one of the best ways to find other birds in the winter woods."],song:[[3900, 3900, 0.32, 0.08], [3300, 3300, 0.36, 0.5], [3900, 3900, 0.32, 0.08], [3300, 3300, 0.36, 0]],wave:"sine"},
  nuthatch:{name:"White-breasted Nuthatch",sci:"Sitta carolinensis",tone:"#6f7f95",accent:"#f4f4f4",shape:"songbird",pos:"center 35%",range:"Year-round in deciduous and mixed forests across most of the lower 48 states, southern Canada, and Mexico.",basic:"The white-breasted nuthatch is a compact, energetic bird that creeps along tree trunks and branches in every direction, including headfirst down the trunk. It eats insects, acorns, and seeds, and visits feeders regularly.",id:"Look for a blue-gray back, a white face and breast, a black or gray cap, and a long, slightly upturned bill. The lower belly and undertail are often chestnut. Its nasal “yank-yank” call sounds like a tiny tin horn.",img:A+"nuthatch.jpg",adv:["Nuthatches get their name from their habit of wedging large nuts and acorns into bark crevices, then hacking them open with their sharp bills. They also store food for winter, hiding seeds one at a time in cracks in tree bark.", "Pairs stay together year-round on a shared territory. In winter they often travel with flocks of chickadees and titmice, and they listen closely to chickadee alarm calls to judge how dangerous a nearby predator is.","White-breasted nuthatches nest in natural tree cavities or old woodpecker holes, lining them with fur, feathers, and shredded bark. Pairs sometimes sweep crushed insects around the nest entrance, which may help keep squirrels and other competitors away.","Unlike woodpeckers, nuthatches do not use their tails as a brace. Instead they rely on strong feet, gripping the bark with one foot above the other, which lets them move up, down, and sideways along a trunk with ease."],song:[[700, 760, 0.09, 0.07], [700, 760, 0.09, 0.07], [700, 760, 0.09, 0.07], [700, 760, 0.09, 0.07], [700, 760, 0.09, 0]],wave:"square"},
  junco:{name:"Dark-eyed Junco",sci:"Junco hyemalis",tone:"#5e6266",accent:"#f1efe9",shape:"songbird",range:"Breeds across Canada, the western mountains, and the Appalachians; winters throughout most of the US.",basic:"The dark-eyed junco is a neat, sparrow-sized bird that arrives in Wisconsin backyards in fall and stays through winter, which is why many people call it the “snowbird.” It feeds on seeds on the ground beneath feeders and shrubs.",id:"Juncos in Wisconsin are usually slate gray above with a crisp white belly and a pale pinkish bill. When they fly, look for bright white outer tail feathers that flash on each side. They give sharp “tick” calls and a musical, even trill.",adv:["Dark-eyed juncos vary so much across North America that several forms, such as the slate-colored, Oregon, and pink-sided juncos, were once treated as separate species. The slate-colored form is the one most common in Wisconsin.", "Juncos tend to return to the same wintering areas year after year, and flocks keep a social pecking order. Birds that arrive at a feeder first often defend the best spots, while lower-ranking birds feed at the edges.","In Wisconsin, most juncos arrive in October and leave for their northern breeding grounds by late April, though a few nest in the far north of the state. They build cup nests on or near the ground, often tucked under roots, logs, or overhanging banks.","Juncos usually feed in small flocks, scratching through leaf litter and snow with both feet at once to uncover seeds. Scattering millet or cracked corn on the ground, or on a low platform feeder, is the best way to attract them to your yard."],song:[[4200, 4200, 0.05, 0.02], [4200, 4200, 0.05, 0.02], [4200, 4200, 0.05, 0.02], [4200, 4200, 0.05, 0.02], [4200, 4200, 0.05, 0.02], [4200, 4200, 0.05, 0.02], [4200, 4200, 0.05, 0.02], [4200, 4200, 0.05, 0.02], [4200, 4200, 0.05, 0.02], [4200, 4200, 0.05, 0.02], [4200, 4200, 0.05, 0.02], [4200, 4200, 0.05, 0.02]],wave:"sine"},
  housefinch:{name:"House Finch",sci:"Haemorhous mexicanus",tone:"#c2423c",accent:"#8a6b55",shape:"songbird",range:"Year-round across most of the US, southern Canada, and Mexico.",basic:"The house finch is a social, chatty finch of towns, farms, and backyards. Originally a bird of the western US, it spread across the East after being released on Long Island in the 1940s and is now common at Wisconsin feeders.",id:"Males have a rosy red head, breast, and rump with brown-streaked sides; females are plain gray-brown with blurry streaks. Look for a short, stubby bill and a fairly long, slightly notched tail. Its song is a long, cheerful warble.",adv:["The red color of a male house finch comes from carotenoid pigments in its food, so some males appear orange or even yellow. Females tend to choose the reddest males, which are often the best at finding food.", "In the 1990s, an eye disease called mycoplasmal conjunctivitis spread through eastern house finch populations. Keeping feeders clean and spaced out helps reduce its spread at backyard feeding stations.","House finches are very social and feed in noisy flocks, often crowding onto tube and platform feeders. Unlike many songbirds, they feed their nestlings almost entirely plant material, such as seeds and buds, rather than insects.","Pairs build cup nests in a wide variety of spots, including trees, building ledges, light fixtures, and even hanging flower baskets. They may raise several broods in one season, and young finches leave the nest about two weeks after hatching."],song:[[2800, 3400, 0.1, 0.03], [3400, 2600, 0.1, 0.03], [2600, 3200, 0.1, 0.03], [3200, 3800, 0.1, 0.03], [3800, 2900, 0.12, 0.03], [2900, 3500, 0.1, 0.03], [3500, 2400, 0.16, 0]],wave:"sine"},
  titmouse:{name:"Tufted Titmouse",sci:"Baeolophus bicolor",tone:"#8d97a3",accent:"#f3eee6",shape:"songbird",range:"Year-round in the eastern US, reaching its northern edge in southern Wisconsin and Michigan.",basic:"The tufted titmouse is a small gray songbird with a jaunty crest, found in deciduous woods, parks, and backyards. It eats insects, seeds, and nuts, and often joins chickadees at feeders.",id:"Look for soft gray upperparts, a pale belly with peach-colored sides, a pointed gray crest, a black forehead, and big dark eyes. Its loud, whistled song is usually written as “peter-peter-peter.”",adv:["Titmice are bold and inquisitive, and they often take a single seed from a feeder, fly to a nearby branch, and hammer it open while holding it with their feet. They also store food for later, usually close to the feeder.", "Tufted titmice have been expanding northward for decades, helped by bird feeders and maturing forests. They line their nests with soft hair and have even been seen plucking fur directly from living animals, including dogs and people.","Tufted titmice usually nest in natural tree cavities or old woodpecker holes, since their bills are too weak to excavate their own. They also readily use nest boxes placed in wooded yards, especially when the boxes are lined with a bit of wood shavings.","Young titmice sometimes stay with their parents through the winter and help raise the next year’s brood. In winter, titmice are core members of mixed flocks, often leading chickadees and nuthatches to good feeding spots."],song:[[3200, 2400, 0.16, 0.06], [3200, 2400, 0.16, 0.06], [3200, 2400, 0.16, 0.06], [3200, 2400, 0.16, 0]],wave:"sine"},
  loon:{name:"Common Loon",sci:"Gavia immer",tone:"#1f2328",accent:"#f4f4f4",shape:"duck",range:"Breeds on lakes across Canada, Alaska, and the northern US; winters along both coasts.",basic:"The common loon is a large diving bird of clear northern lakes and a symbol of Wisconsin’s Northwoods. It feeds mainly on fish, chasing them underwater, and nests along quiet shorelines.",id:"In summer, adults have a black head, a red eye, a white necklace, and a checkered black-and-white back. In winter they are plain gray above and white below. Listen for haunting wails, tremolos, and yodels across lakes at dusk.",adv:["Unlike most birds, loons have solid rather than hollow bones, which helps them dive as deep as 200 feet. Their legs sit far back on the body, making them powerful swimmers but clumsy on land, so they nest right at the water’s edge.", "Loons need a long stretch of open water to take off, running across the surface before becoming airborne. Chicks often ride on their parents’ backs during their first weeks, which keeps them warm and safe from predators like large fish and snapping turtles.","Loons usually return to the same lake year after year, and pairs share nesting duties, taking turns incubating the eggs for about four weeks. Shoreline disturbance from boats and people can cause adults to leave the nest, which is why giving nesting loons plenty of space is important.","Wisconsin is home to several thousand loons during the breeding season, mostly in the northern part of the state. Lead fishing tackle swallowed with fish is a major threat, so many anglers now use lead-free sinkers and jigs to help protect them."],song:[[700, 1000, 0.9, 0.08], [1000, 820, 1.1, 0]],wave:"sine"},
  mallard:{name:"Mallard",sci:"Anas platyrhynchos",tone:"#6b5a46",accent:"#2f6b3a",shape:"duck",range:"Year-round across most of the US; breeds north into Canada and Alaska.",basic:"The mallard is the most familiar duck in North America, found on ponds, lakes, marshes, and city park lagoons. It is a dabbling duck, tipping forward to feed on plants, seeds, and insects just under the surface.",id:"Males have a glossy green head, a white neck ring, a chestnut chest, and a yellow bill. Females are mottled brown with an orange-and-brown bill. Both show a bright blue wing patch edged in white. The female gives the classic loud “quack.”",adv:["Mallards are the ancestors of nearly all domestic duck breeds, and they readily interbreed with farm ducks and with other wild species such as American black ducks. This can make some park ducks hard to identify.", "Females raise the ducklings alone, leading them to water within a day of hatching. Each fall, adults molt all of their flight feathers at once and cannot fly for several weeks; during this period males take on a dull, female-like “eclipse” plumage.","Mallards are found on nearly every type of wetland, from remote marshes to small city ponds, and they adapt well to living near people. Feeding them bread can cause poor nutrition and water pollution, so cracked corn, oats, or birdseed are better choices.","During courtship in fall and winter, males perform displays such as head-pumping, whistling, and splashing to attract females. Pairs form well before the breeding season, and females usually return to nest near where they were raised."],song:[[600, 480, 0.18, 0.08], [580, 460, 0.16, 0.08], [560, 440, 0.16, 0.08], [540, 420, 0.2, 0]],wave:"sawtooth"},
  heron:{name:"Great Blue Heron",sci:"Ardea herodias",tone:"#6f8295",accent:"#e8ecef",shape:"heron",range:"Breeds across most of the US and southern Canada; many move south in winter, though some stay where water stays open.",basic:"The great blue heron is the largest heron in North America, often seen standing perfectly still in shallow water. It hunts fish, frogs, crayfish, and even small mammals, striking with lightning speed.",id:"Look for a very tall, blue-gray bird with long legs, a long S-shaped neck, a dagger-like yellowish bill, and a black stripe above the eye. In flight it tucks its neck into an S and trails its legs behind. Its call is a deep, hoarse croak.",adv:["Great blue herons nest in colonies called rookeries, often high in trees on islands or in swamps where predators have trouble reaching them. A single rookery can hold dozens to hundreds of large stick nests.", "Special feathers on the heron’s chest crumble into a fine powder, which the bird uses to clean fish oil and slime from its feathers. Its specialized neck vertebrae allow it to strike at prey with surprising speed and reach.","Great blue herons are patient hunters, often standing still for long periods before striking. They swallow fish whole, usually headfirst, and occasionally misjudge prey that is too large to swallow.","In Wisconsin, great blue herons arrive in early spring as soon as open water appears, and most leave by late fall. Their slow, deep wingbeats and long trailing legs make them easy to recognize even at a distance."],song:[[260, 200, 0.35, 0.2], [240, 180, 0.45, 0]],wave:"sawtooth"},
  crane:{name:"Sandhill Crane",sci:"Antigone canadensis",tone:"#9a958d",accent:"#c2302f",shape:"heron",range:"Breeds in the Upper Midwest, Canada, and Alaska; winters in the southern US and Mexico.",basic:"The sandhill crane is a tall, elegant bird of marshes and farm fields. Nearly gone from Wisconsin in the 1930s, it has made a remarkable comeback and is now a common sight across much of the state from spring through fall.",id:"Look for a tall, gray bird with long legs, a long neck, and a bright red crown. Many look rusty-brown in summer because they preen iron-rich mud into their feathers. Its loud, rolling, bugling call can carry for more than a mile.",adv:["Sandhill cranes are one of the oldest bird species still living; a fossil from Nebraska thought to belong to this species is about 2.5 million years old. Pairs mate for life and perform elaborate dances of bows, leaps, and wing flaps.", "Each fall, large flocks gather at stopover sites before migrating, and Wisconsin hosts thousands of cranes at places such as wetlands along the Wisconsin River. Their chicks, called colts, can walk and swim within hours of hatching.","Cranes feed by probing the ground with their long bills for seeds, roots, insects, worms, snails, and occasionally small animals. In spring and fall, they gather in large flocks in harvested farm fields to feed on waste grain.","The International Crane Foundation, based in Baraboo, Wisconsin, works to protect all of the world’s crane species. It is one of the only places where visitors can see all 15 species of cranes, including the endangered whooping crane."],song:[[520, 640, 0.4, 0.1], [520, 640, 0.4, 0.1], [520, 640, 0.4, 0]],wave:"sawtooth"},
  goose:{name:"Canada Goose",sci:"Branta canadensis",tone:"#6e5f52",accent:"#1a1a1a",shape:"duck",range:"Year-round across much of the US; breeds north into Canada and Alaska.",basic:"The Canada goose is a big, familiar waterbird of lakes, rivers, parks, golf courses, and farm fields. It grazes on grasses and grains and is well known for flying in noisy V-shaped flocks.",id:"Look for a large brown-bodied goose with a long black neck, a black head, and a bright white chinstrap. Its honking “ah-honk” call is often heard before the flock comes into view.",adv:["Flying in a V formation saves energy, because each bird rides on the rising air created by the wingtips of the bird ahead. Geese take turns leading, rotating to the back when they tire.", "Many Canada geese in Wisconsin today are year-round residents descended from birds that were reintroduced in the 20th century. Pairs often stay together for many years, and both parents fiercely guard their goslings.","Canada geese feed mostly on land, grazing on lawns, golf courses, and farm fields, which brings them into close contact with people. Large resident flocks in cities can create conflicts, so many communities manage goose populations near parks and beaches.","Goslings leave the nest within a day or two of hatching and can swim and feed right away. Families often join together into large groups called crèches, with several adults watching over dozens of young."],song:[[420, 560, 0.22, 0.12], [440, 580, 0.22, 0.12], [420, 560, 0.22, 0]],wave:"sawtooth"},
  woodduck:{name:"Wood Duck",sci:"Aix sponsa",tone:"#3c6e4f",accent:"#a14b2c",shape:"duck",range:"Breeds across the eastern US and the Pacific Northwest; many winter in the southern US.",basic:"The wood duck is one of the most colorful waterfowl in North America. It lives in wooded swamps, beaver ponds, and slow rivers, and nests in tree cavities or nest boxes, sometimes high above the ground.",id:"Males have an iridescent green-and-purple crested head with bold white stripes, a red eye, and a chestnut breast. Females are gray-brown with a white teardrop-shaped eye ring. Females give a rising, squealing “oo-eek.”",adv:["A day after hatching, wood duck ducklings leap from the nest cavity to the ground or water below, sometimes from 50 feet up, and land unharmed. The mother then leads them to water.", "Wood ducks had become scarce by the early 1900s because of habitat loss and hunting. Protection and the widespread use of nest boxes helped the species make one of the great conservation comebacks.","Female wood ducks sometimes lay eggs in other wood ducks’ nests, a habit called egg dumping. As a result, a single nest box can hold more than 20 eggs, though females usually incubate only their own clutch size successfully.","Wood ducks have sharp claws that let them perch on branches and grip tree bark, unusual abilities for a duck. Their wide-set eyes and short bills help them maneuver through flooded forests in search of acorns, seeds, and insects."],song:[[1400, 2200, 0.28, 0.15], [1400, 2200, 0.28, 0]],wave:"sine"},
  eagle:{name:"Bald Eagle",sci:"Haliaeetus leucocephalus",tone:"#4a3526",accent:"#f6f4ef",shape:"raptor",range:"Year-round across much of North America near large lakes, rivers, and coasts.",basic:"The bald eagle is the national bird of the United States and a powerful hunter of fish. Once endangered, it has recovered dramatically, and Wisconsin now has well over a thousand nesting pairs.",id:"Adults have a dark brown body, a bright white head and tail, and a large hooked yellow bill. Young eagles are mottled brown and white and take about five years to reach adult plumage. Its call is a surprisingly weak, high chirping whistle.",adv:["Bald eagle nests are among the largest of any bird in North America. Pairs add material each year, and some nests grow to more than 8 feet across and weigh over a ton.", "The species declined sharply in the 20th century, largely because of the pesticide DDT, which thinned eggshells. After DDT was banned in 1972 and eagles were protected, populations rebounded, and the bald eagle was removed from the endangered species list in 2007.","Bald eagles often steal fish from ospreys and other birds, chasing them in flight until they drop their catch. They also scavenge on carcasses and gather in large numbers where fish are easy to find, such as below dams in winter.","In Wisconsin, eagles nest across the northern forests and along major rivers, and they are increasingly found in the southern part of the state. Each winter, communities along the Wisconsin and Mississippi rivers hold eagle-watching events where visitors can see dozens of birds at once."],song:[[2800, 3400, 0.08, 0.04], [2800, 3400, 0.08, 0.04], [2800, 3400, 0.08, 0.04], [2800, 3400, 0.08, 0.04], [3000, 2600, 0.18, 0]],wave:"sine"},
  redtail:{name:"Red-tailed Hawk",sci:"Buteo jamaicensis",tone:"#7a5236",accent:"#c7623a",shape:"raptor",range:"Year-round across most of the US and Mexico; northern birds migrate south in fall.",basic:"The red-tailed hawk is the most common hawk in North America, often seen perched on poles and trees along highways. It hunts rodents, rabbits, and snakes in open country, fields, and even cities.",id:"Look for a large, broad-winged hawk with a pale chest, a dark band across the belly, and a brick-red tail on adults. Its hoarse, screaming “kee-eeeee-arr” is the classic hawk cry often used in movies.",adv:["Red-tailed hawks often soar in wide circles on rising warm air, scanning the ground for prey, or hover briefly into the wind before dropping. Their eyesight is several times sharper than a person’s.", "Plumage varies widely, from very pale birds to nearly all-dark forms, which can make identification tricky. Pairs often stay together for years and may reuse and repair the same stick nest season after season.","Red-tailed hawks hunt mostly from a perch, watching patiently before swooping down on prey. They usually eat small mammals such as voles, mice, and rabbits, but also take birds, snakes, and large insects.","Their courtship flights include high soaring, steep dives, and sometimes the pair locking talons while spiraling toward the ground. Red-tailed hawks are common in nearly every open habitat, from farmland to city parks."],song:[[3000, 1800, 1.1, 0]],wave:"sawtooth"},
  greathorned:{name:"Great Horned Owl",sci:"Bubo virginianus",tone:"#7d6248",accent:"#e8c84a",shape:"owl",range:"Year-round throughout North America, from forests and deserts to city parks.",basic:"The great horned owl is a large, powerful owl found almost everywhere in North America. It hunts at night for mammals and birds, and is one of the earliest nesting birds in Wisconsin, often sitting on eggs in January or February.",id:"Look for a big, bulky owl with prominent feather tufts that look like ears, yellow eyes, a white throat patch, and finely barred brown-and-gray plumage. Its deep, soft hoots usually follow a rhythm like “hoo-h’HOO-hoo-hoo.”",adv:["Great horned owls have an extremely varied diet, taking prey as small as mice and as large as geese and herons. They are one of the few predators that regularly eat skunks, since their sense of smell is weak.", "Their soft, fringed feathers allow nearly silent flight, and their eyes are so large they cannot move in their sockets, so the owl turns its whole head instead. They do not build nests, instead using old hawk or crow nests, cavities, or ledges.","Great horned owls begin hooting and pairing up in early winter, and females often lay eggs while snow still covers the ground. The female incubates while the male hunts and brings food, and young owls leave the nest weeks before they can fly well.","Because they are so adaptable and powerful, great horned owls sometimes prey on other owls and hawks. Crows and other birds often mob them during the day, gathering in noisy groups to drive them away from their roosts."],song:[[330, 330, 0.22, 0.12], [360, 340, 0.35, 0.08], [330, 330, 0.2, 0.08], [320, 320, 0.3, 0]],wave:"sine"},
  kestrel:{name:"American Kestrel",sci:"Falco sparverius",tone:"#c0763f",accent:"#5a7ea8",shape:"raptor",range:"Breeds across most of North America; many northern birds migrate south for winter.",basic:"The American kestrel is North America’s smallest falcon, about the size of a mourning dove. It hunts insects, mice, and small birds in open fields, farmland, and roadsides.",id:"Look for a slim, colorful falcon with two vertical black stripes on its face. Males have blue-gray wings and a rusty back and tail; females are rusty with dark barring. Kestrels often perch on wires, bobbing their tails, or hover over fields.",adv:["Kestrels nest in cavities, including old woodpecker holes and nest boxes, so they depend on other species and on people for nest sites. Nest box programs along farm fields have helped local populations.", "Studies suggest kestrels can see ultraviolet light, which may help them spot the urine trails left by voles. Even so, the species has declined in many parts of North America in recent decades, and scientists are still studying why.","Kestrels often hunt from a perch on a wire or pole, dropping onto insects and mice in the grass below. In summer, grasshoppers and other large insects make up much of their diet.","Their wing feathers and tail show beautiful rusty, gray, and black patterns that help observers tell males from females even in flight. Kestrels may raise their young in nest boxes placed on poles or barns at the edge of open fields."],song:[[3600, 3200, 0.08, 0.03], [3600, 3200, 0.08, 0.03], [3600, 3200, 0.08, 0.03], [3600, 3200, 0.08, 0.03], [3600, 3200, 0.08, 0.03], [3600, 3200, 0.08, 0.03], [3600, 3200, 0.08, 0.03], [3600, 3200, 0.08, 0.03]],wave:"sawtooth"},
  osprey:{name:"Osprey",sci:"Pandion haliaetus",tone:"#4b3a2e",accent:"#f5f3ee",shape:"raptor",range:"Breeds across much of North America near water; winters in Central and South America.",basic:"The osprey is a large fish-eating hawk found near lakes, rivers, and coasts. It is one of the most widespread birds in the world, nesting on every continent except Antarctica.",id:"Look for a large raptor that is dark brown above and bright white below, with a white head and a dark stripe through the eye. In flight, its long wings bend at the wrist, forming a gentle “M” shape. Its call is a series of high, whistled chirps.",adv:["Ospreys dive feet-first into the water to catch fish, sometimes disappearing below the surface. Their reversible outer toe and spiny foot pads help them grip slippery prey, which they carry headfirst to reduce drag.", "Like bald eagles, ospreys declined because of DDT and recovered after it was banned. Today many nest on artificial platforms, utility poles, and towers, and these structures have helped them return to much of Wisconsin.","Ospreys return to the same nest year after year, adding sticks each season until some nests become enormous. Pairs usually stay together for many years and reunite at the nest each spring after migrating separately.","Young ospreys spend their first year or more on their wintering grounds in Central or South America before returning north to breed. Satellite tracking has shown that some ospreys fly thousands of miles each way during migration."],song:[[2600, 3000, 0.07, 0.05], [2600, 3000, 0.07, 0.05], [2600, 3000, 0.07, 0.05], [2600, 3000, 0.07, 0.05], [2600, 3000, 0.07, 0.05], [2600, 3000, 0.07, 0.05], [2600, 3000, 0.07, 0.05]],wave:"sine"},
  barredowl:{name:"Barred Owl",sci:"Strix varia",tone:"#8b7a68",accent:"#2a1f18",shape:"owl",range:"Year-round in the eastern US and southern Canada, and expanding through the Pacific Northwest.",basic:"The barred owl is a large, round-headed owl of mature forests, often near water. It hunts small mammals, frogs, crayfish, and birds, and is sometimes active and calling during the day.",id:"Look for a mottled gray-brown owl with no ear tufts, a pale face with concentric rings, dark brown eyes, horizontal bars across the chest, and vertical streaks on the belly. Its call sounds like “Who cooks for you? Who cooks for you-all?”",adv:["Barred owls nest in large tree cavities and old hawk nests, and pairs usually stay on the same territory for years. They are vocal birds, and mated pairs sometimes perform loud, cackling duets.", "In recent decades barred owls have spread westward into the Pacific Northwest, where they compete with the smaller, threatened spotted owl. In Wisconsin they are a common resident of river bottoms and older woodlands.","Barred owls are less wary than many owls, and they sometimes respond to imitations of their call by flying in to investigate. They are often heard on calm nights in late winter and early spring, when pairs call back and forth.","They hunt from perches, listening and watching for movement on the ground, and sometimes wade into shallow water to catch frogs and crayfish. Their dark eyes set them apart from most other North American owls, which usually have yellow eyes."],song:[[420, 420, 0.18, 0.06], [440, 440, 0.18, 0.06], [460, 420, 0.3, 0.25], [420, 420, 0.18, 0.06], [440, 440, 0.18, 0.06], [480, 360, 0.55, 0]],wave:"sine"}
};
const FACT_LABELS = ['Length','Wingspan','Weight','Eggs','Nest','In Wisconsin'];
const EXTRA_LABELS = ['Diet','Habitat','Voice','At feeders','Look for'];
const EXTRA_FACTS = {"robin": ["Earthworms, insects, berries, and fruit", "Lawns, parks, woodlands, and farmland", "Rich caroling “cheerily, cheer-up”", "Rarely; may take fruit or mealworms", "Hopping on lawns, then pausing with head cocked"], "dove": ["Seeds and grain", "Open country, farms, and suburbs", "Soft, mournful “coo-OO-oo, oo, oo”", "Millet, cracked corn, and sunflower on the ground", "Whistling wings on takeoff and a long pointed tail"], "jay": ["Acorns, nuts, seeds, and insects", "Oak woodlands, parks, and suburbs", "Loud “jeer” and a squeaky “toolool”", "Peanuts, sunflower seeds, and suet", "Blue crest and a black “necklace”"], "oriole": ["Insects, fruit, and nectar", "Open woods, riversides, and shade trees", "Rich, flute-like whistles", "Orange halves, grape jelly, and nectar", "A flash of orange high in the treetops"], "goldfinch": ["Seeds of thistle, sunflower, and aster", "Weedy fields, gardens, and roadsides", "“Po-ta-to-chip” given in flight", "Nyjer and sunflower hearts", "A bouncy, roller-coaster flight"], "cardinal": ["Seeds, fruit, and insects", "Thickets, gardens, and forest edges", "Loud “cheer-cheer-cheer” and “birdy-birdy”", "Sunflower and safflower seeds", "Pointed crest and black face mask"], "downy": ["Insect larvae, seeds, and berries", "Woodlands, parks, and backyards", "Soft “pik” and a descending whinny", "Suet, peanuts, and sunflower seeds", "A tiny bill on a small black-and-white bird"], "hairy": ["Wood-boring insects, ants, and seeds", "Mature forests and large woodlots", "Sharp “peek!” and a level rattle", "Suet and peanuts", "A long bill about as long as its head"], "redbellied": ["Insects, nuts, seeds, and fruit", "Deciduous woods, parks, and suburbs", "Rolling “kwirr”", "Suet, peanuts, and sunflower seeds", "Zebra-barred back and red cap"], "redheaded": ["Insects, nuts, seeds, and berries", "Open woods, savannas, and river bottoms", "Harsh “tchur”", "Occasionally suet or corn", "All-red head and large white wing patches"], "pileated": ["Carpenter ants, beetle larvae, and fruit", "Mature forests with large dead trees", "Loud, wild “kuk-kuk-kuk”", "Occasionally suet", "Large rectangular holes in dead trees"], "flicker": ["Ants, beetles, fruit, and seeds", "Open woods, parks, and yards", "Loud “wick-wick-wick” and “kleer”", "Suet now and then", "White rump patch in flight"], "chickadee": ["Insects, seeds, and berries", "Woods, parks, and backyards", "“Chick-a-dee-dee-dee” and “fee-bee”", "Sunflower seeds, suet, and peanuts", "Black cap and bib with white cheeks"], "nuthatch": ["Insects, acorns, and seeds", "Mature deciduous woods and yards", "Nasal “yank-yank”", "Sunflower seeds, suet, and peanuts", "Climbing headfirst down tree trunks"], "junco": ["Seeds; insects in summer", "Forest edges, fields, and yards", "Musical trill and sharp “tick” calls", "Millet and cracked corn on the ground", "White outer tail feathers in flight"], "housefinch": ["Seeds, buds, and fruit", "Towns, suburbs, and farms", "Long, cheerful warble", "Sunflower and nyjer seed", "Rosy red head and breast on males"], "titmouse": ["Insects, seeds, and nuts", "Deciduous woods, parks, and yards", "Whistled “peter-peter-peter”", "Sunflower seeds, suet, and peanuts", "Gray crest and black forehead"], "loon": ["Fish, crayfish, and frogs", "Clear, quiet northern lakes", "Wails, tremolos, and yodels", "Never visits feeders", "Checkered back and red eye"], "mallard": ["Aquatic plants, seeds, and insects", "Ponds, lakes, marshes, and parks", "Loud quack from females", "Cracked corn on the ground, not bread", "Blue wing patch edged in white"], "heron": ["Fish, frogs, and small animals", "Marshes, shorelines, and rivers", "Deep, hoarse croak", "Never visits feeders", "Standing motionless in shallow water"], "crane": ["Grain, seeds, insects, and small animals", "Wetlands and farm fields", "Loud, rolling bugle", "Never visits feeders", "Red crown on a tall gray bird"], "goose": ["Grasses, grains, and water plants", "Lakes, parks, and fields", "Loud honking “ah-honk”", "Never visits feeders", "Black neck with a white chinstrap"], "woodduck": ["Seeds, acorns, and insects", "Wooded swamps and beaver ponds", "Squealing “oo-eek” from females", "Never visits feeders", "Crested, multicolored head on males"], "eagle": ["Fish, waterfowl, and carrion", "Large lakes and rivers", "High, chirping whistles", "Never visits feeders", "White head and tail on adults"], "redtail": ["Rodents, rabbits, and snakes", "Open country and roadsides", "Hoarse “kee-eeeee-arr” scream", "Never visits feeders", "Brick-red tail and dark belly band"], "greathorned": ["Mammals and birds, even skunks", "Woods, fields, and city parks", "Deep “hoo-h’HOO-hoo-hoo”", "Never visits feeders", "Feather “ear” tufts and yellow eyes"], "kestrel": ["Insects, mice, and small birds", "Open fields and farmland", "Shrill “klee-klee-klee”", "Never visits feeders", "Hovering over fields; perching on wires"], "osprey": ["Almost entirely fish", "Lakes, rivers, and reservoirs", "High, whistled chirps", "Never visits feeders", "Feet-first dives into water"], "barredowl": ["Small mammals, frogs, and crayfish", "Mature forests near water", "“Who cooks for you?”", "Never visits feeders", "Dark eyes and a barred chest"]};
const FACTS = {"robin": ["7.9–11 in", "12.2–15.8 in", "2.7–3.0 oz", "3–5, sky blue", "Mud-lined cup of grass in trees, shrubs, or on ledges", "Mostly spring to fall; some stay all winter"], "dove": ["9.1–13.4 in", "17.7 in", "3.0–6.0 oz", "2, white", "Flimsy twig platform in trees or on ledges", "Year-round"], "jay": ["9.8–11.8 in", "13.4–16.9 in", "2.5–3.5 oz", "2–7, greenish or buff with spots", "Twig cup in the crotch of a tree", "Year-round"], "oriole": ["6.7–7.5 in", "9.1–11.8 in", "1.1–1.4 oz", "3–7, pale gray or bluish with streaks", "Hanging woven pouch near branch tips", "May to September"], "goldfinch": ["4.3–5.1 in", "7.5–8.7 in", "0.4–0.7 oz", "2–7, pale blue", "Tightly woven cup in a shrub or sapling", "Year-round"], "cardinal": ["8.3–9.1 in", "9.8–12.2 in", "1.5–1.7 oz", "2–5, grayish or greenish with speckles", "Cup of twigs and leaves in dense shrubs", "Year-round"], "downy": ["5.5–6.7 in", "9.8–11.8 in", "0.7–1.0 oz", "3–8, white", "Cavity excavated in dead wood", "Year-round"], "hairy": ["7.1–10.2 in", "13.0–16.1 in", "1.4–3.4 oz", "3–6, white", "Cavity excavated in a dead or living tree", "Year-round"], "redbellied": ["9.4 in", "13.0–16.5 in", "2.0–3.2 oz", "2–6, white", "Cavity excavated in a dead tree or limb", "Year-round"], "redheaded": ["7.5–9.1 in", "16.5 in", "2.0–3.2 oz", "3–10, white", "Cavity in a dead tree, often without bark", "Mostly spring to fall"], "pileated": ["15.8–19.3 in", "26.0–29.5 in", "8.8–12.3 oz", "1–6, white", "Large cavity excavated in a dead tree", "Year-round"], "flicker": ["11.0–12.2 in", "16.5–20.1 in", "3.9–5.6 oz", "5–8, white", "Cavity in a dead tree, post, or pole", "Mostly spring to fall; some stay all winter"], "chickadee": ["4.7–5.9 in", "6.3–8.3 in", "0.3–0.5 oz", "1–13, white with reddish spots", "Cavity in rotting wood, lined with moss and fur", "Year-round"], "nuthatch": ["5.1–5.5 in", "7.9–10.6 in", "0.6–1.1 oz", "5–9, white with reddish speckles", "Natural tree cavity or old woodpecker hole", "Year-round"], "junco": ["5.5–6.3 in", "7.1–9.8 in", "0.6–1.1 oz", "3–6, pale gray or bluish with spots", "Cup on or near the ground", "Mostly October to April"], "housefinch": ["5.1–5.5 in", "7.9–9.8 in", "0.6–0.9 oz", "2–6, pale bluish with fine speckles", "Cup in trees, on ledges, or in hanging planters", "Year-round"], "titmouse": ["5.5–6.3 in", "7.9–10.2 in", "0.6–0.9 oz", "3–9, white with brown speckles", "Tree cavity or nest box", "Year-round in the south"], "loon": ["26–36 in", "41–52 in", "5.5–13.4 lb", "1–3, olive-brown with dark spots", "Mound of plants at the water’s edge", "Spring to fall on northern lakes"], "mallard": ["19.7–25.6 in", "32.3–37.4 in", "2.2–2.9 lb", "1–13, creamy to greenish-buff", "Ground hollow lined with down", "Year-round where water stays open"], "heron": ["38–54 in", "67–79 in", "4.6–5.5 lb", "2–6, pale blue", "Large stick platform in a colony", "Spring to fall; a few stay in winter"], "crane": ["31.5–47.2 in", "About 6.5 ft", "6.6–11 lb", "1–3, olive with brown spots", "Mound of plants in a marsh", "March to November"], "goose": ["30–43 in", "50–67 in", "6.6–19.8 lb", "2–8, white", "Ground nest near water", "Year-round"], "woodduck": ["18.5–21.3 in", "26.0–28.7 in", "1.0–1.9 lb", "6–16, creamy to tan", "Tree cavity or nest box near water", "Spring to fall"], "eagle": ["28–38 in", "About 6.7 ft", "6.6–13.9 lb", "1–3, white", "Huge stick nest in a tall tree", "Year-round; more in winter"], "redtail": ["17.7–25.6 in", "44.9–52.4 in", "1.5–3.2 lb", "1–5, white with brown blotches", "Stick nest high in a tree or on a ledge", "Year-round"], "greathorned": ["18.1–24.8 in", "39.8–57.1 in", "2.0–5.5 lb", "1–4, white", "Old hawk or crow nest, cavity, or ledge", "Year-round"], "kestrel": ["8.7–12.2 in", "20.1–24.0 in", "2.8–5.8 oz", "4–6, white to pinkish with spots", "Tree cavity or nest box", "Mostly spring to fall"], "osprey": ["21.3–22.8 in", "59–71 in", "3.1–4.4 lb", "1–4, cream to cinnamon with blotches", "Big stick nest on a platform, pole, or tree", "April to September"], "barredowl": ["16.9–19.7 in", "39.0–43.3 in", "1.0–2.3 lb", "1–5, white", "Large tree cavity or old hawk nest", "Year-round"]};
const COLLECTIONS = {
  wisconsin:{name:'Common Wisconsin Birds',hero:A+'hero-grosbeak.jpg',side:A+'nuthatch.jpg',sideAlt:'White-breasted nuthatch on a seed-covered stump',
    birds:['robin','dove','jay','oriole','goldfinch','cardinal'],
    text:['Wisconsin’s diverse landscapes—from dense northern forests and sprawling wetlands to suburban backyards along the Great Lakes—make it a prime destination for birdwatching year-round. Whether you are tracking spring migrations along the Mississippi Flyway or spotting hardy winter residents at your backyard feeder, the Badger State hosts hundreds of distinct species. Logging your sightings helps map local population trends while connecting you to the natural rhythms of the region.',
      'Among the most recognizable year-round and seasonal regulars are the American robin (Wisconsin’s state bird), the vibrant northern cardinal, and the energetic black-capped chickadee. In the warmer months, bright American goldfinches and Baltimore orioles bring splashes of yellow and orange to parks and gardens, while blue jays and downy woodpeckers provide constant activity in wooded neighborhoods throughout every season.',
      'Beyond residential feeders, Wisconsin’s state parks, marshlands, and shoreline trails offer exceptional habitats for observing waterfowl, raptors, and migratory songbirds. Paying attention to subtle clues—like plumage colors, bill shapes, and distinct songs—makes it easy to tell these local favorites apart as seasons shift and new visitors pass through the area.']},
  woodpeckers:{name:'Woodpeckers',hero:A+'nuthatch.jpg',heroBird:'flicker',heroPos:'center 45%',
    birds:['downy','hairy','redbellied','redheaded','pileated','flicker'],
    text:['Woodpeckers are the carpenters of the forest. With chisel-like bills, shock-absorbing skulls, and stiff tail feathers that brace them against tree trunks, they drill for insects, excavate nest cavities, and drum on resonant wood to claim territory and attract mates.',
      'Six species are widespread across the Upper Midwest, from the sparrow-sized downy woodpecker at suet feeders to the crow-sized pileated woodpecker of mature forests. Look for flashes of red on the head, the pattern of black and white on the back and wings, and bill length relative to head size to tell them apart.',
      'Listen as well as look: each species has a recognizable call and drumming rhythm. Old cavities they leave behind become homes for owls, chickadees, bluebirds, and flying squirrels, so a healthy woodpecker population supports the whole woodland community.']},
  feeder:{name:"Backyard Feeder Birds",hero:A+"cardinal.jpg",heroBird:"housefinch",heroPos:"center 30%",side:A+"nuthatch.jpg",sideAlt:"White-breasted nuthatch at a backyard feeding spot",birds:["chickadee", "nuthatch", "junco", "housefinch", "titmouse", "cardinal", "downy", "goldfinch"],text:["A well-stocked feeder is one of the easiest ways to start birdwatching. In Wisconsin, backyard feeders draw a steady parade of visitors through every season, from hardy winter residents to colorful summer arrivals. Many of these birds become familiar individuals, returning day after day and year after year.", "Black-capped chickadees, white-breasted nuthatches, and tufted titmice often travel together in mixed winter flocks, taking turns at the feeder and calling to warn each other of hawks. Dark-eyed juncos arrive in fall and hop across the ground beneath feeders, while house finches and American goldfinches crowd onto tube feeders for sunflower and nyjer seed.", "Offering a mix of foods, such as black-oil sunflower seed, suet, peanuts, and millet, attracts the widest variety of species. Keep feeders clean, provide fresh water, and place feeders either very close to windows or more than 30 feet away to reduce collisions."]},
  water:{name:"Waterbirds",svg:"water",heroBird:"crane",heroPos:"center 42%",birds:["loon", "mallard", "heron", "crane", "goose", "woodduck"],text:["With more than 15,000 lakes, thousands of miles of rivers, and the shorelines of Lake Michigan and Lake Superior, Wisconsin is a paradise for waterbirds. Marshes, beaver ponds, and flooded fields provide places to feed, rest, and raise young.", "Some of these birds are icons of the state, such as the common loon calling across a northern lake at dusk and the sandhill crane bugling over a marsh. Others, like the mallard and Canada goose, are everyday neighbors in city parks, while the wood duck hides in wooded swamps and the great blue heron stands patiently along the shore.", "Spring and fall migrations bring huge numbers of waterfowl through the state. Bring binoculars, approach slowly, and keep your distance from nests and young birds, which are easily disturbed."]},
  raptors:{name:"Birds of Prey",svg:"raptors",heroBird:"osprey",heroPos:"center 25%",birds:["eagle", "redtail", "greathorned", "kestrel", "osprey", "barredowl"],text:["Birds of prey, also called raptors, are hunters with hooked bills, powerful feet, and sharp talons. They include hawks, eagles, falcons, ospreys, and owls, and they play an important role in keeping populations of rodents and other animals in balance.", "In Wisconsin, red-tailed hawks are a common sight perched along highways, while bald eagles gather in winter along open stretches of the Wisconsin and Mississippi rivers. At night, great horned owls and barred owls call from woodlands, and in summer ospreys dive for fish in lakes across the state.", "Many raptors declined sharply in the 20th century because of pesticides and persecution. Protection and the ban on DDT helped species like the bald eagle and osprey make remarkable comebacks, making today a great time to watch them."]}
};
const THEMES = {
  default:{name:'Default',dark:'#3F0A27',light:'#ECECF9',main:'#D1BBDD',highlight:'#C28CBF',accent:'#EBC7E8'},
  light:{name:'Light',dark:'#2E2440',light:'#FFFFFF',main:'#ECE8F3',highlight:'#B9A3D6',accent:'#F5F0FA'},
  dark:{name:'Dark',dark:'#F4E6F0',light:'#2C2030',main:'#1D1421',highlight:'#8E5F93',accent:'#3B2A40',ui:'dark'}
};
const LANG_NATIVE = {"Afrikaans": ["Afrikaans", "af"], "Albanian": ["Shqip", "sq"], "Amharic": ["አማርኛ", "am"], "Arabic": ["العربية", "ar"], "Armenian (Eastern)": ["Հայերեն (արևելահայերեն)", "hy"], "Armenian (Western)": ["Հայերէն (արեւմտահայերէն)", "hyw"], "Azerbaijani (Azeri)": ["Azərbaycanca", "az"], "Basque": ["Euskara", "eu"], "Belarusian": ["Беларуская", "be"], "Bengali": ["বাংলা", "bn"], "Bosnian": ["Bosanski", "bs"], "Bulgarian": ["Български", "bg"], "Burmese": ["မြန်မာ", "my"], "Catalan": ["Català", "ca"], "Cebuano": ["Cebuano", "ceb"], "Chinese (Simplified)": ["简体中文", "zh-Hans"], "Chinese (Traditional)": ["繁體中文", "zh-Hant"], "Croatian": ["Hrvatski", "hr"], "Czech": ["Čeština", "cs"], "Danish": ["Dansk", "da"], "Dutch": ["Nederlands", "nl"], "English": ["English", "en"], "Estonian": ["Eesti", "et"], "Filipino (Tagalog)": ["Filipino", "fil"], "Finnish": ["Suomi", "fi"], "French": ["Français", "fr"], "Galician": ["Galego", "gl"], "Georgian": ["ქართული", "ka"], "German": ["Deutsch", "de"], "Greek": ["Ελληνικά", "el"], "Gujarati": ["ગુજરાતી", "gu"], "Haitian Creole": ["Kreyòl ayisyen", "ht"], "Hausa": ["Hausa", "ha"], "Hawaiian": ["ʻŌlelo Hawaiʻi", "haw"], "Hebrew": ["עברית", "he"], "Hindi": ["हिन्दी", "hi"], "Hmong": ["Hmoob", "hmn"], "Hungarian": ["Magyar", "hu"], "Icelandic": ["Íslenska", "is"], "Igbo": ["Igbo", "ig"], "Indonesian": ["Bahasa Indonesia", "id"], "Irish": ["Gaeilge", "ga"], "Italian": ["Italiano", "it"], "Japanese": ["日本語", "ja"], "Javanese": ["Basa Jawa", "jv"], "Kannada": ["ಕನ್ನಡ", "kn"], "Kazakh": ["Қазақ тілі", "kk"], "Khmer": ["ភាសាខ្មែរ", "km"], "Korean": ["한국어", "ko"], "Kurdish": ["Kurdî", "ku"], "Kyrgyz": ["Кыргызча", "ky"], "Lao": ["ພາສາລາວ", "lo"], "Latvian": ["Latviešu", "lv"], "Lithuanian": ["Lietuvių", "lt"], "Luxembourgish": ["Lëtzebuergesch", "lb"], "Macedonian": ["Македонски", "mk"], "Malagasy": ["Malagasy", "mg"], "Malay": ["Bahasa Melayu", "ms"], "Malayalam": ["മലയാളം", "ml"], "Maltese": ["Malti", "mt"], "Maori": ["Te Reo Māori", "mi"], "Marathi": ["मराठी", "mr"], "Mongolian": ["Монгол", "mn"], "Nepali": ["नेपाली", "ne"], "Norwegian": ["Norsk", "no"], "Ojibwe": ["Anishinaabemowin", "oj"], "Oromo": ["Afaan Oromoo", "om"], "Pashto": ["پښتو", "ps"], "Persian (Farsi)": ["فارسی", "fa"], "Polish": ["Polski", "pl"], "Portuguese (Brazil)": ["Português (Brasil)", "pt-BR"], "Portuguese (Portugal)": ["Português (Portugal)", "pt-PT"], "Punjabi": ["ਪੰਜਾਬੀ", "pa"], "Romanian": ["Română", "ro"], "Russian": ["Русский", "ru"], "Samoan": ["Gagana Samoa", "sm"], "Serbian": ["Српски", "sr"], "Sinhala": ["සිංහල", "si"], "Slovak": ["Slovenčina", "sk"], "Slovenian": ["Slovenščina", "sl"], "Somali": ["Soomaali", "so"], "Spanish": ["Español", "es"], "Swahili": ["Kiswahili", "sw"], "Swedish": ["Svenska", "sv"], "Tajik": ["Тоҷикӣ", "tg"], "Tamil": ["தமிழ்", "ta"], "Telugu": ["తెలుగు", "te"], "Thai": ["ไทย", "th"], "Tigrinya": ["ትግርኛ", "ti"], "Turkish": ["Türkçe", "tr"], "Turkmen": ["Türkmençe", "tk"], "Ukrainian": ["Українська", "uk"], "Urdu": ["اردو", "ur"], "Uzbek": ["Oʻzbekcha", "uz"], "Vietnamese": ["Tiếng Việt", "vi"], "Welsh": ["Cymraeg", "cy"], "Xhosa": ["isiXhosa", "xh"], "Yiddish": ["ייִדיש", "yi"], "Yoruba": ["Yorùbá", "yo"], "Zulu": ["isiZulu", "zu"]};
const langName = l => (LANG_NATIVE[l]||[l])[0];
const langCode = l => (LANG_NATIVE[l]||[l,''])[1];
const LANGS = Object.keys(LANG_NATIVE).sort((a,b)=>new Intl.Collator('und').compare(langName(a),langName(b)));

/* ---------------- State ---------------- */
const KEY='birdbacker-proto-v1';
const fresh = () => ({
  loggedIn:true,
  account:{display:'Molly',user:'mollyklein1',email:'mollyklein1@gmail.com'},
  theme:'default',customThemes:[],fontSize:16,dys:false,a11y:{},lang:'English',goal:10,
  photos:{},
  active:'d1',
  data:[
    {id:'d1',name:'mydata1.json',saved:['wisconsin','woodpeckers'],found:['robin','dove','jay','oriole','goldfinch','cardinal','downy']},
    {id:'d2',name:'mydata2.json',saved:['wisconsin'],found:['robin','cardinal','jay']},
    {id:'d3',name:'mydata3.json',saved:['woodpeckers'],found:['downy','pileated']}
  ]
});
let S;
try{ S = JSON.parse(localStorage.getItem(KEY)) || fresh(); }catch(e){ S = fresh(); }
/* Known accounts on this device, by username, so signing in again keeps the display name that account set */
const acctKey = u => String(u||'').trim().toLowerCase();
function rememberAccount(oldUser){
  S.accounts = S.accounts || {};
  if (oldUser && acctKey(oldUser)!==acctKey(S.account.user)) delete S.accounts[acctKey(oldUser)];
  if (S.account && S.account.user) S.accounts[acctKey(S.account.user)] = {...S.account};
}
if (!S.accounts) rememberAccount();
(S.data||[]).forEach(d=>{ if(/\.format$/i.test(d.name)) d.name=d.name.replace(/\.format$/i,'.json'); });
const save = () => { try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){ /* storage full or blocked: keep in memory */ } };
const ds = () => S.data.find(d=>d.id===S.active && !d.deleted) || S.data.find(d=>!d.deleted) || null;
const isFound = id => !!ds() && ds().found.includes(id);
const isSaved = c => !!ds() && ds().saved.includes(c);

/* ---------------- Helpers ---------------- */
const $ = s => document.querySelector(s);
const main = $('#main');
const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtDate = t => new Date(t).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
let toastT;
const toast = (m, action) => {
  const t=$('#toast'); t.textContent='';
  const s=document.createElement('span'); s.textContent=m; t.appendChild(s);
  t.classList.toggle('has-action', !!action);
  if (action) { const b=document.createElement('button'); b.type='button'; b.className='toast-btn'; b.textContent=action.label;
    b.onclick=()=>{ clearTimeout(toastT); t.classList.remove('show'); action.run(); }; t.appendChild(b); }
  const stay = S.a11y && S.a11y.toast;
  if (stay) { const x=document.createElement('button'); x.type='button'; x.className='toast-x'; x.setAttribute('aria-label','Close message'); x.textContent='×';
    x.onclick=()=>t.classList.remove('show'); t.appendChild(x); t.classList.add('has-action'); }
  t.classList.add('show'); clearTimeout(toastT);
  if (stay) { t.onmouseenter=t.onmouseleave=t.onfocusin=t.onfocusout=null; return; }
  const hide=()=>{ toastT=setTimeout(()=>t.classList.remove('show'), action?7000:2600); };
  t.onmouseenter=()=>clearTimeout(toastT); t.onmouseleave=hide; t.onfocusin=()=>clearTimeout(toastT); t.onfocusout=hide;
  hide();
};
const birdImg = id => S.photos[id] || BIRDS[id].img;
const WOOD_SVG = c => `<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="78" y="0" width="22" height="120" rx="4" fill="#8b6b4a"/><path d="M78 30c-10 2-22 10-28 22-4 8-4 20 2 30l-8 26 12-20c8 4 16 2 22-2z" fill="${c}"/><path d="M58 40c-6-6-6-14 2-18 6-3 14 0 18 8z" fill="${c==='#1b1b1b'||c==='#2b2b2b'?'#d0262f':c}"/><path d="M60 32 38 30l22 6z" fill="#3a3a3a"/><circle cx="66" cy="31" r="2.4" fill="#fff"/><path d="M60 52c4 10 4 22 0 32" stroke="#fff" stroke-width="4" fill="none" opacity=".75"/></svg>`;

const BIRD_ART = {
  songbird:(c,a)=>`<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M8 92 Q60 80 112 88" stroke="#8b6b4a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M30 70 L8 84 L18 62z" fill="${c}"/><ellipse cx="54" cy="64" rx="28" ry="20" fill="${c}"/><ellipse cx="58" cy="72" rx="18" ry="11" fill="${a}"/><circle cx="78" cy="46" r="15" fill="${c}"/><path d="M92 44 l12 4 -12 4z" fill="#3a2a1a"/><circle cx="83" cy="43" r="2.6" fill="#fff"/><circle cx="83.6" cy="43" r="1.4" fill="#111"/><path d="M56 82 v8 M66 82 v8" stroke="#3a2a1a" stroke-width="2.5"/></svg>`,
  duck:(c,a)=>`<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M0 86 Q30 80 60 86 T120 86 V120 H0z" fill="#8fb4cc"/><path d="M14 78 Q20 56 54 58 Q84 60 96 74 Q80 90 40 90 Q20 90 14 78z" fill="${c}"/><path d="M46 66 Q66 62 80 72" stroke="${a}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M80 62 Q78 40 88 34 Q100 28 104 40 Q106 52 94 60z" fill="${c}"/><path d="M103 40 l12 4 -12 3z" fill="#e0a43a"/><circle cx="96" cy="39" r="2.4" fill="#fff"/><circle cx="96.5" cy="39" r="1.3" fill="#111"/><path d="M8 96 Q30 92 52 96 M66 100 Q88 96 110 100" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/></svg>`,
  heron:(c,a)=>`<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M0 104 Q30 98 60 104 T120 104 V120 H0z" fill="#8fb4cc"/><path d="M58 80 v28 M66 80 v28" stroke="#5a5048" stroke-width="3"/><path d="M38 60 Q44 44 64 46 Q80 48 80 62 Q78 80 58 82 Q42 82 38 70z" fill="${c}"/><path d="M38 66 L22 78 L34 62z" fill="${c}"/><path d="M72 50 Q66 34 74 22 Q80 14 86 16" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="87" cy="16" r="7" fill="${c}"/><path d="M92 14 l22 3 -22 3z" fill="#d9b23f"/><circle cx="88" cy="14" r="2.4" fill="${a}"/><circle cx="88.5" cy="14" r="1.2" fill="#111"/></svg>`,
  raptor:(c,a)=>`<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M6 96 Q60 86 114 94" stroke="#8b6b4a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M44 86 L36 112 L56 112 L58 88z" fill="${c}"/><path d="M40 52 Q38 30 58 26 Q78 24 80 46 Q82 74 64 90 Q46 92 42 74z" fill="${c}"/><path d="M56 50 Q66 46 72 54 Q74 72 62 84 Q54 80 54 66z" fill="${a}"/><circle cx="66" cy="30" r="15" fill="${a}"/><path d="M78 26 Q90 28 86 40 L80 36z" fill="#e2b13c"/><circle cx="70" cy="26" r="2.6" fill="#f2c94c"/><circle cx="70.4" cy="26" r="1.3" fill="#111"/><path d="M58 90 l-2 6 M66 90 l2 6" stroke="#e2b13c" stroke-width="3"/></svg>`,
  owl:(c,a)=>`<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M6 100 Q60 92 114 98" stroke="#8b6b4a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M32 44 Q30 18 44 14 L50 30 Q60 26 70 30 L76 14 Q90 18 88 44 Q92 80 60 96 Q28 80 32 44z" fill="${c}"/><circle cx="48" cy="46" r="11" fill="#efe6d6"/><circle cx="72" cy="46" r="11" fill="#efe6d6"/><circle cx="48" cy="46" r="5" fill="${a}"/><circle cx="72" cy="46" r="5" fill="${a}"/><circle cx="48" cy="46" r="2.2" fill="#111"/><circle cx="72" cy="46" r="2.2" fill="#111"/><path d="M57 54 l3 7 3-7z" fill="#d9a63a"/><path d="M44 68 h32 M42 76 h36 M46 84 h28" stroke="#efe6d6" stroke-width="2.5" opacity=".7"/></svg>`
};
const birdArt = b => b.shape && BIRD_ART[b.shape] ? BIRD_ART[b.shape](b.tone||'#555', b.accent||'#eee') : WOOD_SVG(b.tone||'#333');
const HERO_ART = {
  water:`<svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="hs1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c7e6"/><stop offset="1" stop-color="#f4e3ef"/></linearGradient><linearGradient id="hw1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9db7cf"/><stop offset="1" stop-color="#6e8fae"/></linearGradient></defs><rect width="1200" height="300" fill="url(#hs1)"/><circle cx="930" cy="120" r="46" fill="#fbe9d0" opacity=".9"/><path d="M0 170 Q40 150 70 168 Q110 140 150 166 Q200 136 240 164 Q290 144 330 166 Q380 140 430 168 Q480 150 520 168 Q570 138 620 166 Q680 146 720 168 Q780 140 830 166 Q880 148 930 168 Q990 140 1040 166 Q1100 150 1140 168 L1200 160 V190 H0z" fill="#4f5d4a"/><rect y="186" width="1200" height="114" fill="url(#hw1)"/><path d="M80 220 h160 M320 250 h220 M640 230 h180 M900 262 h200 M150 280 h140" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/><g fill="#1f2328"><path d="M520 236 Q540 222 580 226 Q610 228 620 240 Q590 250 548 248 Q526 246 520 236z"/><path d="M600 228 Q598 210 608 206 Q620 204 622 214 L636 216 L622 220 Q620 228 612 232z"/></g><path d="M560 232 h40" stroke="#fff" stroke-width="2" stroke-dasharray="3 4" opacity=".8"/><g fill="none" stroke="#3f0a27" stroke-width="3" stroke-linecap="round" opacity=".75"><path d="M300 80 l10 6 10-6"/><path d="M330 96 l10 6 10-6"/><path d="M360 112 l10 6 10-6"/><path d="M270 96 l10 6 10-6"/><path d="M240 112 l10 6 10-6"/></g></svg>`,
  raptors:`<svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="hs2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9b2dc"/><stop offset="1" stop-color="#f3dcea"/></linearGradient></defs><rect width="1200" height="300" fill="url(#hs2)"/><path d="M0 220 Q150 170 300 205 Q450 160 620 200 Q800 150 980 196 Q1100 170 1200 190 V300 H0z" fill="#8a7a96" opacity=".55"/><path d="M0 250 Q200 215 400 245 Q600 210 800 242 Q1000 212 1200 236 V300 H0z" fill="#5e5068"/><path d="M930 300 V170 M930 210 L890 180 M930 196 L972 168 M930 236 L966 222" stroke="#3a2d33" stroke-width="10" stroke-linecap="round"/><g fill="#3a2d33"><path d="M952 150 Q948 130 962 126 Q976 124 978 140 Q980 160 966 172 Q954 170 952 160z"/><circle cx="968" cy="126" r="9" fill="#f6f4ef"/><path d="M975 124 l8 3 -6 4z" fill="#e2b13c"/></g><g fill="#3f0a27" opacity=".85"><path d="M420 96 Q470 70 520 86 Q540 74 560 86 Q610 70 660 96 Q610 92 560 100 Q540 110 520 100 Q470 92 420 96z"/></g><g fill="#3f0a27" opacity=".5"><path d="M220 140 Q245 126 270 134 Q280 128 290 134 Q315 126 340 140 Q315 138 290 142 Q280 148 270 142 Q245 138 220 140z"/></g></svg>`
};
/* Creative Commons photos from Wikimedia Commons, linked directly (credits on the About page) */
const COMMONS = {"chickadee": {"file": "Black-capped chickadee (33729).jpg", "by": "Rhododendrites", "lic": "CC BY-SA"}, "junco": {"file": "Dark-eyed Junco-27527-3.jpg", "by": "Ken Thomas", "lic": "Public domain"}, "housefinch": {"file": "House finch (33687)2.jpg", "by": "Rhododendrites", "lic": "CC BY-SA"}, "titmouse": {"file": "Tufted titmouse perching 2006-11-23.jpg", "by": "Charro Badger", "lic": "CC BY 2.0"}, "loon": {"file": "Gavia immer 251264204.jpg", "by": "Claude Lyneis", "lic": "CC0"}, "mallard": {"file": "Anas platyrhynchos male female.jpg", "by": "Richard Bartz", "lic": "CC BY-SA 2.5"}, "heron": {"file": "Ardea herodias 00745t.jpg", "by": "Walter Siegmund", "lic": "CC BY-SA 3.0"}, "crane": {"file": "Sandhill crane in flight over Llano Seco.jpg", "by": "Frank Schulenburg", "lic": "CC BY-SA"}, "goose": {"file": "Branta canadensis 37zz.jpg", "by": "David J. Stang", "lic": "CC BY-SA"}, "woodduck": {"file": "Wood Duck (Aix sponsa), Parc du Rouge-Cloître, Brussels.jpg", "by": "Frank Vassen", "lic": "CC BY 2.0"}, "eagle": {"file": "Haliaeetus leucocephalus-tree-USFWS.jpg", "by": "Steve Hillebrand / USFWS", "lic": "Public domain", "pos": "center 22%"}, "redtail": {"file": "Red-tailed hawk on power pole-2033.jpg", "by": "Frank Schulenburg", "lic": "CC BY-SA 4.0"}, "greathorned": {"file": "Great Horned Owl on Seedskadee National Wildlife Refuge (22312850906).jpg", "by": "Tom Koerner / USFWS", "lic": "Public domain"}, "kestrel": {"file": "AmericanKestrel02.jpg", "by": "Greg Hume", "lic": "CC BY-SA 3.0", "pos": "center top"}, "osprey": {"file": "Pandion haliaetus, Vancouver area.jpg", "by": "nigel", "lic": "CC BY 2.0"}, "barredowl": {"file": "Strix-varia-005.jpg", "by": "Mdf", "lic": "CC BY-SA 3.0"}, "downy": {"file": "Downy Woodpecker01.jpg", "by": "Wwcsig", "lic": "CC BY-SA 3.0", "pos": "center top"}, "hairy": {"file": "Picoides-villosus-001.jpg", "by": "Mdf", "lic": "CC BY-SA 3.0", "pos": "center top"}, "redbellied": {"file": "Red-bellied Woodpecker-27527.jpg", "by": "Ken Thomas", "lic": "Public domain", "pos": "center top"}, "redheaded": {"file": "Melanerpes erythrocephalus -tree trunk-USA.jpg", "by": "colleen", "lic": "CC BY-SA 2.0"}, "pileated": {"file": "Dryocopus pileatus male 02.jpg", "by": "Tattooeddreamer", "lic": "CC BY-SA 3.0"}, "flicker": {"file": "Colaptes auratus MP2 NR.jpg", "by": "Cephas", "lic": "CC BY-SA"}};
const commonsSrc = f => 'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(f.replace(/ /g,'_'))+'?width=900';
const commonsPage = f => 'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(f.replace(/ /g,'_'));
const remote = id => COMMONS[id] && !BIRDS[id].img ? COMMONS[id] : null;
const creditHTML = id => { const c=remote(id); return c ? `Photo: <a href="${commonsPage(c.file)}" target="_blank" rel="noopener">${esc(c.by)}</a> · ${esc(c.lic)}` : ''; };
// If an outside photo can't load (offline, or blocked in a preview), show the drawing instead
document.addEventListener('error', e => {
  const im0=e.target;
  if(im0 && im0.tagName==='IMG' && im0.dataset.hero){ const c=COLLECTIONS[im0.dataset.hero], box=im0.parentElement;
    if(c.svg){ box.classList.add('hero-art'); box.innerHTML=HERO_ART[c.svg]; } else { box.style.backgroundImage=`url('${c.hero}')`; im0.remove(); } return; }
  const im=e.target; if(!im || im.tagName!=='IMG' || !im.dataset.art) return;
  const b=BIRDS[im.dataset.art], box=im.parentElement; if(!b||!box) return;
  box.classList.add('placeholder-ph'); box.querySelectorAll('.cap').forEach(c=>c.remove()); im.outerHTML=birdArt(b);
}, true);
function photoHTML(id, cls='ph'){
  const b = BIRDS[id];
  if (S.photos[id]) return `<div class="${cls}" style="background-image:url('${S.photos[id]}')"><span class="mine">Your photo</span></div>`;
  if (b.img) return `<div class="${cls}" style="background-image:url('${b.img}');background-position:${b.pos||'center'}" role="img" aria-label="${esc(b.name)}"></div>`;
  const r=remote(id);
  if (r) return `<div class="${cls} remote"><img src="${commonsSrc(r.file)}" alt="${esc(b.name)}" loading="lazy" referrerpolicy="no-referrer" data-art="${id}" style="object-position:${r.pos||'center'}"></div>`;
  return `<div class="${cls} placeholder-ph" role="img" aria-label="${esc(b.name)} illustration">${birdArt(b)}</div>`;
}
function cardHTML(id){
  const b = BIRDS[id];
  return `<div class="card" data-bird="${id}" tabindex="0" role="button" aria-label="Open ${esc(b.name)} bird card">
    ${photoHTML(id)}
    <div class="lb"><input type="checkbox" class="chk" data-found="${id}" ${isFound(id)?'checked':''} aria-label="Mark ${esc(b.name)} as found"><span>${esc(b.name)}</span></div>
  </div>`;
}

/* ---------------- Theme / accessibility ---------------- */
function applyPrefs(){
  const r = document.documentElement;
  const t = THEMES[S.theme] || S.customThemes.find(c=>c.id===S.theme) || THEMES.default;
  ['dark','light','main','highlight','accent'].forEach(k=>r.style.setProperty('--'+k,t[k]));
  r.classList.toggle('dark-ui', t.ui==='dark');
  r.style.colorScheme = t.ui==='dark' ? 'dark' : 'light';
  r.style.fontSize = S.fontSize + 'px';
  r.classList.toggle('dys', !!S.dys);
  const a=S.a11y||{};
  if (a.contrast){ const dk=t.ui==='dark'; r.style.setProperty('--dark', dk?'#FFFFFF':'#000000'); }
  A11Y.forEach(([k])=>r.classList.toggle('a11y-'+k, !!a[k]));
}
const A11Y = [
  ['contrast','High contrast','Black text on solid backgrounds'],
  ['motion','Reduce motion','Turns off animations and transitions'],
  ['spacing','Extra text spacing','More space between lines, letters and words'],
  ['underline','Underline links','Links are always underlined, not shown by color alone'],
  ['targets','Larger buttons and checkboxes','Bigger targets for touch and limited mobility'],
  ['focus','Stronger focus outline','A thick, clear outline when moving with the Tab key'],
  ['toast','Keep messages on screen','Pop-up messages like Undo stay until you close them'],
];

/* ---------------- Router ---------------- */
const NEED_LOGIN = ['home','my-birds','profile','account','themes','language','accessibility','data','help'];
const SETTINGS = ['account','themes','language','accessibility','data'];
function route(keep){
  main.onclick=null;
  let v = (location.hash||'').slice(1) || (S.loggedIn ? 'home' : 'welcome');
  if (!S.loggedIn && NEED_LOGIN.includes(v)) v = v==='home' ? 'welcome' : 'signin';
  if (S.loggedIn && ['welcome','signin','create-account'].includes(v)) v = 'home';
  closeMenus();
  document.body.dataset.view = v.startsWith('collection-')?'collection':SETTINGS.includes(v)?'settings':v;
  const views = {welcome,signin,'create-account':createAccount,home,about,'my-birds':myBirds,browse,profile,help};
  if (v.startsWith('collection-') && COLLECTIONS[v.slice(11)]) collection(v.slice(11));
  else if (SETTINGS.includes(v)) settings(v);
  else (views[v]||home)();
  const TITLES={welcome:'Welcome',signin:'Sign In','create-account':'Create Account',home:'Home',about:'About','my-birds':'My Birds',browse:'Browse Collections',profile:'Profile',help:'Help',account:'Account Settings',themes:'Theme Settings',language:'Language Settings',accessibility:'Accessibility Settings',data:'Data Settings'};
  const pg = v.startsWith('collection-') && COLLECTIONS[v.slice(11)] ? COLLECTIONS[v.slice(11)].name : (TITLES[v] || 'Home');
  document.title = pg + ' | Bird Backer';
  document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('on', a.dataset.nav===v || (v.startsWith('collection-')&&a.dataset.nav==='browse')));
  $('#loginLink').hidden = S.loggedIn;
  $('#avatarWrap').hidden = !S.loggedIn;
  $('#avatarBtn').textContent = (S.account.display||'?').trim().charAt(0).toUpperCase();
  $('#menuName').textContent = S.account.display;
  if(!keep) window.scrollTo(0,0);
}
const go = v => { if (location.hash==='#'+v) route(); else location.hash = v; };

/* ---------------- Views ---------------- */
function welcome(){
  main.innerHTML = `<div class="hero" style="background-image:url('${A}bluejay.jpg');background-position:center 35%"></div>
  <section class="sheet mid center"><h1>Welcome to Bird Backer</h1>
  <p style="margin-inline:auto">Whether you’re a casual birdwatcher, a scientist, or anyone in between, Bird Backer makes sure you never forget which birds you see.</p>
  <div class="btns"><a class="btn" href="#signin">Sign In</a><a class="btn" href="#create-account">Create Account</a></div></section>`;
}
function signin(){
  main.innerHTML = `<div class="hero" style="background-image:url('${A}cardinal.jpg');background-position:center 30%"></div>
  <section class="sheet narrow"><h1>Sign In</h1>
  <form id="f" novalidate>
    <label class="f" for="u">Username</label><input id="u" type="text" autocomplete="username" value="${esc(S.account.user)}">
    <label class="f" for="p">Password</label><input id="p" type="password" autocomplete="current-password" placeholder="Any password works in this prototype">
    <p class="err" id="e"></p>
    <div class="row between" style="align-items:center"><button class="btn">Sign In</button><button type="button" class="linkbtn" id="forgot">Forgot password?</button></div>
  </form><p class="note" style="margin-top:16px">New here? <a href="#create-account">Create an account</a></p></section>`;
  $('#f').onsubmit = e => { e.preventDefault();
    if(!$('#u').value.trim()||!$('#p').value){ $('#e').textContent='Enter your username and password.'; return; }
    const u=$('#u').value.trim(), known=(S.accounts||{})[acctKey(u)];
    S.account = known ? {...known} : {display:u, user:u, email:''};
    rememberAccount(); S.loggedIn=true; save(); toast(`Signed in as ${S.account.display}`); go('home'); };
  $('#forgot').onclick = () => modal('Forgot Password', `<p>Enter the email on your account and we’ll send a reset link.</p>
    <label class="f" for="fe">Email</label><input id="fe" type="email" value="${esc(S.account.email)}">
    <div class="btns"><button class="btn" id="fs">Send Reset Link</button></div>`, ()=>{
      $('#fs').onclick=()=>modal('Forgot Password','<p>In the full app, a reset link would now be emailed to that address. (Nothing is sent from this prototype.)</p>');});
}
function createAccount(){
  main.innerHTML = `<div class="hero" style="background-image:url('${A}goldfinch.jpg');background-position:center 40%"></div>
  <section class="sheet narrow"><h1>Create Account</h1>
  <form id="f" novalidate>
    <label class="f" for="u">Username</label><input id="u" type="text" autocomplete="username">
    <label class="f" for="p">Password</label><input id="p" type="password" autocomplete="new-password">
    <label class="f" for="p2">Confirm Password</label><input id="p2" type="password" autocomplete="new-password">
    <label class="f" for="em">Email</label><input id="em" type="email" autocomplete="email">
    <p class="err" id="e"></p><button class="btn">Create Account</button>
  </form></section>`;
  $('#f').onsubmit = e => { e.preventDefault();
    const u=$('#u').value.trim(), p=$('#p').value, p2=$('#p2').value, em=$('#em').value.trim();
    const err = !u?'Choose a username.':p.length<6?'Password must be at least 6 characters.':p!==p2?'Passwords don’t match.':!/^\S+@\S+\.\S+$/.test(em)?'Enter a valid email.':'';
    if(err){ $('#e').textContent=err; return; }
    const keep = S; S = fresh(); S.accounts=keep.accounts||{}; S.account={display:u,user:u,email:em}; rememberAccount();
    S.data=[{id:'d1',name:'mydata1.json',saved:[],found:[]}]; S.theme=keep.theme; S.fontSize=keep.fontSize; S.dys=keep.dys; S.a11y=keep.a11y||{};
    save(); applyPrefs(); toast('Account created'); go('home'); };
}
function home(){
  main.innerHTML = `<div class="hero" style="background-image:url('${A}hero-dove.jpg');background-position:center 45%"></div>
  <section class="sheet mid"><h1>Welcome back, ${esc(S.account.display)}</h1>
  <p>Welcome back to Bird Backer! Would you like to look at My Birds to see which birds you have already seen, or look at Browse Collections to decide on another collection to add?</p>
  <div class="btns"><a class="btn" href="#my-birds">My Birds</a><a class="btn" href="#browse">Browse Collections</a></div></section>`;
}
function about(){
  main.innerHTML = `<div class="hero" style="background-image:url('${A}nuthatch.jpg');background-position:center 30%"></div>
  <section class="sheet"><h1>What is Bird Backer?</h1>
  <p>Bird Backer is a web app that allows for easy tracking of which bird species one has seen. It can be used by anyone with access to the app, whether someone who is a casual fan of birds, an ornithologist, or someone in between.</p>
  <p>Bird Backer works by organizing birds into different Collections, each of which contain different bird species based on a particular category or theme. These birds are included in different Bird Cards, which allow for the user to see information about the bird, such as its scientific name, basic information, and identification information. There is also advanced information, which offers more in-depth information about the bird. Or, you can upload an image of the bird that you have taken yourself, in order to record it. You can also see a map of where the bird lives, as well as listen to recordings of the bird’s sounds.</p>
  <p>Bird Backer strives to make birdwatching easy and accessible for everyone.</p>
  <details class="credits"><summary>Photo credits</summary><p class="note" style="margin:10px 0 6px">Bird photos without a credit come from the project wireframes. The photos below are from Wikimedia Commons and are used under the licence shown; click a name to see the original file and full licence.</p>
  <ul>${Object.keys(COMMONS).filter(k=>remote(k)).map(k=>`<li><strong>${esc(BIRDS[k].name)}</strong>: <a href="${commonsPage(COMMONS[k].file)}" target="_blank" rel="noopener">${esc(COMMONS[k].by)}</a>, ${esc(COMMONS[k].lic)}</li>`).join('')}</ul></details>
  <div class="btns">${S.loggedIn?'<a class="btn" href="#my-birds">My Birds</a><a class="btn" href="#browse">Browse Collections</a>':'<a class="btn" href="#signin">Sign In</a><a class="btn" href="#create-account">Create Account</a>'}</div></section>`;
}
function browse(){
  main.innerHTML = `<section class="sheet"><h1>Browse Collections</h1>
    <div class="search"><label for="q" class="note">Search collections</label><input id="q" type="search" placeholder="Search Collections..." autocomplete="off"></div>
    <div id="list"></div></section>`;
  const draw = () => {
    const q = $('#q').value.trim().toLowerCase();
    const ks = Object.keys(COLLECTIONS).filter(k => (COLLECTIONS[k].name+' '+COLLECTIONS[k].birds.map(b=>BIRDS[b].name).join(' ')).toLowerCase().includes(q));
    $('#list').innerHTML = ks.length ? ks.map(k=>{const c=COLLECTIONS[k], f=c.birds.filter(isFound).length; return `<div class="coll">
      <div class="coll-name"><a href="#collection-${k}">${esc(c.name)}</a><span class="meta">${c.birds.length} birds · ${f} found</span></div>
      <button class="btn sm add ${isSaved(k)?'on':''}" data-add="${k}" aria-pressed="${isSaved(k)}">${isSaved(k)?'Added ✓':'Add Collection'}</button></div>`;}).join('')
      : `<div class="empty">No collections match “${esc(q)}”.</div>`;
  };
  $('#q').oninput = draw; draw();
  main.onclick = e => { const b=e.target.closest('[data-add]'); if(b){ toggleSave(b.dataset.add); draw(); } };
}
function toggleSave(k){
  if(!S.loggedIn){ go('signin'); return; }
  const d = ds(); if(!d) return;
  if (d.saved.includes(k)) { d.saved = d.saved.filter(x=>x!==k); toast(`Removed ${COLLECTIONS[k].name} from My Birds`); }
  else { d.saved.push(k); toast(`Added ${COLLECTIONS[k].name} to My Birds`); }
  save();
}
function collection(k){
  const c = COLLECTIONS[k];
  const hb = c.heroBird && COMMONS[c.heroBird];
  main.innerHTML = `${hb?`<div class="hero tall hero-photo"><img src="${commonsSrc(hb.file).replace('width=900','width=1800')}" alt="${esc(BIRDS[c.heroBird].name)}" referrerpolicy="no-referrer" data-hero="${k}" style="object-position:${c.heroPos||'center'}"></div>`:c.svg?`<div class="hero tall hero-art" role="img" aria-label="${esc(c.name)} illustration">${HERO_ART[c.svg]}</div>`:`<div class="hero tall" style="background-image:url('${c.hero}');background-position:${c.heroPos||'center 30%'}"></div>`}
  <section class="sheet">
    <div class="row between"><h1>${esc(c.name)}</h1><button class="btn" id="add">${isSaved(k)?'Added ✓':'Add Collection'}</button></div>
    <div class="collection-text"><p>${c.text[0]}</p>${c.side?`<img class="float-img" src="${c.side}" alt="${esc(c.sideAlt)}">`:''}<p>${c.text[1]}</p><p>${c.text[2]}</p></div>
    <a class="btn" href="#browse" style="margin:10px 0 28px">Back to Browse Collections</a>
    <h2>Bird Cards</h2>
    <p class="note">${c.birds.filter(isFound).length} of ${c.birds.length} found · tick a box when you’ve seen the bird, or open a card to learn more</p>
    <div class="cards">${c.birds.map(cardHTML).join('')}</div>
  </section>`;
  $('#add').onclick = () => { toggleSave(k); $('#add').textContent = isSaved(k)?'Added ✓':'Add Collection'; };
}
let sortSel=new Set(), showAll=true, sorterOpen=true;
function myBirds(){
  const d = ds();
  if(!d){ main.innerHTML = `<section class="sheet mid"><h1>My Birds</h1><div class="empty">No data set is active. Retrieve one from the Trash Bin or import data in <a href="#data">Settings › Data</a>.</div></section>`; return; }
  sortSel.forEach(k=>{ if(!d.saved.includes(k)) sortSel.delete(k); });
  if (sortSel.size===0) showAll=true;
  const all = showAll;
  const pool = all ? Object.keys(BIRDS) : [...new Set([...sortSel].flatMap(k=>COLLECTIONS[k].birds))];
  const found = pool.filter(isFound), total = d.found.length, pct = Math.min(100, Math.round(total/Math.max(1,S.goal)*100));
  main.innerHTML = `<div class="mybirds">
    ${(document.body.classList.toggle('sort-closed',!sorterOpen),'')}<aside class="sorter ${sorterOpen?'':'closed'}" aria-label="Sort by collection"><div class="sorter-in">
      <div class="sorter-top">${sorterOpen?'<h2>Sort by<br>Collection</h2>':''}<button class="tog" id="tog" aria-expanded="${sorterOpen}" aria-label="${sorterOpen?'Hide':'Show'} sort panel">
        <svg width="30" height="38" viewBox="0 0 30 38" aria-hidden="true"><path d="${sorterOpen?'M29 1 1 19l28 18z':'M1 1l28 18L1 37z'}" fill="currentColor"/></svg></button></div>
      <div class="sorter-body">
        <div class="opt"><label><input type="checkbox" class="chk" name="srt" value="all" ${all?'checked':''}><span>Show all birds</span></label></div>
        ${d.saved.map(k=>`<div class="opt coll-opt"><label><input type="checkbox" class="chk" name="srt" value="${k}" ${sortSel.has(k)?'checked':''}><span>${esc(COLLECTIONS[k].name)}</span></label><a class="vc" href="#collection-${k}">View Collection</a></div>`).join('')}
        ${d.saved.length?'':'<p class="note" style="margin-top:12px">No collections saved yet. <a href="#browse">Browse Collections</a></p>'}
      </div></div>
    </aside>
    <section class="sheet"><h1>My Birds</h1>
      <div class="progress"><strong>${total} bird${total===1?'':'s'} found</strong><span class="sep" aria-hidden="true">·</span><span class="goal"><label for="goal">Goal</label><input id="goal" type="number" min="1" max="999" value="${S.goal}"></span>
        ${total>=S.goal?'<span class="sep" aria-hidden="true">·</span><strong>Goal reached!</strong>':''}
        <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${S.goal}" aria-valuenow="${total}" aria-label="Progress toward goal"><i style="width:${pct}%"></i></div></div>
      ${found.length?`<div class="cards">${found.map(cardHTML).join('')}</div>`
        :`<div class="empty">${all?'You haven’t marked any birds as found yet.':'No birds found in the selected collections yet.'} Open a collection and tick the box on a bird card when you spot one.<div class="btns"><a class="btn" href="#browse">Browse Collections</a></div></div>`}
    </section></div>`;
  $('#tog').onclick = () => { sorterOpen=!sorterOpen; myBirds(); };
  main.querySelectorAll('[name=srt]').forEach(r=>r.onchange=()=>{
    if (r.value==='all') showAll = r.checked || sortSel.size===0;
    else if (r.checked) { sortSel.add(r.value); showAll=false; }
    else { sortSel.delete(r.value); if (!sortSel.size) showAll=true; }
    myBirds(); main.querySelector(`[name=srt][value="${r.value}"]`)?.focus(); });
  $('#goal').onchange = e => { S.goal=Math.max(1,parseInt(e.target.value)||10); save(); myBirds(); };
}
function profile(){
  const d = ds();
  main.innerHTML = `<section class="sheet mid"><div class="acct"><div><h1>${esc(S.account.display)}</h1>
    <p class="note">@${esc(S.account.user)}</p>
    ${(()=>{const nf=d?d.found.length:0, ns=d?d.saved.length:0; return `<p><strong>${nf}</strong> ${nf===1?'bird':'birds'} found · <strong>${ns}</strong> ${ns===1?'collection':'collections'} saved</p>`;})()}
    <p class="note">Active data set: ${d?esc(d.name):'none'}</p>
    <div class="btns" style="justify-content:flex-start"><a class="btn" href="#my-birds">My Birds</a><a class="btn ghost plain" href="#account">Settings</a></div></div>
    <div class="bigav" aria-hidden="true">${esc(S.account.display.charAt(0).toUpperCase())}</div></div></section>`;
}
function help(){
  const qa = [
    ['How do I mark a bird as found?','Open a collection from Browse Collections and tick the checkbox on the bird card. You can also tick it inside the open bird card. Found birds appear under My Birds.'],
    ['How do I see only one collection in My Birds?','Use the Sort by Collection panel on the left of My Birds. Choose a saved collection, or Show all birds.'],
    ['Can I add my own photo of a bird?','Yes. Open a bird card, choose Upload Image, pick a photo and press Save Image. Your photo replaces the reference photo on that card.'],
    ['How do I make the text bigger?','Go to Settings › Accessibility and move the Font Size slider. You can also turn on a dyslexia-friendly font there.'],
    ['How do I share my data with other researchers?','Go to Settings › Data › Export Data, select a data set, and download or copy it.']];
  main.innerHTML = `<section class="sheet mid"><h1>Help</h1>${qa.map(([q,a])=>`<details><summary>${q}</summary><p class="ans">${a}</p></details>`).join('')}</section>`;
}

/* ---------------- Settings ---------------- */
function settings(tab){
  const names={account:'Account',themes:'Themes',language:'Language',accessibility:'Accessibility',data:'Data'};
  main.innerHTML = `<div class="settings"><aside><h2>Settings</h2><nav aria-label="Settings">${SETTINGS.map(t=>`<a href="#${t}" class="${t===tab?'on':''}" ${t===tab?'aria-current="page"':''}>${names[t]}</a>`).join('')}</nav></aside>
    <section class="sheet" id="pane"><h1>${names[tab]}</h1><div id="pb"></div></section></div>`;
  ({account:setAccount,themes:setThemes,language:setLanguage,accessibility:setAccess,data:setData})[tab]($('#pb'));
}
function setAccount(el){
  el.innerHTML = `<div class="acct"><form id="af" style="max-width:380px">
    <label class="f" for="dn">Display Name</label><input id="dn" type="text" value="${esc(S.account.display)}">
    <label class="f" for="un">Username</label><input id="un" type="text" value="${esc(S.account.user)}">
    <label class="f" for="em">Email</label><input id="em" class="locked" type="email" value="${esc(S.account.email)}" readonly aria-readonly="true" tabindex="-1">
    <button type="button" class="btn ghost plain" id="rec" style="margin-top:10px">Request Email Change</button>
    <label class="f" for="pw">Password</label><input id="pw" class="locked" type="password" value="•••••••••••••" readonly aria-readonly="true" tabindex="-1">
    <button type="button" class="btn ghost plain" id="rpc" style="margin-top:10px">Request Password Change</button>
    <p class="err" id="e" aria-live="polite"></p>
  </form><div class="center"><div class="bigav" id="acAv" aria-hidden="true">${esc(S.account.display.charAt(0).toUpperCase())}</div><p id="acName" style="font-family:var(--head);margin-top:8px">${esc(S.account.display)}</p></div></div>`;
  // Changes save automatically as you type (no Save button)
  let acT;
  const autoSave = () => {
    const dn=$('#dn').value.trim(), un=$('#un').value.trim();
    if(!dn||!un){ $('#e').textContent = !dn ? 'Display name can’t be empty.' : 'Username can’t be empty.'; return; }
    $('#e').textContent='';
    if (dn===S.account.display && un===S.account.user) return;
    const old=S.account.user; S.account={...S.account, display:dn, user:un}; rememberAccount(old); save();
    $('#acAv').textContent = dn.charAt(0).toUpperCase(); $('#acName').textContent = dn;
    $('#avatarBtn').textContent = dn.charAt(0).toUpperCase(); $('#menuName').textContent = dn;
  };
  ['#dn','#un'].forEach(s => { const i=$(s); i.oninput = () => { clearTimeout(acT); acT=setTimeout(autoSave,400); }; i.onchange = () => { clearTimeout(acT); autoSave(); }; });
  $('#af').onsubmit = e => { e.preventDefault(); clearTimeout(acT); autoSave(); };
  $('#rec').onclick = () => modal('Request Email Change', `<p>Enter the new email address you’d like to use. We’ll send a confirmation link to it, and your email will change once you confirm.</p>
    <label class="f" for="nem">New email</label><input id="nem" class="mfield" type="email" autocomplete="email">
    <p class="err" id="ne"></p><div class="btns"><button class="btn" id="nes">Send Confirmation Link</button></div>`, ()=>{
      $('#nes').onclick = () => { const v=$('#nem').value.trim();
        if(!/^\S+@\S+\.\S+$/.test(v)){ $('#ne').textContent='Enter a valid email address.'; return; }
        if(v.toLowerCase()===S.account.email.toLowerCase()){ $('#ne').textContent='That’s already your email address.'; return; }
        modal('Request Email Change', `<p>A confirmation link would be sent to <strong>${esc(v)}</strong>. Your email will change after you confirm it. (This prototype doesn’t send email.)</p>`); };
    });
  $('#rpc').onclick = () => modal('Request Password Change', `<p>A password-change link would be sent to <strong>${esc(S.account.email)}</strong>. (This prototype doesn’t send email.)</p>`);
}
function setThemes(el){
  const all = [...Object.entries(THEMES).map(([id,t])=>({id,...t})), ...S.customThemes];
  const cur = THEMES[S.theme] || S.customThemes.find(c=>c.id===S.theme) || THEMES.default;
  const F = [['dark','Dark Color'],['light','Light Color'],['main','Main Color'],['highlight','Highlight Color'],['accent','Accent Color']];
  el.innerHTML = `<h3>Theme</h3><div class="swatches">${all.map(t=>`<div class="chip-wrap"><button class="theme-chip ${t.id===S.theme?'on':''}" data-th="${esc(t.id)}" aria-pressed="${t.id===S.theme}">
      <span class="d">${['dark','highlight','accent','main','light'].map(k=>`<i style="background:${t[k]}"></i>`).join('')}</span>${esc(t.name)}</button>${THEMES[t.id]?'':`<button type="button" class="theme-del" data-del="${esc(t.id)}" aria-label="Delete ${esc(t.name)} theme" title="Delete theme">×</button>`}</div>`).join('')}</div>
    <h3 style="margin-top:24px">Custom Theme</h3><form id="tf" style="max-width:360px">
    ${F.map(([k,l])=>`<label class="f" for="c-${k}">${l}</label><div class="color-row"><input type="color" id="c-${k}" value="${cur[k]}" aria-label="${l} picker"><input type="text" id="t-${k}" value="${cur[k].toUpperCase()}" aria-label="${l} hex"></div>`).join('')}
    <label class="f" for="tn">Theme Name</label><input id="tn" type="text" placeholder="My Theme Name">
    <p class="err" id="e"></p><button class="btn">Save Custom Theme</button></form>`;
  const r = document.documentElement;
  F.forEach(([k])=>{
    $('#c-'+k).oninput = e => { $('#t-'+k).value=e.target.value.toUpperCase(); r.style.setProperty('--'+k,e.target.value); };
    $('#t-'+k).oninput = e => { const v=e.target.value.trim(); if(/^#[0-9a-f]{6}$/i.test(v)){ $('#c-'+k).value=v; r.style.setProperty('--'+k,v);} };
  });
  el.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{ S.theme=b.dataset.th; save(); applyPrefs(); setThemes(el); toast('Theme applied'); });
  el.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{
    const i=S.customThemes.findIndex(c=>c.id===b.dataset.del); if(i<0) return;
    const [t]=S.customThemes.splice(i,1), wasOn=S.theme===t.id;
    if (wasOn) S.theme='default';
    save(); applyPrefs(); setThemes(el);
    toast(`Deleted “${t.name}”`, {label:'Undo', run:()=>{ S.customThemes.splice(i,0,t); if(wasOn) S.theme=t.id; save(); applyPrefs(); setThemes(el); }});
  });
  $('#tf').onsubmit = e => { e.preventDefault();
    const name=$('#tn').value.trim(); if(!name){ $('#e').textContent='Give your theme a name.'; return; }
    const t={id:'c'+Date.now(),name}; F.forEach(([k])=>t[k]=$('#c-'+k).value);
    S.customThemes.push(t); S.theme=t.id; save(); applyPrefs(); setThemes(el); toast(`Saved “${name}”`); };
}
function setLanguage(el){
  el.innerHTML = `<span class="f" id="lgLabel" style="display:block;font-family:var(--head);font-size:.95rem;margin:14px 0 4px">Language</span>
  <div class="lang-dd"><button type="button" class="lang-btn" id="lg" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="lgLabel lg" lang="${langCode(S.lang)}" dir="auto">${esc(langName(S.lang))}</button>
  <ul class="lang-list" id="lgList" role="listbox" tabindex="-1" aria-labelledby="lgLabel" hidden>${LANGS.map((l,i)=>`<li role="option" id="lgo${i}" data-i="${i}" class="${l===S.lang?'on':''}" aria-selected="${l===S.lang}" lang="${langCode(l)}" dir="auto">${esc(langName(l))}</li>`).join('')}</ul></div>
  <p class="note" id="ln" style="margin-top:10px"></p>`;
  const note = () => $('#ln').textContent = S.lang==='English' ? '' : `${langName(S.lang)} (${S.lang}) is selected. Translations aren’t included in this prototype, so text stays in English.`;
  const btn=$('#lg'), list=$('#lgList'), items=[...list.children];
  let act=Math.max(0,LANGS.indexOf(S.lang));
  const mark = i => { items.forEach(li=>li.classList.remove('act')); act=Math.max(0,Math.min(items.length-1,i)); const li=items[act]; li.classList.add('act'); list.setAttribute('aria-activedescendant',li.id);
    const lt=li.offsetTop, lb=lt+li.offsetHeight; if(lt<list.scrollTop) list.scrollTop=lt; else if(lb>list.scrollTop+list.clientHeight) list.scrollTop=lb-list.clientHeight; };
  const open = () => { list.hidden=false; btn.setAttribute('aria-expanded','true'); mark(LANGS.indexOf(S.lang)); list.scrollTop=Math.max(0,items[act].offsetTop-list.clientHeight/2); list.focus(); };
  const close = (refocus=true) => { list.hidden=true; btn.setAttribute('aria-expanded','false'); if(refocus) btn.focus(); };
  const pick = i => { S.lang=LANGS[i]; save(); btn.textContent=langName(S.lang); btn.lang=langCode(S.lang); items.forEach((li,k)=>{ li.classList.toggle('on',k===i); li.setAttribute('aria-selected',String(k===i)); }); note(); close(); toast('Language saved'); };
  btn.onclick = () => list.hidden ? open() : close();
  btn.onkeydown = e => { if(['ArrowDown','ArrowUp','Enter',' '].includes(e.key)){ e.preventDefault(); open(); } };
  list.onclick = e => { const li=e.target.closest('li'); if(li) pick(+li.dataset.i); };
  let typed='', typedT;
  list.onkeydown = e => {
    if(e.key==='ArrowDown'){ e.preventDefault(); mark(act+1); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); mark(act-1); }
    else if(e.key==='Home'){ e.preventDefault(); mark(0); }
    else if(e.key==='End'){ e.preventDefault(); mark(items.length-1); }
    else if(e.key==='Enter'||e.key===' '){ e.preventDefault(); pick(act); }
    else if(e.key==='Escape'||e.key==='Tab'){ if(e.key==='Escape') e.preventDefault(); close(e.key==='Escape'); }
    else if(e.key.length===1){ typed+=e.key.toLowerCase(); clearTimeout(typedT); typedT=setTimeout(()=>typed='',600);
      const k=LANGS.findIndex(l=>langName(l).toLowerCase().startsWith(typed)||l.toLowerCase().startsWith(typed)); if(k>=0) mark(k); }
  };
  document.addEventListener('click', function off(e){ if(!document.body.contains(list)){ document.removeEventListener('click',off); return; } if(!e.target.closest('.lang-dd') && !list.hidden) close(false); });
  note();
}
function setAccess(el){
  el.innerHTML = `<label class="f" for="fs">Font Size</label>
  <div class="fs-row"><div class="fs-slider"><input type="range" id="fs" min="14" max="30" step="2" value="${S.fontSize}" list="fsl"><datalist id="fsl">${[14,16,18,20,22,24,26,28,30].map(n=>`<option value="${n}">`).join('')}</datalist></div>
  <output class="fs-preview" id="fo" for="fs">${S.fontSize}px · Aa</output><button class="btn sm" id="fr">Reset</button></div>
  <label class="switch"><input type="checkbox" class="chk" id="dy" ${S.dys?'checked':''}> Dyslexia-friendly font</label>
  ${A11Y.map(([k,l,d])=>`<label class="switch a11y-opt"><input type="checkbox" class="chk" data-a11y="${k}" ${S.a11y&&S.a11y[k]?'checked':''}><span>${l}<small>${d}</small></span></label>`).join('')}
  <p class="note" style="margin-top:14px">Changes apply across every page and are remembered on this device.</p>`;
  const fill = n => $('#fs').style.setProperty('--p', ((n-14)/16*100)+'%');
  const set = n => { S.fontSize=n; save(); applyPrefs(); $('#fo').textContent=n+'px · Aa'; $('#fs').value=n; fill(n); };
  fill(S.fontSize);
  $('#fs').oninput = e => set(+e.target.value);
  $('#fr').onclick = () => set(16);
  $('#dy').onchange = e => { S.dys=e.target.checked; save(); applyPrefs(); };
  el.querySelectorAll('[data-a11y]').forEach(c=>c.onchange=()=>{ S.a11y={...(S.a11y||{}),[c.dataset.a11y]:c.checked}; save(); applyPrefs(); });
}
function setData(el){
  const a = ds();
  el.innerHTML = `<p class="note">Active data set: <strong>${a?esc(a.name):'none'}</strong></p>
  <div class="data-btns">${[['imp','Import Data'],['exp','Export Data'],['sw','Switch Data'],['del','Delete Data'],['tr','Trash Bin']].map(([k,l])=>`<button class="btn" data-d="${k}">${l}</button>`).join('')}</div>`;
  el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>({imp:dImport,exp:dExport,sw:dSwitch,del:dDelete,tr:dTrash})[b.dataset.d]());
}
const live = () => S.data.filter(d=>!d.deleted);
const pickList = (arr, type, withDate) => `<div class="pick">${arr.map((d,i)=>`<label><input type="${type}" ${type==='checkbox'?'class="chk"':''} name="pk" value="${d.id}" ${type==='radio'&&(d.id===S.active||(!withDate&&i===0&&!arr.some(x=>x.id===S.active)))?'checked':''}> ${esc(d.name)}${withDate?`<span class="dt">${fmtDate(d.deleted)}</span>`:''}</label>`).join('')}</div>`;
const picked = () => [...document.querySelectorAll('#modalBody [name=pk]:checked')].map(i=>i.value);
const refreshData = () => { if(location.hash==='#data') settings('data'); };

function dImport(){
  modal('Import Data', `<p>Upload a Bird Backer data file (.json exported from Bird Backer).</p>
    <label class="btn" for="fi" style="cursor:pointer">Upload Data</label><input type="file" id="fi" accept=".json,application/json" hidden>
    <p id="fn" class="note" style="margin-top:10px"></p><p class="err" id="e"></p><div class="btns"><button class="btn" id="sv" disabled>Save Data</button></div>`, ()=>{
    let parsed=null, fname='';
    $('#fi').onchange = e => { const f=e.target.files[0]; if(!f) return; fname=f.name; $('#fn').textContent=f.name; $('#e').textContent='';
      f.text().then(t=>{ try{ const j=JSON.parse(t); parsed = {saved:(j.saved||[]).filter(k=>COLLECTIONS[k]), found:(j.found||[]).filter(k=>BIRDS[k])}; $('#sv').disabled=false; }
        catch(_){ parsed=null; $('#sv').disabled=true; $('#e').textContent='That file isn’t valid Bird Backer data.'; } }); };
    $('#sv').onclick = () => { if(!parsed) return; const name = fname.replace(/\.json$/i,'')+'.json';
      S.data.push({id:'d'+Date.now(),name,...parsed}); save(); refreshData();
      modal('Import Data', `<p>${esc(name)} was imported. Uploaded data can be viewed under Switch Data.</p>`); };
  });
}
function dExport(){
  modal('Export Data', `<p>Select the data you want to export. You can choose more than one file.</p>${pickList(live(),'checkbox')}
    <p class="err" id="e"></p><div class="btns"><button class="btn" id="go">Export Data</button></div>`, ()=>{
    const act=document.querySelector(`#modalBody [name=pk][value="${S.active}"]`); if(act) act.checked=true;
    $('#go').onclick = () => {
      const sel=S.data.filter(x=>picked().includes(x.id));
      if(!sel.length){ $('#e').textContent='Select at least one file to export.'; return; }
      const files=sel.map(d=>({name:d.name.replace(/\.json$/i,'')+'.json', out:JSON.stringify({app:'Bird Backer',name:d.name,user:S.account.user,exported:new Date().toISOString(),saved:d.saved,found:d.found,
        birds:d.found.map(id=>({id,common:BIRDS[id].name,scientific:BIRDS[id].sci}))},null,2)}));
      files.forEach((f,i)=>setTimeout(()=>{ try{ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([f.out],{type:'application/json'})); a.download=f.name; document.body.appendChild(a); a.click(); a.remove(); }catch(_){} }, i*250));
      modal('Export Data', `<p>${files.length===1?'Data has':`${files.length} files have`} been exported! If a download didn’t start, copy the data below and send it to your fellow researchers.</p>
        ${files.map((f,i)=>`<h3 style="font-size:1rem;margin:16px 0 6px">${esc(f.name)}</h3><textarea class="code" readonly id="ta${i}" aria-label="Exported data for ${esc(f.name)}">${esc(f.out)}</textarea><div class="btns" style="justify-content:flex-start;margin-top:8px"><button class="btn sm" data-cp="${i}">Copy ${esc(f.name)}</button></div>`).join('')}`, ()=>{
        document.querySelectorAll('#modalBody [data-cp]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.cp;
          const p=navigator.clipboard&&navigator.clipboard.writeText(files[i].out);
          if(p) p.then(()=>toast(`Copied ${files[i].name}`),()=>{ $('#ta'+i).select(); toast('Press Ctrl/Cmd+C to copy'); }); else { $('#ta'+i).select(); toast('Press Ctrl/Cmd+C to copy'); } });
      }); };
  });
}
function dSwitch(){
  modal('Switch Data', `<p>Select the data you want to currently view</p>${pickList(live(),'radio')}<div class="btns"><button class="btn" id="go">Switch Data</button></div>`, ()=>{
    $('#go').onclick = () => { const id=picked()[0]; if(!id) return; S.active=id; save(); refreshData(); modal('Switch Data','<p>Data has been switched!</p>'); };
  });
}
function dDelete(){
  modal('Delete Data', `<p>Select the data you want to delete</p>${pickList(live(),'radio')}<div class="btns"><button class="btn" id="go">Delete Data</button></div>`, ()=>{
    $('#go').onclick = () => { const d=S.data.find(x=>x.id===picked()[0]); if(!d) return;
      modal('Delete Data', `<p>Are you sure you want to delete ${esc(d.name)}?</p><label class="f" for="cpw">Please enter your password to confirm</label>
        <input type="password" id="cpw" autocomplete="current-password"><p class="err" id="e"></p><div class="btns"><button class="btn" id="ok">Confirm</button></div>`, ()=>{
        $('#ok').onclick = () => { if(!$('#cpw').value){ $('#e').textContent='Enter your password to confirm.'; return; }
          d.deleted=Date.now(); if(S.active===d.id){ const n=live()[0]; S.active=n?n.id:null; } save(); refreshData();
          modal('Delete Data', `<p>${esc(d.name)} has been placed in the trash bin and will be available for 30 days unless retrieved.</p>`); };
      }); };
  });
}
function dTrash(){
  const gone = S.data.filter(d=>d.deleted);
  modal('Trash Bin', gone.length ? `<p>Select the deleted data you want to retrieve</p>${pickList(gone,'radio',true)}<div class="btns"><button class="btn" id="go">Retrieve Data</button></div>` : '<p>The trash bin is empty.</p>', ()=>{
    if(!gone.length) return;
    $('#modalBody [name=pk]').checked = true;
    $('#go').onclick = () => { const d=S.data.find(x=>x.id===picked()[0]); if(!d) return;
      modal('Trash Bin', `<p>Are you sure you want to retrieve ${esc(d.name)}?</p><div class="btns"><button class="btn" id="ok">Confirm</button></div>`, ()=>{
        $('#ok').onclick = () => { delete d.deleted; if(!ds()) S.active=d.id; save(); refreshData(); modal('Trash Bin', `<p>${esc(d.name)} has been retrieved!</p>`); };
      }); };
  });
}

/* ---------------- Modal ---------------- */
let lastFocus=null;
function modal(title, html, after, wide){
  if($('#modalBack').hidden) lastFocus=document.activeElement;
  $('#modal').classList.toggle('wide', !!wide);
  $('#modalBody').innerHTML = (title?`<h2 id="modalTitle">${esc(title)}</h2>`:'') + html;
  $('#modal').setAttribute('aria-labelledby', title?'modalTitle':'bcTitle');
  $('#modalBack').hidden = false;
  after && after();
  ($('#modalBody').querySelector('input:not([hidden]),button,select,a') || $('#modalClose')).focus();
}
function closeModal(){
  stopSound();
  $('#modalBack').hidden = true; $('#modalBody').innerHTML='';
  route(true); lastFocus && lastFocus.focus && lastFocus.focus();
}
$('#modalClose').onclick = closeModal;
$('#modalBack').onclick = e => { if(e.target.id==='modalBack') closeModal(); };
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && !$('#modalBack').hidden) closeModal();
  if(e.key==='Tab' && !$('#modalBack').hidden){
    const f=[...$('#modal').querySelectorAll('button,input,select,textarea,a[href],label.btn')].filter(x=>!x.disabled&&!x.hidden&&x.offsetParent);
    if(!f.length) return; const first=f[0], last=f[f.length-1];
    if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
  }
});

/* ---------------- Bird card ---------------- */
function openBird(id){
  const b = BIRDS[id]; document.title = b.name + ' | Bird Backer'; let showMap=false, adv=false, upload=false, pending=null;
  const media = () => {
    if (showMap) return b.map ? `<div class="media map"><img src="${b.map}" alt="Range map for ${esc(b.name)}"></div>`
      : `<div class="media map"><div class="rangebox"><svg viewBox="0 0 200 120" aria-hidden="true"><path d="M20 30 60 12l60 4 50 14 10 30-24 30-40 14-36-4-30-20-24-30z" fill="#d6c3e4"/><path d="M60 40l50-4 40 12 4 22-26 20-40 4-28-18z" fill="#9c6aa8" opacity=".75"/></svg><p class="note" style="margin:0">${esc(b.range)}</p><p class="note" style="margin:4px 0 0;opacity:.6">Range illustration — detailed map to come</p></div></div>`;
    if (S.photos[id]) return `<div class="media"><img src="${S.photos[id]}" alt="Your photo of ${esc(b.name)}"><span class="cap">Your photo · <button class="linkbtn" id="rmPhoto">Remove</button></span></div>`;
    if (b.large||b.img) return `<div class="media"><img src="${b.large||b.img}" alt="${esc(b.name)}" style="object-position:${b.pos||'center'}"></div>`;
    { const r=remote(id); if (r) return `<div class="media"><img src="${commonsSrc(r.file)}" alt="${esc(b.name)}" referrerpolicy="no-referrer" data-art="${id}" style="object-position:${r.pos||'center'}"><span class="cap">${creditHTML(id)}</span></div>`; }
    return `<div class="media placeholder-ph">${birdArt(b)}</div>`;
  };
  const text = () => upload
    ? `<h3>Upload Image</h3><p>Save a photo you took yourself of the ${esc(b.name)}.</p>
       <div class="upload-zone"><label class="btn" for="up" style="cursor:pointer">Choose Photo</label><input type="file" id="up" accept="image/*" hidden>
       <div id="prev">${pending?`<img src="${pending}" alt="Preview of your photo">`:'<p class="note" style="margin:10px 0 0">JPG or PNG, or drop a file here</p>'}</div></div>
       <div class="btns"><button class="btn" id="saveImg" ${pending?'':'disabled'}>Save Image</button><button class="btn ghost" id="cancelUp">Cancel</button></div>`
    : adv
    ? `<h3>Advanced Information</h3>${b.advImg?`<figure style="margin:0"><img class="adv-img" src="${b.advImg}" alt="${esc(b.advCap)}"></figure>`:''}${b.adv.map(p=>`<p>${p}</p>`).join('')}`
    : `<p>${b.basic}</p><p>${b.id}</p>`;
  const draw = () => {
    modal(null, `<div class="birdcard">
      <div class="bc-left">${media()}
        <div class="bc-name"><input type="checkbox" class="chk big" id="bcChk" ${isFound(id)?'checked':''} aria-label="Mark as found"><h2 id="bcTitle">${esc(b.name)}</h2></div>
        <p class="sci">${esc(b.sci)}</p>${adv&&!upload&&FACTS[id]?`<div class="facts"><h3>Quick Facts</h3><dl>${FACT_LABELS.map((l,i)=>`<dt data-b="${i}">${l}</dt><dd data-b="${i}">${esc(FACTS[id][i])}</dd>`).join('')}${(EXTRA_FACTS[id]||[]).map((v,i)=>`<dt class="x" data-n="${i}">${EXTRA_LABELS[i]}</dt><dd class="x" data-n="${i}">${esc(v)}</dd>`).join('')}</dl></div>`:''}</div>
      <div class="bc-text">${text()}</div>
      <div class="bc-actions"><button class="btn" id="bMap">${showMap?'Show Image':'Show Map'}</button><button class="btn" id="bSnd">Play Bird Sounds</button></div>
      <div class="bc-actions"><button class="btn" id="bAdv">${adv?'Show Basic Information':'Show Advanced Information'}</button><button class="btn" id="bUp">Upload Image</button></div>
    </div><p class="note" id="sndNote" style="margin:14px 0 0"></p>`, wire, true);
  };
  const wire = () => {
    $('#bcChk').onchange = e => setFound(id, e.target.checked);
    $('#bMap').onclick = () => { showMap=!showMap; draw(); $('#bMap').focus(); };
    $('#bAdv').onclick = () => { adv=!adv; upload=false; draw(); $('#bAdv').focus(); };
    $('#bUp').onclick = () => { upload=true; draw(); $('#up').focus(); };
    $('#bSnd').onclick = () => playSong(id, $('#bSnd'));
    const rm = $('#rmPhoto'); if(rm) rm.onclick = () => { delete S.photos[id]; save(); draw(); toast('Your photo was removed'); };
    if (upload) {
      const take = f => { if(!f||!f.type.startsWith('image/')) return; shrink(f).then(u=>{ pending=u; draw(); $('#saveImg').focus(); }); };
      $('#up').onchange = e => take(e.target.files[0]);
      const z=$('.upload-zone'); z.ondragover=e=>e.preventDefault(); z.ondrop=e=>{ e.preventDefault(); take(e.dataTransfer.files[0]); };
      $('#saveImg').onclick = () => { S.photos[id]=pending; pending=null; upload=false; showMap=false; save(); draw(); toast('Image saved to this bird card'); };
      $('#cancelUp').onclick = () => { pending=null; upload=false; draw(); };
    }
    if (adv && !upload) balance();
  };
  // Show extra Quick Facts rows until the left column reaches the end of the text
  const balance = () => {
    const card=$('.birdcard'), L=$('.bc-left'), T=$('.bc-text');
    if (!card||!L||!T || getComputedStyle(card).gridTemplateColumns.split(' ').length<2) return;
    const top=L.getBoundingClientRect().top;
    const bottom=el=>{ const c=el.lastElementChild; return c ? c.getBoundingClientRect().bottom-top : 0; };
    const gap=()=>bottom(T)-bottom(L);
    for (const n of [...L.querySelectorAll('dt.x')].map(dt=>dt.dataset.n)) {
      if (gap() <= 20) break;
      const pair=L.querySelectorAll(`[data-n="${n}"]`);
      pair.forEach(el=>el.classList.remove('x'));
      const h=pair[1].getBoundingClientRect().height;
      if (gap() < -h/2) { pair.forEach(el=>el.classList.add('x')); break; }
    }
    // If the facts run longer than the text, hide lower rows (keep at least three)
    for (let i=FACT_LABELS.length-1; i>=3 && gap() < -20; i--) {
      const pair=L.querySelectorAll(`[data-b="${i}"]`); if(!pair.length) break;
      const h=pair[1].getBoundingClientRect().height;
      if (-gap() < h/2) break;
      pair.forEach(el=>el.classList.add('x'));
    }
  };
  birdRedraw = draw;
  draw();
}
let birdRedraw = null;
let rsT; window.addEventListener('resize', () => { clearTimeout(rsT); rsT=setTimeout(()=>{ if(!$('#modalBack').hidden && $('.birdcard') && birdRedraw) birdRedraw(); },150); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(()=>{ if(!$('#modalBack').hidden && $('.birdcard') && birdRedraw) birdRedraw(); });
function shrink(file){
  return new Promise(res=>{ const r=new FileReader(); r.onload=()=>{ const im=new Image(); im.onload=()=>{
    const s=Math.min(1,900/Math.max(im.width,im.height)), c=document.createElement('canvas'); c.width=im.width*s; c.height=im.height*s;
    c.getContext('2d').drawImage(im,0,0,c.width,c.height); res(c.toDataURL('image/jpeg',.82)); }; im.src=r.result; }; r.readAsDataURL(file); });
}
/* Clarity task tracking: time from page load until the visitor marks a new bird as found (sent once per visit) */
let taskSent = false;
function trackFound(){
  if (taskSent) return; taskSent = true;
  const s = performance.now()/1000;
  const bucket = s < 10 ? '0-10s' : s < 30 ? '10-30s' : s < 60 ? '30-60s' : '60s+';
  if (typeof window.clarity === 'function') { window.clarity('set','time_to_complete',bucket); window.clarity('event','completed'); }
}
function setFound(id, on){
  if(!S.loggedIn){ go('signin'); return; }
  const d = ds(); if(!d){ toast('No active data set'); return; }
  const was = d.found.includes(id);
  d.found = d.found.filter(x=>x!==id); if(on) d.found.push(id); save();
  if (on) { if(!was) trackFound(); toast(`${BIRDS[id].name} marked as found`); return; }
  if (!was) return;
  toast(`${BIRDS[id].name} removed from My Birds`, {label:'Undo', run:()=>{
    const dd=ds(); if(!dd) return;
    if(!dd.found.includes(id)) dd.found.push(id); save();
    const c=$('#bcChk'); if(c && !$('#modalBack').hidden) c.checked=true;
    if (location.hash==='#my-birds') myBirds(); else route(true);
    toast(`${BIRDS[id].name} is back in My Birds`);
  }});
}

/* ---------------- Sound (synthesized approximation) ---------------- */
let actx=null, playing=null;
function stopSound(){ if(playing){ try{ playing.forEach(n=>n.stop()); }catch(_){} playing=null; document.querySelectorAll('.playing').forEach(b=>{b.classList.remove('playing');b.textContent='Play Bird Sounds';}); } }
function playSong(id, btn){
  if (playing){ stopSound(); return; }
  try{ actx = actx || new (window.AudioContext||window.webkitAudioContext)(); actx.resume(); }catch(_){ toast('Audio isn’t available in this browser'); return; }
  const b=BIRDS[id], nodes=[]; let t=actx.currentTime+.05;
  if (b.drum){ for(let i=0;i<14;i++){ const o=actx.createOscillator(), g=actx.createGain(); o.type='triangle'; o.frequency.value=180;
      g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.5,t+.004); g.gain.exponentialRampToValueAtTime(.0001,t+.04);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t+.05); nodes.push(o); t+=.055; } t+=.35; }
  for (let rep=0; rep<2; rep++){
    b.song.forEach(([f1,f2,d,gap])=>{ const o=actx.createOscillator(), g=actx.createGain(); o.type=b.wave||'sine';
      o.frequency.setValueAtTime(f1,t); o.frequency.exponentialRampToValueAtTime(f2,t+d);
      const pk = (b.wave==='sawtooth'||b.wave==='square') ? .08 : .25;
      g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(pk,t+.02); g.gain.exponentialRampToValueAtTime(.0001,t+d);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t+d+.02); nodes.push(o); t+=d+gap; });
    t+=.5;
  }
  playing=nodes; btn.classList.add('playing'); btn.textContent='Stop Sounds';
  const n=$('#sndNote'); if(n) n.textContent='Playing a synthesized sketch of this bird’s call pattern. Real field recordings would play here in the finished app.';
  nodes[nodes.length-1].onended = () => { if(playing===nodes) stopSound(); };
}

/* ---------------- Global events ---------------- */
main.addEventListener('click', e => {
  const chk = e.target.closest('[data-found]');
  if (chk){ e.stopPropagation(); setFound(chk.dataset.found, chk.checked); if(location.hash==='#my-birds') myBirds(); else route(true); return; }
  const card = e.target.closest('[data-bird]');
  if (card) openBird(card.dataset.bird);
});
main.addEventListener('keydown', e => {
  const card = e.target.closest('[data-bird]');
  if (card && e.target===card && (e.key==='Enter'||e.key===' ')){ e.preventDefault(); openBird(card.dataset.bird); }
});
function closeMenus(){ $('#userMenu').hidden=true; $('#avatarBtn').setAttribute('aria-expanded','false'); $('#navLinks').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded','false'); }
$('#avatarBtn').onclick = e => { e.stopPropagation(); const m=$('#userMenu'); m.hidden=!m.hidden; $('#avatarBtn').setAttribute('aria-expanded',String(!m.hidden)); };
document.addEventListener('click', e => { if(!e.target.closest('.avatar-wrap')) { $('#userMenu').hidden=true; $('#avatarBtn').setAttribute('aria-expanded','false'); } });
$('#menuBtn').onclick = () => { const n=$('#navLinks'); n.classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded',String(n.classList.contains('open'))); };
$('#logoutBtn').onclick = () => { S.loggedIn=false; save(); toast('Logged out'); go('welcome'); };
window.addEventListener('hashchange', route);

applyPrefs();
route();
}
