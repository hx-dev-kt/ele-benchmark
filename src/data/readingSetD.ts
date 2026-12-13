import type { ItemSpec, PassageSet } from './readingBank.ts'
import type { Grade } from './types.ts'

const GRADE_2_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Wobbly Tooth',
      genre: 'Fiction',
      paragraphs: [
        'Eli had a wobbly tooth. It was right in the front. Every time he talked, he could feel it move.',
        'He wiggled it with his tongue. He tried to pull it with his fingers. It still would not come out.',
        'At lunch, Eli bit into a big, red apple. Crunch! Something felt strange. He looked at the apple, and there was his tooth!',
        'Eli smiled a wide smile with a gap in the front. "Now I can put it under my pillow tonight," he said.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What was Eli eating when his tooth came out?', answer: 'An apple', wrong: ['A sandwich', 'A banana', 'A cookie'], explanation: 'The story says, "At lunch, Eli bit into a big, red apple."' },
      { difficulty: 2, skill: 'Sequence', prompt: 'What happened right after Eli bit into the apple?', answer: 'His tooth came out.', wrong: ['He wiggled his tooth with his tongue.', 'He put the tooth under his pillow.', 'He went to see the dentist.'], explanation: 'After the crunch, he looked at the apple, "and there was his tooth!"' },
      { difficulty: 3, skill: 'Character feelings', prompt: 'How did Eli feel at the end of the story?', answer: 'Happy', wrong: ['Scared', 'Angry', 'Bored'], explanation: 'Eli "smiled a wide smile" and was excited to put his tooth under his pillow.' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'The Paper Boat',
      genre: 'Fiction',
      paragraphs: [
        'Ana and her dad folded a boat out of paper. Ana colored a blue flag on the side. Then they took it outside to float in a big puddle.',
        'At first, the boat floated. But soon the paper got wet and soft. The boat sank to the bottom of the puddle.',
        'Ana felt like giving up. "Let’s think about it," said Dad. "What could keep the water out?"',
        'Ana had an idea. She made a new boat and colored all of it with crayon. The wax in the crayon helped keep the water out. This time, the boat floated all the way across the puddle!',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Where did Ana and Dad float the boat?', answer: 'In a big puddle', wrong: ['In the bathtub', 'In a lake', 'In a pool'], explanation: 'They "took it outside to float in a big puddle."' },
      { difficulty: 2, skill: 'Problem and solution', prompt: 'Why did the first boat sink?', answer: 'The paper got wet and soft.', wrong: ['Ana colored a blue flag on it.', 'The puddle dried up.', 'The wind blew it away.'], explanation: 'The story says, "the paper got wet and soft. The boat sank."' },
      { difficulty: 3, skill: 'Lesson', prompt: 'What lesson does the story teach?', answer: 'When something does not work, think of a new way to try.', wrong: ['Paper boats always float.', 'You should never play in puddles.', 'It is best to give up when things are hard.'], explanation: 'Ana almost gave up, but she thought of a new idea and her second boat floated.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Why Leaves Change Color',
      genre: 'Nonfiction',
      paragraphs: [
        'In summer, most leaves are green. Leaves have a green color inside them. The green helps the tree use sunlight to make food.',
        'In fall, the days get shorter and cooler. Trees stop making food, and the green color fades away.',
        'Then other colors can show. Yellow and orange were hiding under the green all summer. Some trees also make a bright red color in the fall.',
        'Soon the leaves dry up and turn brown. They fall to the ground. In spring, new green leaves will grow.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'What color are most leaves in summer?', answer: 'Green', wrong: ['Red', 'Brown', 'Orange'], explanation: 'The passage says, "In summer, most leaves are green."' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'Why does the green color fade in the fall?', answer: 'Trees stop making food.', wrong: ['The leaves get too much sun.', 'It rains too much.', 'Animals eat the green part.'], explanation: '"Trees stop making food, and the green color fades away."' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is this passage mostly about?', answer: 'How and why leaves change color', wrong: ['How to rake leaves', 'Why trees need water', 'What animals live in trees'], explanation: 'Each paragraph tells how leaves change from green to other colors through the year.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Firefighters Keep Us Safe',
      genre: 'Nonfiction',
      paragraphs: [
        'Firefighters are helpers in our town. Their job is to keep people safe.',
        'When there is a fire, an alarm rings at the fire station. Firefighters put on their gear fast. They wear heavy coats, boots, and helmets to protect them from heat and smoke.',
        'They ride to the fire in a big fire truck. The truck carries ladders and long hoses. The hoses spray water to put out the fire.',
        'Firefighters do more than fight fires. They help people who are hurt. They also visit schools to teach kids about fire safety.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'What do firefighters use to spray water?', answer: 'Hoses', wrong: ['Ladders', 'Helmets', 'Boots'], explanation: 'The passage says, "The hoses spray water to put out the fire."' },
      { difficulty: 2, skill: 'Reasons in text', prompt: 'Why do firefighters wear heavy coats and helmets?', answer: 'To protect them from heat and smoke', wrong: ['To stay warm in winter', 'To look nice for the town', 'To carry their tools'], explanation: 'They wear this gear "to protect them from heat and smoke."' },
      { difficulty: 3, skill: 'Text evidence', prompt: 'Which detail shows that firefighters do more than fight fires?', answer: 'They visit schools to teach about fire safety.', wrong: ['They put on their gear fast.', 'They ride in a big fire truck.', 'Their hoses spray water.'], explanation: 'Teaching kids at school is a job that is not about putting out a fire.' },
    ],
  },
]

const GRADE_3_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Thirsty Crow',
      genre: 'Fiction',
      paragraphs: [
        'It had not rained in many weeks. The sun beat down on the fields, and the ponds had dried into cracked mud. A crow flew from place to place, looking for something to drink.',
        'At last, the crow spotted a tall pitcher by a garden wall. She flew down and peeked inside. There was a little water at the very bottom!',
        'The crow pushed her beak into the pitcher, but the water was too low. She could not reach it. She tried to tip the pitcher over, but it was too heavy.',
        'The crow did not give up. She saw some small pebbles on the ground. She picked up one pebble and dropped it into the pitcher. Plop! Then she dropped in another, and another.',
        'With each pebble, the water rose a tiny bit higher. After many trips, the water was close to the top. The crow took a long, cool drink.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Problem', prompt: 'Why could the crow not drink the water at first?', answer: 'The water was too low to reach.', wrong: ['The pitcher was empty.', 'The water was too hot.', 'A farmer chased her away.'], explanation: 'She pushed her beak in, "but the water was too low. She could not reach it."' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'What happened each time the crow dropped a pebble into the pitcher?', answer: 'The water rose a little higher.', wrong: ['The pitcher tipped over.', 'The water spilled out.', 'The pebble floated on top.'], explanation: '"With each pebble, the water rose a tiny bit higher."' },
      { difficulty: 3, skill: 'Moral', prompt: 'What is the moral of this fable?', answer: 'Small steps can add up to solve a big problem.', wrong: ['Crows are the smartest birds.', 'It is best to wait for rain.', 'Heavy things are hard to move.'], explanation: 'One pebble at a time, the crow raised the water until she could drink.' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'Hana’s Lunch Box',
      genre: 'Fiction',
      paragraphs: [
        'On her first day at Maple School, Hana sat at the end of a long lunch table. She had just moved from Japan, and she did not know anyone yet.',
        'Hana opened her lunch box. Inside were rice balls wrapped in seaweed, slices of egg, and little pieces of fish. Two boys across the table wrinkled their noses. "What is that?" one of them asked. Hana’s cheeks turned pink, and she closed the lid.',
        'A girl named Lucy slid down the bench. "That looks good," she said. "My grandma cooks with seaweed too. Can I try a bite?"',
        'Hana opened the lid again and gave Lucy a rice ball. Lucy took a big bite. "Yum!" she said. "Would you like half of my apple?"',
        'Soon the two girls were trading bites and laughing. The next day, Lucy saved Hana a seat. Hana did not sit alone again.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What did Lucy share with Hana?', answer: 'Half of her apple', wrong: ['A rice ball', 'A slice of egg', 'Her grandma’s seaweed'], explanation: 'Lucy asked, "Would you like half of my apple?"' },
      { difficulty: 2, skill: 'Character feelings', prompt: 'Why did Hana close the lid of her lunch box?', answer: 'She felt embarrassed when the boys made faces.', wrong: ['She was finished eating.', 'She did not like her food.', 'She wanted to save it for later.'], explanation: 'The boys wrinkled their noses, and Hana’s cheeks "turned pink," which shows she felt embarrassed.' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the theme of the story?', answer: 'Being open to new things can help you make friends.', wrong: ['Everyone should bring the same lunch.', 'It is rude to share food.', 'New students should sit alone.'], explanation: 'Lucy was curious about Hana’s food instead of making faces, and the two became friends.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'A Long Winter Sleep',
      genre: 'Nonfiction',
      paragraphs: [
        'Winter can be a hard time for animals. The air is cold, snow covers the ground, and food is hard to find. Some animals solve this problem by hibernating. To hibernate means to rest deeply through the winter.',
        'Before winter comes, many of these animals get ready. In the fall, they eat as much food as they can. The extra food turns into fat on their bodies. Later, their bodies will use this fat for energy.',
        'When it gets cold, a hibernating animal finds a safe place, such as a hole in the ground. Then its body slows way down. Its heart beats much more slowly, and it takes fewer breaths. Its body also gets cooler. This helps the animal save energy.',
        'Ground squirrels, some bats, and some frogs hibernate. When spring brings warm weather and new food, the animals wake up and become active again.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'When do hibernating animals eat as much food as they can?', answer: 'In the fall', wrong: ['In the winter', 'In the spring', 'In the summer'], explanation: 'The passage says, "In the fall, they eat as much food as they can."' },
      { difficulty: 2, skill: 'Vocabulary in context', prompt: 'What does hibernate mean?', answer: 'To rest deeply through the winter', wrong: ['To fly south for the winter', 'To gather food in the spring', 'To build a nest in the summer'], explanation: 'The passage says, "To hibernate means to rest deeply through the winter."' },
      { difficulty: 3, skill: 'Explain using text', prompt: 'How does eating a lot in the fall help an animal during the winter?', answer: 'Its body stores fat that it can use for energy.', wrong: ['It will not need to sleep at all.', 'It makes the animal’s fur turn white.', 'It helps the animal run faster in the snow.'], explanation: 'The extra food "turns into fat," and later "their bodies will use this fat for energy."' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Helen Keller Finds Words',
      genre: 'Nonfiction',
      paragraphs: [
        'Helen Keller was born in Alabama in 1880. When she was a baby, she became very sick. After the sickness, she could no longer see or hear.',
        'As Helen grew, she could not understand words or tell people what she wanted. This made her angry, and she often kicked and screamed.',
        'When Helen was six, a teacher named Anne Sullivan came to live with her family. Anne spelled words into Helen’s hand with her fingers. At first, Helen did not understand that the shapes stood for things.',
        'One day, Anne held Helen’s hand under cold water from a pump. Then she spelled W-A-T-E-R into her other hand. Suddenly, Helen understood! Everything had a name. That day, she learned many new words.',
        'Helen kept learning. She learned to read using raised dots called Braille. She went to college and wrote books. She spent her life helping other people who could not see or hear.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'Who was Helen Keller’s teacher?', answer: 'Anne Sullivan', wrong: ['Her mother', 'A doctor', 'Her sister'], explanation: 'The passage says "a teacher named Anne Sullivan came to live with her family."' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'What helped Helen finally understand that words stand for things?', answer: 'Feeling water while Anne spelled W-A-T-E-R', wrong: ['Reading a book in Braille', 'Going to college', 'Hearing Anne say the word'], explanation: 'Anne held Helen’s hand under the water and spelled the word, and "suddenly, Helen understood!"' },
      { difficulty: 3, skill: 'Main idea', prompt: 'Which sentence best tells the main idea of the passage?', answer: 'With a teacher’s help, Helen Keller learned to communicate and did great things.', wrong: ['Helen Keller was born in Alabama.', 'Water comes out of a pump.', 'Braille is made of raised dots.'], explanation: 'The passage tells how Anne Sullivan helped Helen learn words, and what Helen did after that.' },
    ],
  },
]

const GRADE_2_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Rhyming words', prompt: 'Which word rhymes with frog?', answer: 'log', wrong: ['fork', 'free', 'drum'], explanation: 'Frog and log both end with the -og sound.' },
  { difficulty: 1, skill: 'Compound words', prompt: 'Which word is a compound word?', answer: 'backpack', wrong: ['rabbit', 'garden', 'pencil'], explanation: 'Backpack is made of two words: back + pack.' },
  { difficulty: 1, skill: 'Antonyms', prompt: 'Which word means the opposite of wet?', answer: 'dry', wrong: ['cold', 'soft', 'clean'], explanation: 'Wet means covered in water. Dry means not wet.' },
  { difficulty: 2, skill: 'Contractions', prompt: 'What does the word can’t mean?', answer: 'cannot', wrong: ['could not', 'can it', 'did not'], explanation: 'Can’t is a short way to write "cannot."' },
  { difficulty: 2, skill: 'Plurals', prompt: 'Which word means more than one leaf?', answer: 'leaves', wrong: ['leafs', 'leafes', 'leavs'], explanation: 'For leaf, change the f to v and add -es: leaf becomes leaves.' },
  { difficulty: 2, skill: 'Prefixes', prompt: 'What does the word redo mean?', answer: 'to do again', wrong: ['to not do', 'to do before', 'to do badly'], explanation: 'The prefix re- means "again," so redo means to do again.' },
  { difficulty: 2, skill: 'Vowel sounds', prompt: 'Which word has the same vowel sound as cake?', answer: 'rain', wrong: ['map', 'hat', 'pan'], explanation: 'Cake and rain both have the long a sound.' },
  { difficulty: 3, skill: 'Suffixes', prompt: 'Which word means "in a quiet way"?', answer: 'quietly', wrong: ['quieter', 'quietest', 'quiets'], explanation: 'The suffix -ly means "in a ___ way," so quietly means in a quiet way.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'Please wave to Grandma. Which sentence uses wave the same way?', answer: 'Lin will wave goodbye from the bus.', wrong: ['A big wave crashed on the sand.', 'The surfer rode the wave.', 'The wave knocked over my sandcastle.'], explanation: 'In both sentences, wave means to move your hand to say hello or goodbye.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'The kitten was so timid that it hid under the bed when guests came. What does timid mean?', answer: 'shy and scared', wrong: ['very hungry', 'very loud', 'sleepy'], explanation: 'Hiding under the bed when guests came is a clue that the kitten was shy and scared.' },
]

const GRADE_3_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Prefixes', prompt: 'What does the word disagree mean?', answer: 'to not agree', wrong: ['to agree again', 'to agree a lot', 'to agree before'], explanation: 'The prefix dis- means "not," so disagree means to not agree.' },
  { difficulty: 1, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? I can ___ the ocean from my window.', answer: 'see', wrong: ['sea', 'she', 'seed'], explanation: 'See means to look at something. Sea is a large body of water.' },
  { difficulty: 1, skill: 'Synonyms', prompt: 'Which word means about the same as quick?', answer: 'fast', wrong: ['slow', 'late', 'quiet'], explanation: 'Quick and fast both mean moving with speed.' },
  { difficulty: 2, skill: 'Suffixes', prompt: 'What does the word kindness mean?', answer: 'the act of being kind', wrong: ['without being kind', 'kind again', 'not kind'], explanation: 'The suffix -ness means "the state of being," so kindness means being kind.' },
  { difficulty: 2, skill: 'Root words', prompt: 'What is the root word in careless?', answer: 'care', wrong: ['less', 'car', 'careful'], explanation: 'Careless is care + -less. The root word is care.' },
  { difficulty: 2, skill: 'Antonyms', prompt: 'Which word is the opposite of brave?', answer: 'afraid', wrong: ['strong', 'bold', 'proud'], explanation: 'Brave means not afraid. Afraid is the opposite.' },
  { difficulty: 2, skill: 'Dictionary skills', prompt: 'Which of these words comes first in ABC order: basket, banana, bubble, bright?', answer: 'banana', wrong: ['basket', 'bubble', 'bright'], explanation: 'All four start with b. Look at the next letters: ban comes before bas, br, and bu.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'The bark of the old tree was rough. What does bark mean in this sentence?', answer: 'the outer covering of a tree', wrong: ['the sound a dog makes', 'a kind of leaf', 'to shout loudly'], explanation: 'The sentence is about a tree, so bark means the tough covering on its trunk.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'The desert plants were parched because it had not rained in months. What does parched mean?', answer: 'very dry', wrong: ['very tall', 'very green', 'very wet'], explanation: 'No rain for months is a clue that the plants were very dry.' },
  { difficulty: 3, skill: 'Figurative language', prompt: 'Dad said, "I am so hungry I could eat a horse!" What did he mean?', answer: 'He was very hungry.', wrong: ['He wanted to ride a horse.', 'He was not hungry at all.', 'He wanted to feed a horse.'], explanation: 'Dad is exaggerating to show how hungry he is. He would not really eat a horse.' },
]

export const SET_D_PASSAGES: Record<Grade, PassageSet[]> = { 2: GRADE_2_PASSAGES, 3: GRADE_3_PASSAGES }
export const SET_D_WORDS: Record<Grade, ItemSpec[]> = { 2: GRADE_2_WORDS, 3: GRADE_3_WORDS }
