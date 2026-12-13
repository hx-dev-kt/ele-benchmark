import type { MapPassageSet } from './readingMap'
import type { Grade } from './types'

/** Second batch of MAP Growth–style passages; MAP mode uses these alongside MAP_PASSAGES. */
export const MAP_PASSAGES_2: Record<Grade, MapPassageSet[]> = {
  2: [
    {
      strand: 'fiction',
      passage: {
        title: 'Mia’s Wiggly Tooth',
        genre: 'Fiction',
        paragraphs: [
          'Mia had a wiggly tooth. She wiggled it with her tongue at breakfast. She wiggled it with her finger at school.',
          'At lunch, Mia bit into a crunchy apple. Crunch! Something hard was in her mouth. It was her tooth!',
          'Mia smiled a big smile. There was a gap where the tooth used to be. "Look!" she said to her friend Jada. "Now I can whistle through the hole!"',
          'That night, Mia put the tooth in a tiny box. She set the box under her pillow and went to sleep with a grin.',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Story details', prompt: 'What made Mia’s tooth come out?', answer: 'Biting a crunchy apple', wrong: ['Brushing her teeth', 'Falling on the playground', 'Eating soup'], explanation: '"Mia bit into a crunchy apple. Crunch!" Then her tooth came out.' },
        { goal: 'vocabulary', difficulty: 2, skill: 'Context clues', prompt: 'In paragraph 3, what is a gap?', answer: 'an empty space', wrong: ['a new tooth', 'a big smile', 'a small box'], explanation: 'The gap is "where the tooth used to be," so it is an empty space.' },
        { goal: 'craft', difficulty: 2, skill: 'Word choice', prompt: 'Why does the author use the word "Crunch!"?', answer: 'To help the reader hear the sound of the apple', wrong: ['To show Mia was angry', 'To name a kind of apple', 'To show the end of lunch'], explanation: 'Crunch is a sound word. It lets the reader hear Mia biting the apple.' },
        { goal: 'literary', difficulty: 3, skill: 'Character feelings', prompt: 'Which TWO details show that Mia was happy about losing her tooth?', answer: 'Mia smiled a big smile.', also: 'She went to sleep with a grin.', wrong: ['She wiggled it with her finger.', 'Mia bit into a crunchy apple.', 'She put the tooth in a tiny box.'], explanation: 'A big smile and a grin both show Mia was happy.' },
      ],
    },
    {
      strand: 'fiction',
      passage: {
        title: 'The Lunch Trade',
        genre: 'Fiction',
        paragraphs: [
          'Every day, Owen ate a cheese sandwich. Every day, Sofia ate rice and beans. One day, Owen looked at Sofia’s lunch. "That smells good," he said.',
          '"Do you want to try it?" Sofia asked. "We can trade half."',
          'Owen was not sure. He had never eaten rice and beans. But he took a small bite. Then he took a bigger bite. "Yum!" he said.',
          'Sofia tried the cheese sandwich. She liked it too. The next day, both friends brought extra food to share.',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Story details', prompt: 'What did Owen eat every day?', answer: 'A cheese sandwich', wrong: ['Rice and beans', 'An apple', 'Soup'], explanation: '"Every day, Owen ate a cheese sandwich."' },
        { goal: 'literary', difficulty: 2, skill: 'Character change', prompt: 'How did Owen feel about rice and beans at the end?', answer: 'He liked them.', wrong: ['He did not want to try them.', 'He was scared of them.', 'He thought they smelled bad.'], explanation: 'He took a bigger bite and said, "Yum!"' },
        { goal: 'literary', difficulty: 3, skill: 'Lesson', prompt: 'What lesson does this story teach?', answer: 'Trying new things can be fun.', wrong: ['Always eat the same lunch.', 'Cheese is better than rice.', 'Never share your food.'], explanation: 'Owen was not sure at first, but he tried the food and liked it.' },
        { goal: 'craft', difficulty: 3, skill: 'Story structure', prompt: 'What happens at the end of the story?', answer: 'Both friends bring extra food to share.', wrong: ['Owen stops eating lunch.', 'Sofia trades her lunch for a toy.', 'The friends get in a fight.'], explanation: 'The last sentence says both friends brought extra food to share.' },
      ],
    },
    {
      strand: 'fiction',
      passage: {
        title: 'Puddles',
        genre: 'Fiction',
        paragraphs: [
          'Drip, drop, the rain comes down.\nIt makes small lakes all over town.\nI put my yellow rain boots on\nand run outside onto the lawn.',
          'I jump in one, I jump in two.\nThe water splashes on my shoe.\nA worm comes up to say hello.\nA duck goes waddling by real slow.',
          'The sun peeks out, the clouds go gray,\nmy puddles slowly dry away.\nI will wait for rain again,\nso I can splash with all my friends.',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Key details', prompt: 'What color are the rain boots?', answer: 'Yellow', wrong: ['Red', 'Blue', 'Green'], explanation: '"I put my yellow rain boots on."' },
        { goal: 'craft', difficulty: 2, skill: 'Rhyme', prompt: 'Which word from the poem rhymes with down?', answer: 'town', wrong: ['rain', 'drip', 'lakes'], explanation: 'Down and town end with the same sound.' },
        { goal: 'craft', difficulty: 3, skill: 'Figurative language', prompt: 'The poem calls puddles "small lakes." Why?', answer: 'Puddles are like tiny pools of water.', wrong: ['Fish live in the puddles.', 'The puddles are very deep.', 'The town has real lakes.'], explanation: 'The poet compares puddles to lakes because both hold water.' },
        { goal: 'literary', difficulty: 3, skill: 'Key details', prompt: 'Which TWO animals does the child see?', answer: 'a worm', also: 'a duck', wrong: ['a frog', 'a fish', 'a dog'], explanation: 'A worm comes up to say hello, and a duck waddles by.' },
      ],
    },
    {
      strand: 'fiction',
      passage: {
        title: 'Peacock and the Plain Bird',
        genre: 'Fiction',
        paragraphs: [
          'Peacock had the most beautiful tail in the forest. It was blue and green and gold. Every day, he showed it off to the other birds.',
          '"Your feathers are so plain and brown," Peacock said to Sparrow. "No one wants to look at you."',
          'Sparrow did not answer. She just flew up, up, up into the sky.',
          'Peacock tried to follow her. He flapped his wings hard, but his big tail was too heavy. He only got as high as a low branch.',
          'From the sky, Sparrow called down, "Pretty feathers are nice. But I would rather be able to fly!"',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Story details', prompt: 'What color are Sparrow’s feathers?', answer: 'Brown', wrong: ['Blue', 'Gold', 'Green'], explanation: 'Peacock says, "Your feathers are so plain and brown."' },
        { goal: 'literary', difficulty: 2, skill: 'Cause and effect', prompt: 'Why could Peacock not fly high?', answer: 'His big tail was too heavy.', wrong: ['He was too tired.', 'Sparrow pushed him down.', 'It was raining.'], explanation: '"He flapped his wings hard, but his big tail was too heavy."' },
        { goal: 'literary', difficulty: 3, skill: 'Moral', prompt: 'What is the lesson of this fable?', answer: 'Being useful can matter more than looking pretty.', wrong: ['Brown is the best color.', 'Birds should not fly high.', 'Peacocks are good friends.'], explanation: 'Sparrow says she would rather be able to fly than have pretty feathers.' },
        { goal: 'vocabulary', difficulty: 2, skill: 'Context clues', prompt: 'In paragraph 2, what does plain mean?', answer: 'not fancy', wrong: ['very bright', 'very big', 'very loud'], explanation: 'Peacock says plain feathers are not nice to look at, so plain means not fancy.' },
        { goal: 'craft', difficulty: 3, skill: 'Genre', prompt: 'How can you tell this story is a fable?', answer: 'The animals talk, and it ends with a lesson.', wrong: ['It gives real facts about birds.', 'It has headings and labels.', 'It tells how to make something.'], explanation: 'Fables have animal characters that act like people and teach a lesson.' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'Animals in Winter',
        genre: 'Nonfiction',
        paragraphs: [
          'Winter is cold, and food is hard to find. Animals have different ways to get through it.',
          '## Some Animals Sleep',
          'Bears eat a lot in the fall. In winter, they sleep in dens for a long time. They live off the fat in their bodies.',
          '## Some Animals Leave',
          'Many birds fly south, where it is warm. They come back in the spring. This trip is called migration.',
          '## Some Animals Stay Awake',
          'Squirrels hide nuts in the fall. In winter, they dig up the nuts to eat. Some rabbits grow white fur, so they are hard to see in the snow.',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Key details', prompt: 'Where do bears sleep in winter?', answer: 'In dens', wrong: ['In nests', 'In the snow', 'In the water'], explanation: '"In winter, they sleep in dens for a long time."' },
        { goal: 'craft', difficulty: 2, skill: 'Text features', prompt: 'Under which heading can you learn about birds flying south?', answer: 'Some Animals Leave', wrong: ['Some Animals Sleep', 'Some Animals Stay Awake', 'Animals in Winter'], explanation: 'The Some Animals Leave section tells about birds flying south.' },
        { goal: 'vocabulary', difficulty: 2, skill: 'Context clues', prompt: 'What does migration mean in this passage?', answer: 'a trip animals take to a warmer place', wrong: ['a long winter sleep', 'a place to hide nuts', 'a kind of white fur'], explanation: 'Birds fly south and come back. "This trip is called migration."' },
        { goal: 'informational', difficulty: 3, skill: 'Explain using text', prompt: 'How does white fur help some rabbits in winter?', answer: 'It makes them hard to see in the snow.', wrong: ['It helps them fly south.', 'It helps them find nuts.', 'It makes them sleep longer.'], explanation: 'Rabbits with white fur "are hard to see in the snow."' },
        { goal: 'informational', difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Animals have different ways to get through winter.', wrong: ['Bears are the biggest animals.', 'Squirrels like nuts.', 'Winter is the best season.'], explanation: 'The first paragraph says this, and each section shows one way.' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'How to Wash a Dog',
        genre: 'Nonfiction',
        paragraphs: [
          'Dogs get dirty when they play. Here is how to give a dog a bath.',
          'First, get a towel, dog soap, and a tub of warm water. Do not use water that is too hot.',
          'Next, gently put the dog in the tub. Wet its fur, but keep water out of its eyes and ears.',
          'Then, rub in the soap. Rinse the fur until all the soap is gone.',
          'Last, dry the dog with the towel. Get ready, because most dogs like to shake and spray water everywhere!',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Key details', prompt: 'What should you keep out of the dog’s eyes and ears?', answer: 'Water', wrong: ['The towel', 'Fur', 'Food'], explanation: '"Keep water out of its eyes and ears."' },
        { goal: 'informational', difficulty: 2, skill: 'Sequence', prompt: 'What do you do right after you rub in the soap?', answer: 'Rinse the fur.', wrong: ['Dry the dog.', 'Get a towel.', 'Put the dog in the tub.'], explanation: '"Then, rub in the soap. Rinse the fur until all the soap is gone."' },
        { goal: 'craft', difficulty: 2, skill: 'Author’s purpose', prompt: 'Why did the author write this passage?', answer: 'To tell how to wash a dog', wrong: ['To tell a story about a funny dog', 'To get people to buy a dog', 'To compare dogs and cats'], explanation: 'The passage gives the steps for giving a dog a bath.' },
        { goal: 'informational', difficulty: 3, skill: 'Key details', prompt: 'Which TWO things do you need to wash a dog?', answer: 'a towel', also: 'dog soap', wrong: ['a brush', 'a leash', 'hot water'], explanation: 'Step one says to get a towel, dog soap, and a tub of warm water. Do not use hot water.' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'Wilma Rudolph',
        genre: 'Nonfiction',
        paragraphs: [
          'Wilma Rudolph was born in Tennessee in 1940. When she was little, she was very sick. Her left leg became weak, and she had to wear a metal brace.',
          'Doctors said Wilma might never walk well. But Wilma did not give up. Her family helped her do leg exercises every day.',
          'By age twelve, Wilma could walk and run without the brace. She began to run on a track team. She was fast!',
          'In 1960, Wilma ran in the Olympic Games. She won three gold medals. People called her the fastest woman in the world.',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Key details', prompt: 'How many gold medals did Wilma win in 1960?', answer: 'Three', wrong: ['One', 'Two', 'Twelve'], explanation: '"She won three gold medals."' },
        { goal: 'informational', difficulty: 2, skill: 'Sequence', prompt: 'What happened before Wilma began to run on a track team?', answer: 'She stopped needing the brace.', wrong: ['She won gold medals.', 'She ran in the Olympics.', 'People called her the fastest woman.'], explanation: 'By age twelve she could walk and run without the brace. Then she joined a track team.' },
        { goal: 'craft', difficulty: 3, skill: 'Text structure', prompt: 'How is this passage organized?', answer: 'In time order, from Wilma’s birth to the Olympics', wrong: ['By comparing two runners', 'By listing steps to run fast', 'By asking and answering questions'], explanation: 'The passage goes from 1940, to age twelve, to 1960.' },
        { goal: 'informational', difficulty: 3, skill: 'Text evidence', prompt: 'Which TWO details show that Wilma worked hard?', answer: 'Wilma did not give up.', also: 'She did leg exercises every day.', wrong: ['She was born in Tennessee.', 'She had to wear a metal brace.', 'She was born in 1940.'], explanation: 'Not giving up and exercising every day show hard work.' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'Bats and Birds',
        genre: 'Nonfiction',
        paragraphs: [
          'Bats and birds can both fly. But they are very different animals.',
          'Birds have feathers. They lay eggs in nests. Most birds are awake in the day and sleep at night.',
          'Bats have fur, not feathers. Their wings are made of thin skin. Bat babies are born alive, not in eggs. Most bats sleep in the day and fly at night.',
          'Both bats and birds help people. Many of them eat bugs that bother us.',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Key details', prompt: 'What are bat wings made of?', answer: 'Thin skin', wrong: ['Feathers', 'Fur', 'Paper'], explanation: '"Their wings are made of thin skin."' },
        { goal: 'informational', difficulty: 2, skill: 'Compare and contrast', prompt: 'How are bats and birds alike?', answer: 'They can both fly.', wrong: ['They both have feathers.', 'They both lay eggs.', 'They both sleep in the day.'], explanation: '"Bats and birds can both fly."' },
        { goal: 'informational', difficulty: 3, skill: 'Compare and contrast', prompt: 'Which TWO facts are true about bats but NOT birds?', answer: 'They have fur.', also: 'Their babies are born alive.', wrong: ['They can fly.', 'They eat bugs.', 'They lay eggs in nests.'], explanation: 'Bats have fur and their babies are born alive. Birds have feathers and lay eggs.' },
        { goal: 'craft', difficulty: 3, skill: 'Text structure', prompt: 'How does the author organize this passage?', answer: 'By telling how bats and birds are alike and different', wrong: ['By giving steps in order', 'By telling a story about a bat', 'By listing problems and solutions'], explanation: 'The passage compares feathers, fur, eggs, and sleep times.' },
      ],
    },
  ],
  3: [
    {
      strand: 'fiction',
      passage: {
        title: 'Grandpa’s Secret Garden',
        genre: 'Fiction',
        paragraphs: [
          'Every summer, Jalen stayed with Grandpa on the farm. This year, Grandpa handed him a small paper packet. "These seeds are special," Grandpa said. "But you must be patient."',
          'Jalen planted the seeds in a sunny corner. He watered them every morning. After a week, nothing had come up. After two weeks, there were only a few tiny leaves. Jalen sighed. "This is taking forever," he grumbled.',
          '"Good things take time," Grandpa said, and he kept on hoeing his rows of beans.',
          'By the end of July, the leaves had become tall green vines. Then, one morning, Jalen gasped. Bright orange pumpkins were hiding under the leaves!',
          'Jalen picked the biggest one and carried it to the porch. "You were right, Grandpa," he said. "It was worth the wait."',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Story details', prompt: 'What did Grandpa give Jalen?', answer: 'A packet of seeds', wrong: ['A pumpkin', 'A watering can', 'A bag of beans'], explanation: '"Grandpa handed him a small paper packet." It held seeds.' },
        { goal: 'vocabulary', difficulty: 2, skill: 'Context clues', prompt: 'In paragraph 1, what does patient mean?', answer: 'able to wait calmly', wrong: ['very fast', 'very strong', 'easily upset'], explanation: 'The seeds take a long time to grow, so Jalen needs to wait calmly.' },
        { goal: 'craft', difficulty: 2, skill: 'Word choice', prompt: 'The author says Jalen "grumbled." What does this word show?', answer: 'Jalen was unhappy and complaining.', wrong: ['Jalen was singing.', 'Jalen was very hungry.', 'Jalen was proud of the garden.'], explanation: 'Jalen sighs and says it is taking forever, so he is complaining.' },
        { goal: 'literary', difficulty: 3, skill: 'Theme', prompt: 'What is the theme of the story?', answer: 'Good things are often worth waiting for.', wrong: ['Beans are easier to grow than pumpkins.', 'Farms are fun in summer.', 'Never plant seeds in the sun.'], explanation: 'Grandpa says, "Good things take time," and Jalen agrees it was worth the wait.' },
        { goal: 'literary', difficulty: 3, skill: 'Character change', prompt: 'How do Jalen’s feelings change?', answer: 'He goes from impatient to thankful.', wrong: ['He goes from happy to angry.', 'He goes from brave to scared.', 'He stays bored the whole time.'], explanation: 'At first he grumbles. At the end he thanks Grandpa and says it was worth the wait.' },
      ],
    },
    {
      strand: 'fiction',
      passage: {
        title: 'The Case of the Missing Muffins',
        genre: 'Fiction',
        paragraphs: [
          'Dad baked a dozen blueberry muffins and left them on the kitchen table to cool. When he came back, only nine were left.',
          '"Someone took three muffins," Dad said. My little brother, Theo, shook his head. "Not me!"',
          'I decided to be a detective. First, I looked at the floor. There were crumbs leading to the back door. Next, I checked Theo’s hands. They were clean.',
          'Then I opened the back door. Our dog, Biscuit, was lying in the yard. His nose was purple, and there was a paper muffin cup next to his paws.',
          '"Case closed," I said. Biscuit wagged his tail, and Dad laughed. "Next time," he said, "I will let the muffins cool on a higher shelf."',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Story details', prompt: 'How many muffins were missing?', answer: 'Three', wrong: ['Nine', 'Twelve', 'One'], explanation: 'Dad says, "Someone took three muffins."' },
        { goal: 'craft', difficulty: 2, skill: 'Point of view', prompt: 'Who is telling this story?', answer: 'Theo’s older sibling', wrong: ['Dad', 'Theo', 'Biscuit'], explanation: 'The narrator says "my little brother, Theo," and uses I.' },
        { goal: 'literary', difficulty: 2, skill: 'Sequence', prompt: 'What did the narrator do right after looking at the floor?', answer: 'Checked Theo’s hands', wrong: ['Opened the back door', 'Baked more muffins', 'Gave Biscuit a treat'], explanation: '"First, I looked at the floor... Next, I checked Theo’s hands."' },
        { goal: 'literary', difficulty: 3, skill: 'Text evidence', prompt: 'Which TWO clues show that Biscuit took the muffins?', answer: 'His nose was purple.', also: 'A paper muffin cup was next to his paws.', wrong: ['Theo’s hands were clean.', 'Dad baked a dozen muffins.', 'Biscuit wagged his tail.'], explanation: 'A purple nose from blueberries and a muffin cup by his paws point to Biscuit.' },
        { goal: 'vocabulary', difficulty: 1, skill: 'Word meaning', prompt: 'What is a dozen?', answer: 'twelve', wrong: ['three', 'nine', 'ten'], explanation: 'A dozen means twelve. Twelve minus three is nine, the number left.' },
      ],
    },
    {
      strand: 'fiction',
      passage: {
        title: 'The City at Night',
        genre: 'Fiction',
        paragraphs: [
          'When the sun goes down behind the towers tall,\nthe city does not sleep at all.\nThe windows glow like stars.\nThe lights shine from the cars.',
          'The subway rumbles underground,\na giant worm that makes no sound\nuntil it roars into the light\nand carries people through the night.',
          'A cat walks on a wall. A dog barks once.\nA bus stops. A man gets on.\nThe moon is high. The streets are wet.\nThe night is long, but not done yet.',
          'The baker wakes at half past three\nto bake the bread for you and me.\nAnd when the morning sky turns blue,\nthe city wakes to start anew.',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Key details', prompt: 'What time does the baker wake up?', answer: 'Half past three', wrong: ['At noon', 'When the sky turns blue', 'At sunset'], explanation: '"The baker wakes at half past three."' },
        { goal: 'craft', difficulty: 2, skill: 'Figurative language', prompt: 'The poem says windows "glow like stars." What does this simile mean?', answer: 'The lit windows shine like little lights in the dark.', wrong: ['The windows are in outer space.', 'The windows are broken.', 'The windows are shaped like stars.'], explanation: 'A simile uses like to compare. Lit windows at night look like shining stars.' },
        { goal: 'craft', difficulty: 3, skill: 'Figurative language', prompt: 'Why does the poet compare the subway to a giant worm?', answer: 'Both are long and move through tunnels underground.', wrong: ['Both are alive.', 'Both eat dirt.', 'Both are very small.'], explanation: 'A subway train is long and travels underground, like a worm in the dirt.' },
        { goal: 'literary', difficulty: 3, skill: 'Theme', prompt: 'What is the main message of the poem?', answer: 'A city stays busy even at night.', wrong: ['Cities are scary at night.', 'Everyone in the city sleeps early.', 'Bakers work only in the daytime.'], explanation: 'The poem says "the city does not sleep at all" and shows people working at night.' },
      ],
    },
    {
      strand: 'fiction',
      passage: {
        title: 'Fox Wants Wings',
        genre: 'Fiction',
        paragraphs: [
          'Fox watched Eagle soar high above the hills. "If only I had wings," Fox said, "I could go anywhere and see everything."',
          'Fox went to Owl, the wisest animal in the forest. "Please give me wings," he begged.',
          'Owl tied two big leaves to Fox’s back with vines. Fox climbed a hill, flapped the leaves, and jumped. He tumbled straight down into a thorny bush.',
          'As Fox picked thorns out of his fur, Rabbit hopped by. "I wish I could run as fast as you," Rabbit said. "You can cross the whole forest before lunch!"',
          'Fox stopped. He had never thought about that. He shook off the leaves and raced home, faster than the wind.',
        ],
      },
      items: [
        { goal: 'literary', difficulty: 1, skill: 'Story details', prompt: 'What did Fox want?', answer: 'Wings', wrong: ['A new home', 'Longer legs', 'More food'], explanation: '"If only I had wings," Fox said.' },
        { goal: 'literary', difficulty: 2, skill: 'Cause and effect', prompt: 'Why did Fox end up in a thorny bush?', answer: 'The leaf wings did not let him fly.', wrong: ['Rabbit pushed him.', 'He was looking for berries.', 'Eagle dropped him there.'], explanation: 'Fox jumped with leaves tied on, but he "tumbled straight down into a thorny bush."' },
        { goal: 'literary', difficulty: 3, skill: 'Moral', prompt: 'What is the moral of this fable?', answer: 'Be thankful for the gifts you already have.', wrong: ['Owls always give good advice.', 'Never climb a hill.', 'Rabbits are faster than foxes.'], explanation: 'Rabbit reminds Fox that he is fast, and Fox runs home happy with what he has.' },
        { goal: 'vocabulary', difficulty: 2, skill: 'Context clues', prompt: 'In paragraph 1, what does soar mean?', answer: 'fly high', wrong: ['sleep', 'swim', 'dig'], explanation: 'Eagle soars "high above the hills," so soar means to fly high.' },
        { goal: 'craft', difficulty: 3, skill: 'Author’s craft', prompt: 'Why does the author include Rabbit near the end?', answer: 'To help Fox see that he has his own special skill', wrong: ['To give Fox new wings', 'To show that Rabbit is mean', 'To explain how leaves grow'], explanation: 'Rabbit says Fox can cross the forest before lunch, which changes how Fox feels.' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'The Water Cycle',
        genre: 'Nonfiction',
        paragraphs: [
          'The water you drink today might have been part of a cloud last week. Water moves around Earth in a path called the water cycle.',
          '## Evaporation',
          'The sun heats water in oceans, lakes, and puddles. The water turns into a gas called water vapor and rises into the air.',
          '## Condensation',
          'High in the sky, the air is cold. The water vapor cools and turns into tiny drops. Millions of drops together make a cloud.',
          '## Precipitation',
          'When the drops in a cloud get big and heavy, they fall. They fall as rain, snow, sleet, or hail. The water flows into rivers and oceans, and the cycle starts again.',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Key details', prompt: 'What heats the water in oceans and lakes?', answer: 'The sun', wrong: ['The clouds', 'The wind', 'The rain'], explanation: '"The sun heats water in oceans, lakes, and puddles."' },
        { goal: 'craft', difficulty: 2, skill: 'Text features', prompt: 'Under which heading can you learn how clouds form?', answer: 'Condensation', wrong: ['Evaporation', 'Precipitation', 'The Water Cycle'], explanation: 'The Condensation section says tiny drops come together to make a cloud.' },
        { goal: 'vocabulary', difficulty: 3, skill: 'Context clues', prompt: 'Based on the passage, what is precipitation?', answer: 'water that falls from clouds', wrong: ['water that turns into gas', 'water that stays in the ocean', 'a cloud made of ice'], explanation: 'The Precipitation section tells about rain, snow, sleet, and hail falling from clouds.' },
        { goal: 'informational', difficulty: 2, skill: 'Sequence', prompt: 'What happens right after water vapor rises into cold air?', answer: 'It cools and turns into tiny drops.', wrong: ['It falls as rain.', 'It flows into rivers.', 'It is heated by the sun.'], explanation: 'In the Condensation section, the vapor cools and becomes tiny drops.' },
        { goal: 'informational', difficulty: 3, skill: 'Main idea', prompt: 'Why does the author say the water cycle "starts again"?', answer: 'Water keeps moving in the same path over and over.', wrong: ['Water is used up after it rains.', 'Clouds stay in the sky forever.', 'The sun stops heating the ocean.'], explanation: 'After rain flows back to the ocean, the sun heats it again, so the cycle repeats.' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'Should Every School Have a Garden?',
        genre: 'Nonfiction',
        paragraphs: [
          '## Nora’s View: Yes!',
          'A school garden is like a classroom outside. Students can learn how plants grow by watching them every day. They also learn to work as a team. Best of all, kids who grow vegetables are more likely to eat them!',
          '## Leo’s View: Not Every School',
          'Gardens take a lot of work. Someone has to water the plants all summer when school is closed. Some schools do not have enough space or sunny land. These schools could visit a farm or a park instead.',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Key details', prompt: 'What does Nora say kids who grow vegetables are more likely to do?', answer: 'Eat them', wrong: ['Sell them', 'Throw them away', 'Paint them'], explanation: '"Kids who grow vegetables are more likely to eat them!"' },
        { goal: 'informational', difficulty: 2, skill: 'Reasons in text', prompt: 'Which reason does Leo give for his view?', answer: 'Gardens need care even when school is closed.', wrong: ['Kids can learn how plants grow.', 'Gardens help students work as a team.', 'Vegetables taste better from a garden.'], explanation: 'Leo says someone has to water the plants all summer.' },
        { goal: 'craft', difficulty: 2, skill: 'Figurative language', prompt: 'Nora says a garden is "like a classroom outside." What does she mean?', answer: 'Students can learn in a garden.', wrong: ['A garden has desks and chairs.', 'Plants can teach lessons out loud.', 'Classrooms should be full of dirt.'], explanation: 'She compares a garden to a classroom because kids learn there.' },
        { goal: 'craft', difficulty: 3, skill: 'Compare texts', prompt: 'How are Nora’s and Leo’s views different?', answer: 'Nora wants gardens at all schools, but Leo thinks some schools cannot have one.', wrong: ['Both want no gardens at school.', 'Leo wants more gardens than Nora.', 'Both think farms are better than gardens.'], explanation: 'Nora says "Yes!" Leo says "Not Every School" because of work and space.' },
        { goal: 'informational', difficulty: 3, skill: 'Reasons in text', prompt: 'Which TWO reasons does Nora give?', answer: 'Students learn how plants grow.', also: 'Students learn to work as a team.', wrong: ['Some schools do not have space.', 'Plants need water in summer.', 'Schools can visit a farm.'], explanation: 'Nora talks about learning how plants grow and working as a team. The others are Leo’s points.' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'Ruby Bridges',
        genre: 'Nonfiction',
        paragraphs: [
          'In 1960, many schools in the South were separated by race. Black children and white children could not go to the same schools. A court said this had to change.',
          'Ruby Bridges was six years old. She was chosen to go to William Frantz Elementary School in New Orleans. Before that, only white children went there.',
          'On her first day, an angry crowd stood outside the school. Four United States marshals walked beside Ruby to keep her safe. Ruby held her head high and walked inside.',
          'Many parents took their children out of the school. For a whole year, Ruby was the only student in her class. Her teacher, Barbara Henry, taught her every day.',
          'Ruby’s courage helped open the doors of schools for all children.',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Key details', prompt: 'How old was Ruby when she started at the new school?', answer: 'Six', wrong: ['Four', 'Ten', 'Twelve'], explanation: '"Ruby Bridges was six years old."' },
        { goal: 'informational', difficulty: 2, skill: 'Key details', prompt: 'Why did marshals walk beside Ruby?', answer: 'To keep her safe from the angry crowd', wrong: ['To carry her books', 'To show her where her class was', 'To take her home early'], explanation: 'The marshals walked beside Ruby "to keep her safe."' },
        { goal: 'vocabulary', difficulty: 3, skill: 'Context clues', prompt: 'In the last paragraph, what does courage mean?', answer: 'bravery when something is hard or scary', wrong: ['fear of new places', 'being very smart', 'being the tallest'], explanation: 'Ruby walked past an angry crowd with her head high, which shows bravery.' },
        { goal: 'informational', difficulty: 3, skill: 'Text evidence', prompt: 'Which TWO details show that Ruby was brave?', answer: 'Ruby held her head high and walked inside.', also: 'She kept going even when she was the only student in her class.', wrong: ['She was born in 1960.', 'Four marshals walked beside her.', 'Her teacher was Barbara Henry.'], explanation: 'Walking in proudly and staying in school alone both show bravery.' },
        { goal: 'craft', difficulty: 3, skill: 'Author’s purpose', prompt: 'Why did the author write this passage?', answer: 'To tell how Ruby Bridges helped change schools', wrong: ['To explain how to become a teacher', 'To describe New Orleans', 'To tell a made-up story about a girl'], explanation: 'The passage tells Ruby’s true story and how her courage helped all children.' },
      ],
    },
    {
      strand: 'nonfiction',
      passage: {
        title: 'The Monarch’s Long Trip',
        genre: 'Nonfiction',
        paragraphs: [
          'Monarch butterflies are orange and black. They are small, but some of them make one of the longest trips of any insect.',
          'Every fall, millions of monarchs fly south from Canada and the United States. Some fly more than two thousand miles. They go to forests in Mexico. There, they rest in fir trees all winter.',
          'In spring, the monarchs fly north again. Along the way, they lay eggs on milkweed plants. The eggs hatch into caterpillars, and the caterpillars eat only milkweed leaves.',
          'Today, there is less milkweed than there used to be. So many people now plant it in their yards to help the monarchs.',
        ],
      },
      items: [
        { goal: 'informational', difficulty: 1, skill: 'Key details', prompt: 'Where do some monarchs spend the winter?', answer: 'In forests in Mexico', wrong: ['In Canada', 'Under the ground', 'In the ocean'], explanation: 'They fly "to forests in Mexico" and rest there during winter.' },
        { goal: 'informational', difficulty: 2, skill: 'Key details', prompt: 'What do monarch caterpillars eat?', answer: 'Only milkweed leaves', wrong: ['Fir tree needles', 'Flower nectar', 'Small bugs'], explanation: '"The caterpillars eat only milkweed leaves."' },
        { goal: 'informational', difficulty: 3, skill: 'Cause and effect', prompt: 'Why do people plant milkweed to help monarchs?', answer: 'Monarchs need milkweed to lay eggs and feed caterpillars.', wrong: ['Milkweed keeps monarchs warm in winter.', 'Monarchs use milkweed to build nests.', 'Milkweed helps monarchs fly faster.'], explanation: 'Monarchs lay eggs on milkweed, and caterpillars eat only milkweed, but there is less of it now.' },
        { goal: 'craft', difficulty: 2, skill: 'Text structure', prompt: 'How are paragraphs 2 and 3 organized?', answer: 'By the seasons of the monarchs’ trip', wrong: ['By comparing two kinds of insects', 'By listing steps to plant milkweed', 'By giving opinions about butterflies'], explanation: 'Paragraph 2 tells about fall and winter. Paragraph 3 tells about spring.' },
      ],
    },
  ],
}
