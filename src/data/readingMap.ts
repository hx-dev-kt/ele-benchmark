import type { ItemSpec, PassageSet } from './readingBank'
import type { Grade, MapGoal } from './types'

/**
 * Hand-written MAP Growth–style reading items, used only by MAP mode.
 * Each item names its MAP goal area. `also` marks a "choose TWO" item:
 * both `answer` and `also` must be selected.
 */
export type MapItemSpec = ItemSpec & { goal: MapGoal; also?: string }
export type MapPassageSet = Omit<PassageSet, 'items'> & { items: MapItemSpec[] }

export const MAP_PASSAGES: Record<Grade, MapPassageSet[]> = {
  2: [
    {
      strand: 'fiction',
      passage: {
        title: 'Kai’s Kite',
        genre: 'Fiction',
        paragraphs: [
          'Kai and his grandma made a kite out of red paper and thin sticks. Kai drew a big yellow sun in the middle.',
          'At the park, Kai ran as fast as he could. The kite bumped along the grass and would not go up. Kai frowned and kicked a rock.',
          'Grandma licked her finger and held it up. "The wind is coming from the lake," she said. "Turn around and let the wind help you."',
          'Kai turned to face the other way. This time, he ran slowly. A gust of wind caught the kite, and it rose high over the trees.',
          'Kai laughed. "The sun is flying in the sky!" he shouted.',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Story details', prompt: 'What did Kai draw on the kite?', answer: 'A yellow sun', wrong: ['A red bird', 'A blue lake', 'A tall tree'], explanation: '"Kai drew a big yellow sun in the middle."' },
        { goal: 'literary', difficulty: 2, skill: 'Problem and solution', prompt: 'How did Kai solve his problem?', answer: 'He turned so the wind could help him.', wrong: ['He made a new kite.', 'He ran faster and faster.', 'He asked Grandma to fly it.'], explanation: 'Grandma told him to turn around. When he did, the wind caught the kite.' },
        { goal: 'craft', difficulty: 3, skill: 'Author’s craft', prompt: 'Why does the author tell us that Grandma licked her finger and held it up?', answer: 'To show she was checking which way the wind blew', wrong: ['To show she was hungry', 'To show she wanted to go home', 'To show she was pointing at the trees'], explanation: 'Right after, Grandma says, "The wind is coming from the lake."' },
        { goal: 'vocabulary', difficulty: 3, skill: 'Context clues', prompt: 'In paragraph 4, what does the word gust mean?', answer: 'a sudden strong wind', wrong: ['a soft rain', 'a loud noise', 'a big tree'], explanation: 'A gust of wind caught the kite and lifted it high, so a gust is a sudden strong wind.' },
        { goal: 'literary', difficulty: 3, skill: 'Character feelings', prompt: 'Which TWO sentences show how Kai felt at the end of the story?', answer: 'Kai laughed.', also: '"The sun is flying in the sky!" he shouted.', wrong: ['Kai frowned and kicked a rock.', 'The kite bumped along the grass.', 'Kai turned to face the other way.'], explanation: 'At the end Kai laughs and shouts with joy. Frowning and kicking happened earlier.' },
      ],
    },
    {
      strand: 'fiction',
      passage: {
        title: 'The Quiet Drum',
        genre: 'Fiction',
        paragraphs: [
          'My name is Rosa, and I play the drum in our class band. I like to play loud. Boom, boom, BOOM!',
          'One day, Mr. Lee said, "Rosa, today we are playing a lullaby. A lullaby is a soft song that helps babies sleep. Can you play softly?"',
          'I tapped the drum with just my fingertips. Tap, tap, tap. It sounded like rain on a window.',
          'When the song ended, the room was very quiet. Then Ben whispered, "That was the best part." I smiled. Playing soft was hard, but I did it.',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Story details', prompt: 'What does Rosa play in the class band?', answer: 'The drum', wrong: ['The piano', 'The flute', 'The bells'], explanation: '"I play the drum in our class band."' },
        { goal: 'craft', difficulty: 2, skill: 'Point of view', prompt: 'Who is telling this story?', answer: 'Rosa', wrong: ['Mr. Lee', 'Ben', 'A baby'], explanation: 'The story says "My name is Rosa" and uses I and me.' },
        { goal: 'vocabulary', difficulty: 2, skill: 'Context clues', prompt: 'What is a lullaby?', answer: 'a soft song that helps babies sleep', wrong: ['a loud marching song', 'a kind of drum', 'a game for the class'], explanation: 'Mr. Lee says, "A lullaby is a soft song that helps babies sleep."' },
        { goal: 'craft', difficulty: 3, skill: 'Word choice', prompt: 'Why does the author include the words "Tap, tap, tap"?', answer: 'To help the reader hear how soft the drum sounded', wrong: ['To show that Rosa was knocking on a door', 'To tell how many songs the band played', 'To show that Rosa was angry'], explanation: 'The words sound like the soft drum. The story says it sounded like rain on a window.' },
        { goal: 'literary', difficulty: 3, skill: 'Lesson', prompt: 'What lesson does Rosa learn?', answer: 'Doing something hard can make you proud.', wrong: ['Loud music is always the best.', 'Drums should never be played.', 'Babies do not like music.'], explanation: '"Playing soft was hard, but I did it." Rosa smiles because she is proud.' },
      ],
    },
    {
      strand: 'fiction',
      passage: {
        title: 'Turtle Takes the Long Way',
        genre: 'Fiction',
        paragraphs: [
          'Rabbit and Turtle wanted to reach the big oak tree before lunch. Rabbit said, "I know a shortcut through the swamp. Come with me!"',
          'Turtle looked at the swamp. It was full of thick mud. "I will take the long path," Turtle said. "It is dry and safe."',
          'Rabbit hopped into the swamp. Soon his feet were stuck in the mud. He pulled and pulled, but he could not get out.',
          'Turtle walked slowly along the path. When he got to the oak tree, he saw Rabbit far away, still stuck. Turtle asked a frog to help pull Rabbit free.',
          'Later, Rabbit said, "The fast way is not always the best way."',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Story details', prompt: 'Where did Rabbit and Turtle want to go?', answer: 'To the big oak tree', wrong: ['To the swamp', 'To the pond', 'To Rabbit’s house'], explanation: '"Rabbit and Turtle wanted to reach the big oak tree before lunch."' },
        { goal: 'literary', difficulty: 2, skill: 'Cause and effect', prompt: 'Why did Rabbit get stuck?', answer: 'The swamp was full of thick mud.', wrong: ['Turtle tied him to a tree.', 'He was too tired to hop.', 'The path was too dry.'], explanation: 'The swamp "was full of thick mud," and Rabbit’s feet got stuck in it.' },
        { goal: 'literary', difficulty: 2, skill: 'Lesson', prompt: 'What is the lesson of this story?', answer: 'The fast way is not always the best way.', wrong: ['Frogs are good swimmers.', 'Always take a shortcut.', 'Turtles do not like lunch.'], explanation: 'Rabbit took the shortcut and got stuck. He says the lesson at the end.' },
        { goal: 'literary', difficulty: 3, skill: 'Compare characters', prompt: 'How are Rabbit and Turtle different?', answer: 'Rabbit rushes, but Turtle is careful.', wrong: ['Rabbit is careful, but Turtle rushes.', 'Rabbit is kind, but Turtle is mean.', 'Both of them get stuck.'], explanation: 'Rabbit hops right into the swamp. Turtle picks the safe path.' },
        { goal: 'craft', difficulty: 3, skill: 'Genre', prompt: 'This story is a fable. How can you tell?', answer: 'The animals talk, and the story teaches a lesson.', wrong: ['It tells true facts about turtles.', 'It has headings and a map.', 'It is a poem with rhyming lines.'], explanation: 'Fables often have talking animals and end with a lesson.' },
      ],
    },
    {
      strand: 'fiction',
      passage: {
        title: 'Snow Day',
        genre: 'Fiction',
        paragraphs: [
          'I woke up early and looked outside.\nThe world was white and soft and wide.\nNo bus today, no school, no bell.\nJust snow as far as I could tell!',
          'I pulled my boots and mittens on\nand ran out to the snowy lawn.\nI rolled a ball, then two, then three.\nA snowman just as tall as me!',
          'When Mom called in, my cheeks were red.\nI drank hot cocoa, then went to bed.\nI hope the snow will stay and stay,\nso I can have one more snow day.',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Story details', prompt: 'Why is there no school in the poem?', answer: 'It snowed.', wrong: ['It is a holiday.', 'The bus broke.', 'The child is sick.'], explanation: 'The child sees snow and says there is no bus and no school today.' },
        { goal: 'craft', difficulty: 2, skill: 'Rhyme', prompt: 'Which word from the poem rhymes with red?', answer: 'bed', wrong: ['cheeks', 'Mom', 'snow'], explanation: 'Red and bed end with the same sound.' },
        { goal: 'literary', difficulty: 2, skill: 'Key details', prompt: 'Which TWO things did the child put on before going outside?', answer: 'boots', also: 'mittens', wrong: ['cocoa', 'a bell', 'a hat'], explanation: '"I pulled my boots and mittens on."' },
        { goal: 'craft', difficulty: 2, skill: 'Poem structure', prompt: 'How many stanzas, or groups of lines, are in this poem?', answer: '3', wrong: ['4', '12', '1'], explanation: 'The poem has three groups of four lines.' },
        { goal: 'literary', difficulty: 3, skill: 'Inference', prompt: 'How does the child feel about snow days?', answer: 'Happy and wishing for more', wrong: ['Scared of the cold', 'Sad to miss school', 'Angry at the snow'], explanation: 'The child plays in the snow and hopes for "one more snow day."' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'Busy Bees',
        genre: 'Nonfiction',
        paragraphs: [
          '## What Bees Do',
          'Honeybees fly from flower to flower. They drink a sweet juice called nectar. They also carry yellow dust called pollen on their legs.',
          '## How Bees Help Plants',
          'When a bee visits a flower, some pollen falls off. That pollen helps the flower make seeds. New plants can grow from those seeds.',
          '## Making Honey',
          'Bees bring nectar back to the hive. They keep it in tiny wax rooms called cells. Over time, the nectar turns into honey. Bees eat the honey in winter when there are no flowers.',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Key details', prompt: 'What do bees carry on their legs?', answer: 'Pollen', wrong: ['Honey', 'Wax', 'Seeds'], explanation: '"They also carry yellow dust called pollen on their legs."' },
        { goal: 'craft', difficulty: 2, skill: 'Text features', prompt: 'Under which heading can you find out what bees eat in winter?', answer: 'Making Honey', wrong: ['What Bees Do', 'How Bees Help Plants', 'Busy Bees'], explanation: 'The Making Honey section says bees eat honey in winter.' },
        { goal: 'vocabulary', difficulty: 2, skill: 'Context clues', prompt: 'What are cells in this passage?', answer: 'tiny wax rooms in a hive', wrong: ['small parts of a flower', 'seeds that grow plants', 'bees that make honey'], explanation: 'The passage says bees keep nectar "in tiny wax rooms called cells."' },
        { goal: 'informational', difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Bees work hard, make honey, and help plants grow.', wrong: ['Honey is sweet.', 'Flowers have yellow dust.', 'Bees sleep all winter.'], explanation: 'Each section tells about a job bees do.' },
        { goal: 'informational', difficulty: 3, skill: 'Explain using text', prompt: 'How does a bee help a flower make seeds?', answer: 'Pollen falls off the bee onto the flower.', wrong: ['The bee drinks all the nectar.', 'The bee builds a wax cell.', 'The bee eats honey in winter.'], explanation: '"When a bee visits a flower, some pollen falls off. That pollen helps the flower make seeds."' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'How to Grow a Bean Plant',
        genre: 'Nonfiction',
        paragraphs: [
          'You can grow your own bean plant. You will need a cup, some soil, a bean seed, and water.',
          'First, fill the cup with soil. Next, push the bean seed into the soil about as deep as your finger. Then, water the soil until it is damp but not soaked.',
          'Put the cup in a sunny window. Check the soil every day. If it feels dry, add a little water.',
          'In about a week, a small green shoot will poke out of the soil. Soon it will grow leaves!',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Sequence', prompt: 'What is the first step?', answer: 'Fill the cup with soil.', wrong: ['Water the soil.', 'Put the cup in a window.', 'Push in the seed.'], explanation: '"First, fill the cup with soil."' },
        { goal: 'informational', difficulty: 2, skill: 'Key details', prompt: 'What should you do if the soil feels dry?', answer: 'Add a little water.', wrong: ['Add more soil.', 'Plant a new seed.', 'Move the cup to a dark place.'], explanation: '"If it feels dry, add a little water."' },
        { goal: 'vocabulary', difficulty: 2, skill: 'Context clues', prompt: 'The soil should be damp but not soaked. What does damp mean?', answer: 'a little wet', wrong: ['very dry', 'very hot', 'full of seeds'], explanation: 'Damp is a little wet. Soaked would be very wet.' },
        { goal: 'craft', difficulty: 3, skill: 'Text structure', prompt: 'Why does the author use the words First, Next, and Then?', answer: 'To show the steps in order', wrong: ['To compare two plants', 'To tell a made-up story', 'To list things you need'], explanation: 'These words tell the order of the steps.' },
        { goal: 'craft', difficulty: 3, skill: 'Author’s purpose', prompt: 'Why did the author write this passage?', answer: 'To teach readers how to grow a bean plant', wrong: ['To tell a funny story about beans', 'To get readers to eat more beans', 'To describe a big farm'], explanation: 'The passage gives the things you need and the steps to follow.' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'Frogs and Toads',
        genre: 'Nonfiction',
        paragraphs: [
          'Frogs and toads look a lot alike. Both are amphibians. That means they live part of their lives in water and part on land.',
          'Frogs have smooth, wet skin. They have long back legs, so they can jump far. Most frogs live near ponds and streams.',
          'Toads have dry, bumpy skin. Their back legs are shorter, so they take small hops. Toads can live farther from water, even in gardens.',
          'Both frogs and toads eat bugs. They catch them with long, sticky tongues.',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Key details', prompt: 'What do frogs and toads eat?', answer: 'Bugs', wrong: ['Leaves', 'Fish', 'Seeds'], explanation: '"Both frogs and toads eat bugs."' },
        { goal: 'vocabulary', difficulty: 2, skill: 'Context clues', prompt: 'What is an amphibian?', answer: 'an animal that lives part of its life in water and part on land', wrong: ['an animal that lives only in trees', 'an animal that has feathers', 'an animal that eats only plants'], explanation: 'The passage tells what amphibian means right after the word.' },
        { goal: 'informational', difficulty: 2, skill: 'Compare and contrast', prompt: 'How is a toad’s skin different from a frog’s skin?', answer: 'A toad’s skin is dry and bumpy.', wrong: ['A toad’s skin is smooth and wet.', 'A toad has no skin.', 'A toad’s skin is soft like fur.'], explanation: 'Frogs have smooth, wet skin. Toads have dry, bumpy skin.' },
        { goal: 'informational', difficulty: 3, skill: 'Compare and contrast', prompt: 'Which TWO facts are true about BOTH frogs and toads?', answer: 'They eat bugs.', also: 'They have sticky tongues.', wrong: ['They have smooth, wet skin.', 'They take small hops.', 'They live only in gardens.'], explanation: 'The last paragraph tells what both animals do: eat bugs with sticky tongues.' },
        { goal: 'craft', difficulty: 3, skill: 'Text structure', prompt: 'How does the author organize most of this passage?', answer: 'By telling how frogs and toads are alike and different', wrong: ['By giving the steps to catch a frog', 'By telling a story about a toad', 'By listing events in time order'], explanation: 'The passage compares the skin, legs, and homes of frogs and toads.' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'Why Leaves Change Color',
        genre: 'Nonfiction',
        paragraphs: [
          'In the fall, many trees change from green to red, orange, and yellow. Why does this happen?',
          'Leaves have green coloring inside them. The green helps the leaves use sunlight to make food for the tree.',
          'In fall, the days get shorter and cooler. The tree stops making food. The green color fades away. Then the yellow and orange colors that were hiding in the leaf can be seen.',
          'Soon the leaves dry up and fall to the ground. In spring, new green leaves will grow.',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Key details', prompt: 'What does the green coloring help leaves do?', answer: 'Use sunlight to make food', wrong: ['Fall off the tree', 'Stay warm in winter', 'Grow flowers'], explanation: '"The green helps the leaves use sunlight to make food for the tree."' },
        { goal: 'informational', difficulty: 2, skill: 'Cause and effect', prompt: 'What happens after the tree stops making food?', answer: 'The green color fades away.', wrong: ['The leaves turn green.', 'The days get longer.', 'New leaves grow.'], explanation: '"The tree stops making food. The green color fades away."' },
        { goal: 'craft', difficulty: 2, skill: 'Author’s craft', prompt: 'Why does the author ask a question at the end of the first paragraph?', answer: 'To make readers curious about what comes next', wrong: ['To show the author does not know', 'To tell readers to stop reading', 'To list the colors of leaves'], explanation: 'The rest of the passage answers the question.' },
        { goal: 'informational', difficulty: 3, skill: 'Inference', prompt: 'Where were the yellow and orange colors before fall?', answer: 'Hidden in the leaf under the green', wrong: ['In the ground', 'In the sun', 'On the tree trunk'], explanation: 'The colors "were hiding in the leaf" until the green faded.' },
        { goal: 'vocabulary', difficulty: 3, skill: 'Context clues', prompt: 'In paragraph 3, what does the word fades mean?', answer: 'slowly goes away', wrong: ['gets brighter', 'grows bigger', 'falls down fast'], explanation: 'When the green fades away, the hidden colors can be seen, so fades means slowly goes away.' },
      ],
    },
  ],
  3: [
    {
      strand: 'fiction',
      passage: {
        title: 'Lena’s New Neighbor',
        genre: 'Fiction',
        paragraphs: [
          'When the moving truck pulled up next door, Lena pressed her nose to the window. A girl about her age climbed out, holding a cage with a gray rabbit inside.',
          'Lena wanted to say hello, but her stomach felt full of butterflies. What if the new girl did not like her? She stayed inside all afternoon, peeking through the curtains.',
          'The next morning, Lena saw the rabbit hopping across her own yard. The cage door must have come open! Lena did not stop to think. She grabbed a carrot from the kitchen and ran outside.',
          'She knelt in the grass and held out the carrot. The rabbit twitched its nose and hopped right into her hands. Just then, the new girl came running, her face wet with tears.',
          '"You found Pepper!" the girl cried. "I’m Ana. Thank you so much!" Lena smiled. Suddenly, saying hello did not seem hard at all.',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Story details', prompt: 'What did the new girl carry out of the truck?', answer: 'A cage with a rabbit', wrong: ['A box of toys', 'A bag of carrots', 'A fish bowl'], explanation: 'She was "holding a cage with a gray rabbit inside."' },
        { goal: 'craft', difficulty: 2, skill: 'Figurative language', prompt: 'What does the phrase "her stomach felt full of butterflies" mean?', answer: 'Lena felt nervous.', wrong: ['Lena felt hungry.', 'Lena felt sick from eating.', 'Lena liked bugs.'], explanation: 'Right after, Lena worries the new girl might not like her.' },
        { goal: 'literary', difficulty: 2, skill: 'Cause and effect', prompt: 'Why did Lena run outside?', answer: 'She saw the rabbit loose in her yard.', wrong: ['She wanted to meet Ana.', 'Her mom asked her to.', 'She wanted to plant carrots.'], explanation: 'Lena saw the rabbit hopping across her yard and ran out with a carrot.' },
        { goal: 'literary', difficulty: 3, skill: 'Character change', prompt: 'How does Lena change from the beginning to the end of the story?', answer: 'She goes from shy to comfortable meeting Ana.', wrong: ['She goes from friendly to angry.', 'She goes from brave to scared.', 'She stops liking rabbits.'], explanation: 'At first she hides behind the curtains. At the end, saying hello "did not seem hard at all."' },
        { goal: 'literary', difficulty: 3, skill: 'Theme', prompt: 'Which sentence best states the theme of the story?', answer: 'Helping others can make it easier to make friends.', wrong: ['Rabbits make the best pets.', 'Never open a cage door.', 'Moving to a new house is always fun.'], explanation: 'Helping catch Pepper is what lets Lena meet Ana.' },
      ],
    },
    {
      strand: 'fiction',
      passage: {
        title: 'Ten Feet Tall',
        genre: 'Fiction',
        paragraphs: [
          'I had practiced my spelling words every night for a month. My dad quizzed me at dinner, and my little sister quizzed me in the car. By the day of the spelling bee, I could spell every word on the list backward.',
          'But when I stood on the stage, my mind went blank. The lights were bright, and the room was silent. The judge said, "Your word is enormous."',
          'I took a deep breath, just like Dad had shown me. I pictured the word written on my bedroom wall. "E-N-O-R-M-O-U-S," I said slowly.',
          '"Correct!" said the judge. My knees were still shaking, but I was grinning from ear to ear.',
          'I did not win the whole spelling bee. I came in third. Still, as I walked off the stage, I felt ten feet tall.',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Story details', prompt: 'How did the narrator get ready for the spelling bee?', answer: 'By practicing spelling words every night', wrong: ['By reading a new book', 'By watching other spelling bees', 'By painting words on the wall'], explanation: '"I had practiced my spelling words every night for a month."' },
        { goal: 'craft', difficulty: 2, skill: 'Point of view', prompt: 'Who is telling this story?', answer: 'A student in the spelling bee', wrong: ['The judge', 'The narrator’s dad', 'The narrator’s little sister'], explanation: 'The narrator uses I and me and is the one spelling on stage.' },
        { goal: 'vocabulary', difficulty: 2, skill: 'Word meaning', prompt: 'What does the word enormous mean?', answer: 'very large', wrong: ['very quiet', 'very quick', 'very old'], explanation: 'Enormous means very large or huge.' },
        { goal: 'craft', difficulty: 3, skill: 'Figurative language', prompt: 'What does the narrator mean by "I felt ten feet tall"?', answer: 'The narrator felt very proud.', wrong: ['The narrator grew taller.', 'The narrator was standing on a chair.', 'The narrator felt tired.'], explanation: 'The narrator spelled a hard word and came in third. Feeling "ten feet tall" means feeling proud.' },
        { goal: 'literary', difficulty: 3, skill: 'Text evidence', prompt: 'Which TWO details show that the narrator was nervous on stage?', answer: 'My mind went blank.', also: 'My knees were still shaking.', wrong: ['I came in third.', 'I pictured the word on my bedroom wall.', 'My dad quizzed me at dinner.'], explanation: 'A blank mind and shaking knees both show nervous feelings.' },
      ],
    },
    {
      strand: 'fiction',
      passage: {
        title: 'The Old Oak Tree',
        genre: 'Fiction',
        paragraphs: [
          'I have stood on this hill for a hundred years,\nthrough summer sun and winter tears.\nMy branches reach like open arms\nto shade the cows from nearby farms.',
          'In spring, the robins build their nests\nand tuck their babies in to rest.\nIn fall, I drop my acorns down\nfor squirrels running all around.',
          'The children climb me after school,\nmy leaves above them, green and cool.\nI do not speak, I do not roam,\nbut every creature calls me home.',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Key details', prompt: 'What do the robins do in spring?', answer: 'Build nests', wrong: ['Eat acorns', 'Climb the tree', 'Fly away'], explanation: '"In spring, the robins build their nests."' },
        { goal: 'craft', difficulty: 2, skill: 'Point of view', prompt: 'Who is the speaker of this poem?', answer: 'The oak tree', wrong: ['A child', 'A farmer', 'A squirrel'], explanation: 'The speaker has branches, drops acorns, and has stood on the hill for a hundred years.' },
        { goal: 'craft', difficulty: 2, skill: 'Figurative language', prompt: 'The poem says the branches "reach like open arms." What does this simile help the reader picture?', answer: 'Branches spreading wide, like a hug', wrong: ['Branches breaking in a storm', 'Arms that are tired', 'A person climbing a tree'], explanation: 'Open arms are spread wide, the way the tree’s branches spread to give shade.' },
        { goal: 'literary', difficulty: 3, skill: 'Theme', prompt: 'What is the main message of the poem?', answer: 'The tree is an important home for many living things.', wrong: ['Trees are only useful for climbing.', 'Squirrels should stay away from oaks.', 'Robins live in trees all year.'], explanation: 'Cows, robins, squirrels, and children all use the tree, and "every creature calls me home."' },
        { goal: 'craft', difficulty: 3, skill: 'Poem structure', prompt: 'How is the poem organized?', answer: 'Each stanza tells about different living things that use the tree.', wrong: ['Each stanza tells one step for planting a tree.', 'Each stanza compares two different trees.', 'Each stanza asks the reader a question.'], explanation: 'Stanza 1 tells about cows, stanza 2 about birds and squirrels, and stanza 3 about children.' },
      ],
    },
    {
      strand: 'fiction',
      passage: {
        title: 'The Home-Building Contest',
        genre: 'Fiction',
        paragraphs: [
          'Every year, the forest animals held a contest to see who could build the best home. Beaver always won with his strong dam. This year, Squirrel was determined to beat him.',
          'Squirrel worked fast. She stacked twigs and leaves high in an oak tree and finished in one afternoon. "Done!" she called. "Beaver is still dragging logs. I will surely win."',
          'Beaver did not hurry. He tested each log and packed mud into every crack. It took him a whole week.',
          'The night before the contest, a storm roared through the forest. The wind tore Squirrel’s nest from the tree, and twigs flew across the ground. Beaver’s dam stood firm.',
          'Owl, the judge, looked at what was left. "A home is not about speed," she said. "It is about care." Squirrel nodded. Next year, she would take her time.',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Story details', prompt: 'Who always won the contest?', answer: 'Beaver', wrong: ['Squirrel', 'Owl', 'Rabbit'], explanation: '"Beaver always won with his strong dam."' },
        { goal: 'literary', difficulty: 2, skill: 'Cause and effect', prompt: 'Why was Squirrel’s nest destroyed?', answer: 'The storm’s wind tore it from the tree.', wrong: ['Beaver knocked it down.', 'Owl took it apart.', 'Squirrel forgot to finish it.'], explanation: '"The wind tore Squirrel’s nest from the tree."' },
        { goal: 'literary', difficulty: 2, skill: 'Compare characters', prompt: 'How is Beaver’s way of building different from Squirrel’s?', answer: 'Beaver works slowly and carefully.', wrong: ['Beaver works fast and carelessly.', 'Beaver builds in a tree.', 'Beaver gives up early.'], explanation: 'Squirrel finished in one afternoon. Beaver tested every log and took a week.' },
        { goal: 'literary', difficulty: 3, skill: 'Moral', prompt: 'What lesson does Squirrel learn?', answer: 'Doing a job carefully is better than doing it fast.', wrong: ['Storms only happen at night.', 'Owls are fair judges.', 'Nests are better than dams.'], explanation: 'Owl says, "A home is not about speed. It is about care."' },
        { goal: 'vocabulary', difficulty: 3, skill: 'Context clues', prompt: 'In paragraph 1, what does the word determined mean?', answer: 'having made up her mind to do something', wrong: ['feeling sleepy', 'being afraid', 'being finished'], explanation: 'Squirrel was determined to beat Beaver, so she had made up her mind to win.' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'Sea Turtles',
        genre: 'Nonfiction',
        paragraphs: [
          '## Life in the Ocean',
          'Sea turtles spend almost their whole lives in the ocean. Unlike land turtles, they cannot pull their heads into their shells. Instead, they have strong flippers that help them swim long distances.',
          '## Laying Eggs',
          'A mother sea turtle crawls onto a sandy beach at night. She digs a deep hole with her back flippers and lays about one hundred eggs. Then she covers the eggs with sand and goes back to the sea.',
          '## A Dangerous Trip',
          'After about two months, the baby turtles hatch. They dig out of the sand and rush toward the water. Birds and crabs try to catch them along the way. Bright lights from buildings can also confuse the babies and lead them away from the ocean.',
          '## How People Help',
          'Some beach towns turn off their lights at night when the babies are hatching. Volunteers also guard nests so the eggs stay safe.',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Key details', prompt: 'Where does a mother sea turtle lay her eggs?', answer: 'In a hole on a sandy beach', wrong: ['In the deep ocean', 'In a tree', 'In a pond'], explanation: 'She "crawls onto a sandy beach" and digs a deep hole.' },
        { goal: 'craft', difficulty: 2, skill: 'Text features', prompt: 'Under which heading would you find out why beach towns turn off their lights?', answer: 'How People Help', wrong: ['Life in the Ocean', 'Laying Eggs', 'A Dangerous Trip'], explanation: 'The How People Help section tells about turning off lights.' },
        { goal: 'informational', difficulty: 2, skill: 'Compare and contrast', prompt: 'How are sea turtles different from land turtles?', answer: 'They cannot pull their heads into their shells.', wrong: ['They have no shells.', 'They lay eggs in trees.', 'They cannot swim.'], explanation: '"Unlike land turtles, they cannot pull their heads into their shells."' },
        { goal: 'informational', difficulty: 3, skill: 'Cause and effect', prompt: 'Why do some towns turn off their lights when the babies are hatching?', answer: 'Bright lights can lead baby turtles away from the ocean.', wrong: ['The lights scare away the birds.', 'The volunteers need to sleep.', 'The lights make the sand too hot.'], explanation: 'The A Dangerous Trip section says lights "can also confuse the babies and lead them away from the ocean."' },
        { goal: 'informational', difficulty: 3, skill: 'Key details', prompt: 'Which TWO dangers do baby turtles face on the way to the water?', answer: 'Birds and crabs try to catch them.', also: 'Bright lights confuse them.', wrong: ['Volunteers guard the nests.', 'Their mothers go back to the sea.', 'Sand covers the eggs.'], explanation: 'Birds, crabs, and bright lights are the dangers named in A Dangerous Trip.' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'Should Kids Have Homework?',
        genre: 'Nonfiction',
        paragraphs: [
          '## Kai’s View: Yes, Homework Helps',
          'Homework gives kids extra practice. When I practice math facts at home, I get faster at them in class. Homework also teaches us to plan our time. That is a skill we will need when we grow up.',
          '## Mia’s View: No, Kids Need Free Time',
          'After a long school day, kids need time to play outside, read for fun, and be with family. Playing helps our bodies stay healthy. When I have too much homework, I feel tired and stressed instead of ready to learn.',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Key details', prompt: 'What does Kai say homework helps him do?', answer: 'Get faster at math facts', wrong: ['Play outside more', 'Spend time with family', 'Feel less tired'], explanation: '"When I practice math facts at home, I get faster at them in class."' },
        { goal: 'informational', difficulty: 2, skill: 'Reasons in text', prompt: 'Which reason does Mia give for her opinion?', answer: 'Kids need time to play and be with family.', wrong: ['Homework helps kids plan their time.', 'Kids get faster at math facts.', 'School days are too short.'], explanation: 'Mia says kids need time to play, read for fun, and be with family.' },
        { goal: 'craft', difficulty: 2, skill: 'Text features', prompt: 'Why does the author use two headings in this passage?', answer: 'To show two different opinions', wrong: ['To list steps in order', 'To tell a story about two friends', 'To explain new words'], explanation: 'Each heading names a writer and the opinion that follows.' },
        { goal: 'craft', difficulty: 3, skill: 'Compare texts', prompt: 'How are Kai’s and Mia’s views different?', answer: 'Kai thinks homework helps kids learn, but Mia thinks kids need more free time.', wrong: ['Both think homework should be longer.', 'Kai thinks kids need free time, but Mia likes homework.', 'Both think kids should not play outside.'], explanation: 'Kai says "Yes, Homework Helps." Mia says "No, Kids Need Free Time."' },
        { goal: 'vocabulary', difficulty: 3, skill: 'Context clues', prompt: 'Mia says she feels "tired and stressed." What does stressed mean?', answer: 'worried and under pressure', wrong: ['calm and relaxed', 'happy and excited', 'hungry and thirsty'], explanation: 'Mia feels stressed "instead of ready to learn," so it is an uncomfortable, worried feeling.' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'How Hot Air Balloons Fly',
        genre: 'Nonfiction',
        paragraphs: [
          'Have you ever seen a hot air balloon floating in the sky? These giant balloons have no engines or wings. So how do they fly?',
          'The secret is hot air. A burner under the balloon heats the air inside it. Hot air is lighter than the cooler air around it, so the balloon rises.',
          'To come back down, the pilot lets the air inside cool off. As it cools, the balloon slowly sinks. The pilot can turn the burner on and off to move up and down.',
          'Pilots cannot steer a balloon like a car. Instead, they go up or down to find winds blowing the way they want to travel. That is why pilots always check the wind before they take off.',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Key details', prompt: 'What heats the air inside the balloon?', answer: 'A burner', wrong: ['The sun', 'An engine', 'The wind'], explanation: '"A burner under the balloon heats the air inside it."' },
        { goal: 'informational', difficulty: 2, skill: 'Key details', prompt: 'How does a pilot make the balloon go down?', answer: 'By letting the air inside cool off', wrong: ['By turning on the engine', 'By folding the wings', 'By adding more hot air'], explanation: '"To come back down, the pilot lets the air inside cool off."' },
        { goal: 'craft', difficulty: 2, skill: 'Author’s craft', prompt: 'Why does the author begin with a question?', answer: 'To make readers wonder how balloons fly', wrong: ['To show the author has never seen a balloon', 'To give the steps for building a balloon', 'To compare balloons and cars'], explanation: 'The question gets readers curious, and the passage then explains the answer.' },
        { goal: 'informational', difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Hot air balloons rise and sink by heating and cooling the air inside.', wrong: ['Balloon pilots like to fly in storms.', 'Balloons have engines and wings.', 'Cars are easier to drive than balloons.'], explanation: 'Most of the passage explains how heating and cooling air moves the balloon.' },
        { goal: 'informational', difficulty: 3, skill: 'Inference', prompt: 'Why must pilots check the wind before they take off?', answer: 'The wind decides which way the balloon travels.', wrong: ['The wind heats the air in the balloon.', 'The wind makes the burner work.', 'Pilots steer with a wheel.'], explanation: 'Pilots cannot steer, so they find winds "blowing the way they want to travel."' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'Mae Jemison Reaches for the Stars',
        genre: 'Nonfiction',
        paragraphs: [
          'Mae Jemison was born in 1956 in Alabama. She grew up in Chicago. As a young girl, she loved science. She spent hours at the library reading about stars. She was sure that one day she would go to space.',
          'Not everyone thought her dream could come true. At that time, no African American woman had ever been to space. But Mae worked hard in school. She studied engineering in college and later became a doctor.',
          'Mae worked as a doctor in Africa. She helped sick people get care. Then, in 1987, she was picked to train as an astronaut.',
          'In 1992, Mae flew into space on the space shuttle Endeavour. She was the first African American woman in space. Today she encourages kids to study science and follow their dreams.',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Key details', prompt: 'What did Mae love as a young girl?', answer: 'Science', wrong: ['Cooking', 'Painting', 'Soccer'], explanation: '"As a young girl, she loved science."' },
        { goal: 'informational', difficulty: 2, skill: 'Sequence', prompt: 'What did Mae do right before she was picked to train as an astronaut?', answer: 'She worked as a doctor in Africa.', wrong: ['She flew on the space shuttle.', 'She was born in Alabama.', 'She encouraged kids to study science.'], explanation: 'Paragraph 3 says she worked as a doctor in Africa, then in 1987 she was picked.' },
        { goal: 'craft', difficulty: 2, skill: 'Text structure', prompt: 'How does the author organize this passage?', answer: 'In time order, from Mae’s childhood to today', wrong: ['By comparing two astronauts', 'By listing problems and solutions', 'By giving steps for becoming a doctor'], explanation: 'The passage moves from 1956 to 1987 to 1992 to today.' },
        { goal: 'informational', difficulty: 3, skill: 'Text evidence', prompt: 'Which TWO details show that Mae worked hard to reach her goal?', answer: 'She studied engineering in college.', also: 'She later became a doctor.', wrong: ['She grew up in Chicago.', 'She was born in 1956.', 'She flew on the shuttle Endeavour.'], explanation: 'Studying engineering and becoming a doctor took a lot of hard work.' },
        { goal: 'vocabulary', difficulty: 3, skill: 'Context clues', prompt: 'Mae "encourages kids to study science and follow their dreams." What does encourages mean?', answer: 'gives hope and support to', wrong: ['stops from doing', 'makes fun of', 'pays money to'], explanation: 'Mae wants kids to follow their dreams, so she gives them hope and support.' },
      ],
    },
  ],
}

export const MAP_WORDS: Record<Grade, MapItemSpec[]> = {
  2: [
    { goal: 'vocabulary', difficulty: 1, skill: 'Synonyms', prompt: 'Which word means almost the same as happy?', answer: 'glad', wrong: ['sad', 'tired', 'angry'], explanation: 'Glad and happy both mean feeling good.' },
    { goal: 'vocabulary', difficulty: 1, skill: 'Antonyms', prompt: 'Which word means the opposite of empty?', answer: 'full', wrong: ['open', 'light', 'clean'], explanation: 'Empty means nothing is inside. Full means it cannot hold any more.' },
    { goal: 'vocabulary', difficulty: 1, skill: 'Context clues', prompt: 'The puppy was tiny enough to fit in my hand. What does tiny mean?', answer: 'very small', wrong: ['very loud', 'very fast', 'very old'], explanation: 'Something that fits in your hand is very small.' },
    { goal: 'vocabulary', difficulty: 1, skill: 'Compound words', prompt: 'Which word is a compound word?', answer: 'sunshine', wrong: ['sunny', 'shining', 'running'], explanation: 'Sunshine is made of two words: sun and shine.' },
    { goal: 'vocabulary', difficulty: 2, skill: 'Prefixes', prompt: 'What does the word unhappy mean?', answer: 'not happy', wrong: ['very happy', 'happy again', 'happy before'], explanation: 'The prefix un- means "not."' },
    { goal: 'vocabulary', difficulty: 2, skill: 'Suffixes', prompt: 'What does the word helpful mean?', answer: 'full of help', wrong: ['without help', 'help again', 'not help'], explanation: 'The suffix -ful means "full of."' },
    { goal: 'vocabulary', difficulty: 2, skill: 'Homophones', prompt: 'Which word best completes the sentence? I can ___ the bell ringing.', answer: 'hear', wrong: ['here', 'hair', 'her'], explanation: 'Hear means to listen with your ears. Here means a place.' },
    { goal: 'vocabulary', difficulty: 2, skill: 'Context clues', prompt: 'Maya was so exhausted after the race that she fell asleep right away. What does exhausted mean?', answer: 'very tired', wrong: ['very hungry', 'very happy', 'very fast'], explanation: 'She fell asleep right away, so she was very tired.' },
    { goal: 'vocabulary', difficulty: 2, skill: 'Synonyms', prompt: 'Which TWO words mean almost the same as big?', answer: 'large', also: 'huge', wrong: ['tiny', 'short', 'thin'], explanation: 'Large and huge both mean big.' },
    { goal: 'vocabulary', difficulty: 3, skill: 'Multiple-meaning words', prompt: 'The bat flew out of the cave. Which sentence uses bat the same way?', answer: 'A bat sleeps upside down during the day.', wrong: ['Sam hit the ball with a bat.', 'Please hand me the bat and glove.', 'He swung the bat hard.'], explanation: 'In both sentences, a bat is an animal that flies.' },
    { goal: 'vocabulary', difficulty: 3, skill: 'Shades of meaning', prompt: 'Which word tells the FASTEST way to move?', answer: 'dash', wrong: ['walk', 'stroll', 'creep'], explanation: 'To dash is to run very fast. Stroll and creep are slow.' },
    { goal: 'vocabulary', difficulty: 3, skill: 'Prefixes', prompt: 'What does the word replant mean?', answer: 'to plant again', wrong: ['to plant before', 'to not plant', 'to plant badly'], explanation: 'The prefix re- means "again."' },
    { goal: 'vocabulary', difficulty: 3, skill: 'Prefixes', prompt: 'Which TWO words have a prefix that means "not"?', answer: 'unsafe', also: 'unfair', wrong: ['reread', 'preheat', 'helpful'], explanation: 'Un- means "not." Unsafe means not safe, and unfair means not fair.' },
    { goal: 'vocabulary', difficulty: 3, skill: 'Context clues', prompt: 'The ground was dry and hard because it had not rained for weeks. Which words help you know what dry means?', answer: 'had not rained for weeks', wrong: ['The ground', 'because', 'was dry'], explanation: 'No rain for weeks means there is no water, so the ground is dry.' },
  ],
  3: [
    { goal: 'vocabulary', difficulty: 1, skill: 'Prefixes', prompt: 'What does the prefix mis- mean in the word misspell?', answer: 'wrongly', wrong: ['again', 'before', 'without'], explanation: 'To misspell is to spell wrongly.' },
    { goal: 'vocabulary', difficulty: 1, skill: 'Synonyms', prompt: 'Which word means almost the same as brave?', answer: 'bold', wrong: ['shy', 'weak', 'lazy'], explanation: 'Bold and brave both mean not afraid.' },
    { goal: 'vocabulary', difficulty: 1, skill: 'Homophones', prompt: 'Which word best completes the sentence? The dog wagged ___ tail.', answer: 'its', wrong: ['it’s', 'it is', 'it'], explanation: 'Its shows that the tail belongs to the dog. It’s means "it is."' },
    { goal: 'vocabulary', difficulty: 1, skill: 'Suffixes', prompt: 'Which word has a suffix that means "full of"?', answer: 'joyful', wrong: ['unhappy', 'rerun', 'player'], explanation: 'The suffix -ful means "full of," so joyful means full of joy.' },
    { goal: 'vocabulary', difficulty: 2, skill: 'Context clues', prompt: 'The desert is so arid that only a few plants can grow there. What does arid mean?', answer: 'very dry', wrong: ['very cold', 'very crowded', 'very wet'], explanation: 'Few plants grow in a desert because it is very dry.' },
    { goal: 'vocabulary', difficulty: 2, skill: 'Suffixes', prompt: 'What does the word unbreakable mean?', answer: 'not able to be broken', wrong: ['broken again', 'easy to break', 'broken before'], explanation: 'Un- means "not" and -able means "able to be."' },
    { goal: 'vocabulary', difficulty: 2, skill: 'Word roots', prompt: 'The root port means "carry." What does a porter do?', answer: 'carries bags', wrong: ['fixes doors', 'writes letters', 'paints pictures'], explanation: 'A porter is a person who carries things, like bags at a hotel.' },
    { goal: 'vocabulary', difficulty: 2, skill: 'Synonyms', prompt: 'Which TWO words mean almost the same as quickly?', answer: 'rapidly', also: 'swiftly', wrong: ['slowly', 'quietly', 'carefully'], explanation: 'Rapidly and swiftly both mean fast.' },
    { goal: 'vocabulary', difficulty: 2, skill: 'Multiple-meaning words', prompt: 'Which sentence uses the word well to mean a place to get water?', answer: 'We pulled a bucket up from the well.', wrong: ['I feel well today.', 'She sings very well.', 'Well, let me think about it.'], explanation: 'A well is a deep hole in the ground where you can get water.' },
    { goal: 'vocabulary', difficulty: 3, skill: 'Context clues', prompt: 'The team’s win made the whole town jubilant, and people cheered and danced in the streets. What does jubilant mean?', answer: 'full of joy', wrong: ['very angry', 'very tired', 'full of fear'], explanation: 'People cheered and danced, so jubilant means full of joy.' },
    { goal: 'vocabulary', difficulty: 3, skill: 'Shades of meaning', prompt: 'Which word has the STRONGEST meaning?', answer: 'terrified', wrong: ['nervous', 'worried', 'uneasy'], explanation: 'Terrified means extremely scared. The other words are milder.' },
    { goal: 'vocabulary', difficulty: 3, skill: 'Idioms', prompt: 'Dad said the test was "a piece of cake." What did he mean?', answer: 'The test was easy.', wrong: ['The test was about baking.', 'The test was very hard.', 'The test was given at a party.'], explanation: '"A piece of cake" is an idiom that means something is easy.' },
    { goal: 'vocabulary', difficulty: 3, skill: 'Similes', prompt: 'Which TWO sentences use a simile?', answer: 'The lake was as smooth as glass.', also: 'Her laugh sounded like bells.', wrong: ['The lake was cold and deep.', 'She laughed at the funny joke.', 'The bells rang at noon.'], explanation: 'A simile compares two things using like or as.' },
    { goal: 'vocabulary', difficulty: 3, skill: 'Dictionary skills', prompt: 'Which word would come between garden and grape in a dictionary?', answer: 'goat', wrong: ['fence', 'happy', 'great'], explanation: 'Ga- comes before go-, and go- comes before gr-. Great comes after grape because e comes after a.' },
  ],
}
