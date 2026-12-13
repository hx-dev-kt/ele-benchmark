import type { ItemSpec, PassageSet } from './readingBank.ts'
import type { Grade } from './types.ts'

const GRADE_2_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'Max Makes a Card',
      genre: 'Fiction',
      paragraphs: [
        'It was Grandma’s birthday. Max wanted to give her a gift, but he did not have any money.',
        'He sat at the kitchen table and thought. Then he got out paper, glue, and his box of crayons.',
        'Max folded the paper in half. On the front, he drew Grandma’s garden with red and yellow flowers. Inside, he wrote, "You make every day bright."',
        'When Grandma opened the card, her eyes filled with happy tears. "This is the best gift of all," she said. "You made it with love."',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Whose birthday was it?', answer: 'Grandma’s', wrong: ['Max’s', 'Mom’s', 'His teacher’s'], explanation: 'The story begins, "It was Grandma’s birthday."' },
      { difficulty: 2, skill: 'Problem and solution', prompt: 'What problem did Max have at first?', answer: 'He did not have money to buy a gift.', wrong: ['He lost his box of crayons.', 'He forgot it was Grandma’s birthday.', 'He could not find any paper.'], explanation: 'Max wanted to give a gift, "but he did not have any money."' },
      { difficulty: 3, skill: 'Character feelings', prompt: 'Why did Grandma’s eyes fill with tears?', answer: 'She loved the card Max made for her.', wrong: ['She was sad about her birthday.', 'She did not like the flowers.', 'She hurt her hand on the glue.'], explanation: 'They were "happy tears," and she said the card was "the best gift of all."' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'The Two Towers',
      genre: 'Fiction',
      paragraphs: [
        'Jada and Ben each wanted to build the tallest block tower in the class. Jada took all the red blocks. Ben took all the blue blocks.',
        'Jada’s tower got tall, but then it began to wobble. Ben’s tower wobbled too. Both towers fell with a loud crash.',
        'Ben sighed. "My tower needs a wider bottom," he said. "Mine needs more blocks," said Jada.',
        '"Let’s build one tower together," said Ben. They used red and blue blocks. They made the bottom wide and strong. This time, the tower stood taller than both of them!',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What happened to both towers at first?', answer: 'They fell down.', wrong: ['They were painted.', 'They stood all day.', 'They were put away.'], explanation: 'The story says, "Both towers fell with a loud crash."' },
      { difficulty: 2, skill: 'Sequence', prompt: 'What did Jada and Ben do after their towers fell?', answer: 'They built one tower together.', wrong: ['They took all the red blocks.', 'They went outside to play.', 'They each built a smaller tower.'], explanation: 'After the crash, Ben said, "Let’s build one tower together."' },
      { difficulty: 3, skill: 'Lesson', prompt: 'What lesson does the story teach?', answer: 'Working together can help you do more.', wrong: ['It is best to work alone.', 'Red blocks are better than blue blocks.', 'Towers should always be short.'], explanation: 'Alone, both towers fell. Together, they built a tower taller than both of them.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Owls at Night',
      genre: 'Nonfiction',
      paragraphs: [
        'Owls are birds that hunt at night. Most owls sleep during the day and wake up when the sun goes down.',
        'Owls have big eyes that help them see in the dark. They cannot move their eyes, so they turn their heads instead. An owl can turn its head almost all the way around.',
        'Owls also have very good hearing. They can hear a mouse moving under the leaves or even under the snow.',
        'The edges of an owl’s feathers are soft. This lets the owl fly without making a sound. The mouse does not hear the owl coming!',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'When do most owls hunt?', answer: 'At night', wrong: ['In the morning', 'At lunchtime', 'Only in winter'], explanation: 'The passage says, "Owls are birds that hunt at night."' },
      { difficulty: 2, skill: 'Reasons in text', prompt: 'Why does an owl turn its head to look around?', answer: 'It cannot move its eyes.', wrong: ['It wants to go to sleep.', 'Its feathers are soft.', 'It cannot hear well.'], explanation: 'Owls "cannot move their eyes, so they turn their heads instead."' },
      { difficulty: 3, skill: 'Cause and effect', prompt: 'What lets an owl fly without making a sound?', answer: 'The soft edges of its feathers', wrong: ['Its big eyes', 'Its very good hearing', 'Sleeping during the day'], explanation: 'The edges of the feathers are soft, and "this lets the owl fly without making a sound."' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Taking Care of Your Teeth',
      genre: 'Nonfiction',
      paragraphs: [
        'Your teeth help you bite and chew your food. They also help you talk clearly. That is why it is important to take care of them.',
        'Brush your teeth two times each day, in the morning and before bed. Use a small dab of toothpaste. Brush the front, the back, and the top of every tooth.',
        'Tiny bits of food can get stuck between your teeth. Floss helps you pull them out.',
        'Too many sweet foods and drinks can make holes in your teeth. These holes are called cavities. Fruits, vegetables, and water help keep your teeth strong.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'How many times each day should you brush your teeth?', answer: 'Two times', wrong: ['One time', 'Three times', 'Five times'], explanation: 'The passage says, "Brush your teeth two times each day."' },
      { difficulty: 2, skill: 'Vocabulary in context', prompt: 'What are cavities?', answer: 'Holes in your teeth', wrong: ['Bits of stuck food', 'Kinds of toothpaste', 'Sweet drinks'], explanation: 'Sweet foods "can make holes in your teeth. These holes are called cavities."' },
      { difficulty: 3, skill: 'Author’s purpose', prompt: 'Why did the author write this passage?', answer: 'To teach how to keep teeth healthy', wrong: ['To tell a funny story about a dentist', 'To get you to eat more candy', 'To explain how to cook vegetables'], explanation: 'Each paragraph gives facts and tips about caring for your teeth.' },
    ],
  },
]

const GRADE_3_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Spelling Bee',
      genre: 'Fiction',
      paragraphs: [
        'Mina had practiced her spelling words every night for two weeks. Her dad read the words aloud while she dried the dishes, and she spelled each one back to him.',
        'On the day of the class spelling bee, Mina felt like her stomach was full of butterflies. Her hands shook as she walked to the front of the room.',
        'Her first word was "garden." Mina took a deep breath and spelled it slowly. "Correct!" said Mr. Patel. The next words felt easy, because she had practiced them so many times.',
        'At last, only Mina and Theo were left. Theo missed the word "neighbor." Mina spelled it right and won the bee.',
        'Later, Theo sat alone and looked down at his shoes. Mina walked over to him. "You did great," she said. "Do you want to practice with me for the next one?" Theo smiled and nodded.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'How did Mina practice for the spelling bee?', answer: 'She spelled words for her dad each night.', wrong: ['She read a dictionary at school.', 'She wrote the words on the board.', 'She practiced with Theo every day.'], explanation: 'Her dad read the words aloud, "and she spelled each one back to him."' },
      { difficulty: 2, skill: 'Figurative language', prompt: 'Mina felt like her stomach was "full of butterflies." What does this tell you?', answer: 'She felt nervous.', wrong: ['She was hungry.', 'She ate too much lunch.', 'She liked bugs.'], explanation: 'Her hands also shook, which shows she was nervous, not that she had real butterflies.' },
      { difficulty: 3, skill: 'Character traits', prompt: 'What does Mina’s choice at the end show about her?', answer: 'She is kind to others.', wrong: ['She likes to brag.', 'She wants to quit spelling.', 'She is upset with Theo.'], explanation: 'Mina noticed Theo was sad, cheered him up, and offered to practice with him.' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'The Hill on Oak Street',
      genre: 'Fiction',
      paragraphs: [
        'Every day after school, Sofia rode her bike home with her older brother, Mateo. The ride was easy until they reached Oak Street. The hill there was so steep that Sofia always had to get off and push her bike to the top.',
        '"I will never make it up this hill," Sofia said one afternoon. Mateo shook his head. "Try to go a little farther each day," he said.',
        'On Monday, Sofia pedaled past the mailbox before she had to stop. On Wednesday, she made it to the big oak tree. Her legs burned, but she went a little farther each time.',
        'On Friday, Sofia pushed hard on her pedals. She passed the mailbox. She passed the oak tree. Then, puffing and red in the face, she rode all the way to the top!',
        'Mateo cheered. Sofia grinned. "I guess never was the wrong word," she said.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Problem', prompt: 'What was Sofia’s problem?', answer: 'She could not ride up the steep hill.', wrong: ['Her bike had a flat tire.', 'She got lost on the way home.', 'Her brother rode too fast.'], explanation: 'The hill was so steep that Sofia "always had to get off and push her bike."' },
      { difficulty: 2, skill: 'Sequence', prompt: 'How far up the hill did Sofia ride on Wednesday?', answer: 'To the big oak tree', wrong: ['To the mailbox', 'All the way to the top', 'Only to the bottom'], explanation: '"On Wednesday, she made it to the big oak tree."' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the theme of the story?', answer: 'If you keep trying, you can get better a little at a time.', wrong: ['Hills are too hard for kids.', 'You should always ride with your brother.', 'Walking is better than riding a bike.'], explanation: 'Sofia went a little farther each day until she reached the top, so "never" was the wrong word.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Camels in the Desert',
      genre: 'Nonfiction',
      paragraphs: [
        'A desert is a very dry place. It may not rain there for months. Days can be very hot, and nights can be cold. Still, camels live in deserts in many parts of the world.',
        'Many people think a camel’s hump holds water, but it does not. Instead, it stores fat. When food is hard to find, the camel’s body uses the fat for energy.',
        'Camels can go many days without a drink. When they do find water, they can drink a huge amount very quickly.',
        'Camels have other helpful body parts, too. Two rows of long eyelashes keep sand out of their eyes. They can close their noses during sandstorms. Their wide, flat feet help them walk on soft sand without sinking.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'What does a camel’s hump store?', answer: 'Fat', wrong: ['Water', 'Sand', 'Milk'], explanation: 'The passage says the hump does not hold water. "Instead, it stores fat."' },
      { difficulty: 2, skill: 'Main idea', prompt: 'What is the main idea of this passage?', answer: 'Camels have body parts that help them live in the desert.', wrong: ['Deserts are cold at night.', 'Sandstorms can be dangerous.', 'Camels drink a lot of water.'], explanation: 'Each paragraph explains how a camel’s body helps it live in a hot, dry place.' },
      { difficulty: 3, skill: 'Text evidence', prompt: 'Which detail explains how camels can walk on soft sand?', answer: 'Their wide, flat feet keep them from sinking.', wrong: ['Their long eyelashes keep sand out.', 'They can close their noses.', 'Their humps store fat.'], explanation: 'The passage says their wide, flat feet "help them walk on soft sand without sinking."' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'The First Trip to the Moon',
      genre: 'Nonfiction',
      paragraphs: [
        'For a long time, people looked up at the Moon and wondered what it would be like to visit. In July 1969, three American astronauts made the trip. Their mission was called Apollo 11.',
        'A giant rocket blasted them into space. The trip to the Moon took about four days. Michael Collins stayed in the main spaceship as it circled the Moon. Neil Armstrong and Buzz Aldrin flew a small craft down to the ground.',
        'Neil Armstrong was the first person to step onto the Moon. Buzz Aldrin was next. They picked up rocks and dust, took pictures, and set up tools for science. They also planted a flag.',
        'The Moon has no wind or rain, so their footprints are most likely still there today. After the visit, all three men flew home safely and splashed down in the Pacific Ocean.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'Who was the first person to step onto the Moon?', answer: 'Neil Armstrong', wrong: ['Buzz Aldrin', 'Michael Collins', 'Apollo Eleven'], explanation: 'The passage says, "Neil Armstrong was the first person to step onto the Moon."' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'Why are the footprints most likely still on the Moon?', answer: 'The Moon has no wind or rain.', wrong: ['The astronauts covered them up.', 'The astronauts stepped very hard.', 'People visit the Moon to clean them.'], explanation: '"The Moon has no wind or rain, so their footprints are most likely still there today."' },
      { difficulty: 3, skill: 'Inference', prompt: 'Why did Michael Collins NOT walk on the Moon?', answer: 'He stayed in the main spaceship as it circled the Moon.', wrong: ['He was afraid of the dark.', 'He stayed home on Earth.', 'He got sick on the trip.'], explanation: 'Collins "stayed in the main spaceship as it circled the Moon" while the others flew down.' },
    ],
  },
]

const GRADE_2_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Rhyming words', prompt: 'Which word rhymes with light?', answer: 'night', wrong: ['lift', 'late', 'lamp'], explanation: 'Light and night both end with the -ight sound.' },
  { difficulty: 1, skill: 'Compound words', prompt: 'Which word is a compound word?', answer: 'sunflower', wrong: ['summer', 'follow', 'sister'], explanation: 'Sunflower is made of two words: sun + flower.' },
  { difficulty: 1, skill: 'Antonyms', prompt: 'Which word means the opposite of loud?', answer: 'quiet', wrong: ['big', 'fast', 'happy'], explanation: 'Loud means making a lot of noise. Quiet means making very little noise.' },
  { difficulty: 2, skill: 'Contractions', prompt: 'What does the word didn’t mean?', answer: 'did not', wrong: ['do not', 'does not', 'did it'], explanation: 'Didn’t is a short way to write "did not."' },
  { difficulty: 2, skill: 'Plurals', prompt: 'Which word means more than one baby?', answer: 'babies', wrong: ['babys', 'babyes', 'babes'], explanation: 'When a word ends in a consonant + y, change the y to i and add -es: baby becomes babies.' },
  { difficulty: 2, skill: 'Prefixes', prompt: 'What does the word unlock mean?', answer: 'to open a lock', wrong: ['to lock again', 'to lock before', 'to lock tightly'], explanation: 'The prefix un- means "the opposite of," so unlock means to open a lock.' },
  { difficulty: 2, skill: 'Synonyms', prompt: 'The puppy was tiny. Which word means almost the same as tiny?', answer: 'small', wrong: ['loud', 'brown', 'happy'], explanation: 'Tiny and small both mean little in size.' },
  { difficulty: 3, skill: 'Suffixes', prompt: 'What does the word helpful mean?', answer: 'full of help', wrong: ['without help', 'help again', 'help before'], explanation: 'The suffix -ful means "full of," so helpful means full of help.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'The bat flew out of the cave at night. Which sentence uses bat the same way?', answer: 'A bat was hanging upside down in the barn.', wrong: ['Sam swung the bat and hit the ball.', 'Dad bought me a new baseball bat.', 'It is my turn to bat.'], explanation: 'In both sentences, a bat is a small animal that flies.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'The hungry boy gobbled his lunch in two minutes. What does gobbled mean?', answer: 'ate very fast', wrong: ['ate very slowly', 'threw away', 'cooked'], explanation: 'Being hungry and finishing in two minutes are clues that he ate very fast.' },
]

const GRADE_3_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Prefixes', prompt: 'What does the word unhappy mean?', answer: 'not happy', wrong: ['very happy', 'happy again', 'happy before'], explanation: 'The prefix un- means "not," so unhappy means not happy.' },
  { difficulty: 1, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? Please put the books over ___.', answer: 'there', wrong: ['their', 'they’re', 'they'], explanation: 'There tells about a place.' },
  { difficulty: 1, skill: 'Synonyms', prompt: 'Which word means about the same as begin?', answer: 'start', wrong: ['finish', 'stop', 'wait'], explanation: 'Begin and start both mean to do the first part of something.' },
  { difficulty: 2, skill: 'Suffixes', prompt: 'What does the word fearless mean?', answer: 'without fear', wrong: ['full of fear', 'fear again', 'fear before'], explanation: 'The suffix -less means "without," so fearless means without fear.' },
  { difficulty: 2, skill: 'Root words', prompt: 'What is the root word in replanted?', answer: 'plant', wrong: ['re', 'planted', 'ant'], explanation: 'Replanted is re- + plant + -ed. The root word is plant.' },
  { difficulty: 2, skill: 'Antonyms', prompt: 'Which word is the opposite of ancient?', answer: 'new', wrong: ['old', 'broken', 'large'], explanation: 'Ancient means very old. New is the opposite.' },
  { difficulty: 2, skill: 'Dictionary skills', prompt: 'The guide words on a dictionary page are pack and pear. Which word would be on that page?', answer: 'paint', wrong: ['plum', 'owl', 'pig'], explanation: 'Paint comes after pack and before pear in ABC order.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'Please file your papers in the blue folder. What does file mean in this sentence?', answer: 'to put away in order', wrong: ['a tool for smoothing nails', 'a line of people walking', 'to rub something smooth'], explanation: 'Putting papers in a folder means storing them in order.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'The trail was so narrow that we had to walk in a single line. What does narrow mean?', answer: 'not wide', wrong: ['very long', 'very muddy', 'very steep'], explanation: 'Walking in a single line is a clue that the trail was not wide.' },
  { difficulty: 3, skill: 'Figurative language', prompt: 'Ms. Lee looked outside and said, "It is raining cats and dogs!" What did she mean?', answer: 'It is raining very hard.', wrong: ['Pets are falling from the sky.', 'It is raining a little.', 'The animals want to go outside.'], explanation: '"Raining cats and dogs" is an idiom that means it is raining very hard.' },
]

export const SET_C_PASSAGES: Record<Grade, PassageSet[]> = { 2: GRADE_2_PASSAGES, 3: GRADE_3_PASSAGES }
export const SET_C_WORDS: Record<Grade, ItemSpec[]> = { 2: GRADE_2_WORDS, 3: GRADE_3_WORDS }
