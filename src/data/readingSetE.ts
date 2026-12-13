import type { ItemSpec, PassageSet } from './readingBank.ts'
import type { Grade } from './types.ts'

const GRADE_2_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Windy Day Hat',
      genre: 'Fiction',
      paragraphs: [
        'Rosa had a new red hat. She wore it to the park with her big brother, Sam.',
        'It was a windy day. The trees bent and swayed. All at once, a big gust of wind lifted the hat right off Rosa’s head!',
        'The hat flew over the slide and across the grass. Rosa and Sam ran after it. It landed high in a bush.',
        'Sam stood on his toes and grabbed the hat. "Here you go," he said. Rosa pulled the hat down tight over her ears. "Now the wind can’t get it," she said with a grin.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What color was Rosa’s new hat?', answer: 'Red', wrong: ['Blue', 'Green', 'Yellow'], explanation: 'The story begins, "Rosa had a new red hat."' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'What made the hat fly off Rosa’s head?', answer: 'A big gust of wind', wrong: ['Sam pulled it off.', 'A bird grabbed it.', 'Rosa threw it.'], explanation: '"A big gust of wind lifted the hat right off Rosa’s head!"' },
      { difficulty: 3, skill: 'Inference', prompt: 'Why did Rosa pull the hat down tight over her ears?', answer: 'So the wind would not blow it away again', wrong: ['So Sam could not see her', 'So she could go down the slide', 'So she could hear better'], explanation: 'Rosa said, "Now the wind can’t get it."' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'The Ant and the Dove',
      genre: 'Fiction',
      paragraphs: [
        'One hot day, a little ant went to a stream to get a drink. She slipped on a wet rock and fell into the water.',
        'The water was fast, and the ant could not swim to shore. A dove sat in a tree above the stream. She saw the ant and dropped a leaf into the water. The ant climbed onto the leaf and floated safely to the shore.',
        'A few days later, the ant saw a hunter. He had a net, and he was creeping toward the dove.',
        'The ant hurried over and bit the hunter on his foot. "Ouch!" he yelled. The dove heard him and flew away to safety.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'How did the dove help the ant?', answer: 'She dropped a leaf into the water.', wrong: ['She carried the ant in her beak.', 'She bit the hunter.', 'She brought the ant a drink.'], explanation: 'The dove "dropped a leaf into the water," and the ant floated to shore on it.' },
      { difficulty: 2, skill: 'Sequence', prompt: 'What happened right after the ant bit the hunter?', answer: 'The hunter yelled, and the dove flew away.', wrong: ['The ant fell into the stream.', 'The dove dropped a leaf.', 'The hunter caught the dove.'], explanation: 'The hunter yelled "Ouch!" and "the dove heard him and flew away to safety."' },
      { difficulty: 3, skill: 'Lesson', prompt: 'What lesson does the fable teach?', answer: 'If you help others, they may help you too.', wrong: ['Ants are stronger than people.', 'Never go near the water.', 'Birds should always stay in trees.'], explanation: 'The dove saved the ant, and later the ant saved the dove.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Earthworms Help the Soil',
      genre: 'Nonfiction',
      paragraphs: [
        'Earthworms live under the ground. They have long, soft bodies and no legs. They have no eyes, but they can feel light through their skin.',
        'Earthworms dig tunnels as they move through the dirt. The tunnels let air and water reach the roots of plants.',
        'Earthworms eat dead leaves and bits of plants in the soil. The waste they leave behind is full of good things that help plants grow.',
        'That is why gardeners are happy to find worms in their gardens. Worms help keep the soil healthy.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'Where do earthworms live?', answer: 'Under the ground', wrong: ['In trees', 'In ponds', 'In nests'], explanation: 'The passage says, "Earthworms live under the ground."' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'How do earthworm tunnels help plants?', answer: 'They let air and water reach the roots.', wrong: ['They keep the plants warm.', 'They hold up the stems.', 'They give plants more sunlight.'], explanation: '"The tunnels let air and water reach the roots of plants."' },
      { difficulty: 3, skill: 'Reasons in text', prompt: 'Why are gardeners happy to find worms in their gardens?', answer: 'Worms help keep the soil healthy.', wrong: ['Worms eat the bugs on plants.', 'Worms can see the flowers.', 'Worms make the garden quiet.'], explanation: 'Worms make tunnels and leave waste that helps plants grow, so they "help keep the soil healthy."' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Your Five Senses',
      genre: 'Nonfiction',
      paragraphs: [
        'Your senses help you learn about the world. You have five senses. They are sight, hearing, smell, taste, and touch.',
        'You see with your eyes. You hear with your ears. You smell with your nose.',
        'You taste with your tongue. Your tongue can tell if food is sweet, salty, or sour.',
        'You feel things with your skin. Your skin tells you if something is hot or cold, soft or rough.',
        'Your senses also keep you safe. Your nose can smell smoke. Your ears can hear a car horn. Your skin can feel that a stove is too hot to touch.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'What body part do you use to taste?', answer: 'Your tongue', wrong: ['Your nose', 'Your ears', 'Your eyes'], explanation: 'The passage says, "You taste with your tongue."' },
      { difficulty: 2, skill: 'Use information', prompt: 'Which sense helps you know that a cookie is sweet?', answer: 'Taste', wrong: ['Hearing', 'Touch', 'Sight'], explanation: 'Your tongue "can tell if food is sweet, salty, or sour," and you taste with your tongue.' },
      { difficulty: 3, skill: 'Text evidence', prompt: 'Which detail shows that your senses can keep you safe?', answer: 'Your ears can hear a car horn.', wrong: ['You see with your eyes.', 'Your tongue can tell if food is sour.', 'You have five senses.'], explanation: 'Hearing a car horn warns you of danger. The passage lists it under "Your senses also keep you safe."' },
    ],
  },
]

const GRADE_3_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Tomato Thief',
      genre: 'Fiction',
      paragraphs: [
        'Every morning, Nadia checked the tomato plants in her backyard. She had watered them all summer, and the tomatoes were finally turning red.',
        'One morning, three of the ripest tomatoes were gone. The next day, two more had vanished. Nadia frowned. "I bet it’s Biscuit," she said. Biscuit was the neighbor’s dog, and he sometimes dug under the fence.',
        'Grandpa scratched his chin. "Before you blame Biscuit, let’s look for clues," he said. They checked the fence, but there were no new holes. Then Nadia spotted tiny tomato seeds on top of the shed.',
        'The next morning, Nadia and Grandpa hid behind the kitchen curtain and watched. A gray squirrel ran along the fence, grabbed a red tomato, and scurried up to the shed roof to eat it.',
        '"It was a squirrel all along!" Nadia said. "I’m glad I didn’t blame Biscuit." That afternoon, she and Grandpa put a net over the plants.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Who was really taking the tomatoes?', answer: 'A gray squirrel', wrong: ['Biscuit the dog', 'Nadia’s grandpa', 'The neighbor'], explanation: 'Nadia and Grandpa watched "a gray squirrel" grab a tomato and eat it on the shed roof.' },
      { difficulty: 2, skill: 'Text evidence', prompt: 'Which clue showed that Biscuit was probably NOT the thief?', answer: 'There were no new holes under the fence.', wrong: ['The tomatoes were turning red.', 'Nadia watered the plants all summer.', 'Grandpa scratched his chin.'], explanation: 'Biscuit gets in by digging under the fence, but "there were no new holes."' },
      { difficulty: 3, skill: 'Theme', prompt: 'What lesson does Nadia learn?', answer: 'Look for evidence before you blame someone.', wrong: ['Dogs do not make good pets.', 'Tomatoes grow best on a shed roof.', 'Squirrels are better friends than dogs.'], explanation: 'Nadia almost blamed Biscuit, but the clues showed it was a squirrel. She says, "I’m glad I didn’t blame Biscuit."' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'Tree Number Three',
      genre: 'Fiction',
      paragraphs: [
        'Ms. Rivera’s class was putting on a play about a forest. Ellie hoped to be the brave fox, the star of the show. When the list went up, she found her name next to a different part: Tree Number Three.',
        'Ellie’s shoulders slumped. A tree did not even have any lines. "Anyone could do that part," she mumbled.',
        'At the first practice, Ms. Rivera pulled her aside. "The trees are very important," she said. "When the storm comes, the trees sway and creak. Without them, no one will believe there is a storm at all."',
        'Ellie decided to be the best tree she could be. At home, she practiced swaying her arms like branches in the wind. She even learned to make a creaking sound like an old trunk.',
        'On the night of the play, the storm scene made the crowd gasp. Afterward, a little boy pointed at Ellie and said, "That tree was the coolest part!" Ellie smiled all the way home.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What part did Ellie hope to play?', answer: 'The brave fox', wrong: ['Tree Number Three', 'A sleepy owl', 'A busy squirrel'], explanation: 'The story says, "Ellie hoped to be the brave fox, the star of the show."' },
      { difficulty: 2, skill: 'Character feelings', prompt: 'How did Ellie feel when she first saw her part?', answer: 'Disappointed', wrong: ['Proud', 'Excited', 'Scared'], explanation: 'Her "shoulders slumped," and she mumbled that anyone could do the part.' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the theme of the story?', answer: 'Every part can matter if you do your best.', wrong: ['Only the star of a play is important.', 'Plays are too hard for kids.', 'Trees should not be in plays.'], explanation: 'Ellie worked hard on a small part, and it became "the coolest part" of the show.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Tiny Hummingbirds',
      genre: 'Nonfiction',
      paragraphs: [
        'Hummingbirds are some of the smallest birds in the world. The smallest kind, the bee hummingbird, is only about two inches long. That is about the size of a large bee!',
        'Hummingbirds get their name from the sound their wings make. Their wings move so fast that they make a humming noise. Some hummingbirds beat their wings more than 50 times every second.',
        'Hummingbirds can do tricks in the air. They can hover, or stay in one place, while they flap their wings. They can also fly backward. No other bird can do that.',
        'To get energy, hummingbirds drink nectar, a sweet liquid inside flowers. They reach it with long, thin beaks and long tongues. They also eat tiny insects. Because they use so much energy, they must eat many times a day.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'How did hummingbirds get their name?', answer: 'From the humming sound their wings make', wrong: ['From a song they sing', 'From the flowers they visit', 'From the person who found them'], explanation: '"Hummingbirds get their name from the sound their wings make."' },
      { difficulty: 2, skill: 'Vocabulary in context', prompt: 'What does hover mean?', answer: 'To stay in one place in the air', wrong: ['To fly backward', 'To drink nectar', 'To build a nest'], explanation: 'The passage says, "They can hover, or stay in one place, while they flap their wings."' },
      { difficulty: 3, skill: 'Cause and effect', prompt: 'Why must hummingbirds eat many times a day?', answer: 'They use a lot of energy.', wrong: ['Their beaks are too short.', 'Flowers only open at night.', 'They cannot find any insects.'], explanation: '"Because they use so much energy, they must eat many times a day."' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Wilma Rudolph Runs for Gold',
      genre: 'Nonfiction',
      paragraphs: [
        'Wilma Rudolph was born in Tennessee in 1940. She was often sick as a young child. When she was about four, she got a disease called polio. It made her left leg weak, and doctors said she might never walk normally.',
        'Wilma had to wear a heavy metal brace on her leg. Her family helped her do exercises for her leg every day. Wilma worked hard and did not give up.',
        'By the time she was about twelve, Wilma could walk without the brace. Soon she was playing basketball and running races. She was one of the fastest runners anyone had seen.',
        'In 1960, Wilma ran in the Olympic Games in Rome, Italy. She won three gold medals. She was the first American woman to win three gold medals in track at one Olympics.',
        'Later, Wilma became a teacher and a coach. She helped young people believe they could reach their goals, too.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'How many gold medals did Wilma win in 1960?', answer: 'Three', wrong: ['One', 'Two', 'Four'], explanation: 'The passage says, "She won three gold medals."' },
      { difficulty: 2, skill: 'Sequence', prompt: 'What happened after Wilma stopped wearing her leg brace?', answer: 'She began playing basketball and running races.', wrong: ['She got a disease called polio.', 'Doctors said she might never walk normally.', 'She was born in Tennessee.'], explanation: 'Once she could walk without the brace, "Soon she was playing basketball and running races."' },
      { difficulty: 3, skill: 'Inference', prompt: 'Which word best describes Wilma?', answer: 'Determined', wrong: ['Lazy', 'Shy', 'Careless'], explanation: 'Wilma did leg exercises every day and "did not give up," even when doctors doubted she would walk normally.' },
    ],
  },
]

const GRADE_2_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Rhyming words', prompt: 'Which word rhymes with bug?', answer: 'rug', wrong: ['bag', 'big', 'bus'], explanation: 'Bug and rug both end with the -ug sound.' },
  { difficulty: 1, skill: 'Compound words', prompt: 'Which word is a compound word?', answer: 'football', wrong: ['button', 'paper', 'little'], explanation: 'Football is made of two words: foot + ball.' },
  { difficulty: 1, skill: 'Antonyms', prompt: 'Which word means the opposite of hot?', answer: 'cold', wrong: ['warm', 'sunny', 'wet'], explanation: 'Hot and cold are opposites.' },
  { difficulty: 2, skill: 'Contractions', prompt: 'What does the word I’m mean?', answer: 'I am', wrong: ['I will', 'I have', 'I can'], explanation: 'I’m is a short way to write "I am."' },
  { difficulty: 2, skill: 'Plurals', prompt: 'Which word means more than one dish?', answer: 'dishes', wrong: ['dishs', 'dishies', 'dishez'], explanation: 'Words that end in sh add -es to mean more than one: dish becomes dishes.' },
  { difficulty: 2, skill: 'Prefixes', prompt: 'What does the word unpack mean?', answer: 'to take things out of a bag or box', wrong: ['to pack again', 'to pack before', 'to pack very tightly'], explanation: 'The prefix un- means "the opposite of," so unpack is the opposite of pack.' },
  { difficulty: 2, skill: 'Syllables', prompt: 'Which word has two syllables?', answer: 'pencil', wrong: ['dog', 'jump', 'cat'], explanation: 'Pen-cil has two parts you can clap. The other words have one.' },
  { difficulty: 3, skill: 'Suffixes', prompt: 'Which word means "more fast"?', answer: 'faster', wrong: ['fastest', 'fast', 'fasting'], explanation: 'The suffix -er means "more," so faster means more fast.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'We had a picnic at the park. Which sentence uses park the same way?', answer: 'The park has swings and a slide.', wrong: ['Dad will park the car.', 'You can park your bike here.', 'Mom had to park on the street.'], explanation: 'In both sentences, a park is an outdoor place to play.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'After the long race, Ben was famished and ate two big sandwiches. What does famished mean?', answer: 'very hungry', wrong: ['very sleepy', 'very angry', 'very cold'], explanation: 'Eating two big sandwiches after a race is a clue that Ben was very hungry.' },
]

const GRADE_3_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Prefixes', prompt: 'What does the word nonstop mean?', answer: 'without stopping', wrong: ['stopping often', 'stopping again', 'stopping before'], explanation: 'The prefix non- means "not" or "without," so nonstop means without stopping.' },
  { difficulty: 1, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? Please ___ your name at the top of the page.', answer: 'write', wrong: ['right', 'rite', 'wright'], explanation: 'Write means to put words on paper. Right means correct or the opposite of left.' },
  { difficulty: 1, skill: 'Synonyms', prompt: 'Which word means about the same as shout?', answer: 'yell', wrong: ['whisper', 'sing', 'laugh'], explanation: 'Shout and yell both mean to say something very loudly.' },
  { difficulty: 2, skill: 'Suffixes', prompt: 'What does the word rainy mean?', answer: 'having lots of rain', wrong: ['without rain', 'rain again', 'before the rain'], explanation: 'The suffix -y means "having" or "full of," so rainy means having lots of rain.' },
  { difficulty: 2, skill: 'Root words', prompt: 'What is the root word in thankful?', answer: 'thank', wrong: ['ful', 'than', 'thanks'], explanation: 'Thankful is thank + -ful. The root word is thank.' },
  { difficulty: 2, skill: 'Antonyms', prompt: 'Which word is the opposite of arrive?', answer: 'leave', wrong: ['come', 'enter', 'reach'], explanation: 'Arrive means to get to a place. Leave means to go away from it.' },
  { difficulty: 2, skill: 'Dictionary skills', prompt: 'Which word would come between the guide words game and goat in a dictionary?', answer: 'girl', wrong: ['gum', 'fish', 'grape'], explanation: 'Girl starts with gi, which comes after ga and before go in ABC order.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'The pitcher threw the ball to home plate. What does pitcher mean in this sentence?', answer: 'a player who throws the ball', wrong: ['a jug for pouring water', 'a picture on a wall', 'a player who catches the ball'], explanation: 'The sentence is about a ball game, so a pitcher is the player who throws the ball.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'The music was so faint that we had to stop talking to hear it. What does faint mean?', answer: 'very quiet', wrong: ['very loud', 'very fast', 'very happy'], explanation: 'Having to stop talking to hear the music is a clue that it was very quiet.' },
  { difficulty: 3, skill: 'Figurative language', prompt: 'Mom told Ava, "Hold your horses!" What did she mean?', answer: 'Wait and slow down.', wrong: ['Ride your horse.', 'Feed the horses.', 'Run as fast as you can.'], explanation: '"Hold your horses" is an idiom that means wait or slow down.' },
]

export const SET_E_PASSAGES: Record<Grade, PassageSet[]> = { 2: GRADE_2_PASSAGES, 3: GRADE_3_PASSAGES }
export const SET_E_WORDS: Record<Grade, ItemSpec[]> = { 2: GRADE_2_WORDS, 3: GRADE_3_WORDS }
