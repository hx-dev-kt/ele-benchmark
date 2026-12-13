import type { ItemSpec, PassageSet } from './readingBank.ts'
import type { Grade } from './types.ts'

const GRADE_2_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Rainy Day Fort',
      genre: 'Fiction',
      paragraphs: [
        'Sam and his sister Mia wanted to go to the beach. They packed a pail, a shovel, and a big red ball.',
        'Then dark clouds filled the sky. Rain tapped on the window. "Now we can’t go," Sam said, and he sat on the rug with a frown.',
        'Mia had an idea. She pulled blankets off the bed and draped them over two chairs. "Let’s build a fort!" she said.',
        'Sam and Mia crawled inside with a flashlight and a stack of books. They read stories and listened to the rain. "This is the best day," Sam said with a grin.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Where did Sam and Mia want to go?', answer: 'To the beach', wrong: ['To the park', 'To the store', 'To school'], explanation: 'The story says, "Sam and his sister Mia wanted to go to the beach."' },
      { difficulty: 2, skill: 'Problem and solution', prompt: 'What did Mia do to fix the rainy day problem?', answer: 'She built a blanket fort.', wrong: ['She went to the beach.', 'She played with the ball.', 'She took a long nap.'], explanation: 'Mia draped blankets over two chairs and said, "Let’s build a fort!"' },
      { difficulty: 3, skill: 'Character change', prompt: 'How did Sam’s feelings change in the story?', answer: 'He went from sad to happy.', wrong: ['He went from happy to sad.', 'He went from happy to scared.', 'He was angry the whole time.'], explanation: 'Sam frowned when it rained, but at the end he grinned and said, "This is the best day."' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'Where Is Pepper?',
      genre: 'Fiction',
      paragraphs: [
        'Pepper was Leo’s new puppy. She had black fur and one white paw.',
        'One morning, Leo could not find Pepper. She was not in her bed. She was not by her food bowl. Leo felt his heart beat fast.',
        'Then Leo saw small, muddy paw prints on the kitchen floor. He followed them out the back door and across the yard.',
        'The paw prints stopped at the porch. Leo looked under the steps. There was Pepper, chewing on his lost sock! Leo laughed and picked her up.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Who is Pepper?', answer: 'Leo’s new puppy', wrong: ['Leo’s little sister', 'Leo’s pet cat', 'Leo’s best friend'], explanation: 'The first sentence says, "Pepper was Leo’s new puppy."' },
      { difficulty: 2, skill: 'Story clues', prompt: 'What helped Leo find Pepper?', answer: 'Muddy paw prints', wrong: ['A loud bark', 'Her food bowl', 'A white sock'], explanation: 'Leo saw muddy paw prints and followed them to the porch.' },
      { difficulty: 3, skill: 'Character feelings', prompt: 'Why did Leo’s heart beat fast?', answer: 'He was worried about Pepper.', wrong: ['He was running a race.', 'He was angry at Pepper.', 'He was excited to eat.'], explanation: 'Leo could not find his puppy anywhere, so he was worried.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Penguin Dads',
      genre: 'Nonfiction',
      paragraphs: [
        'Penguins are birds, but they cannot fly. They use their wings like flippers to swim fast in the cold sea.',
        'Emperor penguins live where it is very cold and icy. The mother penguin lays one egg. Then she goes to the sea to find food.',
        'The father penguin keeps the egg on top of his feet. A warm flap of skin covers the egg like a blanket. He stands still for about two months and does not eat.',
        'When the mother comes back, the chick has hatched. Now she feeds the chick, and the father goes to the sea to eat.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'What do penguins use their wings for?', answer: 'To swim', wrong: ['To fly', 'To dig', 'To climb'], explanation: 'The passage says they use their wings like flippers to swim fast.' },
      { difficulty: 2, skill: 'Main idea', prompt: 'What is this passage mostly about?', answer: 'How penguin dads care for eggs', wrong: ['Why penguins cannot fly', 'What fish live in the sea', 'How to keep warm in winter'], explanation: 'Most of the passage tells how the father penguin keeps the egg safe and warm.' },
      { difficulty: 3, skill: 'Reasons in text', prompt: 'Why does the father penguin keep the egg on his feet?', answer: 'To keep it warm and off the ice', wrong: ['To help it learn to swim', 'To hide it from the mother', 'To make it hatch faster'], explanation: 'A warm flap of skin covers the egg "like a blanket" while it sits on his feet.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'How to Plant a Bean',
      genre: 'Nonfiction',
      paragraphs: [
        'You can grow your own bean plant. All you need is a cup, some soil, a bean seed, and water.',
        'First, fill the cup with soil. Next, use your finger to poke a small hole. Then drop the seed in the hole and cover it with soil.',
        'After that, give the soil a little water. Put the cup in a sunny window.',
        'In about a week, a tiny green sprout will push up through the soil. The sprout will grow into a bean plant with leaves.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'Where should you put the cup?', answer: 'In a sunny window', wrong: ['In a dark closet', 'In the bathtub', 'Under the bed'], explanation: 'The passage says, "Put the cup in a sunny window."' },
      { difficulty: 2, skill: 'Sequence', prompt: 'What do you do right after you poke a hole?', answer: 'Drop the seed in the hole.', wrong: ['Fill the cup with soil.', 'Put the cup in a window.', 'Wait for a sprout.'], explanation: '"Then drop the seed in the hole and cover it with soil."' },
      { difficulty: 3, skill: 'Vocabulary in context', prompt: 'What is a sprout?', answer: 'A new little plant', wrong: ['A kind of cup', 'A drop of water', 'A large bean'], explanation: 'The tiny green sprout pushes up and "will grow into a bean plant."' },
    ],
  },
]

const GRADE_3_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Slow Lemonade Stand',
      genre: 'Fiction',
      paragraphs: [
        'Ava and her cousin Leo set up a lemonade stand on a hot Saturday. They made a bright sign and waited. An hour passed, and they sold only two cups.',
        'Leo wanted to quit. "Nobody wants lemonade today," he grumbled. Ava watched the sidewalk. Many people walked by with dogs, and the dogs were panting in the heat.',
        '"I have an idea," Ava said. She filled a big bowl with cool water and set it next to the stand. She added a new sign: "Free Water for Dogs!"',
        'Soon dogs were lapping up the water, and their owners stopped to buy lemonade. By lunchtime, the pitcher was empty. Leo grinned. "You noticed what people needed," he said.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Problem', prompt: 'What problem did Ava and Leo have at first?', answer: 'They were not selling much lemonade.', wrong: ['They ran out of cups.', 'Their sign blew away.', 'It started to rain.'], explanation: 'After an hour, "they sold only two cups."' },
      { difficulty: 2, skill: 'Character traits', prompt: 'Which word best describes Ava?', answer: 'Clever', wrong: ['Grumpy', 'Careless', 'Lazy'], explanation: 'Ava watched carefully and thought of a smart way to bring in customers.' },
      { difficulty: 3, skill: 'Theme', prompt: 'What lesson does the story teach?', answer: 'Paying attention to others can help solve a problem.', wrong: ['It is best to quit when things are hard.', 'Dogs do not like hot weather.', 'Lemonade is better than water.'], explanation: 'Leo says Ava "noticed what people needed," and that solved their problem.' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'The Extra Dollar',
      genre: 'Fiction',
      paragraphs: [
        'Marcus saved his money for weeks to buy a new comic book. At the store, he paid the clerk and counted his change on the way out. He had one dollar too many.',
        'Marcus stopped on the sidewalk. One more dollar meant he could buy a pack of gum. But the clerk had made a mistake, and she might get in trouble.',
        'Marcus walked back inside. "I think you gave me too much change," he said, holding out the dollar.',
        'The clerk smiled and thanked him. "Not many people would come back," she said. She handed him a free bookmark with a superhero on it. Marcus walked home feeling proud.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What did Marcus buy at the store?', answer: 'A comic book', wrong: ['A pack of gum', 'A bookmark', 'A toy car'], explanation: 'Marcus saved his money "to buy a new comic book."' },
      { difficulty: 2, skill: 'Character motivation', prompt: 'Why did Marcus give the dollar back?', answer: 'He did not want the clerk to get in trouble.', wrong: ['He wanted a free bookmark.', 'He did not like gum.', 'His mom told him to.'], explanation: 'Marcus thought the clerk "might get in trouble" for her mistake.' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the most important message of the story?', answer: 'Being honest is the right thing to do.', wrong: ['Always count your money twice.', 'Comic books cost too much.', 'Stores give away free prizes.'], explanation: 'Marcus chose to return the money and felt proud, which shows honesty matters.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Sea Turtles Find the Sea',
      genre: 'Nonfiction',
      paragraphs: [
        'A mother sea turtle crawls onto a sandy beach at night. She digs a deep hole and lays about one hundred eggs. Then she covers them with sand and swims back to the ocean.',
        'About two months later, the baby turtles hatch. They dig their way up and out of the sand, most often at night when it is cool and dark.',
        'The babies need to find the sea right away. They crawl toward the brightest light. On a natural beach, that light is the moon shining on the water.',
        'Bright lights from homes and streets can trick the babies, so they crawl the wrong way. That is why many beach towns ask people to turn off outdoor lights while baby turtles hatch.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'Where does a mother sea turtle lay her eggs?', answer: 'In a hole on a sandy beach', wrong: ['On a rock in the ocean', 'In a nest in a tree', 'Under a log by a pond'], explanation: 'She "digs a deep hole" on a sandy beach and lays her eggs there.' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'What can happen when baby turtles see bright lights from homes?', answer: 'They crawl the wrong way.', wrong: ['They hatch more quickly.', 'They swim faster in the sea.', 'They dig back into the sand.'], explanation: 'The passage says bright lights "can trick the babies, so they crawl the wrong way."' },
      { difficulty: 3, skill: 'Explain using text', prompt: 'Why do some beach towns ask people to turn off outdoor lights?', answer: 'So baby turtles can follow the moonlight to the sea', wrong: ['So people can see the stars', 'So the mother turtles can sleep', 'So the sand stays cool at night'], explanation: 'Baby turtles crawl toward the brightest light, which should be the moon on the water.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'The Water Cycle',
      genre: 'Nonfiction',
      paragraphs: [
        'The water you drink today may have once been part of an ocean, a cloud, or even a snowflake. That is because water moves around Earth in a cycle that never stops.',
        'First, the sun warms water in oceans, lakes, and puddles. Some of the water turns into a gas called water vapor and rises into the air. This is called evaporation.',
        'Next, the water vapor cools high in the sky. It turns back into tiny drops of water that join together to form clouds.',
        'When the drops in a cloud get too big and heavy, they fall to the ground as rain or snow. The water runs into rivers, lakes, and oceans. Then the cycle starts all over again.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'What warms the water to start the water cycle?', answer: 'The sun', wrong: ['The wind', 'The clouds', 'The moon'], explanation: '"First, the sun warms water in oceans, lakes, and puddles."' },
      { difficulty: 2, skill: 'Vocabulary in context', prompt: 'What is evaporation?', answer: 'When water turns into a gas and rises', wrong: ['When rain falls from a cloud', 'When rivers flow into lakes', 'When snow melts in the sun'], explanation: 'The passage says water turns into a gas and rises. "This is called evaporation."' },
      { difficulty: 3, skill: 'Sequence', prompt: 'What happens right before rain falls from a cloud?', answer: 'The drops in the cloud get big and heavy.', wrong: ['The sun warms the ocean.', 'Water runs into the rivers.', 'Water vapor rises into the air.'], explanation: '"When the drops in a cloud get too big and heavy, they fall to the ground as rain or snow."' },
    ],
  },
]

const GRADE_2_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Rhyming words', prompt: 'Which word rhymes with cake?', answer: 'lake', wrong: ['cat', 'kite', 'cup'], explanation: 'Cake and lake both end with the -ake sound.' },
  { difficulty: 1, skill: 'Compound words', prompt: 'Which word is a compound word?', answer: 'rainbow', wrong: ['rabbit', 'yellow', 'window'], explanation: 'Rainbow is made of two words: rain + bow.' },
  { difficulty: 1, skill: 'Antonyms', prompt: 'Which word means the opposite of empty?', answer: 'full', wrong: ['open', 'tall', 'clean'], explanation: 'Empty means nothing is inside. Full means it cannot hold any more.' },
  { difficulty: 2, skill: 'Contractions', prompt: 'What does the word we’ll mean?', answer: 'we will', wrong: ['we all', 'we are', 'we would'], explanation: 'We’ll is a short way to write "we will."' },
  { difficulty: 2, skill: 'Plurals', prompt: 'Which word means more than one box?', answer: 'boxes', wrong: ['boxs', 'boxies', 'boxen'], explanation: 'Add -es to words that end in x, so box becomes boxes.' },
  { difficulty: 2, skill: 'Prefixes', prompt: 'What does the word retell mean?', answer: 'tell again', wrong: ['not tell', 'tell before', 'tell badly'], explanation: 'The prefix re- means "again," so retell means tell again.' },
  { difficulty: 2, skill: 'Synonyms', prompt: 'Ana was glad to see her friend. Which word means almost the same as glad?', answer: 'happy', wrong: ['sad', 'sleepy', 'late'], explanation: 'Glad and happy both mean feeling good.' },
  { difficulty: 3, skill: 'Suffixes', prompt: 'What is a painter?', answer: 'a person who paints', wrong: ['a can of paint', 'a kind of brush', 'a wet painting'], explanation: 'The suffix -er can mean "a person who," so a painter is a person who paints.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'Mom wears a gold ring on her finger. Which sentence uses ring the same way?', answer: 'Grandma gave me a shiny ring.', wrong: ['I heard the phone ring.', 'The bell will ring at noon.', 'Please ring the doorbell.'], explanation: 'In both sentences, ring means jewelry worn on a finger.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'My socks got soggy when I stepped in the big puddle. What does soggy mean?', answer: 'very wet', wrong: ['very warm', 'very small', 'very clean'], explanation: 'Stepping in a puddle would make socks very wet.' },
]

const GRADE_3_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Prefixes', prompt: 'What does the word preheat mean?', answer: 'heat before', wrong: ['heat again', 'not heat', 'heat too much'], explanation: 'The prefix pre- means "before," so preheat means heat before.' },
  { difficulty: 1, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? I ate ___ much pizza at the party.', answer: 'too', wrong: ['to', 'two', 'toe'], explanation: 'Too means "more than enough."' },
  { difficulty: 1, skill: 'Synonyms', prompt: 'Which word means about the same as enormous?', answer: 'huge', wrong: ['tiny', 'quick', 'noisy'], explanation: 'Enormous and huge both mean very big.' },
  { difficulty: 2, skill: 'Suffixes', prompt: 'What does the word washable mean?', answer: 'able to be washed', wrong: ['washed before', 'not washed', 'full of water'], explanation: 'The suffix -able means "able to be."' },
  { difficulty: 2, skill: 'Root words', prompt: 'What is the root word in unbreakable?', answer: 'break', wrong: ['un', 'able', 'reak'], explanation: 'Unbreakable is un- + break + -able. The root word is break.' },
  { difficulty: 2, skill: 'Antonyms', prompt: 'Which word is the opposite of generous?', answer: 'selfish', wrong: ['kind', 'giving', 'helpful'], explanation: 'Generous means happy to share. Selfish means not wanting to share.' },
  { difficulty: 2, skill: 'Dictionary skills', prompt: 'Which list of words is in ABC order?', answer: 'cabin, candle, cave', wrong: ['candle, cabin, cave', 'cave, cabin, candle', 'cabin, cave, candle'], explanation: 'Look at the third letter: b comes before n, and n comes before v.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'The box was so light that I could lift it with one finger. What does light mean in this sentence?', answer: 'not heavy', wrong: ['bright, not dark', 'a lamp in a room', 'to start a fire'], explanation: 'Lifting the box with one finger shows it was not heavy.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'After staying up late, Priya felt drowsy and kept yawning in class. What does drowsy mean?', answer: 'sleepy', wrong: ['hungry', 'excited', 'angry'], explanation: 'Staying up late and yawning are clues that Priya was sleepy.' },
  { difficulty: 3, skill: 'Figurative language', prompt: 'Jon said the spelling test was "a piece of cake." What did he mean?', answer: 'The test was very easy.', wrong: ['The test was about food.', 'He ate cake after the test.', 'The test was very long.'], explanation: '"A piece of cake" is an idiom that means something is very easy.' },
]

export const SET_B_PASSAGES: Record<Grade, PassageSet[]> = { 2: GRADE_2_PASSAGES, 3: GRADE_3_PASSAGES }
export const SET_B_WORDS: Record<Grade, ItemSpec[]> = { 2: GRADE_2_WORDS, 3: GRADE_3_WORDS }
