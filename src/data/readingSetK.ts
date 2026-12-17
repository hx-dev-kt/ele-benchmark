import type { ItemSpec, PassageSet } from './readingBank.ts'
import type { Grade } from './types.ts'

// Set K follows Set J's shape: extra difficulty-3 items so a strong reader can stay at the top level for a whole test.

const GRADE_2_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'Juno’s First Swim',
      genre: 'Fiction',
      paragraphs: [
        'Juno stood at the edge of the pool and looked at the water. Her friends were already splashing and laughing. Juno did not want to get in. The water looked so deep.',
        'Coach Kim sat down next to her. "Let’s start small," she said. "Just put your feet in." Juno sat on the edge and kicked her feet. The water was cool and nice.',
        'Next, Coach Kim gave her a long foam noodle. Juno held it tight and slid into the water. She bobbed up and down like a cork. "I’m doing it!" she shouted.',
        'By the end of the day, Juno could float on her back with the noodle under her arms. When it was time to go, she did not want to get out.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Where does the story take place?', answer: 'At a pool', wrong: ['At a lake', 'At the beach', 'In a bathtub'], explanation: '"Juno stood at the edge of the pool and looked at the water."' },
      { difficulty: 2, skill: 'Sequence', prompt: 'What did Coach Kim ask Juno to do FIRST?', answer: 'Put her feet in the water', wrong: ['Float on her back', 'Hold a foam noodle', 'Jump into the deep end'], explanation: 'Coach Kim said, "Let’s start small. Just put your feet in." The noodle came next.' },
      { difficulty: 3, skill: 'Figurative language', prompt: 'Juno "bobbed up and down like a cork." What does this mean?', answer: 'She floated on top of the water.', wrong: ['She sank to the bottom.', 'She swam very fast.', 'She climbed out of the pool.'], explanation: 'A cork floats. This simile shows that Juno stayed on top of the water.' },
      { difficulty: 3, skill: 'Character change', prompt: 'How did Juno change from the beginning to the end?', answer: 'She went from afraid of the water to not wanting to leave it.', wrong: ['She went from happy to bored.', 'She went from brave to scared.', 'She stayed scared the whole time.'], explanation: 'At first Juno "did not want to get in." At the end, "she did not want to get out."' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the lesson of the story?', answer: 'Taking small steps can help you face a fear.', wrong: ['Pools are too deep for kids.', 'Foam noodles are fun toys.', 'Never swim at the beach.'], explanation: 'Coach Kim said, "Let’s start small." Step by step, Juno learned to float.' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'The Borrowed Crayons',
      genre: 'Fiction',
      paragraphs: [
        'It was art time, and Ollie opened his desk. His crayon box was not there. He had left it at home!',
        'Ollie put his head down on his desk. How could he color his picture of a dragon with no crayons?',
        'Mila sat next to him. She slid her crayon box between them. "We can share," she said. "You can use my green for your dragon."',
        'Ollie smiled. He colored his dragon green with bright orange fire. Mila drew a purple fish.',
        'The next week, Mila dropped her pencil box, and pencils rolled everywhere. Ollie was the first one on the floor to help her pick them up. "Thanks," said Mila. "That is what friends do," said Ollie.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What did Ollie forget at home?', answer: 'His crayon box', wrong: ['His lunch', 'His pencil box', 'His coat'], explanation: '"His crayon box was not there. He had left it at home!"' },
      { difficulty: 2, skill: 'Problem and solution', prompt: 'How was Ollie’s problem solved?', answer: 'Mila shared her crayons with him.', wrong: ['The teacher gave him new crayons.', 'He drew with a pencil.', 'He went home to get his crayons.'], explanation: 'Mila slid her crayon box between them and said, "We can share."' },
      { difficulty: 3, skill: 'Inference', prompt: 'Ollie put his head down on his desk. How did he feel?', answer: 'Upset', wrong: ['Excited', 'Proud', 'Silly'], explanation: 'Ollie had no crayons for his picture, so putting his head down shows he was upset.' },
      { difficulty: 3, skill: 'Character motivation', prompt: 'Why was Ollie the first one to help Mila?', answer: 'Mila had been kind to him, so he wanted to help her too.', wrong: ['He wanted to keep her pencils.', 'The teacher told him to help.', 'He liked sitting on the floor.'], explanation: 'Mila shared with Ollie when he needed help. Later, he helped her and said, "That is what friends do."' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the lesson of the story?', answer: 'Friends help each other.', wrong: ['Always keep crayons in your desk.', 'Dragons should be green.', 'Art time is the best time of day.'], explanation: 'Mila helped Ollie, and then Ollie helped Mila.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Elephant Families',
      genre: 'Nonfiction',
      paragraphs: [
        'Elephants are the biggest animals that live on land. They live in family groups called herds. The oldest mother elephant leads the herd. She remembers where to find food and water.',
        'An elephant’s trunk is its nose and upper lip. It uses its trunk to smell, grab food, and drink. An elephant sucks water into its trunk and then sprays it into its mouth.',
        'Elephants love mud. They roll in it and throw it on their backs. The mud keeps their skin cool and blocks the hot sun, like sunscreen.',
        'A baby elephant stays close to its mother. If it gets scared, the whole herd circles around it to keep it safe.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'What is a family group of elephants called?', answer: 'A herd', wrong: ['A flock', 'A pack', 'A school'], explanation: '"They live in family groups called herds."' },
      { difficulty: 2, skill: 'Key details', prompt: 'Who leads an elephant herd?', answer: 'The oldest mother elephant', wrong: ['The biggest baby', 'The youngest elephant', 'The fastest father elephant'], explanation: '"The oldest mother elephant leads the herd."' },
      { difficulty: 3, skill: 'Cause and effect', prompt: 'Why do elephants roll in mud?', answer: 'To keep their skin cool and safe from the sun', wrong: ['To find food under the mud', 'To hide from their mothers', 'To clean their trunks'], explanation: '"The mud keeps their skin cool and blocks the hot sun, like sunscreen."' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the second paragraph mostly about?', answer: 'How an elephant uses its trunk', wrong: ['Where elephants find water', 'Why elephants like mud', 'How baby elephants stay safe'], explanation: 'The paragraph tells how an elephant uses its trunk to smell, grab food, and drink.' },
      { difficulty: 3, skill: 'Text evidence', prompt: 'Which detail shows that elephants protect their babies?', answer: 'The whole herd circles around it to keep it safe.', wrong: ['Elephants love mud.', 'It uses its trunk to smell.', 'She remembers where to find food and water.'], explanation: 'When a baby is scared, the herd circles around it "to keep it safe."' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'How a Rainbow Is Made',
      genre: 'Nonfiction',
      paragraphs: [
        'Have you ever seen a rainbow after a storm? A rainbow is a big arc of colors in the sky. It needs two things: sunlight and drops of water.',
        'Sunlight looks white, but it is really made of many colors mixed together. When sunlight shines through a raindrop, the drop bends the light. The colors split apart and spread out.',
        'The colors of a rainbow are always in the same order. Red is on the top. Then come orange, yellow, green, blue, and purple.',
        'Want to find a rainbow? Stand with the sun behind you after it rains. Look at the sky in front of you. You can even make your own rainbow with a garden hose on a sunny day!',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'What two things does a rainbow need?', answer: 'Sunlight and drops of water', wrong: ['Wind and snow', 'Clouds and thunder', 'Moonlight and stars'], explanation: '"It needs two things: sunlight and drops of water."' },
      { difficulty: 2, skill: 'Key details', prompt: 'Which color is at the top of a rainbow?', answer: 'Red', wrong: ['Purple', 'Green', 'Yellow'], explanation: '"Red is on the top."' },
      { difficulty: 3, skill: 'Cause and effect', prompt: 'What happens when sunlight shines through a raindrop?', answer: 'The light bends and splits into colors.', wrong: ['The raindrop turns into snow.', 'The sunlight turns white.', 'The raindrop gets bigger.'], explanation: '"The drop bends the light. The colors split apart and spread out."' },
      { difficulty: 3, skill: 'Author’s purpose', prompt: 'Why did the author write the last paragraph?', answer: 'To tell readers how to find or make a rainbow', wrong: ['To explain why storms happen', 'To list the colors of a rainbow', 'To tell a story about a garden'], explanation: 'The last paragraph tells where to stand to see a rainbow and how to make one with a hose.' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Rainbows form when sunlight shines through drops of water.', wrong: ['Storms can be loud and scary.', 'Garden hoses are fun on sunny days.', 'Purple is the last color.'], explanation: 'The whole passage explains how sunlight and water make a rainbow.' },
    ],
  },
]

const GRADE_3_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Treehouse Plan',
      genre: 'Fiction',
      paragraphs: [
        'Marcus and his twin sister Lily had saved their allowance for months. Now Dad had bought the wood, and they could finally build a treehouse in the big maple tree. There was just one problem. They could not agree on anything.',
        'Marcus wanted a rope ladder and a secret trapdoor. Lily wanted a big window and a basket on a pulley to lift up snacks. "My plan is better," said Marcus. "No, mine is," said Lily. They argued all morning, and not a single board was nailed.',
        'At lunch, Dad set down two sandwiches. "You know," he said, "that tree is pretty big. I wonder if there is room for more than one good idea."',
        'Marcus and Lily looked at each other. Slowly, Lily grabbed a pencil and a napkin. She drew a window on one wall. Marcus added a trapdoor in the floor. Lily sketched a pulley, and Marcus drew a rope ladder hanging down.',
        'Two weekends later, the treehouse was finished. It had a window, a trapdoor, a ladder, and a snack basket. Lily pulled up a bag of apples. "This is the best treehouse on the whole street," Marcus said, and for once, his sister agreed.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Where did Marcus and Lily build their treehouse?', answer: 'In the big maple tree', wrong: ['In the old oak tree', 'In the park', 'On the roof'], explanation: '"They could finally build a treehouse in the big maple tree."' },
      { difficulty: 2, skill: 'Problem and solution', prompt: 'What was the problem at the beginning of the story?', answer: 'Marcus and Lily could not agree on a plan.', wrong: ['They did not have any wood.', 'The tree was too small.', 'Dad would not let them build.'], explanation: '"There was just one problem. They could not agree on anything."' },
      { difficulty: 3, skill: 'Inference', prompt: 'What did Dad mean when he said there might be "room for more than one good idea"?', answer: 'Both of their ideas could go in the treehouse.', wrong: ['The tree was too small for a treehouse.', 'They should stop building.', 'He had a better idea of his own.'], explanation: 'Right after Dad spoke, the twins drew a plan with both of their ideas in it.' },
      { difficulty: 3, skill: 'Character change', prompt: 'How did Marcus and Lily change during the story?', answer: 'They went from arguing to working as a team.', wrong: ['They went from friends to enemies.', 'They went from busy to bored.', 'They stopped wanting a treehouse.'], explanation: 'At first they "argued all morning." Later they took turns adding ideas and built the treehouse together.' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the theme of the story?', answer: 'Sharing ideas can lead to something better.', wrong: ['Treehouses are hard to build.', 'Twins always agree.', 'Snacks taste better up high.'], explanation: 'When the twins put their ideas together, they built "the best treehouse on the whole street."' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'A Stormy Night at the Lighthouse',
      genre: 'Fiction',
      paragraphs: [
        'Every summer, Ella stayed with Uncle Ray, who took care of the old lighthouse by the sea. Each night, the bright lamp at the top swept across the water so boats could steer past the rocks.',
        'One evening, dark clouds rolled in. The wind howled like a hungry wolf, and rain beat against the windows. Suddenly, the lights flickered and went out. The big lamp at the top went dark too.',
        '"The power is out," Uncle Ray said. His voice was calm, but his forehead was wrinkled with worry. "Boats are still out there."',
        'Ella remembered something. On her first day, Uncle Ray had shown her an old oil lantern in the closet. "We keep it ready, just in case," he had said. Ella grabbed a flashlight and ran to find it.',
        'Together, they lit the lantern and carried it up the winding stairs. They set it beside the big lamp. Its glow was small, but it shone through the rain. Soon, they saw a fishing boat turn away from the rocks and head safely into the harbor.',
        'The next morning, the fisherman knocked on the door with a basket of fresh fish. "Thank you for the light," he said. Ella grinned. She had never felt so useful.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Who did Ella stay with every summer?', answer: 'Uncle Ray', wrong: ['Her grandma', 'A fisherman', 'Her best friend'], explanation: '"Every summer, Ella stayed with Uncle Ray, who took care of the old lighthouse by the sea."' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'Why did the big lamp at the top go dark?', answer: 'The power went out during the storm.', wrong: ['Uncle Ray turned it off.', 'Ella broke the lamp.', 'The fisherman asked them to turn it off.'], explanation: 'During the storm, "the lights flickered and went out." Uncle Ray said, "The power is out."' },
      { difficulty: 3, skill: 'Figurative language', prompt: 'The wind "howled like a hungry wolf." What does this mean?', answer: 'The wind was very loud and wild.', wrong: ['A wolf was outside the lighthouse.', 'The wind was soft and quiet.', 'The wind made Ella hungry.'], explanation: 'This simile compares the wind to a howling wolf to show how loud and wild the storm was.' },
      { difficulty: 3, skill: 'Inference', prompt: 'Uncle Ray’s "forehead was wrinkled with worry." What was he worried about?', answer: 'Boats might crash into the rocks without the light.', wrong: ['The lighthouse might blow away.', 'Ella was afraid of the dark.', 'The fish for dinner might spoil.'], explanation: 'He said, "Boats are still out there." The lamp helps boats steer past the rocks.' },
      { difficulty: 3, skill: 'Character traits', prompt: 'Which word best describes Ella during the storm?', answer: 'Quick-thinking', wrong: ['Helpless', 'Careless', 'Lazy'], explanation: 'Ella remembered the old lantern and ran to get it, which helped the boat get home safely.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Katherine Johnson, Space Math Hero',
      genre: 'Nonfiction',
      paragraphs: [
        'Katherine Johnson was born in 1918 in West Virginia. From a young age, she loved to count. She counted the steps to church and the dishes she washed. She was so good at math that she started high school when she was only ten.',
        'Back then, many schools did not let Black students attend. Katherine’s family moved to a new town so she could keep going to school. She finished college at age eighteen.',
        'In 1953, Katherine got a job at the group that would later become NASA. Her job was to solve hard math problems by hand. She figured out the exact paths that rockets needed to fly.',
        'In 1962, NASA used new computers to plan John Glenn’s trip around Earth. But Glenn did not fully trust the machines. He asked for Katherine to check the numbers herself. "If she says they’re good, then I’m ready to go," he said. Her numbers matched, and his flight was a success.',
        'Later, Katherine helped plan the first trip to the moon. In 2015, she was given the Medal of Freedom, one of the highest honors in the country.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'In what state was Katherine Johnson born?', answer: 'West Virginia', wrong: ['Ohio', 'Florida', 'Texas'], explanation: '"Katherine Johnson was born in 1918 in West Virginia."' },
      { difficulty: 2, skill: 'Key details', prompt: 'What was Katherine’s job at NASA?', answer: 'Solving hard math problems', wrong: ['Flying rockets', 'Building computers', 'Teaching students'], explanation: '"Her job was to solve hard math problems by hand."' },
      { difficulty: 3, skill: 'Inference', prompt: 'Why did John Glenn ask Katherine to check the numbers?', answer: 'He trusted her math more than the new computers.', wrong: ['The computers were turned off.', 'He wanted to meet her.', 'She was going on the trip with him.'], explanation: 'Glenn "did not fully trust the machines" and said he was ready to go only if she said the numbers were good.' },
      { difficulty: 3, skill: 'Vocabulary in context', prompt: 'Katherine got "one of the highest honors in the country." What does honors mean here?', answer: 'Awards that show respect', wrong: ['Hard math problems', 'Trips to space', 'Kinds of schools'], explanation: 'The Medal of Freedom is an award. Honors are awards given to show respect for someone’s work.' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Katherine Johnson used her math skills to help send people into space.', wrong: ['Computers are better than people at math.', 'John Glenn flew around Earth.', 'West Virginia has many schools.'], explanation: 'The passage follows Katherine from a girl who loved to count to a NASA expert who helped plan space flights.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Your Hardworking Heart',
      genre: 'Nonfiction',
      paragraphs: [
        '## A Muscle That Never Rests',
        'Your heart is a muscle about the size of your fist. It sits in your chest, a little to the left. Your heart works all day and all night, even while you sleep. It beats about 100,000 times every day!',
        '## Pumping Blood',
        'Each time your heart beats, it squeezes and pushes blood through tubes called blood vessels. The blood carries oxygen and food to every part of your body. Then it comes back to the heart to start the trip again.',
        '## Feel Your Heartbeat',
        'Put two fingers on the inside of your wrist and press gently. Do you feel a small bump, bump, bump? That is your pulse. Each bump is one heartbeat. Now jump up and down for one minute and check again. Your heart beats faster because your muscles need more oxygen when you move.',
        '## Keeping Your Heart Strong',
        'Like other muscles, your heart gets stronger with exercise. Running, swimming, and playing tag are all good for your heart. Eating fruits and vegetables and getting enough sleep help too.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'About how big is your heart?', answer: 'About the size of your fist', wrong: ['About the size of a football', 'About the size of a pea', 'About the size of your head'], explanation: '"Your heart is a muscle about the size of your fist."' },
      { difficulty: 2, skill: 'Vocabulary in context', prompt: 'What are blood vessels?', answer: 'Tubes that carry blood through the body', wrong: ['Muscles in your arms', 'Bumps on your wrist', 'Foods that are good for you'], explanation: 'The heart "pushes blood through tubes called blood vessels."' },
      { difficulty: 3, skill: 'Text features', prompt: 'Under which heading would you learn how to find your pulse?', answer: 'Feel Your Heartbeat', wrong: ['A Muscle That Never Rests', 'Pumping Blood', 'Keeping Your Heart Strong'], explanation: 'The section "Feel Your Heartbeat" tells you to press two fingers on your wrist to feel your pulse.' },
      { difficulty: 3, skill: 'Cause and effect', prompt: 'Why does your heart beat faster after you jump up and down?', answer: 'Your muscles need more oxygen when you move.', wrong: ['Your heart gets smaller.', 'Your blood stops moving.', 'Your wrist presses on your heart.'], explanation: '"Your heart beats faster because your muscles need more oxygen when you move."' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Your heart is a strong muscle that pumps blood all through your body.', wrong: ['Playing tag is a fun game.', 'You can feel bumps on your wrist.', 'Fruits and vegetables taste good.'], explanation: 'Each section tells something about how the heart works or how to keep it strong.' },
    ],
  },
]

const GRADE_2_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Rhyming words', prompt: 'Which word rhymes with snail?', answer: 'whale', wrong: ['snack', 'smell', 'while'], explanation: 'Snail and whale both end with the -ail sound.' },
  { difficulty: 1, skill: 'Antonyms', prompt: 'Which word is the opposite of open?', answer: 'closed', wrong: ['wide', 'big', 'door'], explanation: 'Open and closed are opposites.' },
  { difficulty: 1, skill: 'Long vowels', prompt: 'Which word has the long e sound, like in tree?', answer: 'seed', wrong: ['bed', 'set', 'web'], explanation: 'Seed has the long e sound. Bed, set, and web have the short e sound.' },
  { difficulty: 2, skill: 'Contractions', prompt: 'What does the word she’s mean?', answer: 'she is', wrong: ['she was', 'she will', 'she would'], explanation: 'She’s is a short way to write "she is."' },
  { difficulty: 2, skill: 'Compound words', prompt: 'Which word can go after rain to make a compound word?', answer: 'bow', wrong: ['run', 'sky', 'wet'], explanation: 'Rain + bow makes the compound word rainbow.' },
  { difficulty: 2, skill: 'Plurals', prompt: 'Which word means more than one bench?', answer: 'benches', wrong: ['benchs', 'benchies', 'bencher'], explanation: 'For words that end in ch, add -es: bench, benches.' },
  { difficulty: 2, skill: 'Prefixes', prompt: 'What does the word unkind mean?', answer: 'not kind', wrong: ['very kind', 'kind again', 'kind before'], explanation: 'The prefix un- means "not," so unkind means not kind.' },
  { difficulty: 3, skill: 'Suffixes', prompt: 'What does the word baker mean?', answer: 'a person who bakes', wrong: ['baking again', 'not baking', 'full of baking'], explanation: 'The suffix -er can mean "a person who," so a baker is a person who bakes.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'The sky was gloomy, with dark gray clouds all day. What does gloomy mean?', answer: 'dark and dull', wrong: ['bright and sunny', 'loud and windy', 'hot and dry'], explanation: 'The clue "dark gray clouds all day" shows that gloomy means dark and dull.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'A fly landed on my sandwich. Which sentence uses fly the same way?', answer: 'A fly buzzed around the kitchen.', wrong: ['Birds fly south in the fall.', 'I like to fly my kite.', 'Planes fly high in the sky.'], explanation: 'In both sentences, a fly is a small bug.' },
  { difficulty: 3, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? The ___ is shining today.', answer: 'sun', wrong: ['son', 'sum', 'sung'], explanation: 'The sun is the bright star in the sky. A son is a boy in a family.' },
  { difficulty: 3, skill: 'Shades of meaning', prompt: 'Which word names the LOUDEST sound?', answer: 'roar', wrong: ['whisper', 'hum', 'talk'], explanation: 'A roar is very loud. A whisper and a hum are soft.' },
  { difficulty: 3, skill: 'Synonyms', prompt: 'The cookie was huge. Which word means about the same as huge?', answer: 'giant', wrong: ['tiny', 'soft', 'sweet'], explanation: 'Huge and giant both mean very big.' },
]

const GRADE_3_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Synonyms', prompt: 'Which word means about the same as gift?', answer: 'present', wrong: ['party', 'card', 'wish'], explanation: 'A gift and a present are both things you give to someone.' },
  { difficulty: 1, skill: 'Antonyms', prompt: 'Which word is the opposite of shallow?', answer: 'deep', wrong: ['wet', 'wide', 'cold'], explanation: 'Shallow means not deep. The opposite is deep.' },
  { difficulty: 1, skill: 'Prefixes', prompt: 'What does the word overcook mean?', answer: 'to cook too much', wrong: ['to cook again', 'to not cook', 'to cook before'], explanation: 'The prefix over- means "too much," so overcook means to cook too much.' },
  { difficulty: 2, skill: 'Suffixes', prompt: 'What does the word movable mean?', answer: 'able to be moved', wrong: ['not moved', 'moved again', 'full of moving'], explanation: 'The suffix -able means "able to be," so movable means able to be moved.' },
  { difficulty: 2, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? ___ going to the park after school.', answer: 'They’re', wrong: ['Their', 'There', 'Thier'], explanation: 'They’re is short for "they are": They are going to the park.' },
  { difficulty: 2, skill: 'Root words', prompt: 'What is the root word in uncovered?', answer: 'cover', wrong: ['un', 'ed', 'uncover'], explanation: 'Uncovered is un- + cover + -ed. The root word is cover.' },
  { difficulty: 2, skill: 'Dictionary skills', prompt: 'The guide words on a dictionary page are frog and fun. Which word would be on that page?', answer: 'fruit', wrong: ['fish', 'float', 'gate'], explanation: 'Fruit comes after frog (u comes after o) and before fun (r comes before u).' },
  { difficulty: 3, skill: 'Context clues', prompt: 'Grandpa is frugal. He saves every penny and never wastes money. What does frugal mean?', answer: 'careful with money', wrong: ['very rich', 'quick to spend', 'silly with money'], explanation: 'Someone who saves every penny and never wastes money is careful with money.' },
  { difficulty: 3, skill: 'Similes', prompt: 'The ice on the pond was as smooth as glass. What does this mean?', answer: 'The ice was very smooth.', wrong: ['The pond was made of glass.', 'The ice was broken.', 'The ice was easy to see through.'], explanation: 'This simile compares the ice to glass to show how smooth it was.' },
  { difficulty: 3, skill: 'Idioms', prompt: 'Mom said, "Let’s call it a day." What did she mean?', answer: 'Let’s stop working for now.', wrong: ['Let’s give the day a name.', 'Let’s call a friend on the phone.', 'Let’s start a new day.'], explanation: '"Call it a day" is an idiom that means to stop working for now.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'Leaves turn red in the fall. Which sentence uses fall the same way?', answer: 'We pick apples every fall.', wrong: ['Be careful not to fall off your bike.', 'Snow will fall tonight.', 'Did you see the vase fall?'], explanation: 'In both sentences, fall is the season after summer.' },
  { difficulty: 3, skill: 'Shades of meaning', prompt: 'Which word names the SLOWEST way to move?', answer: 'crawl', wrong: ['jog', 'dash', 'walk'], explanation: 'Crawling is slower than walking, jogging, or dashing.' },
  { difficulty: 3, skill: 'Word roots', prompt: 'The root bio means "life." What does a biologist study?', answer: 'living things', wrong: ['rocks', 'numbers', 'old buildings'], explanation: 'Bio means "life," so a biologist studies living things like plants and animals.' },
]

export const SET_K_PASSAGES: Record<Grade, PassageSet[]> = { 2: GRADE_2_PASSAGES, 3: GRADE_3_PASSAGES }
export const SET_K_WORDS: Record<Grade, ItemSpec[]> = { 2: GRADE_2_WORDS, 3: GRADE_3_WORDS }
