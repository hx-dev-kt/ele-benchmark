import type { ItemSpec, PassageSet } from './readingBank.ts'
import type { Grade } from './types.ts'

const GRADE_2_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'Noah’s New Glasses',
      genre: 'Fiction',
      paragraphs: [
        'Noah could not see the board at school. The words looked fuzzy, so he squinted his eyes.',
        'The eye doctor gave Noah a pair of blue glasses. Noah liked how well he could see, but he was worried. "What if the kids laugh at me?" he asked Mom.',
        'The next day, Noah walked into class slowly. His friend Lily looked up. "Cool glasses!" she said. "Blue is my favorite color."',
        'Noah grinned. He sat down and looked at the board. Every word was sharp and clear. "Now I can read it all," he said.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What color were Noah’s new glasses?', answer: 'Blue', wrong: ['Red', 'Green', 'Black'], explanation: 'The eye doctor gave Noah "a pair of blue glasses."' },
      { difficulty: 2, skill: 'Problem', prompt: 'Why did Noah need glasses?', answer: 'He could not see the board clearly.', wrong: ['He wanted to look like Lily.', 'His old glasses broke.', 'His eyes hurt from the sun.'], explanation: 'Noah "could not see the board at school. The words looked fuzzy."' },
      { difficulty: 3, skill: 'Character feelings', prompt: 'How did Noah’s feelings change in the story?', answer: 'He went from worried to happy.', wrong: ['He went from happy to sad.', 'He went from angry to bored.', 'He felt scared the whole time.'], explanation: 'At first Noah worried the kids would laugh. After Lily liked his glasses, he grinned.' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'The Lopsided Snowman',
      genre: 'Fiction',
      paragraphs: [
        'There was a snowman contest at the park. Rosa and her brother Sam wanted to win.',
        'They rolled three big balls of snow. But the top ball was too big, and the snowman leaned to one side. Sam tried to fix it, but it still looked silly.',
        'Rosa laughed. "Let’s make it funny on purpose!" she said. They gave the snowman a floppy hat, a crooked carrot nose, and a big silly grin.',
        'The other snowmen were tall and neat. But everyone stopped to laugh at Rosa and Sam’s snowman. At the end, the judge gave them a ribbon for the Funniest Snowman!',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Where was the snowman contest?', answer: 'At the park', wrong: ['At school', 'In their yard', 'At the zoo'], explanation: 'The story begins, "There was a snowman contest at the park."' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'Why did the snowman lean to one side?', answer: 'The top ball was too big.', wrong: ['The sun melted it.', 'The wind blew it.', 'A dog bumped into it.'], explanation: '"The top ball was too big, and the snowman leaned to one side."' },
      { difficulty: 3, skill: 'Lesson', prompt: 'What lesson does the story teach?', answer: 'A mistake can turn into something good.', wrong: ['Only tall snowmen can win.', 'You should never laugh at a mistake.', 'Contests are never fun.'], explanation: 'The snowman came out lopsided, but Rosa made it funny on purpose, and it won a ribbon.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Spiders Spin Webs',
      genre: 'Nonfiction',
      paragraphs: [
        'Spiders are small animals with eight legs. Insects have six legs, so spiders are not insects.',
        'Many spiders spin webs. A spider makes thin threads called silk inside its body. The silk comes out of the back end of the spider.',
        'Some parts of a web are sticky. When a fly or moth hits the web, it gets stuck. The spider feels the web shake and comes to get its meal.',
        'Not all spiders make webs. Some spiders hide and jump on bugs instead. But all spiders can make silk.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'How many legs does a spider have?', answer: 'Eight', wrong: ['Six', 'Four', 'Ten'], explanation: 'The passage says, "Spiders are small animals with eight legs."' },
      { difficulty: 2, skill: 'Vocabulary in context', prompt: 'What is silk in this passage?', answer: 'Thin threads a spider makes', wrong: ['A kind of insect', 'The sticky part of a fly', 'A spider’s legs'], explanation: 'A spider "makes thin threads called silk inside its body."' },
      { difficulty: 3, skill: 'Text evidence', prompt: 'Which sentence explains how a spider knows something is in its web?', answer: 'The spider feels the web shake.', wrong: ['Spiders have eight legs.', 'Some spiders hide and jump on bugs.', 'The silk comes out of the back end.'], explanation: 'When a bug gets stuck, "the spider feels the web shake and comes to get its meal."' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Reading a Map',
      genre: 'Nonfiction',
      paragraphs: [
        'A map is a drawing of a place. It shows where things are, like streets, parks, and schools.',
        'Many maps have a key. The key tells what the small pictures on the map mean. A tiny tree might stand for a park. A small cross might stand for a hospital.',
        'Maps also have a compass rose. It shows the four directions: north, south, east, and west. North is often at the top of the map.',
        'People use maps to find their way. With a map, you can plan the best way to get to a new place.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'What is a map?', answer: 'A drawing of a place', wrong: ['A list of names', 'A kind of compass', 'A story about a trip'], explanation: 'The passage begins, "A map is a drawing of a place."' },
      { difficulty: 2, skill: 'Text features', prompt: 'What does a map key tell you?', answer: 'What the small pictures on the map mean', wrong: ['Which way is north', 'How old the map is', 'Who drew the map'], explanation: '"The key tells what the small pictures on the map mean."' },
      { difficulty: 3, skill: 'Author’s purpose', prompt: 'Why did the author write this passage?', answer: 'To teach how maps help people find their way', wrong: ['To tell a story about getting lost', 'To get you to draw a picture', 'To explain how to build a hospital'], explanation: 'The passage explains the parts of a map and how people use maps to find their way.' },
    ],
  },
]

const GRADE_3_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'Abuela’s Quilt',
      genre: 'Fiction',
      paragraphs: [
        'Every winter, Lucia slept under the quilt that her abuela had made. It was covered with squares of cloth in every color.',
        'One night, Lucia pointed to a yellow square with tiny flowers. "Where did this one come from?" she asked.',
        'Abuela smiled. "That was from your mother’s first dress," she said. She pointed to a blue square. "And this was from your grandfather’s favorite shirt." Each square had a story.',
        'Lucia looked at the quilt in a new way. It was not just a blanket. It was full of memories of her family.',
        'The next day, Lucia found the purple T-shirt she wore on her first day of school. It was too small now. "Abuela," she asked, "can we add a square from this?" Abuela hugged her. "Now your story will be part of the quilt, too."',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Where did the yellow square come from?', answer: 'Lucia’s mother’s first dress', wrong: ['Grandfather’s favorite shirt', 'Lucia’s purple T-shirt', 'A store in town'], explanation: 'Abuela said the yellow square "was from your mother’s first dress."' },
      { difficulty: 2, skill: 'Inference', prompt: 'Why did Lucia want to add her purple T-shirt to the quilt?', answer: 'She wanted her own story to be part of the quilt.', wrong: ['She did not like the color purple.', 'She wanted to throw it away.', 'The quilt had a hole in it.'], explanation: 'Lucia learned each square had a family story, and the shirt was from her own first day of school.' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the theme of the story?', answer: 'Objects can hold special family memories.', wrong: ['Old clothes should be thrown away.', 'Quilts keep you warm in winter.', 'It is hard to learn to sew.'], explanation: 'Lucia realized the quilt "was full of memories of her family."' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'The Boy Who Cried Wolf',
      genre: 'Fiction',
      paragraphs: [
        'Long ago, a shepherd boy watched over the village sheep on a hill. The days were long and quiet, and the boy was bored.',
        'One day, he had an idea for some fun. "Wolf! Wolf!" he shouted. "A wolf is chasing the sheep!" The villagers dropped their work and ran up the hill to help. But there was no wolf. The boy laughed at them.',
        'A few days later, he did the same thing. Again, the villagers came running. Again, there was no wolf. This time, the villagers were angry. "Do not cry wolf when there is no wolf," they warned.',
        'Then one evening, a real wolf crept out of the woods. "Wolf! Wolf!" the boy screamed. "Please help!" But the villagers thought he was tricking them again, so nobody came.',
        'The wolf scattered the sheep, and the boy learned a hard lesson.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Why did the boy shout "Wolf!" the first time?', answer: 'He was bored and wanted some fun.', wrong: ['He saw a real wolf.', 'He was lost in the woods.', 'He wanted to sell a sheep.'], explanation: 'The boy "was bored" and "had an idea for some fun." There was no wolf.' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'Why did nobody come when the real wolf appeared?', answer: 'The villagers thought he was tricking them again.', wrong: ['The villagers were asleep.', 'The boy did not shout loud enough.', 'The villagers were afraid of wolves.'], explanation: '"The villagers thought he was tricking them again, so nobody came."' },
      { difficulty: 3, skill: 'Moral', prompt: 'What is the moral of this fable?', answer: 'If you tell lies, people may not believe you when you tell the truth.', wrong: ['Wolves are dangerous animals.', 'It is fun to play tricks on others.', 'Sheep should not be left on a hill.'], explanation: 'The boy lied twice, so when he told the truth, no one believed him.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Mountains of Fire',
      genre: 'Nonfiction',
      paragraphs: [
        'A volcano is an opening in the earth where hot, melted rock comes out. Deep underground, it is so hot that rock melts. This melted rock is called magma.',
        'Sometimes magma pushes up through cracks in the earth. When it bursts out of a volcano, we say the volcano erupts. Once magma reaches the surface, it is called lava.',
        'Lava can be hotter than 2,000 degrees Fahrenheit. It glows red and orange as it flows down the side of the volcano. As it cools, it turns into hard, dark rock.',
        'Over many years, layers of cooled lava can build a mountain. The islands of Hawaii were made this way. Scientists study volcanoes so they can warn people before an eruption.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Vocabulary in context', prompt: 'What is magma?', answer: 'Melted rock deep underground', wrong: ['Hard, dark rock', 'Ash in the sky', 'A kind of mountain'], explanation: 'Deep underground, rock melts. "This melted rock is called magma."' },
      { difficulty: 2, skill: 'Compare ideas', prompt: 'What is the difference between magma and lava?', answer: 'Lava is magma that has reached the surface.', wrong: ['Lava is colder than ice.', 'Magma is found only in Hawaii.', 'Magma is a kind of hard rock.'], explanation: '"Once magma reaches the surface, it is called lava."' },
      { difficulty: 3, skill: 'Cause and effect', prompt: 'How were the islands of Hawaii formed?', answer: 'Layers of cooled lava built up over many years.', wrong: ['Scientists built them.', 'Waves piled up sand.', 'Magma froze in the ocean in one day.'], explanation: '"Over many years, layers of cooled lava can build a mountain. The islands of Hawaii were made this way."' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'George Washington Carver, Plant Doctor',
      genre: 'Nonfiction',
      paragraphs: [
        'George Washington Carver was born into slavery in Missouri around 1864. As a boy, he loved plants. He grew a small garden and helped neighbors care for sick plants. People called him the "plant doctor."',
        'George worked hard to go to school, even when many schools would not let Black students in. He went to college and became an expert on plants and soil.',
        'Later, he taught at the Tuskegee Institute in Alabama. Many farmers there grew cotton year after year. Growing only cotton wore out the soil, so crops grew poorly.',
        'Carver told farmers to take turns with their crops. He showed them that planting peanuts helps put good things back into the soil. To help farmers sell their peanuts, he found hundreds of ways to use them, from foods to dyes and soap.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'What did people call George Washington Carver when he was a boy?', answer: 'The plant doctor', wrong: ['The peanut king', 'The cotton farmer', 'The soil teacher'], explanation: 'He helped neighbors with sick plants, so "people called him the plant doctor."' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'Why did crops grow poorly on many farms in Alabama?', answer: 'Growing only cotton wore out the soil.', wrong: ['There was too much rain.', 'The farmers planted peanuts.', 'Bugs ate all the plants.'], explanation: '"Growing only cotton wore out the soil, so crops grew poorly."' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'George Washington Carver used his love of plants to help farmers.', wrong: ['Cotton is the best crop to grow.', 'Alabama is a state in the South.', 'Peanuts can be made into soap.'], explanation: 'The passage tells how Carver’s love of plants led him to teach farmers better ways to grow crops.' },
    ],
  },
]

const GRADE_2_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Rhyming words', prompt: 'Which word rhymes with king?', answer: 'ring', wrong: ['kick', 'kind', 'cane'], explanation: 'King and ring both end with the -ing sound.' },
  { difficulty: 1, skill: 'Compound words', prompt: 'Which word is a compound word?', answer: 'cupcake', wrong: ['carrot', 'kitten', 'paper'], explanation: 'Cupcake is made of two words: cup + cake.' },
  { difficulty: 1, skill: 'Antonyms', prompt: 'Which word means the opposite of fast?', answer: 'slow', wrong: ['quick', 'tall', 'red'], explanation: 'Fast means moving with speed. Slow means not moving with speed.' },
  { difficulty: 2, skill: 'Contractions', prompt: 'What does the word isn’t mean?', answer: 'is not', wrong: ['it not', 'is it', 'was not'], explanation: 'Isn’t is a short way to write "is not."' },
  { difficulty: 2, skill: 'Plurals', prompt: 'Which word means more than one mouse?', answer: 'mice', wrong: ['mouses', 'mousees', 'mices'], explanation: 'Mouse has a special plural. More than one mouse is mice.' },
  { difficulty: 2, skill: 'Prefixes', prompt: 'What does the word unsafe mean?', answer: 'not safe', wrong: ['very safe', 'safe again', 'safe before'], explanation: 'The prefix un- means "not," so unsafe means not safe.' },
  { difficulty: 2, skill: 'Syllables', prompt: 'Which word has only one syllable?', answer: 'jump', wrong: ['happy', 'window', 'basket'], explanation: 'Jump has one beat. Hap-py, win-dow, and bas-ket each have two.' },
  { difficulty: 3, skill: 'Suffixes', prompt: 'Which word means "the most tall"?', answer: 'tallest', wrong: ['taller', 'tall', 'tallness'], explanation: 'The suffix -est means "the most," so tallest means the most tall.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'Dad will fly to Ohio on a plane. Which sentence uses fly the same way?', answer: 'Birds fly south in the winter.', wrong: ['A fly landed on my sandwich.', 'The fly buzzed around the room.', 'I shooed the fly away.'], explanation: 'In both sentences, fly means to move through the air.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'Mia was furious when her little brother broke her toy, and she stomped out of the room. What does furious mean?', answer: 'very angry', wrong: ['very happy', 'very sleepy', 'very cold'], explanation: 'A broken toy and stomping out of the room are clues that Mia was very angry.' },
]

const GRADE_3_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Prefixes', prompt: 'What does the word misbehave mean?', answer: 'to behave badly', wrong: ['to behave well', 'to behave again', 'to behave before'], explanation: 'The prefix mis- means "badly" or "wrongly," so misbehave means to behave badly.' },
  { difficulty: 1, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? I have ___ apples in my lunch bag.', answer: 'two', wrong: ['to', 'too', 'tow'], explanation: 'Two is the number 2.' },
  { difficulty: 1, skill: 'Synonyms', prompt: 'Which word means about the same as smart?', answer: 'clever', wrong: ['silly', 'slow', 'tired'], explanation: 'Smart and clever both mean quick to learn and understand.' },
  { difficulty: 2, skill: 'Suffixes', prompt: 'What does the word joyful mean?', answer: 'full of joy', wrong: ['without joy', 'joy again', 'not joy'], explanation: 'The suffix -ful means "full of," so joyful means full of joy.' },
  { difficulty: 2, skill: 'Root words', prompt: 'What is the root word in rebuilding?', answer: 'build', wrong: ['re', 'building', 'ing'], explanation: 'Rebuilding is re- + build + -ing. The root word is build.' },
  { difficulty: 2, skill: 'Antonyms', prompt: 'Which word is the opposite of rough?', answer: 'smooth', wrong: ['hard', 'bumpy', 'sharp'], explanation: 'Rough means bumpy and uneven. Smooth is the opposite.' },
  { difficulty: 2, skill: 'Dictionary skills', prompt: 'The guide words on a dictionary page are sand and seal. Which word would be on that page?', answer: 'scarf', wrong: ['shell', 'sun', 'rabbit'], explanation: 'Scarf comes after sand and before seal in ABC order: sa, sc, se.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'We sat on the bank of the river and watched the ducks. What does bank mean in this sentence?', answer: 'the land along the side of a river', wrong: ['a place to keep money', 'to save money', 'a kind of boat'], explanation: 'The sentence is about a river and ducks, so bank means the land beside the river.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'The stray dog was so filthy that we gave it a bath right away. What does filthy mean?', answer: 'very dirty', wrong: ['very hungry', 'very small', 'very happy'], explanation: 'Giving the dog a bath right away is a clue that it was very dirty.' },
  { difficulty: 3, skill: 'Figurative language', prompt: 'Liam stayed home from school because he was feeling under the weather. What does this mean?', answer: 'He felt sick.', wrong: ['He was standing in the rain.', 'He felt very happy.', 'He was cold outside.'], explanation: '"Under the weather" is an idiom that means feeling sick.' },
]

export const SET_F_PASSAGES: Record<Grade, PassageSet[]> = { 2: GRADE_2_PASSAGES, 3: GRADE_3_PASSAGES }
export const SET_F_WORDS: Record<Grade, ItemSpec[]> = { 2: GRADE_2_WORDS, 3: GRADE_3_WORDS }
