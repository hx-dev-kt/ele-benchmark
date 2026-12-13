import type { ItemSpec, PassageSet } from './readingBank.ts'
import type { Grade } from './types.ts'

// Set G carries extra difficulty-3 items so a strong reader can stay at the top level for a whole test.

const GRADE_2_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Missing Library Book',
      genre: 'Fiction',
      paragraphs: [
        'Jada loved her library book about sharks. She read it every night before bed. On Friday, it was due back at the library.',
        'But on Friday morning, the book was gone. Jada looked under her bed. She looked in her backpack. She even looked in the toy box. It was not there.',
        'Jada felt her face get hot. "Mom, I lost my library book," she said in a small voice. Mom gave her a hug. "Let’s think," Mom said. "Where did you read it last?"',
        'Jada closed her eyes. "In the car!" she said. They ran outside. The book was on the back seat, next to her baby brother’s car seat.',
        'At the library, Jada gave the book to Mr. Lee. "Next time, I will keep it on my shelf," she said.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What was Jada’s library book about?', answer: 'Sharks', wrong: ['Snakes', 'Space', 'Horses'], explanation: 'The story says, "Jada loved her library book about sharks."' },
      { difficulty: 2, skill: 'Sequence', prompt: 'Where did Jada look first for her book?', answer: 'Under her bed', wrong: ['In the car', 'In the toy box', 'In her backpack'], explanation: 'The first place Jada looked was under her bed. Then she looked in her backpack and the toy box.' },
      { difficulty: 3, skill: 'Inference', prompt: 'Jada "felt her face get hot" and spoke "in a small voice." What do these clues show?', answer: 'She was upset and worried.', wrong: ['She was sick with a fever.', 'She was proud of herself.', 'She was angry at Mom.'], explanation: 'Jada had just lost her library book. A hot face and a small voice show she felt upset and worried.' },
      { difficulty: 3, skill: 'Problem and solution', prompt: 'How was Jada’s problem solved?', answer: 'Mom helped her think about where she read the book last.', wrong: ['Mr. Lee found the book at the library.', 'Jada bought a new book at the store.', 'Her baby brother gave the book back.'], explanation: 'Mom asked, "Where did you read it last?" That helped Jada remember the car, where she found the book.' },
      { difficulty: 3, skill: 'Lesson', prompt: 'What did Jada learn in the story?', answer: 'To keep her library book in one safe place', wrong: ['To stop reading at night', 'That sharks are scary', 'That the library is closed on Friday'], explanation: 'At the end, Jada says, "Next time, I will keep it on my shelf."' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'The Quiet Drum',
      genre: 'Fiction',
      paragraphs: [
        'Leo got a drum for his birthday. He loved to bang it as loud as he could. Boom! Boom! Boom!',
        'One day, his baby sister Ava was taking a nap. Leo wanted to play his drum. "Not now, Leo," Dad whispered. "Ava is sleeping."',
        'Leo frowned and crossed his arms. Then he had an idea. He got two soft socks and pulled them over his drumsticks.',
        'Leo tapped the drum. Pat, pat, pat. It was so quiet that Ava did not wake up. Dad smiled and gave Leo a thumbs-up.',
        'When Ava woke up, Leo took the socks off. He played a loud song, and Ava clapped her hands.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What did Leo get for his birthday?', answer: 'A drum', wrong: ['A guitar', 'A bike', 'A pair of socks'], explanation: 'The story begins, "Leo got a drum for his birthday."' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'Why did Dad say, "Not now, Leo"?', answer: 'Ava was taking a nap.', wrong: ['It was time for dinner.', 'The drum was broken.', 'Leo had homework to do.'], explanation: 'Dad whispered, "Ava is sleeping."' },
      { difficulty: 3, skill: 'Inference', prompt: '"Leo frowned and crossed his arms." What does this tell you about Leo?', answer: 'He was unhappy that he could not play.', wrong: ['He was cold.', 'He was proud of his drum.', 'He was ready for a nap.'], explanation: 'Leo had just been told he could not play his drum. Frowning and crossing his arms show he was unhappy.' },
      { difficulty: 3, skill: 'Problem and solution', prompt: 'How did Leo solve his problem?', answer: 'He put socks on his drumsticks to play softly.', wrong: ['He took his drum outside.', 'He waited until bedtime.', 'He gave his drum to Ava.'], explanation: 'Leo "pulled them over his drumsticks," and his playing was so quiet that Ava did not wake up.' },
      { difficulty: 3, skill: 'Character traits', prompt: 'Which word best describes Leo in this story?', answer: 'Clever', wrong: ['Lazy', 'Mean', 'Scared'], explanation: 'Leo thought of a smart way to play his drum without waking his sister.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'How Frogs Grow',
      genre: 'Nonfiction',
      paragraphs: [
        'A frog’s life starts in the water. A mother frog lays many eggs in a pond. The eggs are soft and look like clear jelly with tiny black dots.',
        'After a few days, tadpoles hatch from the eggs. A tadpole has a long tail and no legs. It lives under the water and breathes with gills, just like a fish.',
        'Slowly, the tadpole changes. First, it grows back legs. Next, it grows front legs. Then its tail gets shorter and shorter.',
        'At last, the tadpole is a young frog. Now it has lungs and can breathe air. It hops out of the pond to live on land.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'Where does a frog’s life start?', answer: 'In the water', wrong: ['In a tree', 'Under a rock', 'In a nest'], explanation: 'The passage begins, "A frog’s life starts in the water."' },
      { difficulty: 2, skill: 'Vocabulary in context', prompt: 'What is a tadpole?', answer: 'A baby frog with a tail that lives in water', wrong: ['A frog egg that looks like jelly', 'A kind of fish with legs', 'A grown-up frog that lives on land'], explanation: 'Tadpoles hatch from frog eggs. A tadpole "has a long tail" and "lives under the water."' },
      { difficulty: 3, skill: 'Sequence', prompt: 'What happens right after a tadpole grows back legs?', answer: 'It grows front legs.', wrong: ['It hatches from an egg.', 'Its tail gets longer.', 'It hops onto land.'], explanation: '"First, it grows back legs. Next, it grows front legs."' },
      { difficulty: 3, skill: 'Compare and contrast', prompt: 'How is a tadpole different from a grown frog?', answer: 'A tadpole breathes with gills, but a frog breathes air.', wrong: ['A tadpole has four legs, but a frog has none.', 'A tadpole lives on land, but a frog lives in water.', 'A tadpole is bigger than a frog.'], explanation: 'A tadpole "breathes with gills." A young frog "has lungs and can breathe air."' },
      { difficulty: 3, skill: 'Text structure', prompt: 'How does the author organize this passage?', answer: 'In the order that a frog grows', wrong: ['By comparing frogs and fish', 'By telling a made-up story', 'By listing kinds of ponds'], explanation: 'The author uses words like first, next, then, and at last to tell each step of a frog’s life.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Seeds on the Move',
      genre: 'Nonfiction',
      paragraphs: [
        'Plants cannot walk, but their seeds can travel far. Seeds need to move away from the parent plant. Then each new plant has room to grow and gets enough sun and water.',
        'Some seeds float on the wind. A dandelion seed has a soft, fluffy top. It works like a tiny parachute and drifts across the sky.',
        'Other seeds catch a ride on animals. Burrs have little hooks that stick to fur. A dog runs through a field, and the burrs come along. Later, they fall off in a new place.',
        'Some seeds even float on water. A coconut can float across the sea and land on a new beach far away.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'What does a dandelion seed have?', answer: 'A soft, fluffy top', wrong: ['Little hooks', 'A hard shell', 'Sticky leaves'], explanation: '"A dandelion seed has a soft, fluffy top."' },
      { difficulty: 2, skill: 'Key details', prompt: 'How do burrs travel to new places?', answer: 'They stick to animal fur.', wrong: ['They float on water.', 'They drift on the wind.', 'They roll down hills.'], explanation: '"Burrs have little hooks that stick to fur."' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Seeds travel in different ways to find new places to grow.', wrong: ['Dandelions are the best kind of flower.', 'Dogs like to run through fields.', 'Plants can walk to find water.'], explanation: 'The passage tells how seeds move by wind, by animals, and by water.' },
      { difficulty: 3, skill: 'Cause and effect', prompt: 'Why do seeds need to move away from the parent plant?', answer: 'So each new plant has room, sun, and water', wrong: ['So the parent plant can rest', 'So they can hide from the rain', 'So animals will not eat them'], explanation: 'When seeds move away, "each new plant has room to grow and gets enough sun and water."' },
      { difficulty: 3, skill: 'Figurative language', prompt: 'The author says a dandelion seed "works like a tiny parachute." What does this mean?', answer: 'The seed floats slowly through the air.', wrong: ['The seed is made of cloth.', 'The seed falls straight down fast.', 'The seed is very heavy.'], explanation: 'A parachute floats down slowly. The seed "drifts across the sky" the same way.' },
    ],
  },
]

const GRADE_3_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Class Garden Vote',
      genre: 'Fiction',
      paragraphs: [
        'Ms. Patel’s class had a small patch of land behind the school. The students had to vote on what to plant there.',
        'Omar wanted to plant sunflowers. "They grow taller than a grown-up!" he said. Grace wanted to plant a vegetable garden. "We could eat what we grow," she said.',
        'The class voted, and the vegetables won by one vote. Omar slumped in his chair. He had already pictured giant yellow flowers waving above the fence.',
        'That weekend, Omar went to the library and read about gardens. He learned that bees help vegetables grow, and that sunflowers bring bees to a garden.',
        'On Monday, Omar raised his hand. "What if we plant sunflowers around the vegetables?" he asked. "The sunflowers will bring the bees, and the bees will help our vegetables." Grace grinned. "That is a great idea," she said.',
        'By summer, tall sunflowers stood around rows of beans and tomatoes, and the whole garden was buzzing with bees.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What did Omar want to plant?', answer: 'Sunflowers', wrong: ['Tomatoes', 'Beans', 'Roses'], explanation: 'The story says, "Omar wanted to plant sunflowers."' },
      { difficulty: 2, skill: 'Character motivation', prompt: 'Why did Grace want a vegetable garden?', answer: 'The class could eat what they grew.', wrong: ['Vegetables grow taller than sunflowers.', 'Vegetables bring bees to a garden.', 'Vegetables need less water.'], explanation: 'Grace said, "We could eat what we grow."' },
      { difficulty: 3, skill: 'Inference', prompt: 'After the vote, "Omar slumped in his chair." What does this show?', answer: 'He was disappointed that his idea lost.', wrong: ['He was tired from working in the garden.', 'He was happy with how the vote turned out.', 'He was hiding from Ms. Patel.'], explanation: 'The vegetables had just won, and Omar had pictured his sunflowers. Slumping shows he was disappointed.' },
      { difficulty: 3, skill: 'Character traits', prompt: 'What does Omar’s trip to the library show about him?', answer: 'He looks for ways to solve problems.', wrong: ['He gives up easily.', 'He only cares about winning.', 'He does not like to read.'], explanation: 'Instead of staying upset, Omar learned about gardens and came back with a plan that helped everyone.' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the theme of the story?', answer: 'Working together can turn two ideas into one better plan.', wrong: ['The side with the most votes is always right.', 'Sunflowers are better than vegetables.', 'It is best to keep your ideas to yourself.'], explanation: 'Omar found a way to use both ideas. The sunflowers brought bees, and the bees helped the vegetables.' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'The Broken Telescope',
      genre: 'Fiction',
      paragraphs: [
        'Marcus had saved his allowance for months to buy a telescope. On the first clear night, he carried it to the backyard and pointed it at the moon.',
        'As he turned the knob to make the moon sharp, his little cousin Theo ran over. "Let me see!" Theo shouted, grabbing the telescope. It tipped over and hit the patio with a crack.',
        'Marcus stared at the broken lens. His hands curled into fists. Theo’s lip began to shake. "I’m sorry," he whispered. "I just wanted to see the moon."',
        'Marcus took a deep breath. He remembered how excited he felt the first time he saw the night sky. He knew Theo had not meant to break anything.',
        '"It’s okay," Marcus said slowly. He got two pairs of binoculars from the garage. "These are not as strong, but we can still see the moon." The boys lay on the grass and took turns finding shapes on the moon until Aunt Rosa called them inside.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'How did Marcus get his telescope?', answer: 'He saved his allowance for months.', wrong: ['His aunt bought it for him.', 'He won it in a contest.', 'Theo gave it to him.'], explanation: '"Marcus had saved his allowance for months to buy a telescope."' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'Why did the telescope break?', answer: 'Theo grabbed it, and it tipped over.', wrong: ['Marcus dropped it in the garage.', 'The wind knocked it over.', 'Aunt Rosa stepped on it.'], explanation: 'Theo grabbed the telescope. "It tipped over and hit the patio with a crack."' },
      { difficulty: 3, skill: 'Inference', prompt: 'When the lens broke, "his hands curled into fists." How did Marcus feel?', answer: 'Angry', wrong: ['Cold', 'Excited', 'Sleepy'], explanation: 'Marcus had saved for months, and his telescope just broke. Curling his hands into fists shows he was angry.' },
      { difficulty: 3, skill: 'Character change', prompt: 'How did Marcus’s feelings change in the story?', answer: 'He went from angry to understanding.', wrong: ['He went from happy to angry.', 'He went from scared to proud.', 'He stayed angry the whole time.'], explanation: 'At first his hands curled into fists. Then he took a deep breath, told Theo "It’s okay," and shared his binoculars.' },
      { difficulty: 3, skill: 'Text evidence', prompt: 'Which sentence best explains why Marcus forgave Theo?', answer: 'He knew Theo had not meant to break anything.', wrong: ['Marcus had saved his allowance for months to buy a telescope.', 'It tipped over and hit the patio with a crack.', 'Marcus stared at the broken lens.'], explanation: 'This sentence tells what Marcus was thinking right before he said, "It’s okay."' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Ruby Bridges Goes to School',
      genre: 'Nonfiction',
      paragraphs: [
        'In 1960, many schools in the South kept Black and white children apart. A court said this had to end. Ruby Bridges, a six-year-old girl in New Orleans, was chosen to start first grade at an all-white school.',
        'On her first day, four U.S. marshals walked Ruby to the school door to keep her safe. Angry crowds stood outside and yelled at her. Ruby kept walking with her head held high.',
        'Many white parents took their children out of the school. For the whole year, Ruby was the only student in her class. Her teacher, Mrs. Barbara Henry, taught her every day, just the two of them.',
        'Ruby did not give up. She came to school every day that year. Over time, more Black students joined the school. Today, people remember Ruby Bridges as a brave girl who helped change schools in America.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'How old was Ruby when she started at the new school?', answer: 'Six', wrong: ['Four', 'Eight', 'Ten'], explanation: 'Ruby was "a six-year-old girl in New Orleans."' },
      { difficulty: 2, skill: 'Key details', prompt: 'Why did U.S. marshals walk with Ruby to school?', answer: 'To keep her safe', wrong: ['To show her where her class was', 'Because she was late', 'To teach her lessons'], explanation: 'The marshals "walked Ruby to the school door to keep her safe."' },
      { difficulty: 3, skill: 'Figurative language', prompt: '"Ruby kept walking with her head held high." What does this show about Ruby?', answer: 'She was brave and did not let the crowd stop her.', wrong: ['She was looking up at the sky.', 'She was tired from the long walk.', 'She did not know where to go.'], explanation: 'Angry crowds were yelling, but Ruby kept walking. "Head held high" means she stayed brave and proud.' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Ruby Bridges showed courage and helped change schools.', wrong: ['U.S. marshals keep people safe.', 'Mrs. Henry was a teacher in New Orleans.', 'New Orleans is a city in the South.'], explanation: 'The passage tells how Ruby faced angry crowds, kept going to school, and is remembered for helping change schools.' },
      { difficulty: 3, skill: 'Text evidence', prompt: 'Which detail best shows that Ruby did not give up?', answer: 'She came to school every day that year.', wrong: ['Angry crowds stood outside and yelled at her.', 'A court said this had to end.', 'Many white parents took their children out of the school.'], explanation: 'Even though it was hard, Ruby "came to school every day that year."' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Coral Reefs: Cities Under the Sea',
      genre: 'Nonfiction',
      paragraphs: [
        'A coral reef may look like a garden of colorful rocks, but it is alive. Reefs are built by tiny animals called coral polyps. Each polyp is soft, but it makes a hard cup around its body to stay safe.',
        'When polyps die, their hard cups are left behind. New polyps grow on top of them. Over hundreds of years, millions of cups pile up and form a huge reef.',
        'A reef is like a busy city. Fish, crabs, sea turtles, and sea stars all live there. The reef gives them places to hide and lots of food to eat. Reefs cover only a tiny part of the ocean floor, but about one out of every four kinds of sea animals lives on or near them.',
        'Today, many reefs are in danger. When ocean water gets too warm, corals turn white and can die. Scientists and divers are working to protect reefs so these cities under the sea can stay healthy.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'What builds coral reefs?', answer: 'Tiny animals called coral polyps', wrong: ['Sea turtles', 'Colorful rocks', 'Crabs and fish'], explanation: '"Reefs are built by tiny animals called coral polyps."' },
      { difficulty: 2, skill: 'Key details', prompt: 'Why does a coral polyp make a hard cup?', answer: 'To stay safe', wrong: ['To catch fish', 'To float in the water', 'To change color'], explanation: 'Each polyp "makes a hard cup around its body to stay safe."' },
      { difficulty: 3, skill: 'Figurative language', prompt: 'Why does the author say a reef is "like a busy city"?', answer: 'Many different animals live there together.', wrong: ['Reefs have roads and buildings.', 'People live on coral reefs.', 'Reefs are very loud places.'], explanation: 'Right after the comparison, the author lists fish, crabs, sea turtles, and sea stars that all live on the reef.' },
      { difficulty: 3, skill: 'Cause and effect', prompt: 'How does a coral reef grow bigger over time?', answer: 'New polyps grow on the hard cups left by old ones.', wrong: ['Polyps swim around looking for rocks.', 'Fish carry sand to the reef.', 'Each polyp’s cup grows bigger every day.'], explanation: '"When polyps die, their hard cups are left behind. New polyps grow on top of them."' },
      { difficulty: 3, skill: 'Author’s purpose', prompt: 'Why did the author include the last paragraph?', answer: 'To explain that reefs are in danger and need help', wrong: ['To tell how polyps make their cups', 'To list the animals that live on reefs', 'To describe the colors of a reef'], explanation: 'The last paragraph says "many reefs are in danger" and tells how people are working to protect them.' },
    ],
  },
]

const GRADE_2_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Rhyming words', prompt: 'Which word rhymes with boat?', answer: 'coat', wrong: ['book', 'bat', 'bone'], explanation: 'Boat and coat both end with the -oat sound.' },
  { difficulty: 1, skill: 'Synonyms', prompt: 'Which word means about the same as big?', answer: 'large', wrong: ['tiny', 'soft', 'quick'], explanation: 'Big and large both mean great in size.' },
  { difficulty: 1, skill: 'Short vowels', prompt: 'Which word has the short a sound, like in cat?', answer: 'map', wrong: ['cake', 'rain', 'play'], explanation: 'Map has the short a sound. Cake, rain, and play have the long a sound.' },
  { difficulty: 2, skill: 'Contractions', prompt: 'What does the word they’re mean?', answer: 'they are', wrong: ['they were', 'there are', 'they will'], explanation: 'They’re is a short way to write "they are."' },
  { difficulty: 2, skill: 'Compound words', prompt: 'Which word can go in front of ball to make a compound word?', answer: 'foot', wrong: ['jump', 'round', 'throw'], explanation: 'Foot + ball makes the compound word football.' },
  { difficulty: 2, skill: 'Plurals', prompt: 'Which word means more than one box?', answer: 'boxes', wrong: ['boxs', 'boxies', 'boxen'], explanation: 'Words that end in x add -es to show more than one: box, boxes.' },
  { difficulty: 2, skill: 'Prefixes', prompt: 'What does the word redo mean?', answer: 'do again', wrong: ['not do', 'do before', 'do badly'], explanation: 'The prefix re- means "again," so redo means do again.' },
  { difficulty: 3, skill: 'Suffixes', prompt: 'What does the word careless mean?', answer: 'without care', wrong: ['full of care', 'care again', 'more care'], explanation: 'The suffix -less means "without," so careless means without care.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'Ben was exhausted after the long hike, so he went straight to bed. What does exhausted mean?', answer: 'very tired', wrong: ['very hungry', 'very excited', 'very lost'], explanation: 'A long hike and going straight to bed are clues that Ben was very tired.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'A bat flew out of the dark cave. Which sentence uses bat the same way?', answer: 'We saw a bat hanging upside down in a tree.', wrong: ['Sam swung the bat and hit the ball.', 'It is my turn to bat.', 'She got a new bat for baseball.'], explanation: 'In both sentences, a bat is an animal with wings.' },
  { difficulty: 3, skill: 'Antonyms', prompt: 'The path in the woods was narrow. Which word means the opposite of narrow?', answer: 'wide', wrong: ['thin', 'long', 'dark'], explanation: 'Narrow means not wide. The opposite of narrow is wide.' },
  { difficulty: 3, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? The children put on ___ coats.', answer: 'their', wrong: ['there', 'they’re', 'then'], explanation: 'Their means "belonging to them." The coats belong to the children.' },
  { difficulty: 3, skill: 'Shades of meaning', prompt: 'Which word means the MOST happy?', answer: 'thrilled', wrong: ['glad', 'okay', 'fine'], explanation: 'Thrilled means very, very happy. Glad, okay, and fine are smaller feelings.' },
]

const GRADE_3_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Synonyms', prompt: 'Which word means about the same as begin?', answer: 'start', wrong: ['finish', 'wait', 'stop'], explanation: 'Begin and start both mean to do the first part of something.' },
  { difficulty: 1, skill: 'Prefixes', prompt: 'What does the word preheat mean?', answer: 'to heat before', wrong: ['to heat again', 'to not heat', 'to heat badly'], explanation: 'The prefix pre- means "before," so preheat means to heat before.' },
  { difficulty: 1, skill: 'Antonyms', prompt: 'Which word is the opposite of early?', answer: 'late', wrong: ['soon', 'first', 'quick'], explanation: 'Early means before the usual time. Late means after it.' },
  { difficulty: 2, skill: 'Suffixes', prompt: 'What does the word breakable mean?', answer: 'able to be broken', wrong: ['already broken', 'cannot be broken', 'broken again'], explanation: 'The suffix -able means "able to be," so breakable means able to be broken.' },
  { difficulty: 2, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? The wind ___ the leaves off the tree.', answer: 'blew', wrong: ['blue', 'blow', 'bloom'], explanation: 'Blew is the past tense of blow. Blue is a color.' },
  { difficulty: 2, skill: 'Root words', prompt: 'What is the root word in disagreement?', answer: 'agree', wrong: ['dis', 'ment', 'agreement'], explanation: 'Disagreement is dis- + agree + -ment. The root word is agree.' },
  { difficulty: 2, skill: 'Dictionary skills', prompt: 'Which word comes first in ABC order?', answer: 'brave', wrong: ['bright', 'brick', 'brown'], explanation: 'All four words start with br. Look at the third letter: a comes before i and o.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'The kitten was timid and hid under the bed whenever visitors came. What does timid mean?', answer: 'shy and easily scared', wrong: ['loud and bossy', 'very hungry', 'fast and playful'], explanation: 'Hiding under the bed when visitors came is a clue that the kitten was shy and easily scared.' },
  { difficulty: 3, skill: 'Similes', prompt: 'The classroom was as quiet as a mouse during the test. What does this mean?', answer: 'The classroom was very quiet.', wrong: ['There were mice in the classroom.', 'The classroom was a little noisy.', 'The classroom was very small.'], explanation: 'This simile compares the room to a mouse, which makes almost no sound.' },
  { difficulty: 3, skill: 'Idioms', prompt: 'Mom said it was raining cats and dogs, so we stayed inside. What does this mean?', answer: 'It was raining very hard.', wrong: ['Pets were falling from the sky.', 'It was raining a little bit.', 'It was sunny outside.'], explanation: '"Raining cats and dogs" is an idiom that means raining very hard.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'This bag is so light that I can lift it with one finger. Which sentence uses light the same way?', answer: 'A feather is light enough to float.', wrong: ['Please turn on the light.', 'The sun gives us light.', 'We will light the candles.'], explanation: 'In both sentences, light means not heavy.' },
  { difficulty: 3, skill: 'Shades of meaning', prompt: 'Which word means the MOST scared?', answer: 'terrified', wrong: ['nervous', 'uneasy', 'worried'], explanation: 'Terrified means extremely scared. The other words are milder feelings.' },
  { difficulty: 3, skill: 'Word roots', prompt: 'The root port means "to carry." What does transport mean?', answer: 'to carry from one place to another', wrong: ['to stay in one place', 'to build a ship', 'to look far away'], explanation: 'Trans- means "across," and port means "to carry," so transport means to carry from one place to another.' },
]

export const SET_G_PASSAGES: Record<Grade, PassageSet[]> = { 2: GRADE_2_PASSAGES, 3: GRADE_3_PASSAGES }
export const SET_G_WORDS: Record<Grade, ItemSpec[]> = { 2: GRADE_2_WORDS, 3: GRADE_3_WORDS }
