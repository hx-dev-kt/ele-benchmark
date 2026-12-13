import type { ItemSpec, PassageSet } from './readingBank.ts'
import type { Grade } from './types.ts'

// Set J follows Set I's shape: extra difficulty-3 items so a strong reader can stay at the top level for a whole test.

const GRADE_2_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Big Sandcastle',
      genre: 'Fiction',
      paragraphs: [
        'Ava and her little brother Theo went to the beach with Dad. Ava wanted to build the biggest sandcastle on the beach.',
        'She dug and patted and dug some more. Her castle had four towers and a deep moat. Theo wanted to help, but Ava said, "No, you will break it."',
        'Theo sat down by himself and dug a small hole. He looked sad.',
        'Then a big wave rolled up the sand. It crashed into the castle, and two towers fell down. Ava stamped her foot. "Now I have to start over," she said.',
        'Ava looked at Theo. "Do you still want to help?" she asked. Theo jumped up and grabbed his bucket. With two builders, the new castle went up twice as fast. This time, they built a wall of sand to keep the waves away.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Where did Ava and Theo go?', answer: 'To the beach', wrong: ['To the park', 'To the zoo', 'To school'], explanation: 'The story begins, "Ava and her little brother Theo went to the beach with Dad."' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'What made two towers fall down?', answer: 'A big wave crashed into the castle.', wrong: ['Theo kicked the castle.', 'Dad stepped on the castle.', 'The wind blew the towers down.'], explanation: '"A big wave rolled up the sand. It crashed into the castle, and two towers fell down."' },
      { difficulty: 3, skill: 'Inference', prompt: 'Why did Theo look sad?', answer: 'Ava would not let him help.', wrong: ['He lost his bucket.', 'He wanted to go home.', 'The water was too cold.'], explanation: 'Theo wanted to help, but Ava said no. Then he sat by himself and looked sad.' },
      { difficulty: 3, skill: 'Character change', prompt: 'How did Ava change in the story?', answer: 'She went from working alone to sharing the job.', wrong: ['She went from happy to sleepy.', 'She went from kind to mean.', 'She stopped building castles.'], explanation: 'At first Ava said Theo would break the castle. Later she asked him to help.' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the lesson of the story?', answer: 'Working together can make a job easier.', wrong: ['Waves are fun to play in.', 'Little brothers break things.', 'Always build near the water.'], explanation: 'With two builders, "the new castle went up twice as fast."' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'Leo Learns to Whistle',
      genre: 'Fiction',
      paragraphs: [
        'Leo’s grandpa could whistle any song. Leo wanted to whistle too. He puckered his lips and blew. All that came out was air.',
        'Leo tried every day. He tried in the bath. He tried on the way to school. He even tried while he brushed his teeth, and that made a big foamy mess.',
        '"Maybe I will never whistle," Leo said with a sigh.',
        'Grandpa smiled. "It took me a whole summer to learn," he said. "Keep your lips small and blow soft, like you are cooling hot soup."',
        'Leo tried again. He blew softly. Out came a tiny, thin sound. Leo’s eyes got big. He blew again, and the sound was a little louder. Grandpa clapped his hands, and the two of them whistled a song together.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What did Leo want to learn?', answer: 'How to whistle', wrong: ['How to sing', 'How to swim', 'How to cook soup'], explanation: '"Leo wanted to whistle too."' },
      { difficulty: 2, skill: 'Story details', prompt: 'What tip did Grandpa give Leo?', answer: 'Blow soft, like you are cooling hot soup.', wrong: ['Blow as hard as you can.', 'Whistle only in the bath.', 'Open your mouth very wide.'], explanation: 'Grandpa said, "Keep your lips small and blow soft, like you are cooling hot soup."' },
      { difficulty: 3, skill: 'Character motivation', prompt: 'Why did Grandpa say it took him a whole summer to learn?', answer: 'To show Leo that learning takes time', wrong: ['To tell Leo about his summer trip', 'To make Leo stop trying', 'To show that summer is the best time to whistle'], explanation: 'Leo felt like giving up. Grandpa wanted him to know that even he needed a long time to learn.' },
      { difficulty: 3, skill: 'Inference', prompt: '"Leo’s eyes got big." How did Leo feel?', answer: 'Surprised and excited', wrong: ['Sleepy and bored', 'Angry and upset', 'Scared and worried'], explanation: 'Leo finally made a whistle sound. His big eyes show he was surprised and excited.' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the lesson of the story?', answer: 'If you keep practicing, you can learn new things.', wrong: ['Brushing your teeth is messy.', 'Only grandpas can whistle.', 'Soup should always be hot.'], explanation: 'Leo tried every day, and with practice and a good tip, he learned to whistle.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Giraffes Stand Tall',
      genre: 'Nonfiction',
      paragraphs: [
        'Giraffes are the tallest animals on Earth. A grown giraffe can be taller than a one-story house. Giraffes live on the grassy plains of Africa.',
        'A giraffe’s long neck helps it reach food. It eats leaves from the tops of tall trees, where other animals cannot reach. Its tongue is dark purple and as long as your arm!',
        'Giraffes do not need much sleep. Most sleep less than two hours a day. They often sleep standing up, so they can run fast if a lion comes near.',
        'A baby giraffe is called a calf. When it is born, it falls about six feet to the ground. Within an hour, the calf can stand up and walk.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'Where do giraffes live?', answer: 'On the grassy plains of Africa', wrong: ['In cold forests', 'In the ocean', 'On snowy mountains'], explanation: '"Giraffes live on the grassy plains of Africa."' },
      { difficulty: 2, skill: 'Vocabulary in context', prompt: 'What is a baby giraffe called?', answer: 'A calf', wrong: ['A cub', 'A pup', 'A chick'], explanation: '"A baby giraffe is called a calf."' },
      { difficulty: 3, skill: 'Cause and effect', prompt: 'Why do giraffes often sleep standing up?', answer: 'So they can run fast if a lion comes near', wrong: ['Because their necks are too long to lie down', 'Because the ground is too wet', 'So they can eat while they sleep'], explanation: '"They often sleep standing up, so they can run fast if a lion comes near."' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the second paragraph?', answer: 'A giraffe’s long neck helps it get food.', wrong: ['Giraffes have purple tongues.', 'Giraffes do not sleep much.', 'Giraffes live in Africa.'], explanation: 'The paragraph begins, "A giraffe’s long neck helps it reach food," and tells how it eats leaves from tall trees.' },
      { difficulty: 3, skill: 'Text evidence', prompt: 'Which detail shows that giraffes are very tall?', answer: 'A grown giraffe can be taller than a one-story house.', wrong: ['Most sleep less than two hours a day.', 'A baby giraffe is called a calf.', 'Its tongue is dark purple.'], explanation: 'Comparing a giraffe to a house shows just how tall it is.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Why Your Body Needs Sleep',
      genre: 'Nonfiction',
      paragraphs: [
        'Every night, your body needs sleep. Kids your age need about ten hours each night. That is more than grown-ups need!',
        'Sleep is not just rest. While you sleep, your body is busy. It fixes small cuts and sore muscles. It also helps you grow. Your brain sorts out what you learned that day, so you can remember it later.',
        'When you do not get enough sleep, you may feel grumpy. It can be hard to pay attention in class.',
        'Here are some tips for good sleep. Go to bed at the same time each night. Turn off screens an hour before bed. Keep your room dark and quiet.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'About how many hours of sleep do kids need each night?', answer: 'Ten', wrong: ['Two', 'Five', 'Twenty'], explanation: '"Kids your age need about ten hours each night."' },
      { difficulty: 2, skill: 'Key details', prompt: 'What does your brain do while you sleep?', answer: 'It sorts out what you learned that day.', wrong: ['It stops working.', 'It watches dreams on a screen.', 'It forgets everything.'], explanation: '"Your brain sorts out what you learned that day, so you can remember it later."' },
      { difficulty: 3, skill: 'Cause and effect', prompt: 'What can happen if you do not get enough sleep?', answer: 'It can be hard to pay attention in class.', wrong: ['You will grow taller.', 'Your cuts will heal faster.', 'You will need less sleep the next night.'], explanation: 'The passage says you may feel grumpy, and "it can be hard to pay attention in class."' },
      { difficulty: 3, skill: 'Author’s purpose', prompt: 'Why did the author write the last paragraph?', answer: 'To give tips for getting good sleep', wrong: ['To tell a funny story about bedtime', 'To explain how the brain works', 'To describe what grown-ups do at night'], explanation: 'The last paragraph begins, "Here are some tips for good sleep."' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Sleep helps your body and brain stay healthy.', wrong: ['Grown-ups sleep less than kids.', 'Screens are fun to use at night.', 'Sore muscles hurt.'], explanation: 'The passage tells how sleep fixes your body, helps you grow, and helps you learn.' },
    ],
  },
]

const GRADE_3_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Talent Show Jitters',
      genre: 'Fiction',
      paragraphs: [
        'For weeks, Priya had practiced her piano song for the school talent show. She knew every note by heart. But on the night of the show, her hands felt cold and her knees wobbled like jelly.',
        'Backstage, she peeked through the curtain. The gym was packed with people. "I can’t do it," she whispered to her friend Omar. "What if I mess up in front of everyone?"',
        'Omar was holding the juggling balls for his own act. "I always get nervous too," he said. "So I pick one friendly face in the crowd and pretend I’m only playing for that person."',
        'When her name was called, Priya walked slowly to the piano. She looked out and found her little sister in the front row, waving both arms. Priya took a deep breath and began to play for her sister.',
        'Halfway through, she missed a note. Her cheeks burned, but she kept going. When the song ended, the crowd clapped and cheered. Her sister jumped up and down. Later, Priya told Omar, "Nobody even noticed my mistake. Next year, I want to play two songs!"',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What did Priya do in the talent show?', answer: 'Played a song on the piano', wrong: ['Juggled balls', 'Sang a song', 'Told jokes'], explanation: '"For weeks, Priya had practiced her piano song for the school talent show."' },
      { difficulty: 2, skill: 'Character motivation', prompt: 'Why did Priya look at her little sister while she played?', answer: 'Omar told her to pick one friendly face.', wrong: ['Her sister was calling her name.', 'Her sister had the music.', 'She could not see anyone else.'], explanation: 'Omar said he picks "one friendly face in the crowd." Priya used his idea with her sister.' },
      { difficulty: 3, skill: 'Figurative language', prompt: 'Priya’s "knees wobbled like jelly." What does this mean?', answer: 'Her legs felt shaky because she was nervous.', wrong: ['She had eaten too much jelly.', 'She was dancing on stage.', 'Her legs were very strong.'], explanation: 'This simile compares her knees to wobbly jelly to show she was so nervous her legs shook.' },
      { difficulty: 3, skill: 'Character change', prompt: 'How did Priya change from the beginning to the end?', answer: 'She went from scared to excited to perform again.', wrong: ['She went from happy to angry.', 'She went from brave to scared.', 'She stayed nervous the whole time.'], explanation: 'At first she said, "I can’t do it." At the end she wanted to play two songs next year.' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the theme of the story?', answer: 'You can do hard things even when you feel afraid.', wrong: ['Juggling is harder than piano.', 'Never make a mistake on stage.', 'Talent shows are too loud.'], explanation: 'Priya was nervous and even missed a note, but she kept going and did well.' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'The Secret Recipe Card',
      genre: 'Fiction',
      paragraphs: [
        'Every fall, Nana baked her famous apple bread. The whole family said it was the best bread in town. When Nana moved far away, Eli worried he would never taste it again.',
        'One Saturday, a thick envelope came in the mail. Inside was an old recipe card covered in flour smudges. At the top, Nana had written, "For Eli. Now it’s your turn."',
        'Eli and his dad followed the card step by step. They peeled the apples, mixed the flour, and stirred in the cinnamon. But when the bread came out of the oven, it was flat and hard as a brick.',
        'Eli frowned and read the card again. Then he noticed a tiny note in the corner: "Don’t forget the baking soda!" They had skipped it.',
        'The next day, they tried again. This time, the bread rose tall and golden. The kitchen smelled just like Nana’s house. Eli wrapped a slice and mailed it with a letter. "I got it right the second time," he wrote. "Thank you for trusting me with your secret."',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What kind of bread did Nana bake?', answer: 'Apple bread', wrong: ['Banana bread', 'Corn bread', 'Pumpkin bread'], explanation: '"Every fall, Nana baked her famous apple bread."' },
      { difficulty: 2, skill: 'Problem and solution', prompt: 'Why was the first loaf flat and hard?', answer: 'They forgot the baking soda.', wrong: ['They used too many apples.', 'The oven was broken.', 'Dad dropped the loaf.'], explanation: 'Eli found a note that said, "Don’t forget the baking soda!" They had skipped it.' },
      { difficulty: 3, skill: 'Figurative language', prompt: 'The bread was "hard as a brick." What does this mean?', answer: 'The bread was very hard.', wrong: ['The bread was made of bricks.', 'The bread was red.', 'The bread was very heavy to lift.'], explanation: 'This simile compares the bread to a brick to show how hard it turned out.' },
      { difficulty: 3, skill: 'Inference', prompt: 'Why did Nana write, "Now it’s your turn"?', answer: 'She wanted Eli to keep baking the family bread.', wrong: ['She wanted Eli to mail her a recipe.', 'She was tired of baking.', 'She wanted Eli to clean her kitchen.'], explanation: 'Nana lived far away now. By sending the card, she was passing the family tradition to Eli.' },
      { difficulty: 3, skill: 'Text evidence', prompt: 'Which sentence shows that the second loaf turned out well?', answer: 'This time, the bread rose tall and golden.', wrong: ['They peeled the apples, mixed the flour, and stirred in the cinnamon.', 'Eli frowned and read the card again.', 'Inside was an old recipe card covered in flour smudges.'], explanation: 'Bread that rises "tall and golden" is baked just right, unlike the flat first loaf.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Mae Jemison Reaches for the Stars',
      genre: 'Nonfiction',
      paragraphs: [
        'Mae Jemison was born in 1956 and grew up in Chicago. As a young girl, she loved science and spent hours at the library reading about space. She was sure that one day she would go there.',
        'Some people told Mae that girls could not become scientists. Mae did not listen. She worked hard in school and went to college when she was only sixteen. Later, she became a doctor and helped sick people in Africa.',
        'Mae still dreamed of space. In 1987, she was picked to train as an astronaut. Training was tough. She learned to work in a space suit and to float without weight.',
        'In 1992, Mae flew into space on the shuttle Endeavour. She became the first Black woman to travel into space. During her eight days in orbit, she did science tests on herself and the crew.',
        'Today, Mae visits schools and tells students to follow their dreams. She says, "Don’t let anyone rob you of your imagination."',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'In what year did Mae Jemison fly into space?', answer: '1992', wrong: ['1956', '1987', '1969'], explanation: '"In 1992, Mae flew into space on the shuttle Endeavour."' },
      { difficulty: 2, skill: 'Key details', prompt: 'What job did Mae have before she became an astronaut?', answer: 'Doctor', wrong: ['Teacher', 'Pilot', 'Librarian'], explanation: '"Later, she became a doctor and helped sick people in Africa."' },
      { difficulty: 3, skill: 'Character traits', prompt: 'Which word best describes Mae when people said girls could not be scientists?', answer: 'Determined', wrong: ['Lazy', 'Afraid', 'Careless'], explanation: '"Mae did not listen. She worked hard in school." She kept going toward her goal.' },
      { difficulty: 3, skill: 'Vocabulary in context', prompt: 'Mae spent eight days "in orbit." What does in orbit mean here?', answer: 'Traveling around Earth in space', wrong: ['Sitting in a classroom', 'Working in a hospital', 'Reading at the library'], explanation: 'The sentence is about her trip on the shuttle, so in orbit means circling Earth in space.' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Mae Jemison worked hard to reach her dream of going to space.', wrong: ['Chicago is a large city.', 'Space suits are hard to wear.', 'Doctors help sick people.'], explanation: 'The passage follows Mae from a girl who loved space to the first Black woman in space.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Tide Pools at Low Tide',
      genre: 'Nonfiction',
      paragraphs: [
        'Twice a day, the ocean slowly moves away from the shore. This is called low tide. When the water goes out, small pools of seawater are left behind in the rocks. These are called tide pools.',
        'Tide pools are home to many animals. Sea stars cling to the rocks with hundreds of tiny tube feet. Hermit crabs scurry along the bottom inside borrowed shells. Sea anemones look like flowers, but they are really animals that catch food with sticky arms.',
        'Life in a tide pool is not easy. When the tide is out, the sun can make the water warm. Birds swoop down looking for a snack. Then, when the tide comes back in, strong waves crash over the rocks. Tide pool animals must be tough to survive.',
        'If you visit a tide pool, look closely but be gentle. Never pull an animal off a rock. Step only on bare rock, and leave every creature where you found it.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'How often does low tide happen?', answer: 'Twice a day', wrong: ['Once a week', 'Once a year', 'Every hour'], explanation: '"Twice a day, the ocean slowly moves away from the shore."' },
      { difficulty: 2, skill: 'Vocabulary in context', prompt: 'What is a tide pool?', answer: 'A small pool of seawater left in the rocks', wrong: ['A swimming pool near the beach', 'A big wave that crashes on rocks', 'A shell that a crab lives in'], explanation: '"Small pools of seawater are left behind in the rocks. These are called tide pools."' },
      { difficulty: 3, skill: 'Compare and contrast', prompt: 'How are sea anemones different from what they look like?', answer: 'They look like flowers but are really animals.', wrong: ['They look like rocks but are really crabs.', 'They look like animals but are really plants.', 'They look like shells but are really sea stars.'], explanation: '"Sea anemones look like flowers, but they are really animals."' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the third paragraph?', answer: 'Tide pool animals face many dangers.', wrong: ['Birds like to eat snacks.', 'The sun makes water warm.', 'Waves are fun to watch.'], explanation: 'The paragraph tells about warm water, hungry birds, and crashing waves, then says the animals "must be tough to survive."' },
      { difficulty: 3, skill: 'Author’s purpose', prompt: 'Why did the author write the last paragraph?', answer: 'To tell visitors how to protect tide pool animals', wrong: ['To explain how tides work', 'To describe what sea stars eat', 'To warn people about big waves'], explanation: 'The last paragraph gives rules like "Never pull an animal off a rock" to keep the animals safe.' },
    ],
  },
]

const GRADE_2_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Rhyming words', prompt: 'Which word rhymes with light?', answer: 'night', wrong: ['lit', 'late', 'left'], explanation: 'Light and night both end with the -ight sound.' },
  { difficulty: 1, skill: 'Antonyms', prompt: 'Which word is the opposite of up?', answer: 'down', wrong: ['top', 'over', 'high'], explanation: 'Up and down are opposites.' },
  { difficulty: 1, skill: 'Long vowels', prompt: 'Which word has the long a sound, like in rain?', answer: 'game', wrong: ['cat', 'hat', 'map'], explanation: 'Game has the long a sound. Cat, hat, and map have the short a sound.' },
  { difficulty: 2, skill: 'Contractions', prompt: 'What does the word they’re mean?', answer: 'they are', wrong: ['they were', 'they will', 'there are'], explanation: 'They’re is a short way to write "they are."' },
  { difficulty: 2, skill: 'Compound words', prompt: 'Which word is a compound word?', answer: 'sunflower', wrong: ['sunny', 'flowers', 'sunning'], explanation: 'Sunflower is made of two words: sun + flower.' },
  { difficulty: 2, skill: 'Plurals', prompt: 'Which word means more than one box?', answer: 'boxes', wrong: ['boxs', 'boxies', 'boxen'], explanation: 'For words that end in x, add -es: box, boxes.' },
  { difficulty: 2, skill: 'Prefixes', prompt: 'What does the word retell mean?', answer: 'to tell again', wrong: ['to not tell', 'to tell before', 'to tell loudly'], explanation: 'The prefix re- means "again," so retell means to tell again.' },
  { difficulty: 3, skill: 'Suffixes', prompt: 'What does the word helpful mean?', answer: 'full of help', wrong: ['without help', 'help again', 'one who needs help'], explanation: 'The suffix -ful means "full of," so helpful means full of help.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'The kitten was so tiny that it fit in Sam’s hand. What does tiny mean?', answer: 'very small', wrong: ['very big', 'very fast', 'very loud'], explanation: 'The kitten fit in Sam’s hand, so tiny means very small.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'The bat flew out of the cave. Which sentence uses bat the same way?', answer: 'A bat sleeps upside down during the day.', wrong: ['Jo swung the bat and hit the ball.', 'It is your turn to bat.', 'He put his bat in the bag after the game.'], explanation: 'In both sentences, bat is a flying animal.' },
  { difficulty: 3, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? I can ___ the birds singing.', answer: 'hear', wrong: ['here', 'hair', 'her'], explanation: 'Hear means to listen with your ears. Here means in this place.' },
  { difficulty: 3, skill: 'Shades of meaning', prompt: 'Which word means the MOST big?', answer: 'huge', wrong: ['big', 'tiny', 'small'], explanation: 'Huge means very, very big.' },
  { difficulty: 3, skill: 'Synonyms', prompt: 'The dog was quick to catch the ball. Which word means about the same as quick?', answer: 'fast', wrong: ['slow', 'quiet', 'lazy'], explanation: 'Quick and fast both mean moving with speed.' },
]

const GRADE_3_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Synonyms', prompt: 'Which word means about the same as begin?', answer: 'start', wrong: ['finish', 'stop', 'wait'], explanation: 'Begin and start both mean to do the first part of something.' },
  { difficulty: 1, skill: 'Antonyms', prompt: 'Which word is the opposite of ancient?', answer: 'new', wrong: ['old', 'broken', 'large'], explanation: 'Ancient means very old. The opposite is new.' },
  { difficulty: 1, skill: 'Prefixes', prompt: 'What does the word preheat mean?', answer: 'to heat before', wrong: ['to heat again', 'to not heat', 'to heat too much'], explanation: 'The prefix pre- means "before," so preheat means to heat before.' },
  { difficulty: 2, skill: 'Suffixes', prompt: 'What does the word fearless mean?', answer: 'without fear', wrong: ['full of fear', 'more fear', 'fear again'], explanation: 'The suffix -less means "without," so fearless means without fear.' },
  { difficulty: 2, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? The wind ___ the leaves off the tree.', answer: 'blew', wrong: ['blue', 'blow', 'bloo'], explanation: 'Blew is the past tense of blow. Blue is a color.' },
  { difficulty: 2, skill: 'Root words', prompt: 'What is the root word in replayed?', answer: 'play', wrong: ['re', 'ed', 'replay'], explanation: 'Replayed is re- + play + -ed. The root word is play.' },
  { difficulty: 2, skill: 'Dictionary skills', prompt: 'Which word comes FIRST in ABC order?', answer: 'plant', wrong: ['plate', 'play', 'plum'], explanation: 'All four start with pl. Look at the next letters: pla-n comes before pla-t and pla-y, and a comes before u.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'The room was so cluttered with toys and clothes that we could not see the floor. What does cluttered mean?', answer: 'messy and full of things', wrong: ['clean and empty', 'dark and quiet', 'large and bright'], explanation: 'You could not see the floor because of toys and clothes, so cluttered means messy and full of things.' },
  { difficulty: 3, skill: 'Similes', prompt: 'The baby’s skin was as soft as a feather. What does this mean?', answer: 'The baby’s skin was very soft.', wrong: ['The baby had feathers.', 'The baby was light enough to fly.', 'The baby was holding a feather.'], explanation: 'This simile compares the baby’s skin to a feather to show how soft it was.' },
  { difficulty: 3, skill: 'Idioms', prompt: 'Mom said, "Keep an eye on your sister while I cook." What does this mean?', answer: 'Watch your sister carefully.', wrong: ['Put something in your sister’s eye.', 'Close one eye.', 'Help your sister cook.'], explanation: '"Keep an eye on" is an idiom that means to watch something carefully.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'Please sign your name at the bottom. Which sentence uses sign the same way?', answer: 'Dad will sign the note for my teacher.', wrong: ['The stop sign is red.', 'We read the sign on the store.', 'A rainbow is a sign of good luck.'], explanation: 'In both sentences, sign means to write your name.' },
  { difficulty: 3, skill: 'Shades of meaning', prompt: 'Which word means the MOST angry?', answer: 'furious', wrong: ['annoyed', 'upset', 'calm'], explanation: 'Furious means extremely angry. Annoyed and upset are milder feelings.' },
  { difficulty: 3, skill: 'Word roots', prompt: 'The root tele means "far." What does a telescope help you do?', answer: 'see things that are far away', wrong: ['hear sounds up close', 'write a letter', 'measure how hot it is'], explanation: 'Tele- means "far," and scope means "to look," so a telescope helps you see far-off things.' },
]

export const SET_J_PASSAGES: Record<Grade, PassageSet[]> = { 2: GRADE_2_PASSAGES, 3: GRADE_3_PASSAGES }
export const SET_J_WORDS: Record<Grade, ItemSpec[]> = { 2: GRADE_2_WORDS, 3: GRADE_3_WORDS }
