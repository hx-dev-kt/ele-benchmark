import type { ItemSpec, PassageSet } from './readingBank.ts'
import type { Grade } from './types.ts'

// Set I follows Set G's shape: extra difficulty-3 items so a strong reader can stay at the top level for a whole test.

const GRADE_2_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The New Kid on the Bus',
      genre: 'Fiction',
      paragraphs: [
        'On Monday, a new boy got on the bus. His name was Kofi. He held his backpack tight and looked at the floor. Every seat had someone in it, except one next to Ben.',
        'Ben moved his lunch box off the seat. "You can sit here," he said. Kofi sat down, but he did not say a word.',
        'Ben saw a soccer ball on Kofi’s backpack. "Do you like soccer?" Ben asked. Kofi looked up and smiled for the first time. "It is my best sport," he said.',
        'At recess, Ben asked Kofi to play soccer with his friends. Kofi kicked the ball so hard that it flew into the net.',
        'The next morning, Kofi got on the bus and waved. Ben had already saved him a seat.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What was the new boy’s name?', answer: 'Kofi', wrong: ['Ben', 'Sam', 'Leo'], explanation: 'The story says, "His name was Kofi."' },
      { difficulty: 2, skill: 'Story details', prompt: 'What did Ben see on Kofi’s backpack?', answer: 'A soccer ball', wrong: ['A lunch box', 'A baseball bat', 'A name tag'], explanation: '"Ben saw a soccer ball on Kofi’s backpack."' },
      { difficulty: 3, skill: 'Inference', prompt: 'Kofi "held his backpack tight and looked at the floor." How did Kofi feel?', answer: 'Shy and nervous', wrong: ['Angry and mean', 'Silly and happy', 'Sleepy and bored'], explanation: 'Kofi was new and did not know anyone. Holding his backpack tight and looking down show he felt shy and nervous.' },
      { difficulty: 3, skill: 'Character change', prompt: 'How did Kofi change in the story?', answer: 'He went from shy to friendly.', wrong: ['He went from happy to sad.', 'He went from friendly to angry.', 'He stayed shy the whole time.'], explanation: 'At first Kofi did not say a word. At the end, he waved to Ben on the bus.' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the lesson of the story?', answer: 'A small kind act can help someone feel welcome.', wrong: ['Soccer is the best sport.', 'Always sit in the back of the bus.', 'New kids should play alone.'], explanation: 'Ben gave Kofi a seat and asked him to play. That helped Kofi make a friend.' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'Pancakes for Mom',
      genre: 'Fiction',
      paragraphs: [
        'It was Mom’s birthday. Lily and her brother Jack woke up early. "Let’s make Mom pancakes!" Lily whispered.',
        'Jack poured the flour, and a white cloud puffed up into the air. Lily cracked an egg, but bits of shell fell into the bowl. Soon there was milk on the floor and flour on the dog.',
        'Dad walked into the kitchen. He looked at the mess and raised his eyebrows. Then he laughed. "Let me help you cook," he said. "The stove is a job for a grown-up."',
        'Dad cooked the pancakes while Lily and Jack cleaned up. Then they put the pancakes on a tray with a flower from the yard.',
        'When Mom saw the tray, she gave them each a big hug. "This is the best birthday breakfast ever," she said.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Whose birthday was it?', answer: 'Mom’s', wrong: ['Dad’s', 'Lily’s', 'Jack’s'], explanation: 'The story begins, "It was Mom’s birthday."' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'Why was there flour on the dog?', answer: 'The kids made a mess while cooking.', wrong: ['The dog jumped into the bowl.', 'Dad threw flour at the dog.', 'Mom spilled the flour.'], explanation: 'A white cloud of flour puffed up, and "soon there was milk on the floor and flour on the dog."' },
      { difficulty: 3, skill: 'Character motivation', prompt: 'Why did Dad cook the pancakes?', answer: 'Using the stove is a job for a grown-up.', wrong: ['He was very hungry.', 'The kids did not want to help.', 'Mom asked him to cook.'], explanation: 'Dad said, "The stove is a job for a grown-up."' },
      { difficulty: 3, skill: 'Inference', prompt: 'Dad "raised his eyebrows" when he saw the kitchen. What does this show?', answer: 'He was surprised by the mess.', wrong: ['He was very angry.', 'He was sleepy.', 'He could not see well.'], explanation: 'People raise their eyebrows when something surprises them. Then Dad laughed, so he was not angry.' },
      { difficulty: 3, skill: 'Sequence', prompt: 'What did Lily and Jack do while Dad cooked?', answer: 'They cleaned up the kitchen.', wrong: ['They went back to bed.', 'They gave Mom a hug.', 'They cracked more eggs.'], explanation: '"Dad cooked the pancakes while Lily and Jack cleaned up."' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Ladybugs Help Gardens',
      genre: 'Nonfiction',
      paragraphs: [
        'A ladybug is a small beetle with a round, shiny back. Most ladybugs are red or orange with black spots.',
        'Gardeners are happy to see ladybugs. That is because ladybugs eat aphids. Aphids are tiny green bugs that suck the juice out of plants. Too many aphids can make a plant get weak and die. One ladybug can eat about fifty aphids in one day!',
        'Ladybugs have a trick to stay safe. Their bright colors tell birds, "Do not eat me!" If a bird tries, the ladybug lets out a yellow liquid that smells and tastes bad. The bird quickly learns to leave ladybugs alone.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'What color are most ladybugs?', answer: 'Red or orange with black spots', wrong: ['Green with white spots', 'Blue with yellow stripes', 'All black'], explanation: '"Most ladybugs are red or orange with black spots."' },
      { difficulty: 2, skill: 'Vocabulary in context', prompt: 'What are aphids?', answer: 'Tiny bugs that suck juice out of plants', wrong: ['Birds that eat ladybugs', 'Small green leaves', 'Seeds that grow in gardens'], explanation: '"Aphids are tiny green bugs that suck the juice out of plants."' },
      { difficulty: 3, skill: 'Cause and effect', prompt: 'Why are gardeners happy to see ladybugs?', answer: 'Ladybugs eat aphids that hurt plants.', wrong: ['Ladybugs water the plants.', 'Ladybugs scare away the birds.', 'Ladybugs make the flowers red.'], explanation: 'Ladybugs eat aphids, and "too many aphids can make a plant get weak and die."' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the last paragraph?', answer: 'Ladybugs have ways to keep birds from eating them.', wrong: ['Birds like to eat bugs.', 'Ladybugs eat fifty aphids a day.', 'Ladybugs are a kind of beetle.'], explanation: 'The last paragraph tells how bright colors and a bad-tasting liquid keep ladybugs safe from birds.' },
      { difficulty: 3, skill: 'Author’s purpose', prompt: 'Why does the author write that bright colors tell birds, "Do not eat me!"?', answer: 'To explain that the colors warn birds', wrong: ['To show that ladybugs can talk', 'To tell what birds say to ladybugs', 'To describe the color of birds'], explanation: 'Ladybugs cannot talk. The author means their bright colors work like a warning sign to birds.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'How Snowflakes Form',
      genre: 'Nonfiction',
      paragraphs: [
        'Snowflakes start high up in the clouds. When the air is very cold, a tiny drop of water freezes onto a speck of dust. This makes a small ice crystal.',
        'As the crystal falls, more water freezes onto it. It grows arms. Most snowflakes have six sides or six arms.',
        'No two snowflakes take the same path through the sky. Some fall through warmer air, and some fall through colder air. That is why each snowflake has its own shape.',
        'Long ago, a farmer named Wilson Bentley took pictures of snowflakes. He took more than five thousand pictures and never found two that looked the same!',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'Where do snowflakes start?', answer: 'High up in the clouds', wrong: ['On the ground', 'In the ocean', 'On tree branches'], explanation: '"Snowflakes start high up in the clouds."' },
      { difficulty: 2, skill: 'Key details', prompt: 'How many sides do most snowflakes have?', answer: 'Six', wrong: ['Four', 'Five', 'Eight'], explanation: '"Most snowflakes have six sides or six arms."' },
      { difficulty: 3, skill: 'Sequence', prompt: 'What happens first when a snowflake forms?', answer: 'A drop of water freezes onto a speck of dust.', wrong: ['The snowflake grows six arms.', 'The snowflake falls to the ground.', 'Wilson Bentley takes a picture.'], explanation: 'First, "a tiny drop of water freezes onto a speck of dust." Then the crystal grows arms as it falls.' },
      { difficulty: 3, skill: 'Cause and effect', prompt: 'Why does each snowflake have its own shape?', answer: 'Each one takes a different path through the sky.', wrong: ['Each one is made of a different color.', 'People cut them into shapes.', 'Each one falls from the same cloud.'], explanation: '"No two snowflakes take the same path through the sky. ... That is why each snowflake has its own shape."' },
      { difficulty: 3, skill: 'Text evidence', prompt: 'Which detail shows that snowflakes are all different?', answer: 'Bentley never found two that looked the same.', wrong: ['Snowflakes start high up in the clouds.', 'Most snowflakes have six sides.', 'A drop of water freezes onto dust.'], explanation: 'Bentley took more than five thousand pictures and "never found two that looked the same."' },
    ],
  },
]

const GRADE_3_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'Grandpa’s Old Radio',
      genre: 'Fiction',
      paragraphs: [
        'While cleaning the attic, Lucas found a dusty wooden box with two round knobs. "That’s my old radio," Grandpa said. "It hasn’t worked in years."',
        'Lucas wanted to fix it right away. He turned the knobs as fast as he could, but nothing happened. He shook the radio, and something rattled inside. "This is junk," he grumbled.',
        'Grandpa chuckled. "Fixing things takes patience," he said. He opened the back of the radio with a small screwdriver. Together, they looked at every wire. At last, Lucas spotted one wire that had come loose.',
        'Grandpa’s hands shook a little, so he let Lucas hold the wire in place while he fastened it. Then Grandpa plugged in the radio. At first there was only a soft hiss. Lucas held his breath as Grandpa slowly turned the knob.',
        'Suddenly, music filled the attic. Grandpa tapped his foot. "This was the first song I ever danced to with your grandma," he said quietly. Lucas grinned. He was glad he had not given up.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Where did Lucas find the radio?', answer: 'In the attic', wrong: ['In the garage', 'Under his bed', 'At a store'], explanation: 'The story begins, "While cleaning the attic, Lucas found a dusty wooden box."' },
      { difficulty: 2, skill: 'Problem and solution', prompt: 'What was wrong with the radio?', answer: 'A wire inside had come loose.', wrong: ['One of the knobs was missing.', 'It was not plugged in.', 'Lucas broke it when he shook it.'], explanation: '"Lucas spotted one wire that had come loose." Fixing that wire made the radio work.' },
      { difficulty: 3, skill: 'Vocabulary in context', prompt: 'Grandpa says, "Fixing things takes patience." What does patience mean?', answer: 'Staying calm and working slowly without giving up', wrong: ['Being very strong', 'Working as fast as you can', 'Asking someone else to do it'], explanation: 'Lucas rushed and got upset. Grandpa worked slowly and carefully, checking every wire. That is patience.' },
      { difficulty: 3, skill: 'Character change', prompt: 'How did Lucas change in the story?', answer: 'He went from impatient to glad he kept trying.', wrong: ['He went from happy to angry.', 'He went from patient to bored.', 'He stayed upset the whole time.'], explanation: 'At first Lucas grumbled, "This is junk." At the end, "he was glad he had not given up."' },
      { difficulty: 3, skill: 'Inference', prompt: 'Why did Grandpa speak "quietly" about the song?', answer: 'It brought back a special memory.', wrong: ['He did not like the song.', 'He was trying not to wake Lucas.', 'The radio was too loud.'], explanation: 'Grandpa said it was the first song he danced to with Grandma. Speaking quietly shows the memory meant a lot to him.' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'The Lost Puppy Poster',
      genre: 'Fiction',
      paragraphs: [
        'Walking home from school, Maya found a small brown puppy shivering under a bench. It had no collar. Maya wrapped it in her jacket and carried it home.',
        'Maya named the puppy Peanut. For three days, Peanut followed her everywhere and slept at the foot of her bed. Maya had always wanted a dog. "Can we keep him?" she begged.',
        'Mom shook her head gently. "Someone might be missing him," she said. Maya’s stomach twisted. She did not want to give Peanut away. But she thought about how she would feel if her own pet were lost.',
        'That night, Maya made ten posters with a drawing of Peanut and her mom’s phone number. She taped them to poles all along Pine Street.',
        'Two days later, the phone rang. A girl named Rosa had been searching everywhere for her puppy. When Rosa saw him, she burst into tears and hugged him tight. Maya felt sad to say goodbye, but she also felt proud. Rosa’s family even invited Maya to visit Peanut any time she wanted.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Where did Maya find the puppy?', answer: 'Under a bench', wrong: ['In her backyard', 'At the pet store', 'On Pine Street'], explanation: 'Maya "found a small brown puppy shivering under a bench."' },
      { difficulty: 2, skill: 'Character motivation', prompt: 'Why did Mom say they could not keep the puppy?', answer: 'Someone might be missing him.', wrong: ['Dogs are too noisy.', 'Maya already had a dog.', 'The puppy was sick.'], explanation: 'Mom said, "Someone might be missing him."' },
      { difficulty: 3, skill: 'Inference', prompt: '"Maya’s stomach twisted." What does this show?', answer: 'She felt upset about giving Peanut away.', wrong: ['She was hungry for dinner.', 'She was excited to make posters.', 'She ate too much candy.'], explanation: 'Right after, the story says, "She did not want to give Peanut away." Her twisted stomach shows she was upset.' },
      { difficulty: 3, skill: 'Text evidence', prompt: 'Which sentence best explains why Maya decided to make posters?', answer: 'But she thought about how she would feel if her own pet were lost.', wrong: ['Maya had always wanted a dog.', 'It had no collar.', 'She taped them to poles all along Pine Street.'], explanation: 'Thinking about how a lost pet’s owner would feel helped Maya choose to look for Peanut’s family.' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the theme of the story?', answer: 'Doing the right thing can be hard, but it is worth it.', wrong: ['Finders should always be keepers.', 'Puppies are too much work.', 'Posters are fun to make.'], explanation: 'Maya was sad to give Peanut back, but she felt proud and made a new friend.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Harriet Tubman Leads the Way',
      genre: 'Nonfiction',
      paragraphs: [
        'Harriet Tubman was born around 1822 in Maryland. She was born into slavery, which meant she was forced to work without pay and was not free to leave.',
        'In 1849, Harriet escaped. She walked about ninety miles at night to reach Pennsylvania, where she could be free. She followed the North Star to find her way.',
        'Harriet did not want to be free alone. She went back to the South about thirteen times to lead others to freedom. She guided them along the Underground Railroad. It was not a real railroad. It was a secret path of people and safe houses that helped enslaved people escape.',
        'The trips were dangerous, but Harriet was clever. She traveled at night and used songs as secret signals. She once said that she "never lost a passenger." Harriet led about seventy people to freedom. Today, she is remembered as one of the bravest heroes in American history.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'In what year did Harriet Tubman escape?', answer: '1849', wrong: ['1822', '1865', '1776'], explanation: '"In 1849, Harriet escaped."' },
      { difficulty: 2, skill: 'Key details', prompt: 'How did Harriet find her way when she escaped?', answer: 'She followed the North Star.', wrong: ['She used a map.', 'She rode a train.', 'She asked a police officer.'], explanation: '"She followed the North Star to find her way."' },
      { difficulty: 3, skill: 'Vocabulary in context', prompt: 'What was the Underground Railroad?', answer: 'A secret path of people and safe houses that helped people escape', wrong: ['A train that ran under the ground', 'A road that went to Maryland', 'A group of railroad workers'], explanation: 'The passage says it "was not a real railroad. It was a secret path of people and safe houses."' },
      { difficulty: 3, skill: 'Figurative language', prompt: 'Harriet said she "never lost a passenger." What did she mean?', answer: 'Everyone she guided made it to freedom.', wrong: ['She drove a train.', 'She never forgot anyone’s name.', 'She always knew where her bags were.'], explanation: 'The people she led were like passengers on the Underground Railroad. None of them were caught or left behind.' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Harriet Tubman bravely helped many people escape slavery.', wrong: ['Maryland is a state in the South.', 'The North Star helps people find north.', 'Trains were important long ago.'], explanation: 'The passage tells how Harriet escaped, then returned many times to lead about seventy people to freedom.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'The Amazing Octopus',
      genre: 'Nonfiction',
      paragraphs: [
        'An octopus is a sea animal with a soft body and eight long arms. Each arm is covered with suckers that help it grab food and hold on to rocks. An octopus also has three hearts and blue blood!',
        'An octopus has no bones, so it can squeeze through tiny spaces. A large octopus can fit through a hole about the size of a coin. This helps it hide in cracks between rocks.',
        'An octopus has clever ways to stay safe. It can change the color of its skin in less than a second to match the sand or rocks around it. If a shark spots it anyway, the octopus squirts a cloud of dark ink and darts away.',
        'Octopuses are also smart. Scientists have watched them solve puzzles and open jars to get food inside. Some octopuses in aquariums have even learned to sneak out of their tanks at night!',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'How many arms does an octopus have?', answer: 'Eight', wrong: ['Six', 'Ten', 'Four'], explanation: '"An octopus is a sea animal with a soft body and eight long arms."' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'Why can an octopus squeeze through tiny spaces?', answer: 'It has no bones.', wrong: ['It has three hearts.', 'It has blue blood.', 'It can change color.'], explanation: '"An octopus has no bones, so it can squeeze through tiny spaces."' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the third paragraph?', answer: 'An octopus has clever ways to stay safe.', wrong: ['Sharks like to eat octopuses.', 'Octopuses live near sand and rocks.', 'Ink is dark in color.'], explanation: 'The paragraph begins, "An octopus has clever ways to stay safe," and then tells about changing color and squirting ink.' },
      { difficulty: 3, skill: 'Text evidence', prompt: 'Which detail best supports the idea that octopuses are smart?', answer: 'Scientists have watched them solve puzzles and open jars.', wrong: ['Each arm is covered with suckers.', 'An octopus also has three hearts.', 'It can fit through a hole about the size of a coin.'], explanation: 'Solving puzzles and opening jars shows that octopuses can think and figure things out.' },
      { difficulty: 3, skill: 'Text structure', prompt: 'How does the author organize this passage?', answer: 'Each paragraph tells a different fact about octopuses.', wrong: ['It tells a story in time order.', 'It compares octopuses and sharks.', 'It lists steps for catching an octopus.'], explanation: 'The paragraphs cover the octopus’s body, how it squeezes, how it stays safe, and how smart it is.' },
    ],
  },
]

const GRADE_2_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Rhyming words', prompt: 'Which word rhymes with cake?', answer: 'lake', wrong: ['cat', 'cook', 'kite'], explanation: 'Cake and lake both end with the -ake sound.' },
  { difficulty: 1, skill: 'Synonyms', prompt: 'Which word means about the same as happy?', answer: 'glad', wrong: ['sad', 'mad', 'tired'], explanation: 'Happy and glad both mean feeling good.' },
  { difficulty: 1, skill: 'Short vowels', prompt: 'Which word has the short i sound, like in pig?', answer: 'fish', wrong: ['bike', 'kite', 'pie'], explanation: 'Fish has the short i sound. Bike, kite, and pie have the long i sound.' },
  { difficulty: 2, skill: 'Contractions', prompt: 'What does the word we’ll mean?', answer: 'we will', wrong: ['we are', 'we all', 'we were'], explanation: 'We’ll is a short way to write "we will."' },
  { difficulty: 2, skill: 'Compound words', prompt: 'Which word is a compound word?', answer: 'rainbow', wrong: ['rainy', 'raining', 'rained'], explanation: 'Rainbow is made of two words: rain + bow.' },
  { difficulty: 2, skill: 'Plurals', prompt: 'Which word means more than one bunny?', answer: 'bunnies', wrong: ['bunnys', 'bunnyes', 'bunnes'], explanation: 'For words that end in a consonant and y, change the y to i and add -es: bunny, bunnies.' },
  { difficulty: 2, skill: 'Prefixes', prompt: 'What does the word unlock mean?', answer: 'to open a lock', wrong: ['to lock again', 'to lock before', 'to lock tight'], explanation: 'The prefix un- means to do the opposite, so unlock means to open a lock.' },
  { difficulty: 3, skill: 'Suffixes', prompt: 'What does the word slowly mean?', answer: 'in a slow way', wrong: ['not slow', 'more slow', 'slow again'], explanation: 'The suffix -ly means "in a way," so slowly means in a slow way.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'The soup was so scalding that Mia had to wait for it to cool. What does scalding mean?', answer: 'very hot', wrong: ['very cold', 'very salty', 'very old'], explanation: 'Mia had to wait for the soup to cool, so scalding means very hot.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'The tree has rough bark. Which sentence uses bark the same way?', answer: 'The bark on the old oak tree was brown.', wrong: ['My dog likes to bark at cats.', 'I heard a loud bark next door.', 'Puppies bark when they want to play.'], explanation: 'In both sentences, bark is the outside covering of a tree.' },
  { difficulty: 3, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? I ate ___ apples for snack.', answer: 'two', wrong: ['to', 'too', 'tow'], explanation: 'Two is the number 2. To and too sound the same but mean different things.' },
  { difficulty: 3, skill: 'Shades of meaning', prompt: 'Which word means the MOST wet?', answer: 'soaked', wrong: ['damp', 'moist', 'dry'], explanation: 'Soaked means completely wet. Damp and moist mean a little wet.' },
  { difficulty: 3, skill: 'Antonyms', prompt: 'The baby was awake all night. Which word means the opposite of awake?', answer: 'asleep', wrong: ['alert', 'up', 'crying'], explanation: 'Awake means not sleeping. The opposite is asleep.' },
]

const GRADE_3_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Synonyms', prompt: 'Which word means about the same as shout?', answer: 'yell', wrong: ['whisper', 'sing', 'listen'], explanation: 'Shout and yell both mean to call out loudly.' },
  { difficulty: 1, skill: 'Antonyms', prompt: 'Which word is the opposite of brave?', answer: 'afraid', wrong: ['bold', 'strong', 'proud'], explanation: 'Brave means not afraid. The opposite of brave is afraid.' },
  { difficulty: 1, skill: 'Prefixes', prompt: 'What does the word unhappy mean?', answer: 'not happy', wrong: ['very happy', 'happy again', 'happy before'], explanation: 'The prefix un- means "not," so unhappy means not happy.' },
  { difficulty: 2, skill: 'Suffixes', prompt: 'What does the word teacher mean?', answer: 'a person who teaches', wrong: ['the act of learning', 'a place to learn', 'to teach again'], explanation: 'The suffix -er can mean "a person who," so a teacher is a person who teaches.' },
  { difficulty: 2, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? We will ___ a letter to Grandma.', answer: 'write', wrong: ['right', 'rite', 'wright'], explanation: 'Write means to put words on paper. Right means correct or the opposite of left.' },
  { difficulty: 2, skill: 'Root words', prompt: 'What is the root word in unbelievable?', answer: 'believe', wrong: ['un', 'able', 'believable'], explanation: 'Unbelievable is un- + believe + -able. The root word is believe.' },
  { difficulty: 2, skill: 'Dictionary skills', prompt: 'Which word comes LAST in ABC order?', answer: 'stripe', wrong: ['strap', 'straw', 'street'], explanation: 'All four words start with str. Look at the fourth letter: i comes after a and e.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'The hikers were weary after climbing the mountain all day, so they rested by the trail. What does weary mean?', answer: 'very tired', wrong: ['very excited', 'very hungry', 'very lost'], explanation: 'Climbing all day and needing to rest are clues that weary means very tired.' },
  { difficulty: 3, skill: 'Similes', prompt: 'After the race, Jen’s face was as red as a tomato. What does this mean?', answer: 'Her face was very red.', wrong: ['She was eating a tomato.', 'Her face was round.', 'She was growing a garden.'], explanation: 'This simile compares Jen’s face to a tomato to show how red it was.' },
  { difficulty: 3, skill: 'Idioms', prompt: 'Dad said, "Let’s hit the road," and picked up his keys. What does this mean?', answer: 'It is time to leave.', wrong: ['He wants to hit the street.', 'The road is broken.', 'He lost his keys.'], explanation: '"Hit the road" is an idiom that means to leave or start a trip.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'Please wind the string around the stick. Which sentence uses wind the same way?', answer: 'Wind the yarn into a ball.', wrong: ['The wind blew my hat away.', 'A cold wind came from the north.', 'The kite flew high in the wind.'], explanation: 'In both sentences, wind means to wrap or turn something around and around.' },
  { difficulty: 3, skill: 'Shades of meaning', prompt: 'Which word means the MOST tired?', answer: 'exhausted', wrong: ['sleepy', 'drowsy', 'rested'], explanation: 'Exhausted means extremely tired. Sleepy and drowsy are milder feelings.' },
  { difficulty: 3, skill: 'Word roots', prompt: 'The root graph means "to write." What does an autograph mean?', answer: 'a person’s own written name', wrong: ['a picture of a car', 'a kind of drawing tool', 'a map of a city'], explanation: 'Auto- means "self," and graph means "to write," so an autograph is a name you write yourself.' },
]

export const SET_I_PASSAGES: Record<Grade, PassageSet[]> = { 2: GRADE_2_PASSAGES, 3: GRADE_3_PASSAGES }
export const SET_I_WORDS: Record<Grade, ItemSpec[]> = { 2: GRADE_2_WORDS, 3: GRADE_3_WORDS }
