import type { ItemSpec, PassageSet } from './readingBank.ts'
import type { Grade } from './types.ts'

const GRADE_2_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Lost Mitten',
      genre: 'Fiction',
      paragraphs: [
        'Rosa and her little brother Eli played in the snow all morning. They built a snowman with a carrot nose and two button eyes.',
        'When it was time to go inside, Rosa looked at her hands. Her red mitten was gone! She searched by the snowman. She searched by the slide. She could not find it anywhere.',
        'Rosa felt like crying. Then Eli reached into his coat pocket. "I found this by the gate," he said. He held up the red mitten.',
        'Rosa gave Eli a big hug. "Thank you for keeping it safe," she said. "Next time, I will put my mittens on a string."',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What did Rosa lose?', answer: 'Her red mitten', wrong: ['Her carrot', 'Her coat', 'Her hat'], explanation: 'The story says, "Her red mitten was gone!"' },
      { difficulty: 2, skill: 'Problem and solution', prompt: 'How was Rosa’s problem solved?', answer: 'Eli had found the mitten by the gate.', wrong: ['Rosa found it by the slide.', 'Mom bought a new mitten.', 'The snowman was wearing it.'], explanation: 'Eli reached into his pocket and held up the mitten he found by the gate.' },
      { difficulty: 3, skill: 'Character feelings', prompt: 'How did Rosa feel at the end of the story?', answer: 'Thankful', wrong: ['Angry', 'Scared', 'Bored'], explanation: 'Rosa hugged Eli and said, "Thank you," which shows she was thankful.' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'Kai’s Kite',
      genre: 'Fiction',
      paragraphs: [
        'Kai had a new blue kite. He ran across the park as fast as he could, but the kite bumped along the grass.',
        'Grandpa smiled. "Let’s wait for the wind," he said. They sat on a bench and watched the leaves.',
        'Soon the trees began to sway. "Now!" said Grandpa. Kai let out the string, and the kite rose high into the sky.',
        '"Running fast was not enough," Kai said. "I needed to be patient and wait for the wind."',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Who helped Kai fly his kite?', answer: 'Grandpa', wrong: ['His sister', 'His teacher', 'A friend'], explanation: 'Grandpa told Kai to wait for the wind and said, "Now!"' },
      { difficulty: 2, skill: 'Story clues', prompt: 'How did Kai and Grandpa know the wind had come?', answer: 'The trees began to sway.', wrong: ['The kite bumped on the grass.', 'Kai ran very fast.', 'The bench moved.'], explanation: 'The story says, "Soon the trees began to sway." Then Grandpa said, "Now!"' },
      { difficulty: 3, skill: 'Lesson', prompt: 'What lesson did Kai learn?', answer: 'Sometimes you need to be patient.', wrong: ['Always run as fast as you can.', 'Kites are not fun.', 'Parks are too small for kites.'], explanation: 'Kai said, "I needed to be patient and wait for the wind."' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Busy Beavers',
      genre: 'Nonfiction',
      paragraphs: [
        'Beavers are animals that live near rivers and ponds. They are known as great builders.',
        'Beavers use their strong front teeth to cut down small trees. Their teeth never stop growing, so chewing wood keeps them from getting too long.',
        'Beavers pile up sticks, rocks, and mud to make a dam. The dam blocks the water and makes a deep pond.',
        'In the pond, beavers build a home called a lodge. The door to the lodge is under the water. This helps keep beavers safe from other animals.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'What do beavers use to cut down small trees?', answer: 'Their strong front teeth', wrong: ['Their flat tails', 'Their small feet', 'Rocks and mud'], explanation: 'The passage says beavers use their strong front teeth to cut down small trees.' },
      { difficulty: 2, skill: 'Main idea', prompt: 'What is this passage mostly about?', answer: 'How beavers build and live', wrong: ['Why trees grow tall', 'How fish swim in ponds', 'What people build near rivers'], explanation: 'Each paragraph tells about how beavers build dams and lodges and where they live.' },
      { difficulty: 3, skill: 'Reasons in text', prompt: 'Why is the door to the lodge under the water?', answer: 'To help keep beavers safe', wrong: ['To keep the lodge warm', 'To let in more light', 'To help the trees grow'], explanation: 'The passage says the underwater door "helps keep beavers safe from other animals."' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'How a Butterfly Grows',
      genre: 'Nonfiction',
      paragraphs: [
        'A butterfly starts its life as a tiny egg on a leaf.',
        'A caterpillar hatches from the egg. It eats and eats and grows bigger.',
        'Next, the caterpillar makes a hard case around itself. This case is called a chrysalis. Inside, the caterpillar slowly changes.',
        'At last, a butterfly comes out. It dries its wings and flies away to find flowers.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'Where does a butterfly egg start?', answer: 'On a leaf', wrong: ['In a flower', 'In the dirt', 'In a pond'], explanation: 'The first sentence says a butterfly starts as a tiny egg on a leaf.' },
      { difficulty: 2, skill: 'Sequence', prompt: 'What happens right after the caterpillar hatches?', answer: 'It eats and grows bigger.', wrong: ['It flies away.', 'It lays an egg.', 'It dries its wings.'], explanation: 'After hatching, "It eats and eats and grows bigger."' },
      { difficulty: 3, skill: 'Vocabulary in context', prompt: 'What is a chrysalis?', answer: 'A hard case where a caterpillar changes', wrong: ['A kind of flower', 'A tiny egg', 'A butterfly’s wing'], explanation: 'The passage says the hard case "is called a chrysalis."' },
    ],
  },
]

const GRADE_3_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Science Fair Surprise',
      genre: 'Fiction',
      paragraphs: [
        'Nia had worked on her volcano for two weeks. On the morning of the science fair, she poured in the vinegar and waited for the bubbling lava. Nothing happened.',
        'Nia’s cheeks turned hot. Other students were watching. She took a deep breath and checked her notes. "I forgot the baking soda!" she said.',
        'Instead of hiding, Nia explained to the crowd what had gone wrong and why baking soda was needed. Then she added it, and the foam spilled over the sides.',
        'Later, the judge handed Nia a ribbon. "You did not just show an experiment," the judge said. "You showed us how scientists solve problems."',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Problem', prompt: 'What problem did Nia have at the science fair?', answer: 'Her volcano did not bubble at first.', wrong: ['She forgot her notes at home.', 'The judge did not come.', 'Her volcano was broken in half.'], explanation: 'When she poured in the vinegar, "Nothing happened."' },
      { difficulty: 2, skill: 'Character traits', prompt: 'Which word best describes Nia?', answer: 'Determined', wrong: ['Lazy', 'Rude', 'Careless'], explanation: 'Even though she was embarrassed, Nia checked her notes, explained the mistake, and fixed it.' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the most important message of the story?', answer: 'Mistakes can help us learn and solve problems.', wrong: ['Science fairs are always easy.', 'You should never try new things.', 'Winning a ribbon is all that matters.'], explanation: 'The judge praised Nia for showing "how scientists solve problems" after her mistake.' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'The New Chess Player',
      genre: 'Fiction',
      paragraphs: [
        'Ben was new at Maple Elementary. At recess, he sat alone on the steps and watched the other kids play tag.',
        'Lucas noticed a chess book sticking out of Ben’s backpack. "Do you play chess?" Lucas asked. Ben nodded but did not say a word.',
        '"Our chess club meets on Tuesdays," Lucas said. "We need one more player."',
        'The next Tuesday, Ben won his very first game. By the end of the month, he was teaching the club a new opening move, and he laughed more than anyone at the table.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'How did Lucas know Ben liked chess?', answer: 'He saw a chess book in Ben’s backpack.', wrong: ['Ben told the whole class.', 'Ben was playing chess at recess.', 'A teacher told Lucas.'], explanation: 'Lucas "noticed a chess book sticking out of Ben’s backpack."' },
      { difficulty: 2, skill: 'Character change', prompt: 'How does Ben change from the beginning to the end of the story?', answer: 'He goes from shy and alone to happy and included.', wrong: ['He goes from happy to sad.', 'He stops liking chess.', 'He becomes the fastest at tag.'], explanation: 'At first Ben sits alone and does not talk. At the end he teaches the club and laughs.' },
      { difficulty: 3, skill: 'Inference', prompt: 'Why did Ben NOT say a word when Lucas first asked about chess?', answer: 'He felt shy around new people.', wrong: ['He did not know how to play.', 'He was angry at Lucas.', 'He did not hear the question.'], explanation: 'Ben was new and sat alone, so he was probably shy. He nodded, which shows he did play.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Honeybees at Work',
      genre: 'Nonfiction',
      paragraphs: [
        'A honeybee hive can hold thousands of bees, and each bee has a job.',
        'The queen bee lays all the eggs for the hive. Worker bees are all female. They clean the hive, feed the young bees, make wax, and gather nectar and pollen from flowers.',
        'When a worker bee finds a good patch of flowers, she returns to the hive and does a "waggle dance." The direction and length of the dance tell other bees where to find the food.',
        'By working together, honeybees make honey and keep their hive strong. They also pollinate many of the fruits and vegetables people eat.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'Which bee lays all the eggs for the hive?', answer: 'The queen bee', wrong: ['The worker bees', 'The youngest bee', 'The dancing bee'], explanation: 'The passage says, "The queen bee lays all the eggs for the hive."' },
      { difficulty: 2, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Honeybees have different jobs and work together.', wrong: ['Honey is a sweet food.', 'Bees are dangerous insects.', 'Flowers grow in many colors.'], explanation: 'The passage explains the jobs of different bees and says they work together.' },
      { difficulty: 3, skill: 'Explain using text', prompt: 'Why does a worker bee do a waggle dance?', answer: 'To show other bees where to find food', wrong: ['To keep the hive warm', 'To choose a new queen', 'To scare away other insects'], explanation: 'The dance "tell[s] other bees where to find the food."' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'From Old Paper to New',
      genre: 'Nonfiction',
      paragraphs: [
        'Every week, many families put old newspapers and boxes into recycling bins. But what happens next?',
        'First, trucks bring the paper to a recycling center. There, workers sort it by type. Next, the paper is mixed with water in a giant tub. It becomes a soft, mushy mixture called pulp.',
        'Then the pulp is cleaned to remove ink, tape, and staples. After that, machines spread the pulp into thin sheets and press out the water.',
        'Finally, the sheets are dried on hot rollers. The new paper can become notebooks, cereal boxes, or even more newspapers. Recycling paper saves trees and keeps trash out of landfills.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Vocabulary in context', prompt: 'What is pulp?', answer: 'A soft, mushy mix of paper and water', wrong: ['A kind of tree', 'A recycling truck', 'A box made of plastic'], explanation: 'The passage says the paper "becomes a soft, mushy mixture called pulp."' },
      { difficulty: 2, skill: 'Sequence', prompt: 'What happens right after the pulp is cleaned?', answer: 'Machines spread it into thin sheets.', wrong: ['Trucks bring it to the center.', 'Workers sort it by type.', 'It is mixed with water in a tub.'], explanation: '"After that, machines spread the pulp into thin sheets and press out the water."' },
      { difficulty: 3, skill: 'Author’s purpose', prompt: 'Why did the author most likely write this passage?', answer: 'To explain how paper is recycled', wrong: ['To tell a funny story about trucks', 'To convince people to buy newspapers', 'To describe different kinds of trees'], explanation: 'The passage uses steps (first, next, then, finally) to explain the recycling process.' },
    ],
  },
]

const GRADE_2_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Compound words', prompt: 'Which word is a compound word?', answer: 'sunflower', wrong: ['garden', 'happy', 'little'], explanation: 'Sunflower is made of two words: sun + flower.' },
  { difficulty: 1, skill: 'Contractions', prompt: 'What does the word didn’t mean?', answer: 'did not', wrong: ['do not', 'does not', 'did it'], explanation: 'Didn’t is a short way to write "did not."' },
  { difficulty: 1, skill: 'Synonyms', prompt: 'The puppy was tiny. Which word means almost the same as tiny?', answer: 'small', wrong: ['loud', 'fast', 'huge'], explanation: 'Tiny and small both mean little in size.' },
  { difficulty: 2, skill: 'Vowel sounds', prompt: 'Which word has the same vowel sound as boat?', answer: 'rope', wrong: ['cot', 'but', 'book'], explanation: 'Boat and rope both have the long o sound.' },
  { difficulty: 2, skill: 'Prefixes', prompt: 'What does the word unhappy mean?', answer: 'not happy', wrong: ['very happy', 'happy again', 'happy before'], explanation: 'The prefix un- means "not," so unhappy means not happy.' },
  { difficulty: 2, skill: 'Antonyms', prompt: 'Which word means the opposite of noisy?', answer: 'quiet', wrong: ['loud', 'busy', 'funny'], explanation: 'Noisy means full of sound. Quiet means with little sound.' },
  { difficulty: 2, skill: 'Syllables', prompt: 'Which word has three syllables?', answer: 'banana', wrong: ['apple', 'grape', 'peach'], explanation: 'Ba-na-na has three syllables.' },
  { difficulty: 3, skill: 'Suffixes', prompt: 'What does the word helpful mean?', answer: 'full of help', wrong: ['without help', 'help again', 'not helping'], explanation: 'The suffix -ful means "full of," so helpful means full of help.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'Jada swung the bat and hit the ball. Which sentence uses bat the same way?', answer: 'Dad bought a new bat for the game.', wrong: ['A bat flew out of the cave.', 'The bat sleeps during the day.', 'We saw a bat hanging upside down.'], explanation: 'In both sentences, bat means the stick used to hit a ball.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'The trail was so narrow that only one person could walk on it at a time. What does narrow mean?', answer: 'not wide', wrong: ['very long', 'very muddy', 'not steep'], explanation: 'Only one person fit at a time, so the trail was not wide.' },
]

const GRADE_3_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Prefixes', prompt: 'What does the word reread mean?', answer: 'read again', wrong: ['not read', 'read before', 'read wrong'], explanation: 'The prefix re- means "again."' },
  { difficulty: 1, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? The students put ___ backpacks on the hooks.', answer: 'their', wrong: ['there', 'they’re', 'the'], explanation: 'Their shows that something belongs to a group of people.' },
  { difficulty: 1, skill: 'Antonyms', prompt: 'Which word is the opposite of ancient?', answer: 'modern', wrong: ['old', 'broken', 'huge'], explanation: 'Ancient means very old. Modern means new or of today.' },
  { difficulty: 2, skill: 'Suffixes', prompt: 'What does the word fearless mean?', answer: 'without fear', wrong: ['full of fear', 'fear again', 'a little fear'], explanation: 'The suffix -less means "without."' },
  { difficulty: 2, skill: 'Prefixes', prompt: 'What does the word misspell mean?', answer: 'spell wrongly', wrong: ['spell again', 'spell before', 'not able to spell'], explanation: 'The prefix mis- means "wrongly" or "badly."' },
  { difficulty: 2, skill: 'Synonyms', prompt: 'The hikers were exhausted after the long climb. Which word means about the same as exhausted?', answer: 'very tired', wrong: ['very excited', 'very hungry', 'very lost'], explanation: 'After a long climb the hikers would be very tired.' },
  { difficulty: 2, skill: 'Dictionary skills', prompt: 'Which word would come between the guide words lamp and lemon in a dictionary?', answer: 'leaf', wrong: ['lake', 'lion', 'lunch'], explanation: 'Leaf comes after lamp (e after a) and before lemon (a before m).' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'The judge will rule that the race was fair. What does rule mean in this sentence?', answer: 'to decide officially', wrong: ['a straight measuring stick', 'a direction to follow in a game', 'to draw lines on paper'], explanation: 'A judge "rules" by making an official decision.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'Max was reluctant to jump into the cold lake, so he stood on the dock for a long time. What does reluctant mean?', answer: 'not wanting to do something', wrong: ['excited to try', 'able to swim fast', 'feeling very warm'], explanation: 'Max waited a long time, so he did not want to jump in.' },
  { difficulty: 3, skill: 'Figurative language', prompt: 'What does it mean when someone says, "It’s raining cats and dogs"?', answer: 'It is raining very hard.', wrong: ['Pets are falling from the sky.', 'It is a sunny day.', 'Animals are playing outside.'], explanation: 'This is an idiom, a saying that means it is raining very hard.' },
]

export const SET_A_PASSAGES: Record<Grade, PassageSet[]> = { 2: GRADE_2_PASSAGES, 3: GRADE_3_PASSAGES }
export const SET_A_WORDS: Record<Grade, ItemSpec[]> = { 2: GRADE_2_WORDS, 3: GRADE_3_WORDS }
