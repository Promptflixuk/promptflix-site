// PromptFlix tropes: 9 per genre. Pick a genre, pick a trope, and a ready-made film in that trope plays.
// Each trope: [name, what it is]. Poster photos live in photos/tropes/<genre>-<slug>.jpg
window.TROPES = {
  horror: [
    ["Slasher", "A masked killer picks off a group one by one, until one survivor fights back."],
    ["Ghost Story", "A house where the dead never left, and they want the living gone."],
    ["Possession", "Something has got inside someone you love, and it's not letting go."],
    ["Cannibals", "Lost travellers find a welcoming family with a very particular diet."],
    ["Creature Feature", "Something big and hungry lives out there, and it's found the scent."],
    ["Zombies", "The dead are walking, and the survivors are running out of places to hide."],
    ["Vampires", "A charming stranger only comes out at night, and people keep going missing."],
    ["Cult", "A friendly village with smiling faces, strange rituals and no way out."],
    ["Witches", "An old curse wakes up in the woods, and it remembers every name."]
  ],
  thriller: [
    ["Heist", "A crew plans one last perfect job. Then the plan falls apart."],
    ["Conspiracy", "An ordinary person finds a secret that powerful people will kill to keep."],
    ["Stalker", "Someone is watching. They know your routine, your friends, your door code."],
    ["Kidnapping", "Someone has been taken, and the clock is ticking on the ransom."],
    ["Revenge", "They took everything from her. Now she's taking it back."],
    ["Mind Games", "Nothing is what it seems, and the hero starts doubting their own mind."],
    ["Spy", "Fake names, secret drops and a mission where no one can be trusted."],
    ["On the Run", "Wrongly accused and hunted, the hero has one night to clear their name."],
    ["Home Invasion", "Strangers break in at night, and the family must survive till morning."]
  ],
  comedy: [
    ["Buddy Comedy", "Two people who can't stand each other are stuck together for one wild job."],
    ["Wedding Disaster", "The big day, and absolutely everything goes wrong."],
    ["Fish Out of Water", "A city slicker lands somewhere they don't fit in at all."],
    ["Body Swap", "Two very different people wake up in each other's bodies."],
    ["Road Trip", "A long drive, a bad car and the worst possible travel companion."],
    ["Mistaken Identity", "Everyone thinks the hero is someone else, and they're too far in to say."],
    ["Office Chaos", "One terrible day at work, a big boss visit and a lie that keeps growing."],
    ["Mockumentary", "A film crew follows people who take themselves far too seriously."],
    ["Holiday Chaos", "A family holiday where the relatives, the rain and the hotel all go wrong."]
  ],
  romance: [
    ["Enemies to Lovers", "They can't stand each other. Until they can't stop thinking about each other."],
    ["Friends to Lovers", "Best friends for years. Then one moment changes everything."],
    ["Second Chance", "Old flames meet again years later, with one more shot at love."],
    ["Fake Dating", "A pretend relationship for one weekend. The feelings turn out to be real."],
    ["Forbidden Love", "Two people from worlds that should never meet fall for each other."],
    ["Holiday Romance", "A sunny escape, a stranger, and a love with a return ticket."],
    ["Love Triangle", "One heart, two people, and a choice that can't be undone."],
    ["Long Distance", "Miles apart, holding on through calls, letters and missed flights."],
    ["Opposites Attract", "A neat freak and a free spirit, thrown together and falling hard."]
  ],
  scifi: [
    ["Alien Invasion", "Ships fill the sky, and a handful of people must fight back."],
    ["Time Travel", "A trip to the past fixes one thing and breaks everything else."],
    ["Rogue AI", "The helpful machine everyone trusts has its own plans."],
    ["Lost in Space", "A crew stranded far from home, with the air running out."],
    ["First Contact", "A signal from the stars, and the first conversation with something not human."],
    ["Dystopia", "A perfect future city with one rule nobody dares to break."],
    ["Clones", "The hero meets someone with their face, their memories and their life."],
    ["Wasteland", "After the end of the world, survivors cross a ruined land to find hope."],
    ["Time Loop", "The same day, over and over, until the hero gets it right."]
  ],
  drama: [
    ["Family Secrets", "A family gathers, and an old secret finally comes out."],
    ["Coming of Age", "One summer that turns a teenager into who they'll become."],
    ["Courtroom", "One trial, one witness, and a verdict that changes lives."],
    ["Underdog", "A team nobody believes in gets one shot at the big game."],
    ["Rags to Riches", "From nothing to everything, and what it costs along the way."],
    ["Hospital", "One long night on a hospital ward where every choice matters."],
    ["Behind Bars", "Life inside prison, and the hope of getting out."],
    ["War Story", "Soldiers far from home, holding the line and holding on to each other."],
    ["Homecoming", "After years away, someone returns home to face what they left behind."]
  ],
  action: [
    ["One-Man Army", "One retired fighter against an entire gang, and they picked the wrong person."],
    ["Rescue Mission", "Get in, get the hostage, get out. Nothing goes to plan."],
    ["Bodyguard", "Protect the target at all costs, even when the target won't listen."],
    ["Martial Arts", "Fists, feet and honour in a fight-to-the-finish tournament."],
    ["Car Chase", "A getaway driver, a full tank and the whole city on their tail."],
    ["Siege", "Armed raiders take a tower, and one person inside fights back floor by floor."],
    ["Prison Break", "The guards, the walls, the plan, and one night to break out."],
    ["Disaster", "A storm, a quake or a flood, and a race to save the people trapped inside."],
    ["Bounty Hunter", "A hunter tracks a wanted target across a lawless land."]
  ],
  mystery: [
    ["Whodunit", "A body in a country house, a room full of suspects, and one of them did it."],
    ["Locked Room", "A crime in a room no one could get in or out of. So how?"],
    ["Noir Detective", "Rain, neon and a private eye who takes one case too many."],
    ["Cold Case", "A crime unsolved for decades, and a new clue that changes everything."],
    ["Amateur Sleuth", "An ordinary local who notices what the police miss."],
    ["Missing Person", "Someone vanished without a trace. Everyone is hiding something."],
    ["Snowed In", "Strangers trapped by a storm, and one of them is a killer."],
    ["Small Town Secrets", "A quiet town where everyone knows everyone, and someone lies."],
    ["Who Am I?", "The hero wakes with no memory and a trail of clues to their own past."]
  ],
  fantasy: [
    ["Chosen One", "An ordinary nobody learns they're destined to save the kingdom."],
    ["Epic Quest", "A band of heroes on a long journey to find something that can save the world."],
    ["Dragons", "Great winged beasts return, and someone must ride, tame or slay one."],
    ["Fairy Tale", "Enchanted castles, wicked spells and a wish that comes with a price."],
    ["Magic School", "A new student arrives at a school of spells, and trouble starts in the first week."],
    ["Portal World", "A hidden door leads to another world, and getting back isn't easy."],
    ["The Curse", "A spell of doom hangs over the land, and time is running out to break it."],
    ["Sword and Sorcery", "A wandering warrior, a sorcerer's tower and a sword with a mind of its own."],
    ["Myths and Gods", "Ancient gods walk among people, and a mortal is caught in their war."]
  ],
  anime: [
    ["Mecha", "A teenager is chosen to pilot a giant machine, and the war won't wait for them to be ready."],
    ["Magical Girl", "An ordinary girl gets a power she never asked for, and a city that needs it."],
    ["Isekai", "Someone wakes up in another world, with new rules and no way home."],
    ["Spirit World", "A child wanders into a world of spirits and must find the way back before forgetting her name."],
    ["Battle Tournament", "An underdog trains to beat rivals far stronger than them."],
    ["Slice of Life", "Small, warm days in a seaside town, where little moments mean everything."],
    ["Samurai", "A wandering swordsman with a past he can't outrun."],
    ["Cyberpunk", "Neon streets, hackers and a city run by machines."],
    ["School Romance", "Two students, one unsent letter and the last term before everything changes."]
  ],
  // Languages: each "trope" is a language. Picking one sets the film's language.
  foreign: [
    ["Spanish", "Your film spoken in Spanish."],
    ["French", "Your film spoken in French."],
    ["Italian", "Your film spoken in Italian."],
    ["Urdu", "Your film spoken in Urdu."],
    ["Punjabi", "Your film spoken in Punjabi."],
    ["Hindi", "Your film spoken in Hindi."],
    ["Arabic", "Your film spoken in Arabic."],
    ["Polish", "Your film spoken in Polish."],
    ["Japanese", "Your film spoken in Japanese."]
  ]
};

// Ready-made films for each trope, filled in as they're made: "genre/slug": ["films/genre/slug/1.mp4", ...]
// A random one plays when a viewer picks the trope.
window.TROPE_FILMS = window.TROPE_FILMS || {};
