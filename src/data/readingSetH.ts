import type { ItemSpec, PassageSet } from './readingBank.ts'
import type { Grade } from './types.ts'

// Set H follows Set G's shape: extra difficulty-3 items so a strong reader can stay at the top level for a whole test.

const GRADE_2_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Bake Sale Mix-Up',
      genre: 'Fiction',
      paragraphs: [
        'Mia and Grandpa baked lemon bars for the school bake sale. Mia poured in the flour, and Grandpa cracked the eggs. Then Mia added two big cups of white powder from a jar.',
        'When the bars were done, Grandpa took a small bite. His eyes got wide, and he made a funny face. "Mia," he said, "I think this is salt, not sugar!"',
        'Mia’s shoulders dropped. The bake sale was the next morning. "Now we have nothing to sell," she said.',
        'Grandpa smiled. "We still have time to fix this," he said. He put a sign that said SALT on one jar and SUGAR on the other. Then they baked a new batch together.',
        'The next day, every lemon bar was sold by lunch. Mia told her friends, "Always read the label first!"',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What did Mia and Grandpa bake?', answer: 'Lemon bars', wrong: ['Chocolate cookies', 'Apple pie', 'Banana bread'], explanation: 'The story begins, "Mia and Grandpa baked lemon bars for the school bake sale."' },
      { difficulty: 2, skill: 'Cause and effect', prompt: 'Why did Grandpa make a funny face?', answer: 'The bars tasted salty because Mia used salt.', wrong: ['The bars were too hot to eat.', 'He does not like lemons.', 'The bars were burned.'], explanation: 'Grandpa said, "I think this is salt, not sugar!"' },
      { difficulty: 3, skill: 'Inference', prompt: '"Mia’s shoulders dropped." What does this show about Mia?', answer: 'She felt sad and let down.', wrong: ['She was tired from baking.', 'She was excited for the sale.', 'She was cold in the kitchen.'], explanation: 'Mia had just learned the bars were ruined. Dropped shoulders show she felt sad and let down.' },
      { difficulty: 3, skill: 'Problem and solution', prompt: 'How did Grandpa make sure the mix-up would not happen again?', answer: 'He put a sign on each jar.', wrong: ['He bought cookies at the store.', 'He threw away the sugar.', 'He told Mia to stop baking.'], explanation: 'Grandpa "put a sign that said SALT on one jar and SUGAR on the other."' },
      { difficulty: 3, skill: 'Lesson', prompt: 'What lesson did Mia learn?', answer: 'Read the label before you use something.', wrong: ['Lemon bars are the best treat.', 'Bake sales are too much work.', 'Only grown-ups should bake.'], explanation: 'At the end, Mia tells her friends, "Always read the label first!"' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'Sam and the Tall Slide',
      genre: 'Fiction',
      paragraphs: [
        'There was a new slide at the park. It was the tallest slide Sam had ever seen. His friends climbed up and zoomed down, laughing.',
        'Sam climbed three steps. Then he looked down, and his knees began to shake. He climbed back down and sat on a bench.',
        'His big sister, Rosa, sat next to him. "When I was little, that slide scared me too," she said. "Let’s go up one step at a time. I will be right behind you."',
        'Sam took a deep breath. Step by step, he climbed to the top. He sat down, held on tight, and let go. Whoosh!',
        'At the bottom, Sam jumped up with a big grin. "Again!" he shouted, and he ran back to the steps.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Where was the new slide?', answer: 'At the park', wrong: ['At school', 'In the backyard', 'At the pool'], explanation: 'The story begins, "There was a new slide at the park."' },
      { difficulty: 2, skill: 'Sequence', prompt: 'What did Sam do right after his knees began to shake?', answer: 'He climbed back down.', wrong: ['He zoomed down the slide.', 'He shouted, "Again!"', 'He climbed to the top.'], explanation: 'His knees began to shake. Then "he climbed back down and sat on a bench."' },
      { difficulty: 3, skill: 'Inference', prompt: 'Sam looked down, and "his knees began to shake." What does this show?', answer: 'He was scared of how high the slide was.', wrong: ['He was cold.', 'He was excited to go fast.', 'He had hurt his leg.'], explanation: 'Sam looked down from a very tall slide. Shaking knees show he was scared.' },
      { difficulty: 3, skill: 'Character change', prompt: 'How did Sam change in the story?', answer: 'He went from scared to brave.', wrong: ['He went from happy to scared.', 'He went from brave to tired.', 'He stayed scared the whole time.'], explanation: 'At first Sam climbed back down. At the end he went down the slide and shouted, "Again!"' },
      { difficulty: 3, skill: 'Character traits', prompt: 'How did Rosa help Sam?', answer: 'She said she was scared once too and climbed behind him.', wrong: ['She carried him to the top.', 'She pushed him down the slide.', 'She told him to go home.'], explanation: 'Rosa said the slide scared her too and said, "I will be right behind you."' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Bats Use Sound to See',
      genre: 'Nonfiction',
      paragraphs: [
        'Bats come out at night to hunt for food. Many bats eat bugs, like moths and mosquitoes. But how can a bat find a tiny bug in the dark?',
        'A bat makes high squeaks as it flies. The squeaks are too high for people to hear. When a squeak hits a bug, the sound bounces back to the bat. This is called an echo.',
        'The bat listens to the echo. The echo tells the bat where the bug is and how far away it is. Then the bat swoops in and grabs it.',
        'Bats are a big help to people. One little bat can eat hundreds of bugs in one night!',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'When do bats hunt for food?', answer: 'At night', wrong: ['In the morning', 'At lunch time', 'In the rain'], explanation: 'The passage begins, "Bats come out at night to hunt for food."' },
      { difficulty: 2, skill: 'Vocabulary in context', prompt: 'What is an echo?', answer: 'A sound that bounces back', wrong: ['A kind of bug', 'A bat’s wing', 'A light in the dark'], explanation: 'When a squeak hits a bug, "the sound bounces back to the bat. This is called an echo."' },
      { difficulty: 3, skill: 'Sequence', prompt: 'What happens right after a bat’s squeak hits a bug?', answer: 'The sound bounces back to the bat.', wrong: ['The bug squeaks back.', 'The bat goes to sleep.', 'The bug flies to the bat.'], explanation: '"When a squeak hits a bug, the sound bounces back to the bat."' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Bats use sound to find food in the dark.', wrong: ['Moths fly at night.', 'People cannot hear bats.', 'Bats sleep all day.'], explanation: 'Most of the passage explains how bats use squeaks and echoes to find bugs at night.' },
      { difficulty: 3, skill: 'Author’s purpose', prompt: 'Why did the author write the last paragraph?', answer: 'To show that bats help people by eating bugs', wrong: ['To tell how bats make squeaks', 'To explain what an echo is', 'To tell when bats wake up'], explanation: 'The last paragraph says, "Bats are a big help to people," and tells how many bugs they eat.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Why We Have Day and Night',
      genre: 'Nonfiction',
      paragraphs: [
        'Each day, the sun seems to rise in the morning and set at night. But the sun does not move across the sky. Earth is the one that moves!',
        'Earth spins like a top. It makes one full spin every 24 hours. As it spins, one side of Earth faces the sun. That side has day.',
        'The other side of Earth faces away from the sun. That side is dark, so it has night.',
        'Earth never stops spinning. So when it is day where you live, it is night on the other side of the world. Kids there are fast asleep!',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'How long does it take Earth to make one full spin?', answer: '24 hours', wrong: ['12 hours', '7 days', 'One year'], explanation: 'Earth "makes one full spin every 24 hours."' },
      { difficulty: 2, skill: 'Key details', prompt: 'Which side of Earth has day?', answer: 'The side that faces the sun', wrong: ['The side that faces away from the sun', 'The side near the moon', 'The side with the most kids'], explanation: '"One side of Earth faces the sun. That side has day."' },
      { difficulty: 3, skill: 'Figurative language', prompt: 'The author says, "Earth spins like a top." What does this mean?', answer: 'Earth turns around and around.', wrong: ['Earth is shaped like a toy.', 'Earth is very small.', 'Earth stays still.'], explanation: 'A top is a toy that spins around and around. Earth spins the same way.' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Day and night happen because Earth spins.', wrong: ['The sun moves across the sky each day.', 'Kids sleep at night.', 'Tops can spin very fast.'], explanation: 'The passage explains that the side facing the sun has day and the side facing away has night.' },
      { difficulty: 3, skill: 'Inference', prompt: 'It is day where you live. What is it on the other side of the world?', answer: 'Night', wrong: ['Also day', 'Noon', 'The same time as you'], explanation: '"When it is day where you live, it is night on the other side of the world."' },
    ],
  },
]

const GRADE_3_PASSAGES: PassageSet[] = [
  {
    strand: 'fiction',
    passage: {
      title: 'The Last Spot on the Team',
      genre: 'Fiction',
      paragraphs: [
        'Coach Ray had one spot left on the relay team, and Nora and her best friend, Jess, both wanted it. On Friday, the two girls would race to decide who got the spot.',
        'All week, Nora practiced after school. She ran laps around the track until her legs ached. Jess practiced too, but she had trouble with the baton pass. Twice, the baton slipped out of her hand and rolled across the track.',
        'On Thursday, Nora watched Jess drop the baton again. Nora could have kept quiet. Instead, she jogged over. "Try holding your hand open and flat, like this," she said. "Then the baton lands right in your palm." Jess tried it, and the baton smacked into her hand.',
        'On Friday, the girls lined up. The whistle blew, and they raced down the track side by side. Jess crossed the line first, just one step ahead.',
        'Nora’s throat felt tight, but she walked over and gave Jess a high five. Then Coach Ray surprised them both. "Nora, I saw you help Jess yesterday," he said. "A good teammate is just what we need. I want you to be our team captain."',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'What did Nora and Jess both want?', answer: 'The last spot on the relay team', wrong: ['A new pair of running shoes', 'To be the coach', 'A trophy for the fastest runner'], explanation: '"Coach Ray had one spot left on the relay team, and Nora and her best friend, Jess, both wanted it."' },
      { difficulty: 2, skill: 'Story details', prompt: 'What was Jess having trouble with?', answer: 'Catching the baton during the pass', wrong: ['Running fast enough', 'Finding the track', 'Hearing the whistle'], explanation: 'Jess "had trouble with the baton pass," and the baton slipped out of her hand twice.' },
      { difficulty: 3, skill: 'Inference', prompt: 'After the race, "Nora’s throat felt tight." What does this show?', answer: 'She was disappointed that she lost.', wrong: ['She was thirsty after running.', 'She was sick with a cold.', 'She was angry at Coach Ray.'], explanation: 'Jess had just won the spot Nora wanted. A tight throat shows Nora was disappointed, even though she stayed kind.' },
      { difficulty: 3, skill: 'Character traits', prompt: 'What does Nora’s choice to help Jess show about her?', answer: 'She is kind even when it might cost her the win.', wrong: ['She wants Jess to lose.', 'She does not care about the team.', 'She likes to show off.'], explanation: 'Nora "could have kept quiet," but she helped her friend, even though they were racing for the same spot.' },
      { difficulty: 3, skill: 'Theme', prompt: 'What is the theme of the story?', answer: 'Being a good teammate matters as much as winning.', wrong: ['The fastest runner always gets the prize.', 'Never help someone you are racing.', 'Practice is a waste of time.'], explanation: 'Nora lost the race, but Coach Ray made her captain because she helped Jess.' },
    ],
  },
  {
    strand: 'fiction',
    passage: {
      title: 'The Mystery of the Muddy Prints',
      genre: 'Fiction',
      paragraphs: [
        'When Eli came downstairs on Saturday, he found muddy prints all over the kitchen floor. They were small and round, and they led from the back door to the pantry.',
        '"Someone has been in our kitchen," Eli said. His little sister, Lily, held up her clean bare feet. "It was not me," she said.',
        'Eli grabbed a notebook and became a detective. He measured one print with a ruler. It was only two inches wide, much too small for a person. Next to the pantry, he found a torn cracker box and crumbs all over the shelf.',
        'Then Eli noticed that the dog door was still swinging. He looked at his notes: small round prints, a dog door, and missing crackers. He smiled. "I know who did it," he said.',
        'Eli led Lily to the backyard. Under the porch, their puppy, Biscuit, was chewing on a cracker, and his paws were still covered in mud.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Story details', prompt: 'Where did the muddy prints lead?', answer: 'From the back door to the pantry', wrong: ['From the front door to the stairs', 'From the porch to the bedroom', 'From the pantry to the garage'], explanation: 'The prints "led from the back door to the pantry."' },
      { difficulty: 2, skill: 'Character motivation', prompt: 'Why did Lily hold up her bare feet?', answer: 'To show her feet were clean, so she did not make the prints', wrong: ['To show Eli a cut on her foot', 'Because her feet were cold', 'To measure them with a ruler'], explanation: 'Lily held up "her clean bare feet" and said, "It was not me."' },
      { difficulty: 3, skill: 'Text evidence', prompt: 'Which sentence shows that a person did NOT make the prints?', answer: 'It was only two inches wide, much too small for a person.', wrong: ['Eli grabbed a notebook and became a detective.', 'They led from the back door to the pantry.', '"Someone has been in our kitchen," Eli said.'], explanation: 'Eli measured a print, and it was "much too small for a person."' },
      { difficulty: 3, skill: 'Drawing conclusions', prompt: 'How did Biscuit most likely get into the kitchen?', answer: 'Through the dog door', wrong: ['Lily let him in.', 'Through an open window', 'Eli carried him inside.'], explanation: 'The dog door was "still swinging," and the prints started at the back door.' },
      { difficulty: 3, skill: 'Character traits', prompt: 'Which words best describe Eli in this story?', answer: 'Curious and careful', wrong: ['Lazy and bored', 'Scared and shy', 'Bossy and rude'], explanation: 'Eli measured the prints, took notes, and used the clues to solve the mystery.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Jackie Robinson Breaks Barriers',
      genre: 'Nonfiction',
      paragraphs: [
        'For many years, Black players were not allowed on major league baseball teams. They had to play on their own teams, even though many of them were as good as any player in the game.',
        'In 1947, that changed. Jackie Robinson joined the Brooklyn Dodgers. He became the first Black player in the major leagues in more than sixty years. Before he signed, the team’s boss, Branch Rickey, warned him that some fans and players would be cruel. He asked Jackie not to fight back.',
        'Rickey was right. Some fans yelled mean words, and some players tried to hurt him. But Jackie kept his promise. He answered with his bat and his speed. That year, he won Rookie of the Year, the prize for the best new player.',
        'Jackie’s courage opened the door for other Black players. In 1997, every major league team retired his number, 42, so no new player could wear it. Now, each year on April 15, every player wears 42 to honor him.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'Which team did Jackie Robinson join in 1947?', answer: 'The Brooklyn Dodgers', wrong: ['The New York Yankees', 'The Boston Red Sox', 'The Chicago Cubs'], explanation: '"In 1947, that changed. Jackie Robinson joined the Brooklyn Dodgers."' },
      { difficulty: 2, skill: 'Vocabulary in context', prompt: 'What is Rookie of the Year?', answer: 'A prize for the best new player', wrong: ['A prize for the oldest player', 'The first game of the year', 'A team in Brooklyn'], explanation: 'The passage says Rookie of the Year is "the prize for the best new player."' },
      { difficulty: 3, skill: 'Figurative language', prompt: '"He answered with his bat and his speed." What does this mean?', answer: 'He replied to mean words by playing great baseball.', wrong: ['He yelled back at the fans.', 'He hit other players with his bat.', 'He ran away from the game.'], explanation: 'Jackie promised not to fight back. Instead, he showed what he could do on the field and won Rookie of the Year.' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Jackie Robinson’s courage helped open baseball to Black players.', wrong: ['Branch Rickey was the boss of the Dodgers.', 'Baseball players wear numbers on their shirts.', 'April 15 is the first day of baseball season.'], explanation: 'The passage tells how Jackie faced cruel fans, kept playing, and "opened the door for other Black players."' },
      { difficulty: 3, skill: 'Text evidence', prompt: 'Which detail best shows that people still honor Jackie Robinson today?', answer: 'Now, each year on April 15, every player wears 42 to honor him.', wrong: ['In 1947, that changed.', 'Some fans yelled mean words, and some players tried to hurt him.', 'He asked Jackie not to fight back.'], explanation: 'This sentence tells about something players do every year, right now, to honor Jackie.' },
    ],
  },
  {
    strand: 'nonfiction',
    passage: {
      title: 'Glaciers: Rivers of Ice',
      genre: 'Nonfiction',
      paragraphs: [
        'A glacier is a huge sheet of ice that moves slowly over land. Glaciers form in places where more snow falls in winter than melts in summer. Year after year, the snow piles up. The weight of the new snow presses the old snow below it into thick, hard ice.',
        'When the ice gets heavy enough, it starts to slide downhill. Most glaciers move only a few inches or feet each day. That is so slow that you could not see one move. Because glaciers flow like slow rivers, some people call them rivers of ice.',
        'As a glacier slides, it acts like a giant bulldozer. It scrapes up rocks and soil and pushes them along. Over thousands of years, glaciers have carved deep valleys and dug the holes that became many lakes.',
        'Today, many glaciers are getting smaller because the air around them is getting warmer. Scientists measure glaciers each year to learn how fast they are melting.',
      ],
    },
    items: [
      { difficulty: 1, skill: 'Key details', prompt: 'What is a glacier?', answer: 'A huge sheet of ice that moves slowly over land', wrong: ['A deep lake in the mountains', 'A river of fast, warm water', 'A big pile of rocks and soil'], explanation: 'The passage begins, "A glacier is a huge sheet of ice that moves slowly over land."' },
      { difficulty: 2, skill: 'Key details', prompt: 'Where do glaciers form?', answer: 'Where more snow falls in winter than melts in summer', wrong: ['Where it rains every day', 'Where summers are long and hot', 'Where rivers meet the ocean'], explanation: '"Glaciers form in places where more snow falls in winter than melts in summer."' },
      { difficulty: 3, skill: 'Sequence', prompt: 'What happens after the snow piles up year after year?', answer: 'The weight of new snow presses the old snow into ice.', wrong: ['Scientists measure how fast it melts.', 'It carves a deep valley right away.', 'It turns into a lake.'], explanation: '"Year after year, the snow piles up. The weight of the new snow presses the old snow below it into thick, hard ice."' },
      { difficulty: 3, skill: 'Figurative language', prompt: 'The author says a glacier "acts like a giant bulldozer." What does this mean?', answer: 'It scrapes and pushes rocks and soil as it moves.', wrong: ['It has a driver and a motor.', 'It moves very fast and makes noise.', 'It builds houses and roads.'], explanation: 'Right after the comparison, the author says the glacier "scrapes up rocks and soil and pushes them along."' },
      { difficulty: 3, skill: 'Main idea', prompt: 'What is the main idea of the passage?', answer: 'Glaciers are slow-moving ice that change the shape of the land.', wrong: ['Bulldozers dig deep valleys.', 'Snow falls more in winter than in summer.', 'Scientists like to visit cold places.'], explanation: 'The passage explains how glaciers form, how they move, and how they carve valleys and lakes.' },
    ],
  },
]

const GRADE_2_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Rhyming words', prompt: 'Which word rhymes with light?', answer: 'night', wrong: ['lift', 'list', 'let'], explanation: 'Light and night both end with the -ight sound.' },
  { difficulty: 1, skill: 'Antonyms', prompt: 'Which word is the opposite of hot?', answer: 'cold', wrong: ['warm', 'wet', 'big'], explanation: 'Hot and cold are opposites.' },
  { difficulty: 1, skill: 'Long vowels', prompt: 'Which word has the long o sound, like in boat?', answer: 'home', wrong: ['hot', 'top', 'dog'], explanation: 'Home has the long o sound. Hot, top, and dog have the short o sound.' },
  { difficulty: 2, skill: 'Contractions', prompt: 'What does the word didn’t mean?', answer: 'did not', wrong: ['do not', 'does not', 'did it'], explanation: 'Didn’t is a short way to write "did not."' },
  { difficulty: 2, skill: 'Compound words', prompt: 'Which two words make up the word sunflower?', answer: 'sun and flower', wrong: ['sunf and lower', 'sun and flow', 'sunny and flower'], explanation: 'Sun + flower makes the compound word sunflower.' },
  { difficulty: 2, skill: 'Irregular plurals', prompt: 'Which word means more than one mouse?', answer: 'mice', wrong: ['mouses', 'mousies', 'meese'], explanation: 'Mouse does not add -s. More than one mouse is mice.' },
  { difficulty: 2, skill: 'Suffixes', prompt: 'What does the word helpful mean?', answer: 'full of help', wrong: ['without help', 'help again', 'not help'], explanation: 'The suffix -ful means "full of," so helpful means full of help.' },
  { difficulty: 3, skill: 'Prefixes', prompt: 'Ana felt unsure about the answer, so she asked her teacher. What does unsure mean?', answer: 'not sure', wrong: ['very sure', 'sure again', 'sure before'], explanation: 'The prefix un- means "not," so unsure means not sure.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'The puppy was so tiny that it fit inside a teacup. What does tiny mean?', answer: 'very small', wrong: ['very fast', 'very loud', 'very old'], explanation: 'Fitting inside a teacup is a clue that the puppy was very small.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'A wave crashed onto the sand. Which sentence uses wave the same way?', answer: 'A big wave knocked over my sandcastle.', wrong: ['I wave to my friends on the bus.', 'Dad gave us a wave from the car.', 'Wave the flag up high!'], explanation: 'In both sentences, a wave is moving water in the ocean.' },
  { difficulty: 3, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? I can ___ the birds singing.', answer: 'hear', wrong: ['here', 'hair', 'her'], explanation: 'Hear means to listen with your ears. Here means in this place.' },
  { difficulty: 3, skill: 'Shades of meaning', prompt: 'Which word means the MOST big?', answer: 'enormous', wrong: ['big', 'large', 'wide'], explanation: 'Enormous means very, very big. Big, large, and wide are smaller ideas.' },
  { difficulty: 3, skill: 'Root words', prompt: 'What is the root word in replayed?', answer: 'play', wrong: ['re', 'replay', 'played'], explanation: 'Replayed is re- + play + -ed. The root word is play.' },
]

const GRADE_3_WORDS: ItemSpec[] = [
  { difficulty: 1, skill: 'Synonyms', prompt: 'Which word means about the same as quick?', answer: 'fast', wrong: ['slow', 'late', 'quiet'], explanation: 'Quick and fast both mean moving with speed.' },
  { difficulty: 1, skill: 'Antonyms', prompt: 'Which word is the opposite of empty?', answer: 'full', wrong: ['clean', 'open', 'light'], explanation: 'Empty means nothing is inside. Full means there is no more room.' },
  { difficulty: 1, skill: 'Prefixes', prompt: 'What does the word misread mean?', answer: 'to read wrongly', wrong: ['to read again', 'to read before', 'to read out loud'], explanation: 'The prefix mis- means "wrongly," so misread means to read wrongly.' },
  { difficulty: 2, skill: 'Suffixes', prompt: 'What does the word kindness mean?', answer: 'being kind', wrong: ['not kind', 'kind again', 'less kind'], explanation: 'The suffix -ness means "the state of being," so kindness means being kind.' },
  { difficulty: 2, skill: 'Homophones', prompt: 'Which word correctly completes the sentence? May I have a ___ of cake?', answer: 'piece', wrong: ['peace', 'peas', 'pace'], explanation: 'A piece is a part of something. Peace means calm and quiet.' },
  { difficulty: 2, skill: 'Dictionary skills', prompt: 'The guide words on a dictionary page are camp and cave. Which word would be on that page?', answer: 'cat', wrong: ['cab', 'cow', 'cent'], explanation: 'Cat comes after camp (m comes before t) and before cave (t comes before v).' },
  { difficulty: 2, skill: 'Irregular plurals', prompt: 'Which word means more than one leaf?', answer: 'leaves', wrong: ['leafs', 'leafes', 'leavs'], explanation: 'For many words that end in f, change the f to v and add -es: leaf, leaves.' },
  { difficulty: 3, skill: 'Context clues', prompt: 'After the long race, Kim was famished and ate two plates of pasta. What does famished mean?', answer: 'very hungry', wrong: ['very tired', 'very fast', 'very angry'], explanation: 'Eating two plates of pasta is a clue that Kim was very hungry.' },
  { difficulty: 3, skill: 'Similes', prompt: 'Grandpa’s hands were as rough as sandpaper. What does this mean?', answer: 'His hands felt rough and scratchy.', wrong: ['His hands were made of paper.', 'His hands were soft and smooth.', 'His hands were covered in sand.'], explanation: 'This simile compares Grandpa’s hands to sandpaper, which feels rough and scratchy.' },
  { difficulty: 3, skill: 'Idioms', prompt: 'Ben was feeling under the weather, so he stayed home from school. What does this mean?', answer: 'Ben felt sick.', wrong: ['Ben was standing in the rain.', 'Ben was very happy.', 'Ben was hiding under a cloud.'], explanation: '"Under the weather" is an idiom that means feeling sick.' },
  { difficulty: 3, skill: 'Multiple-meaning words', prompt: 'Mom will park the car near the store. Which sentence uses park the same way?', answer: 'Please park your bike by the fence.', wrong: ['We had a picnic at the park.', 'The park has a big slide.', 'Dogs can run free at this park.'], explanation: 'In both sentences, park means to stop something and leave it in a place.' },
  { difficulty: 3, skill: 'Shades of meaning', prompt: 'Which word means the MOST angry?', answer: 'furious', wrong: ['annoyed', 'upset', 'grumpy'], explanation: 'Furious means extremely angry. The other words are milder feelings.' },
  { difficulty: 3, skill: 'Word roots', prompt: 'The root tele means "far." What does a telescope help you do?', answer: 'see things that are far away', wrong: ['hear sounds up close', 'write very fast', 'see tiny things nearby'], explanation: 'Tele- means "far," and scope means "to look," so a telescope helps you see things far away.' },
]

export const SET_H_PASSAGES: Record<Grade, PassageSet[]> = { 2: GRADE_2_PASSAGES, 3: GRADE_3_PASSAGES }
export const SET_H_WORDS: Record<Grade, ItemSpec[]> = { 2: GRADE_2_WORDS, 3: GRADE_3_WORDS }
