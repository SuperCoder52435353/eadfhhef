// ========== READING STORIES DATABASE - PART 1 ==========

const READING_DATA = {
    beginner: {
        long: [
            {
                title: "My First Day at School",
                content: "Today was my first day at school. I was very nervous in the morning. My mother helped me get ready. She made a delicious breakfast for me. We left home at 7:30 AM. The school was not very far from our house.\n\nWhen I arrived, I saw many children. Some were crying, but I was brave. My teacher's name is Miss Sarah. She is very kind and friendly. She showed me my classroom and my desk.\n\nI sat next to a boy named Tom. He smiled at me and we became friends quickly. We learned the alphabet and sang songs together. At lunch time, we ate sandwiches and drank juice.\n\nIn the afternoon, we drew pictures and played games. I drew a picture of my family. My teacher said it was beautiful. When school finished, my mother was waiting for me at the gate.\n\nI ran to her and told her about my wonderful day. I can't wait to go back to school tomorrow. I really enjoyed my first day and made a new friend. School is fun!",
                words: 180
            },
            {
                title: "A Trip to the Zoo",
                content: "Last Sunday, my family went to the zoo. It was a beautiful sunny day. We woke up early and had breakfast together. My father drove us to the zoo in his car. The drive took about one hour.\n\nWhen we arrived, there were many people at the entrance. We bought our tickets and went inside. The first animals we saw were the elephants. They were huge and had long trunks. One elephant was taking a bath and spraying water everywhere. It made us laugh.\n\nNext, we visited the monkey house. The monkeys were jumping from tree to tree. They were eating bananas and making funny noises. My little sister loved watching them.\n\nAfter that, we saw the lions. They were sleeping under a big tree. The father lion had a magnificent golden mane. We also saw zebras, giraffes, and colorful parrots.\n\nAt noon, we had lunch at the zoo restaurant. We ate pizza and ice cream. In the afternoon, we watched a dolphin show. The dolphins jumped high and did amazing tricks.\n\nBefore leaving, we bought souvenirs from the gift shop. I got a stuffed lion and my sister got a toy elephant. On the way home, we were all tired but very happy. It was a perfect family day at the zoo.",
                words: 210
            },
            {
                title: "My Pet Dog",
                content: "I have a pet dog named Max. He is a golden retriever and he is three years old. Max has beautiful golden fur and brown eyes. He is very friendly and loves everyone.\n\nEvery morning, Max wakes me up by licking my face. He gets very excited when he sees me. After breakfast, I take Max for a walk in the park. He loves to run and play with other dogs.\n\nMax's favorite toy is a red ball. He can play fetch for hours without getting tired. When I throw the ball, he runs very fast to catch it. Then he brings it back to me with his tail wagging.\n\nMax is very smart. I taught him many tricks. He can sit, stay, lie down, and shake hands. When he does a trick correctly, I give him a treat. His favorite treats are small biscuits.\n\nMax also protects our house. When someone comes to the door, he barks loudly. But he never bites anyone. He just wants to make sure we are safe.\n\nAt night, Max sleeps in his bed next to mine. Sometimes he has dreams and moves his legs like he is running. I love Max very much and he is my best friend. He makes me happy every day.",
                words: 210
            },
            {
                title: "A Birthday Party",
                content: "Yesterday was my birthday. I turned ten years old. My parents organized a big party for me. They decorated our house with colorful balloons and banners. Everything looked beautiful.\n\nThe party started at 3 PM. My friends started arriving one by one. They all brought presents for me. I was so excited to see everyone.\n\nWe played many games in the garden. First, we played musical chairs. It was very funny when the music stopped and everyone tried to sit down. Then we played hide and seek. My friend Emma found the best hiding place behind the big tree.\n\nAfter the games, it was time to cut the cake. My mother made a chocolate cake with strawberry cream. It had ten candles on top. Everyone sang 'Happy Birthday' to me. I made a wish and blew out all the candles with one breath. The cake was delicious!\n\nWe also ate sandwiches, chips, and drank fruit juice. My father took many photos of us.\n\nLater, I opened all my presents. I got books, toys, and a new bicycle. The bicycle was red, my favorite color.\n\nAs the sun was setting, my friends said goodbye and went home. I thanked everyone for coming. It was the best birthday party ever. I felt very lucky to have such wonderful friends and family.",
                words: 220
            },
            {
                title: "Learning to Ride a Bicycle",
                content: "Last month, I learned how to ride a bicycle. It was challenging but fun. My father bought me a new blue bicycle for my birthday. I was very excited but also a little scared.\n\nOn Saturday morning, my father took me to the park. He said the park was the best place to learn. The ground was flat and there weren't many people.\n\nFirst, my father taught me how to balance. He held the bicycle while I sat on it. I put my feet on the pedals and tried to stay straight. It was difficult at first. I fell down many times. But my father said, 'Don't give up! Everyone falls when they are learning.'\n\nAfter practicing balance, I started to pedal slowly. My father ran beside me, holding the back of the bicycle. I pedaled faster and faster. Then, suddenly, I realized my father had let go. I was riding by myself!\n\nBut when I looked back, I got scared and fell again. My father helped me up and said, 'You did great! You just need more practice.'\n\nWe practiced for two more hours. By the end of the day, I could ride without help. I was so proud of myself.\n\nNow I ride my bicycle to school every day. Learning to ride a bicycle taught me an important lesson: never give up, even when things are difficult.",
                words: 230
            },
            {
                title: "A Day at the Beach",
                content: "During summer vacation, we went to the beach. It was the most exciting day of my holiday. We left home very early in the morning. My mother prepared sandwiches and packed drinks in a cooler. My brother and I couldn't stop talking about swimming in the sea.\n\nThe beach was two hours away from our city. When we finally arrived, I could smell the salty sea air. The sun was shining brightly in the clear blue sky.\n\nThe beach was crowded with families. Children were building sandcastles and playing with beach balls. We found a good spot near the water and set up our umbrella.\n\nMy brother and I immediately ran to the water. The waves were big and exciting. We jumped over them and splashed each other. The water was a bit cold at first, but we got used to it quickly.\n\nIn the afternoon, my father helped us build a huge sandcastle. We decorated it with shells and seaweed. It looked like a real castle! My mother took pictures of us.\n\nLater, we played beach volleyball with another family. It was lots of fun, even though we lost the game. We also collected beautiful shells along the shore. I found a perfect pink shell that I kept as a souvenir.\n\nAs the sun began to set, we packed our things. We were all sunburned and tired, but very happy. On the drive home, my brother and I fell asleep in the car. It was a perfect beach day.",
                words: 240
            },
            {
                title: "My Favorite Season",
                content: "My favorite season is autumn. I love everything about it. Autumn comes after hot summer and before cold winter. The weather in autumn is perfect - not too hot and not too cold.\n\nOne of the best things about autumn is the beautiful colors. The leaves on the trees change from green to red, orange, and yellow. When I walk in the park, I see leaves falling from the trees like colorful rain. I like to collect the prettiest leaves and keep them in a book.\n\nIn autumn, the air becomes cool and fresh. I can wear my favorite sweater and comfortable jeans. I don't need a heavy coat yet, but I also don't feel too hot. It's the most comfortable season for clothing.\n\nAnother reason I love autumn is the harvest. Apples, pumpkins, and grapes are ripe and ready to eat. My family goes to an apple orchard every autumn. We pick fresh apples from the trees. Later, my mother makes delicious apple pie. The smell fills our whole house.\n\nAutumn also brings fun activities. We carve pumpkins for Halloween. My school organizes an autumn festival where we play games and eat special foods.\n\nIn the evenings, my family sits around the fireplace, drinks hot chocolate, and tells stories. Autumn makes me feel cozy and happy. That's why it's my favorite season of the year.",
                words: 230
            },
            {
                title: "A Visit to Grandma's House",
                content: "Every summer, I visit my grandmother who lives in the countryside. Her house is small but very cozy and beautiful. There is a big garden with many flowers and fruit trees.\n\nLast weekend, my parents took me to visit her. Grandma was waiting for us at the door. She gave me a big hug and kiss. She always smells like fresh bread and lavender.\n\nInside the house, everything is warm and welcoming. Grandma's house has wooden furniture and colorful carpets. On the walls, there are old family photographs. She loves telling me stories about the people in those pictures.\n\nIn the afternoon, Grandma and I went to the garden. She showed me how to water the plants and pick vegetables. We collected tomatoes, cucumbers, and carrots. Grandma said these vegetables would be for our dinner.\n\nLater, we baked cookies together in the kitchen. Grandma taught me her secret recipe. We made chocolate chip cookies and oatmeal cookies. The house smelled amazing!\n\nWhile the cookies were baking, Grandma told me stories from when she was young. In the evening, we all had dinner together. Grandma cooked a delicious meal using vegetables from her garden.\n\nAfter dinner, we sat on the porch and watched the sunset. The sky turned pink and orange. Grandma held my hand and we just enjoyed the peaceful moment.\n\nBefore bed, Grandma read me a story. Her voice was soft and gentle. I fell asleep feeling loved and happy. Visiting Grandma's house is always special.",
                words: 250
            },
            {
                title: "My Daily Routine",
                content: "I want to tell you about my daily routine. Every day, from Monday to Friday, I follow almost the same schedule.\n\nMy alarm clock rings at 6:30 in the morning. Sometimes I want to sleep more, but I know I have to get up. After turning off the alarm, I go to the bathroom to wash my face and brush my teeth. This helps me wake up completely.\n\nThen I get dressed for school. I choose my clothes the night before, so I don't waste time in the morning. At 7:00, I go downstairs for breakfast. My mother usually prepares cereal, toast, and orange juice. Sometimes she makes pancakes on special days.\n\nWhile eating, I check my school bag to make sure I have all my books and homework. At 7:45, I leave home with my father. He drives me to school on his way to work.\n\nSchool starts at 8:15. I have six lessons every day with a short break between each one. My favorite subjects are English and Art. At 12:30, we have lunch break. I eat in the cafeteria with my friends. After lunch, we play football in the schoolyard.\n\nSchool finishes at 3:00 PM. Sometimes I go home directly, but twice a week I have swimming practice after school.\n\nWhen I get home around 4:00, I have a snack and rest for a bit. Then I start my homework. In the evening, our family has dinner together at 7:00. After dinner, I help wash the dishes.\n\nThen I have free time. I watch TV, read books, or play video games. At 9:00 PM, I take a shower and get ready for bed. I usually read a book for 30 minutes before sleeping. Finally, at 10:00 PM, I turn off the light and go to sleep.",
                words: 310
            },
            {
                title: "The School Talent Show",
                content: "Last Friday, our school organized a talent show. Students from all classes could perform and show their special skills. I was very excited because I decided to participate. For weeks, I practiced singing my favorite song.\n\nThe talent show was in the school auditorium. The room was decorated with lights and colorful banners. Parents and teachers came to watch. All the seats were full. Everyone was excited.\n\nThe show started at 6:00 PM. The first performer was a girl from my class named Lisa. She played the piano beautifully. Everyone clapped loudly. Then, a group of boys performed a funny comedy sketch. They made everyone laugh. Next, twin sisters did a dance performance. They moved perfectly together.\n\nAfter several performances, it was finally my turn. I felt very nervous as I walked onto the stage. The bright lights were shining on me and I could see all the faces in the audience. My hands were shaking.\n\nBut when the music started, I forgot about being nervous. I sang with all my heart. I tried to remember all the practice I had done. When I finished, everyone stood up and clapped. Some people even cheered! I felt so happy and proud.\n\nAfter me, there were more performances. A boy juggled balls, another played the guitar, and a girl recited a beautiful poem.\n\nAt the end of the show, the principal gave awards. I won third place! I received a certificate and a medal. My parents were so proud of me.\n\nThe talent show taught me that if you practice hard and believe in yourself, you can do anything. It was an unforgettable experience.",
                words: 280
            },
            {
                title: "A Rainy Day Adventure",
                content: "One Saturday morning, I woke up to the sound of rain. It was raining heavily. The sky was dark and gray. I looked out the window and saw puddles forming in the street.\n\nAt first, I was disappointed because I had planned to play football with my friends in the park. But then my mother had a different idea. She said, 'Why don't we have an indoor adventure today?' I was curious about what she meant.\n\nMy mother suggested we build a fort in the living room. We gathered all the blankets, pillows, and cushions we could find. We used chairs and the sofa to create the structure. Then we draped the blankets over them.\n\nInside our fort, it was cozy and comfortable. We put more pillows on the floor to sit on. My mother brought our tablet and we watched a movie inside the fort. It felt like we were in a secret hideout. The sound of rain on the roof made it even more special.\n\nAfter the movie, we played board games. We played Monopoly, and it lasted for hours. My mother won, but I came in second place.\n\nThen we made hot chocolate and popcorn. We sat in our fort, drinking the warm chocolate and eating popcorn while the rain continued outside.\n\nIn the afternoon, the rain stopped for a while. I put on my raincoat and boots and went outside. I jumped in all the puddles I could find. The water splashed everywhere! It was so much fun. I came back inside all wet and muddy, but my mother wasn't angry. She said, 'That's what rain boots are for!'\n\nBy evening, I realized that rainy days can be just as fun as sunny days. Sometimes the best adventures are the unexpected ones.",
                words: 300
            },
            {
                title: "Learning a New Language",
                content: "Two years ago, I started learning English. At first, it seemed very difficult. The words looked strange and the pronunciation was hard. But my teacher was patient and helpful. She made learning fun with games and songs.\n\nIn my first English class, we learned simple greetings like 'Hello' and 'How are you?' The teacher taught us the alphabet song. We sang it many times until we memorized all the letters.\n\nEvery lesson brought something new. We learned numbers, colors, and names of animals. My teacher used colorful pictures to help us remember. She also played educational videos that made us laugh while learning.\n\nTo practice at home, I watched cartoons in English. At first, I didn't understand much. But slowly, I started recognizing words. I learned new words from the characters and tried to repeat them.\n\nI also used language learning apps on my tablet. These apps had fun games and quizzes. Every day, I spent 20 minutes practicing. The app gave me points and rewards, which motivated me to continue.\n\nSometimes learning was frustrating. When I couldn't pronounce a word correctly or forgot vocabulary, I felt discouraged. But my parents encouraged me. They said, 'Learning a language takes time. Don't give up!'\n\nGradually, I improved. I could read simple books and write short sentences. I even made a pen pal from another country. We write emails to each other in English.\n\nNow, after two years, I can have conversations in English. I understand more when I watch English movies. I'm proud of my progress. Learning English opened new opportunities for me. I can communicate with people from different countries and enjoy books and movies in their original language. It's an amazing skill!",
                words: 290
            },
            {
                title: "The Lost Puppy",
                content: "One afternoon, I was walking home from school when I heard a soft whimpering sound. I looked around and saw a small puppy sitting under a tree. The puppy looked lost and scared. It had brown and white fur and big sad eyes.\n\nI approached slowly so I wouldn't frighten it. The puppy wagged its tail weakly. I could tell it was hungry and tired. There was no collar around its neck, so I couldn't find out who the owner was.\n\nI couldn't just leave the puppy there alone. I gently picked it up and decided to take it home. The puppy was very light and fit in my arms perfectly.\n\nAt home, my mother was surprised to see me with a puppy. I explained how I found it. My mother said we should try to find the owner. But first, we needed to take care of the puppy.\n\nWe gave it some water and food. The puppy drank and ate hungrily. Then we made a comfortable bed with an old blanket. The puppy fell asleep immediately. It must have been very tired.\n\nThe next day, we made posters with the puppy's picture. We wrote 'Found Puppy' and our phone number. We put the posters on trees and poles around the neighborhood. We also posted on social media and asked our neighbors if they knew anything.\n\nThree days passed and no one called. I started to get attached to the puppy. I named him Lucky. We played together every day. Lucky was energetic and playful. He loved chasing balls and giving me puppy kisses.\n\nOn the fourth day, a family called us. They said Lucky was their puppy. He had escaped from their yard a week ago. They were so happy to find him.\n\nWhen they came to pick up Lucky, I felt sad. But I knew Lucky belonged with his real family. The family thanked me many times for taking care of Lucky. They even invited me to visit him whenever I wanted.\n\nAlthough I missed Lucky, I was happy that he was back home.",
                words: 350
            },
            {
                title: "My Dream Job",
                content: "When people ask me what I want to be when I grow up, I always say I want to be a veterinarian. I love animals and I want to help them when they are sick or injured. A veterinarian is a doctor for animals.\n\nI first decided to become a veterinarian when I was seven years old. Our cat got sick and we took her to the vet. I watched as the veterinarian examined her gently and gave her medicine. Within a few days, our cat was healthy again. I thought the veterinarian was like a superhero for animals.\n\nTo become a veterinarian, I know I need to study hard. I need to be good at science subjects like biology and chemistry. I need to understand how animal bodies work and what makes them sick. I also need to go to veterinary school after finishing regular school. This will take many years, but I'm willing to work hard.\n\nBeing a veterinarian is not just about treating sick animals. Veterinarians also give vaccinations to keep animals healthy. They perform surgeries when necessary. They advise pet owners on how to take care of their animals properly.\n\nSome veterinarians work with farm animals like cows and horses. Others work with exotic animals in zoos.\n\nI practice helping animals now. I volunteer at an animal shelter on weekends. There, I help feed the animals and clean their cages. I play with the dogs and cats who don't have homes. The workers at the shelter teach me about different animals and their needs. This experience is very valuable.\n\nI also read books about animals and watch documentaries. I have a notebook where I write interesting facts about different species.\n\nMy parents support my dream. They say if I work hard and never give up, I can achieve anything. I know my dream job won't be easy, but I'm excited about the future. Helping animals and making them healthy will make me very happy.",
                words: 340
            },
            {
                title: "A Camping Trip",
                content: "Last summer, my family went on a camping trip to the mountains. It was my first time camping and I was both excited and nervous. We packed our car with a tent, sleeping bags, food, and camping equipment.\n\nThe drive to the campsite took three hours. We drove through forests and saw beautiful scenery. When we arrived at the campsite, we found a perfect spot near a small stream. The area was surrounded by tall pine trees. The air was fresh and clean.\n\nFirst, we had to set up our tent. My father showed me and my brother how to do it. We hammered the pegs into the ground and assembled the poles. It was harder than I thought, but finally, our tent was standing. Inside, we laid out our sleeping bags.\n\nAfter setting up camp, we went exploring. We walked along a trail through the forest. We saw squirrels jumping from tree to tree and heard birds singing. My father pointed out different types of trees and plants. We even saw deer drinking from the stream!\n\nIn the evening, we built a campfire. My father taught us how to build it safely. We gathered dry wood and arranged it carefully. Once the fire was burning, we sat around it. We roasted marshmallows on sticks. Some of them caught fire and turned black, but they still tasted delicious. We also made s'mores with chocolate and graham crackers.\n\nAs it got darker, the sky filled with stars. There were so many stars! In the city, we can never see this many. My father showed us different constellations. We saw the Big Dipper and Orion. It was magical.\n\nThat night, sleeping in the tent was a new experience. I could hear sounds from the forest - insects chirping, wind in the trees, and the stream flowing. At first, it was strange, but then it became peaceful.\n\nThe next morning, we woke up early. We had breakfast outdoors and went hiking. Later, we went fishing in the stream. I didn't catch anything, but my brother caught a small fish. We let it go back into the water.\n\nOur camping trip was amazing. I learned so many new things and enjoyed being in nature.",
                words: 380
            }
        ],
        short: [
            {
                title: "My Cat",
                content: "I have a cat named Whiskers. She is white with gray spots. Whiskers is three years old. She sleeps a lot during the day. At night, she likes to play. Her favorite toy is a ball with a bell inside. When I come home from school, Whiskers runs to the door. She rubs against my legs and purrs. I feed her every morning and evening. Whiskers loves fish-flavored cat food. Sometimes I give her a treat. She is my best friend.",
                words: 85
            },
            {
                title: "A Sunny Day",
                content: "Today is a beautiful sunny day. The sky is blue with no clouds. The sun is shining brightly. I went to the park with my friends. We played on the swings and the slide. Then we had a picnic. My mom made sandwiches and lemonade. We sat under a big tree and ate lunch. After eating, we played football. I scored two goals! We were all very happy. Later, we bought ice cream from a truck. Mine was chocolate flavor. It was the best day ever!",
                words: 95
            },
            {
                title: "My School",
                content: "I go to Riverside Elementary School. My school is big and has many classrooms. There is a library, a gym, and a playground. I am in the fourth grade. My teacher is Mrs. Johnson. She is very nice and funny. We have classes in math, science, English, and art. My favorite subject is art. I like to draw and paint. At lunchtime, I eat in the cafeteria with my friends. After lunch, we play outside. School starts at 8 AM and finishes at 3 PM. I love my school!",
                words: 100
            },
            {
                title: "Making Pizza",
                content: "Yesterday, my dad and I made pizza at home. First, we made the dough with flour, water, and yeast. We rolled it flat into a circle. Then we spread tomato sauce on top. Next, we added lots of cheese. I also put my favorite toppings: pepperoni and mushrooms. Dad put the pizza in the oven. It baked for 20 minutes. The kitchen smelled amazing! When the pizza was ready, we cut it into slices. It was hot and delicious. The cheese was melted perfectly. We ate the whole pizza together. Making pizza at home is fun!",
                words: 105
            },
            {
                title: "My Brother",
                content: "I have a younger brother named Danny. He is six years old. Danny has brown hair and green eyes. He is very energetic and funny. Sometimes he annoys me, but I still love him. We share a bedroom. Danny likes superheroes, especially Spider-Man. His room is full of Spider-Man toys and posters. We play together every day. Sometimes we build things with blocks. Other times we play video games. Danny always wants to win. When he loses, he gets upset. But he quickly becomes happy again. I help him with his homework sometimes. I teach him new words and help him read. Danny looks up to me. I try to be a good older brother.",
                words: 125
            },
            {
                title: "A Snowman",
                content: "Last winter, it snowed a lot. Everything was covered in white snow. My friends and I decided to build a snowman. We rolled three big balls of snow. The biggest one was for the bottom, a medium one for the middle, and a small one for the head. We stacked them on top of each other. For the eyes, we used two black stones. A carrot became the nose. We made a smile with small pebbles. For arms, we used two sticks. We put an old scarf around the snowman's neck and a hat on his head. Our snowman looked wonderful! We took pictures with him. But after a few days, the weather became warmer. Sadly, our snowman melted. But it was fun while it lasted!",
                words: 140
            },
            {
                title: "Going to the Library",
                content: "Every Saturday, I go to the public library. The library is near my house, so I can walk there. It is a big building with many books. When I enter, I smell the lovely scent of books. The librarian, Mrs. Brown, always greets me with a smile. The children's section is on the second floor. There are comfortable chairs and colorful carpets. I can sit and read for hours. I usually borrow three books each week. I like adventure stories and books about animals. Sometimes the library has special events. Last month, a famous author came and read her new book. It was exciting to meet a real writer. The library is my favorite place. It's quiet and peaceful. Reading books takes me to different worlds.",
                words: 135
            },
            {
                title: "My Favorite Food",
                content: "My favorite food is spaghetti with tomato sauce and meatballs. My mom makes the best spaghetti in the world! The pasta is always cooked perfectly - not too hard and not too soft. The tomato sauce is rich and flavorful. My mom adds garlic, onions, and Italian herbs. The meatballs are tender and juicy. She makes them with ground beef and breadcrumbs. When dinner is ready, the whole house smells delicious. I can't wait to eat! I twirl the spaghetti on my fork and take a big bite. It's so good! Sometimes I sprinkle parmesan cheese on top. That makes it even better. After eating, I always feel happy and full. Spaghetti is comfort food for me.",
                words: 130
            },
            {
                title: "A Butterfly",
                content: "This morning, I saw a beautiful butterfly in our garden. It was orange and black with white spots. The butterfly landed on a red flower. Its wings moved slowly up and down. I watched it carefully, trying not to scare it away. The butterfly used its long tongue to drink nectar from the flower. Then it flew to another flower. It looked like it was dancing in the air. I followed it around the garden. The butterfly visited many flowers - roses, daisies, and sunflowers. Suddenly, a bird flew close. The butterfly quickly flew away and disappeared over the fence. I felt lucky to have seen such a pretty butterfly. Nature is amazing!",
                words: 125
            },
            {
                title: "Brushing My Teeth",
                content: "Every morning and night, I brush my teeth. It's an important habit. My dentist says brushing keeps my teeth healthy and white. First, I wet my toothbrush with water. Then I put a small amount of toothpaste on it. My toothpaste is mint-flavored. I start brushing the top teeth, then the bottom teeth. I brush in small circles, just like the dentist showed me. I make sure to brush the front, back, and top of each tooth. This takes about two minutes. Then I brush my tongue gently. After that, I rinse my mouth with water. I spit it out in the sink. Finally, I rinse my toothbrush and put it back in the holder. My mouth feels fresh and clean. Brushing teeth might seem boring, but it's very important. I want to have strong, healthy teeth!",
                words: 155
            },
            {
                title: "A Rainbow",
                content: "After the rain stopped this afternoon, something magical appeared in the sky - a rainbow! I ran outside to see it better. The rainbow had seven beautiful colors: red, orange, yellow, green, blue, indigo, and violet. It formed a perfect arc across the sky. The colors were bright and clear. One end of the rainbow seemed to touch the ground near the hill. I wondered if there was really treasure at the end, like in stories. I called my mom to come see. She said rainbows appear when sunlight shines through rain drops. The water acts like a prism and splits light into different colors. I thought that was interesting. We stood together, admiring the rainbow. I took some pictures with my phone. After about ten minutes, the rainbow started to fade. Soon it was gone completely. But I will remember this beautiful sight.",
                words: 160
            },
            {
                title: "Helping Mom",
                content: "Today I helped my mom with housework. First, I cleaned my bedroom. I made my bed and put away my toys. Then I organized my bookshelf. Next, I helped mom in the kitchen. I washed the dishes while she dried them. We worked as a team. After that, I swept the floor. I made sure to sweep under the table and in the corners. Mom vacuumed the living room carpet. Later, we watered the plants together. Mom showed me how much water each plant needs. Some plants like a lot of water, others need only a little. We also wiped the leaves to remove dust. Finally, we took out the garbage. Helping with housework made me tired, but I felt proud. Mom gave me a big hug and said, 'Thank you for being such a good helper!' It felt good to help.",
                words: 155
            },
            {
                title: "My Favorite Toy",
                content: "My favorite toy is a remote-control car. I got it for my birthday last year. The car is red and shiny. It has big wheels and can go very fast. The remote control has buttons for forward, backward, left, and right. I can make the car do spins and turns. Sometimes I race it against my friend's car. We set up a track in the driveway. We use boxes and cones to make obstacles. Racing is so exciting! My car has won many times. I take good care of my car. When it gets dirty,// ========== TEST QUESTIONS DATABASE ==========

const TEST_DATA = {
    grammar: {
        beginner: [
            { q: "I ___ a student.", opts: ["am", "is", "are", "be"], correct: 0, exp: "Use 'am' with 'I'. We say 'I am' not 'I is'. / 'I' bilan 'am' ishlatiladi." },
            { q: "She ___ to school every day.", opts: ["go", "goes", "going", "went"], correct: 1, exp: "Use 'goes' with he/she/it in present simple. / Present simple da he/she/it bilan 'goes' ishlatiladi." },
            { q: "They ___ playing football now.", opts: ["is", "am", "are", "be"], correct: 2, exp: "Use 'are' with 'they'. Plural subjects take 'are'. / 'They' bilan 'are' ishlatiladi." },
            { q: "My brother ___ a doctor.", opts: ["am", "is", "are", "be"], correct: 1, exp: "Use 'is' with singular nouns (he/she/it). / Birlik son uchun 'is' ishlatiladi." },
            { q: "We ___ homework yesterday.", opts: ["do", "does", "did", "doing"], correct: 2, exp: "Use 'did' for past tense. 'Yesterday' shows past time. / O'tgan zamon uchun 'did'." },
            { q: "There ___ a cat on the table.", opts: ["am", "is", "are", "be"], correct: 1, exp: "Use 'is' with singular nouns. One cat = singular. / Birlik son uchun 'is'." },
            { q: "I don't ___ coffee.", opts: ["like", "likes", "liked", "liking"], correct: 0, exp: "After 'don't/doesn't' use base verb form. / 'Don't' dan keyin asosiy shakl." },
            { q: "She ___ TV every evening.", opts: ["watch", "watches", "watching", "watched"], correct: 1, exp: "Add -es with he/she/it in present simple. / He/she/it bilan -es qo'shiladi." },
            { q: "The children ___ in the garden.", opts: ["is", "am", "are", "be"], correct: 2, exp: "Use 'are' with plural nouns. Children = plural. / Ko'plik uchun 'are'." },
            { q: "I ___ born in 2005.", opts: ["am", "is", "was", "were"], correct: 2, exp: "Use 'was' with I in past. Birth is past event. / O'tgan zamonda I bilan 'was'." },
            { q: "He ___ not like vegetables.", opts: ["do", "does", "did", "doing"], correct: 1, exp: "Use 'does not' with he/she/it. / He/she/it bilan 'does not'." },
            { q: "They ___ to the park last Sunday.", opts: ["go", "goes", "went", "going"], correct: 2, exp: "Use past tense 'went' with 'last Sunday'. / 'Last Sunday' bilan 'went'." },
            { q: "My mother ___ cooking dinner now.", opts: ["am", "is", "are", "be"], correct: 1, exp: "Use 'is' with he/she/it + -ing for present continuous. / Hozirgi davomli uchun 'is'." },
            { q: "There ___ three books on the shelf.", opts: ["am", "is", "are", "be"], correct: 2, exp: "Use 'are' with plural nouns. Three books = plural. / Ko'plik uchun 'are'." },
            { q: "I can ___ English.", opts: ["speak", "speaks", "speaking", "spoke"], correct: 0, exp: "After 'can' use base form of verb. / 'Can' dan keyin asosiy shakl." },
            { q: "She ___ a beautiful song yesterday.", opts: ["sing", "sings", "sang", "singing"], correct: 2, exp: "Use past tense 'sang' with 'yesterday'. / 'Yesterday' bilan 'sang'." },
            { q: "We ___ students.", opts: ["am", "is", "are", "be"], correct: 2, exp: "Use 'are' with we/you/they. / We/you/they bilan 'are'." },
            { q: "The dog ___ running in the park.", opts: ["am", "is", "are", "be"], correct: 1, exp: "Use 'is' with singular animals (it). / Birlik hayvon uchun 'is'." },
            { q: "They don't ___ meat.", opts: ["eat", "eats", "ate", "eating"], correct: 0, exp: "After 'don't' use base form. / 'Don't' dan keyin asosiy shakl." },
            { q: "My father ___ to work by car.", opts: ["go", "goes", "going", "went"], correct: 1, exp: "Use 'goes' with he/she/it in present simple. / He/she/it bilan 'goes'." }
        ],
        b1: [
            { q: "If I ___ rich, I would travel the world.", opts: ["am", "was", "were", "be"], correct: 2, exp: "Use 'were' in second conditional for all subjects. / Ikkinchi shartda 'were' ishlatiladi." },
            { q: "She has ___ finished her homework.", opts: ["yet", "already", "still", "just"], correct: 1, exp: "Use 'already' in positive sentences. / Ijobiy gaplarda 'already'." },
            { q: "I ___ been to Paris twice.", opts: ["have", "has", "had", "having"], correct: 0, exp: "Use 'have' with I in present perfect. / Present perfect da I bilan 'have'." },
            { q: "The movie was ___ boring that I fell asleep.", opts: ["so", "such", "very", "too"], correct: 0, exp: "Use 'so' before adjectives. So + adjective + that. / 'So' + sifat + that." },
            { q: "By the time we arrived, the show ___ started.", opts: ["has", "have", "had", "having"], correct: 2, exp: "Use past perfect 'had' for earlier past action. / Oldinroq o'tgan harakat uchun 'had'." },
            { q: "I wish I ___ speak Chinese.", opts: ["can", "could", "will", "would"], correct: 1, exp: "Use 'could' after 'wish' for present/future. / 'Wish' dan keyin 'could'." },
            { q: "She suggested ___ to the cinema.", opts: ["go", "to go", "going", "went"], correct: 2, exp: "Use gerund (-ing) after 'suggest'. / 'Suggest' dan keyin gerund." },
            { q: "The letter was ___ by my sister.", opts: ["write", "wrote", "written", "writing"], correct: 2, exp: "Use past participle in passive voice. / Passiv nishonda past participle." },
            { q: "I would rather ___ at home tonight.", opts: ["stay", "to stay", "staying", "stayed"], correct: 0, exp: "Use base form after 'would rather'. / 'Would rather' dan keyin asosiy shakl." },
            { q: "Neither John ___ Mary came to the party.", opts: ["or", "nor", "and", "but"], correct: 1, exp: "Use 'nor' with 'neither'. Neither...nor. / 'Neither' bilan 'nor'." },
            { q: "He denied ___ the money.", opts: ["steal", "to steal", "stealing", "stole"], correct: 2, exp: "Use gerund (-ing) after 'deny'. / 'Deny' dan keyin gerund." },
            { q: "I'm looking forward ___ you soon.", opts: ["see", "to see", "seeing", "to seeing"], correct: 3, exp: "Use 'to' + gerund after 'look forward'. / 'Look forward to' + gerund." },
            { q: "Unless you study hard, you ___ pass the exam.", opts: ["will", "won't", "would", "wouldn't"], correct: 1, exp: "Unless = if not. Negative meaning. / Unless = agar emas." },
            { q: "She made me ___ for her.", opts: ["wait", "to wait", "waiting", "waited"], correct: 0, exp: "Use base form after 'make'. / 'Make' dan keyin asosiy shakl." },
            { q: "I'm used to ___ early.", opts: ["wake", "waking", "woke", "woken"], correct: 1, exp: "Use gerund (-ing) after 'be used to'. / 'Be used to' dan keyin gerund." },
            { q: "He's been studying English ___ five years.", opts: ["since", "for", "from", "during"], correct: 1, exp: "Use 'for' with period of time. / Vaqt davri uchun 'for'." },
            { q: "I'd better ___ now.", opts: ["go", "to go", "going", "went"], correct: 0, exp: "Use base form after 'had better'. / 'Had better' dan keyin asosiy shakl." },
            { q: "She's the ___ person I've ever met.", opts: ["nicer", "nicest", "most nice", "more nice"], correct: 1, exp: "Use superlative 'nicest' for short adjectives. / Qisqa sifatlar uchun -est." },
            { q: "I'm not used to ___ so much.", opts: ["work", "working", "worked", "works"], correct: 1, exp: "Use gerund after 'be used to'. / 'Be used to' dan keyin gerund." },
            { q: "He asked me where ___ from.", opts: ["I was", "was I", "I am", "am I"], correct: 0, exp: "Use statement word order in reported questions. / Reported questions da gap tartibi." }
        ],
        b2: [
            { q: "No sooner ___ arrived than it started raining.", opts: ["I had", "had I", "I have", "have I"], correct: 1, exp: "Invert subject and auxiliary after 'no sooner'. / 'No sooner' dan keyin inversiya." },
            { q: "Seldom ___ such a beautiful sunset.", opts: ["I have seen", "have I seen", "I seen", "seen I"], correct: 1, exp: "Invert after negative adverbs like 'seldom'. / Inkor ravishlardan keyin inversiya." },
            { q: "Not only ___ late, but he also forgot the documents.", opts: ["he was", "was he", "he is", "is he"], correct: 1, exp: "Invert after 'not only' at sentence start. / 'Not only' dan keyin inversiya." },
            { q: "The company's profits have been declining, ___ to poor management.", opts: ["owing", "due", "because", "since"], correct: 0, exp: "Use 'owing to' before noun phrases for reasons. / 'Owing to' + ot." },
            { q: "He is believed ___ abroad for many years.", opts: ["to live", "to have lived", "living", "lived"], correct: 1, exp: "Use perfect infinitive for past action. / O'tmish harakat uchun perfect infinitive." },
            { q: "___ circumstances, I cannot attend the meeting.", opts: ["Owing", "Due", "Under", "In"], correct: 3, exp: "Use 'in' with 'circumstances'. Fixed phrase. / 'In' + 'circumstances'." },
            { q: "The proposal was turned ___ by the committee.", opts: ["down", "off", "up", "over"], correct: 0, exp: "'Turn down' means reject. Phrasal verb. / 'Turn down' - rad etish." },
            { q: "___ the circumstances, you handled it well.", opts: ["Considering", "Consider", "Considered", "To consider"], correct: 0, exp: "Use -ing form in this prepositional phrase. / -ing shakli ishlatiladi." },
            { q: "Had I known about the problem, I ___ helped.", opts: ["would have", "will have", "would", "will"], correct: 0, exp: "Third conditional: Had + subject, would have + verb. / Uchinchi shart." },
            { q: "The minister is said ___ corruption charges.", opts: ["to face", "to be facing", "facing", "face"], correct: 1, exp: "Use continuous infinitive for ongoing situation. / Davomli vaziyat uchun." },
            { q: "It's high time we ___ this issue seriously.", opts: ["take", "took", "taken", "taking"], correct: 1, exp: "Use past tense after 'it's high time'. / 'It's high time' dan keyin past." },
            { q: "I wish I ___ more attention in class.", opts: ["pay", "paid", "had paid", "have paid"], correct: 2, exp: "Use past perfect after 'wish' for past regrets. / O'tmish afsus uchun past perfect." },
            { q: "Rarely ___ such dedication to work.", opts: ["you see", "do you see", "you do see", "see you"], correct: 1, exp: "Invert after frequency adverbs like 'rarely'. / 'Rarely' dan keyin inversiya." },
            { q: "The research ___ considerable controversy.", opts: ["arose", "rose", "raised", "risen"], correct: 2, exp: "'Raise' is transitive, takes object. / 'Raise' o'timli fe'l." },
            { q: "He would sooner resign ___ compromise his principles.", opts: ["than", "then", "that", "to"], correct: 0, exp: "Use 'than' after 'would sooner'. / 'Would sooner' dan keyin 'than'." },
            { q: "The defendant is accused ___ fraud.", opts: ["with", "of", "for", "on"], correct: 1, exp: "Use 'of' after 'accuse'. Fixed preposition. / 'Accuse' dan keyin 'of'." },
            { q: "Should you need assistance, ___ hesitate to contact us.", opts: ["not", "don't", "doesn't", "didn't"], correct: 1, exp: "Use imperative form after conditional inversion. / Buyruq shakli." },
            { q: "The treaty came ___ force last year.", opts: ["in", "into", "to", "at"], correct: 1, exp: "'Come into force' means become effective. / 'Come into force' - kuchga kirish." },
            { q: "Scarcely ___ home when the phone rang.", opts: ["I had arrived", "had I arrived", "I arrived", "arrived I"], correct: 1, exp: "Invert after 'scarcely' at sentence start. / 'Scarcely' dan keyin inversiya." },
            { q: "Were I in your position, I ___ differently.", opts: ["will act", "would act", "act", "acted"], correct: 1, exp: "Conditional inversion: Were + subject, would + verb. / Shart inversiyasi." }
        ],
        c1: [
            { q: "The government's austerity measures ___ considerable public outcry.", opts: ["elicited", "evoked", "provoked", "summoned"], correct: 2, exp: "'Provoked' is most appropriate for negative reactions. / Salbiy reaktsiya uchun 'provoked'." },
            { q: "The data ___ compelling evidence of climate change.", opts: ["constitute", "constitutes", "are constituting", "is constituting"], correct: 1, exp: "'Data' can be singular when viewed as collective. / 'Data' jamoa sifatida birlik." },
            { q: "The committee remains divided ___ the proposed reforms.", opts: ["on", "over", "about", "for"], correct: 1, exp: "Use 'over' for disagreement on significant issues. / Muhim masalalarda 'over'." },
            { q: "His rhetoric ___ poorly ___ academic audiences.", opts: ["went...with", "sat...with", "went...down with", "sat...on"], correct: 0, exp: "'Went down poorly with' means was not well-received. / Yaxshi qabul qilinmadi." },
            { q: "The findings ___ scrutiny.", opts: ["bear", "bears", "bearing", "borne"], correct: 0, exp: "'Bear' means withstand. Plural subject. / 'Bear' - bardosh berish." }
        ],
        c2: [
            { q: "The author's prose ___ with erudition and subtle irony.", opts: ["is redolent", "redolent", "redolent of", "is redolent of"], correct: 3, exp: "'Be redolent of' means strongly suggestive of. / Kuchli taassurot qoldirish." },
            { q: "The scholar's arguments, ___ erudite, lacked empirical foundation.", opts: ["however", "although", "while", "though"], correct: 3, exp: "'Though' used parenthetically for concession. / Chegirmali ma'noda 'though'." },
            { q: "His ___ for detail proved invaluable in forensic analysis.", opts: ["penchant", "propensity", "predilection", "proclivity"], correct: 0, exp: "'Penchant' best describes positive inclination. / Ijobiy moyillik uchun 'penchant'." }
        ]
    },
    vocabulary: {
        beginner: [
            { q: "What is a place where you buy food?", opts: ["Hospital", "School", "Supermarket", "Library"], correct: 2, exp: "Supermarket sells food and groceries. / Supermarket - oziq-ovqat sotadigan joy." },
            { q: "What do you use to write?", opts: ["Spoon", "Pen", "Cup", "Plate"], correct: 1, exp: "A pen is for writing. / Pen - yozish uchun." },
            { q: "Which is a color?", opts: ["Happy", "Blue", "Fast", "Loud"], correct: 1, exp: "Blue is a color. / Blue - rang." },
            { q: "What is the opposite of 'hot'?", opts: ["Cold", "Warm", "Cool", "Freezing"], correct: 0, exp: "Cold is the direct opposite of hot. / Cold - hot ning qarama-qarshisi." },
            { q: "What do you wear on your feet?", opts: ["Hat", "Gloves", "Shoes", "Scarf"], correct: 2, exp: "Shoes are worn on feet. / Oyoqda shoes kiyiladi." },
            { q: "What animal says 'woof'?", opts: ["Cat", "Dog", "Cow", "Bird"], correct: 1, exp: "Dogs say 'woof' or bark. / Itlar 'woof' deydi." },
            { q: "What is the first meal of the day?", opts: ["Lunch", "Dinner", "Breakfast", "Snack"], correct: 2, exp: "Breakfast is eaten in the morning. / Breakfast - ertalabki ovqat." },
            { q: "Which is a fruit?", opts: ["Carrot", "Potato", "Apple", "Onion"], correct: 2, exp: "Apple is a fruit. Others are vegetables. / Apple - meva." },
            { q: "What do you sleep on?", opts: ["Chair", "Table", "Bed", "Floor"], correct: 2, exp: "We sleep on a bed. / Karavotda uxlaymiz." },
            { q: "What is the opposite of 'big'?", opts: ["Large", "Huge", "Small", "Tall"], correct: 2, exp: "Small is opposite of big. / Small - big ning qarama-qarshisi." }
        ],
        b1: [
            { q: "To 'put off' something means to:", opts: ["start it", "postpone it", "finish it", "forget it"], correct: 1, exp: "'Put off' means delay or postpone. / 'Put off' - kechiktirish." },
            { q: "Which word means 'very tired'?", opts: ["Exhausted", "Excited", "Energetic", "Eager"], correct: 0, exp: "Exhausted means extremely tired. / Exhausted - juda charchagan." },
            { q: "To 'run into' someone means to:", opts: ["chase them", "meet unexpectedly", "avoid them", "call them"], correct: 1, exp: "'Run into' means meet by chance. / 'Run into' - tasodifan uchrashish." },
            { q: "A 'breakthrough' is:", opts: ["a problem", "a failure", "a significant discovery", "a mistake"], correct: 2, exp: "Breakthrough is important achievement. / Breakthrough - muhim kashfiyot." },
            { q: "To 'look up to' someone means to:", opts: ["admire them", "ignore them", "criticize them", "help them"], correct: 0, exp: "'Look up to' means respect and admire. / 'Look up to' - hurmat qilish." }
        ],
        b2: [
            { q: "'Meticulous' means:", opts: ["careless", "very careful", "quick", "lazy"], correct: 1, exp: "Meticulous means extremely careful. / Meticulous - juda ehtiyotkor." },
            { q: "To 'substantiate' a claim means to:", opts: ["deny it", "prove it", "question it", "ignore it"], correct: 1, exp: "Substantiate means provide evidence. / Substantiate - dalil keltirish." },
            { q: "'Resilient' describes someone who:", opts: ["gives up easily", "recovers quickly", "avoids problems", "complains often"], correct: 1, exp: "Resilient means able to recover. / Resilient - tez tiklanish." },
            { q: "To 'mitigate' something means to:", opts: ["increase it", "reduce its severity", "ignore it", "cause it"], correct: 1, exp: "Mitigate means make less severe. / Mitigate - kamaytirish." },
            { q: "'Compelling' evidence is:", opts: ["weak", "convincing", "false", "irrelevant"], correct: 1, exp: "Compelling means very convincing. / Compelling - ishontiradigan." }
        ],
        c1: [],
        c2: []
    }
};

// ========== WORD GAMES DATABASE ==========

const WORD_GAMES_DATA = {
    beginner: [
        // 45 words for random selection
        { en: "apple", uz: "olma" },
        { en: "book", uz: "kitob" },
        { en: "cat", uz: "mushuk" },
        { en: "dog", uz: "it" },
        { en: "house", uz: "uy" },
        { en: "water", uz: "suv" },
        { en: "food", uz: "ovqat" },
        { en: "school", uz: "maktab" },
        { en: "friend", uz: "do'st" },
        { en: "family", uz: "oila" },
        { en: "mother", uz: "ona" },
        { en: "father", uz: "ota" },
        { en: "brother", uz: "aka/uka" },
        { en: "sister", uz: "opa/singil" },
        { en: "table", uz: "stol" },
        { en: "chair", uz: "stul" },
        { en: "door", uz: "eshik" },
        { en: "window", uz: "deraza" },
        { en: "car", uz: "mashina" },
        { en: "bus", uz: "avtobus" },
        { en: "tree", uz: "daraxt" },
        { en: "flower", uz: "gul" },
        { en: "sun", uz: "quyosh" },
        { en: "moon", uz: "oy" },
        { en: "star", uz: "yulduz" },
        { en: "rain", uz: "yomg'ir" },
        { en: "snow", uz: "qor" },
        { en: "hot", uz: "issiq" },
        { en: "cold", uz: "sovuq" },
        { en: "big", uz: "katta" },
        { en: "small", uz: "kichik" },
        { en: "good", uz: "yaxshi" },
        { en: "bad", uz: "yomon" },
        { en: "happy", uz: "baxtli" },
        { en: "sad", uz: "qayg'uli" },
        { en: "beautiful", uz: "chiroyli" },
        { en: "new", uz: "yangi" },
        { en: "old", uz: "eski" },
        { en: "young", uz: "yosh" },
        { en: "pen", uz: "ruchka" },
        { en: "pencil", uz: "qalam" },
        { en: "paper", uz: "qog'oz" },
        { en: "bag", uz: "sumka" },
        { en: "shoe", uz: "poyafzal" },
        { en: "hat", uz: "shapka" }
    ],
    b1: [
        { en: "adventure", uz: "sarguzasht" },
        { en: "believe", uz: "ishonmoq" },
        { en: "career", uz: "martaba" },
        { en: "decide", uz: "qaror qilmoq" },
        { en: "education", uz: "ta'lim" },
        { en: "experience", uz: "tajriba" },
        { en: "future", uz: "kelajak" },
        { en: "government", uz: "hukumat" },
        { en: "health", uz: "sog'liq" },
        { en: "important", uz: "muhim" },
        { en: "journey", uz: "sayohat" },
        { en: "knowledge", uz: "bilim" },
        { en: "language", uz: "til" },
        { en: "medicine", uz: "dori" },
        { en: "nature", uz: "tabiat" },
        { en: "opportunity", uz: "imkoniyat" },
        { en: "practice", uz: "mashq qilmoq" },
        { en: "question", uz: "savol" },
        { en: "reason", uz: "sabab" },
        { en: "success", uz: "muvaffaqiyat" },
        { en: "technology", uz: "texnologiya" },
        { en: "understand", uz: "tushunmoq" },
        { en: "vacation", uz: "ta'til" },
        { en: "weather", uz: "ob-havo" },
        { en: "achieve", uz: "erishmoq" },
        { en: "benefit", uz: "foyda" },
        { en: "challenge", uz: "qiyinchilik" },
        { en: "develop", uz: "rivojlantirmoq" },
        { en: "environment", uz: "muhit" },
        { en: "fashion", uz: "moda" },
        { en: "goal", uz: "maqsad" },
        { en: "habit", uz: "odat" },
        { en: "improve", uz: "yaxshilamoq" },
        { en: "job", uz: "ish" },
        { en: "knowledge", uz: "bilim" },
        { en: "learn", uz: "o'rganmoq" },
        { en: "market", uz: "bozor" },
        { en: "necessary", uz: "zarur" },
        { en: "opinion", uz: "fikr" },
        { en: "progress", uz: "taraqqiyot" },
        { en: "quality", uz: "sifat" },
        { en: "research", uz: "tadqiqot" },
        { en: "society", uz: "jamiyat" },
        { en: "tradition", uz: "an'ana" },
        { en: "useful", uz: "foydali" }
    ],
    b2: [
        { en: "accomplish", uz: "amalga oshirmoq" },
        { en: "analyze", uz: "tahlil qilmoq" },
        { en: "approximately", uz: "taxminan" },
        { en: "attitude", uz: "munosabat" },
        { en: "communicate", uz: "muloqot qilmoq" },
        { en: "consequence", uz: "oqibat" },
        { en: "contribute", uz: "hissa qo'shmoq" },
        { en: "decline", uz: "kamaymoq" },
        { en: "demonstrate", uz: "ko'rsatmoq" },
        { en: "significant", uz: "muhim" },
        { en: "establish", uz: "tashkil qilmoq" },
        { en: "evidence", uz: "dalil" },
        { en: "factor", uz: "omil" },
        { en: "fundamental", uz: "asosiy" },
        { en: "generate", uz: "hosil qilmoq" },
        { en: "implement", uz: "amalga oshirmoq" },
        { en: "indicate", uz: "ko'rsatmoq" },
        { en: "maintain", uz: "saqlamoq" },
        { en: "objective", uz: "maqsad" },
        { en: "perspective", uz: "nuqtai nazar" },
        { en: "potential", uz: "potentsial" },
        { en: "previous", uz: "oldingi" },
        { en: "principle", uz: "printsip" },
        { en: "procedure", uz: "tartib" },
        { en: "require", uz: "talab qilmoq" },
        { en: "resource", uz: "resurs" },
        { en: "strategy", uz: "strategiya" },
        { en: "sufficient", uz: "yetarli" },
        { en: "technique", uz: "texnika" },
        { en: "temporary", uz: "vaqtinchalik" },
        { en: "theory", uz: "nazariya" },
        { en: "transform", uz: "o'zgartirmoq" },
        { en: "undertake", uz: "amalga oshirmoq" },
        { en: "utilize", uz: "foydalanmoq" },
        { en: "vary", uz: "farq qilmoq" },
        { en: "accommodate", uz: "joylashmoq" },
        { en: "acquire", uz: "olmoq" },
        { en: "administration", uz: "boshqaruv" },
        { en: "anticipate", uz: "kutmoq" },
        { en: "arbitrary", uz: "tasodifiy" },
        { en: "assess", uz: "baholamo
            