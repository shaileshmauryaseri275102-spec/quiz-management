require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');
const Question = require('./models/Question');

const categoriesData = [
  { title: "English", desc: "Basic grammar and vocabulary." },
  { title: "Math", desc: "Quantitative aptitude and algebra." },
  { title: "General Knowledge", desc: "Current affairs and world facts." },
  { title: "Computer Fundamentals", desc: "Hardware, software, and networking basics." },
  { title: "C Programming", desc: "Core C concepts and logic." },
  { title: "Python", desc: "Python scripting and data structures." },
  { title: "Java", desc: "Object-oriented programming in Java." }
];

const actualQuestions = {
  "English": [
    { q: "What is the synonym of 'Abundant'?", opts: ["Scarce", "Plentiful", "Rare", "Empty"], ans: 1 },
    { q: "What is the antonym of 'Transparent'?", opts: ["Clear", "Lucid", "Opaque", "Translucent"], ans: 2 },
    { q: "What is the plural form of 'Sheep'?", opts: ["Sheeps", "Sheep", "Sheepes", "Ship"], ans: 1 },
    { q: "What is the meaning of the idiom 'Break the ice'?", opts: ["To freeze water", "To destroy something", "To start a conversation", "To cause an accident"], ans: 2 },
    { q: "Identify the noun in the sentence: 'The red car is fast.'", opts: ["red", "car", "is", "fast"], ans: 1 },
    { q: "What is the past tense of 'Go'?", opts: ["Goed", "Gone", "Went", "Going"], ans: 2 },
    { q: "Choose the correctly spelled word.", opts: ["Occurence", "Occurrence", "Ocurence", "Occurrance"], ans: 1 },
    { q: "A person who writes books is called an:", opts: ["Editor", "Author", "Publisher", "Illustrator"], ans: 1 },
    { q: "What is the synonym of 'Vast'?", opts: ["Tiny", "Small", "Huge", "Narrow"], ans: 2 },
    { q: "What is the antonym of 'Arrive'?", opts: ["Reach", "Stay", "Depart", "Come"], ans: 2 },
    { q: "Identify the adjective: 'She wore a beautiful dress.'", opts: ["She", "wore", "beautiful", "dress"], ans: 2 },
    { q: "What is the meaning of 'Piece of cake'?", opts: ["A delicious dessert", "Something very easy", "A difficult task", "A small portion"], ans: 1 },
    { q: "'I _____ playing tennis.'", opts: ["is", "am", "are", "be"], ans: 1 },
    { q: "What is the plural of 'Child'?", opts: ["Childs", "Childrens", "Children", "Childes"], ans: 2 },
    { q: "What is the opposite of 'Ancient'?", opts: ["Old", "Antique", "Modern", "Historic"], ans: 2 },
    { q: "Identify the pronoun: 'He is going to the store.'", opts: ["going", "store", "is", "He"], ans: 3 },
    { q: "'She has been living here _____ 2010.'", opts: ["for", "since", "from", "in"], ans: 1 },
    { q: "What is the synonym of 'Diligent'?", opts: ["Lazy", "Careless", "Hardworking", "Slow"], ans: 2 },
    { q: "What is the antonym of 'Timid'?", opts: ["Shy", "Bold", "Fearful", "Quiet"], ans: 1 },
    { q: "What is the meaning of the idiom 'Bite the bullet'?", opts: ["To eat quickly", "To get angry", "To face a difficult situation", "To be quiet"], ans: 2 }
  ],
  "Math": [
    { q: "What is the result of 15 + 27?", opts: ["40", "41", "42", "43"], ans: 2 },
    { q: "What is 8 x 9?", opts: ["72", "64", "81", "56"], ans: 0 },
    { q: "What is the square root of 144?", opts: ["10", "12", "14", "16"], ans: 1 },
    { q: "What is 50% of 200?", opts: ["50", "100", "150", "200"], ans: 1 },
    { q: "What is the value of 3 cubed?", opts: ["9", "18", "27", "81"], ans: 2 },
    { q: "What is 120 divided by 5?", opts: ["20", "22", "24", "26"], ans: 2 },
    { q: "Which of the following is a prime number?", opts: ["4", "6", "9", "11"], ans: 3 },
    { q: "What is the approximate value of Pi?", opts: ["2.14", "3.14", "4.14", "5.14"], ans: 1 },
    { q: "What is 15% of 60?", opts: ["6", "9", "12", "15"], ans: 1 },
    { q: "What is the Least Common Multiple (LCM) of 4 and 6?", opts: ["12", "24", "10", "2"], ans: 0 },
    { q: "What is the area of a rectangle with length 4 and width 2?", opts: ["6", "8", "10", "12"], ans: 1 },
    { q: "What is 100 - 45?", opts: ["45", "55", "65", "75"], ans: 1 },
    { q: "What is the sum of angles in a triangle?", opts: ["90 degrees", "180 degrees", "270 degrees", "360 degrees"], ans: 1 },
    { q: "What is 7 x 6?", opts: ["36", "40", "42", "48"], ans: 2 },
    { q: "Solve for x: 2x = 10", opts: ["2", "4", "5", "8"], ans: 2 },
    { q: "What is the average of 2, 4, and 6?", opts: ["3", "4", "5", "6"], ans: 1 },
    { q: "What is 1/2 + 1/4?", opts: ["1/4", "1/2", "3/4", "1"], ans: 2 },
    { q: "What is 9 squared?", opts: ["18", "27", "81", "99"], ans: 2 },
    { q: "What do you call a polygon with 5 sides?", opts: ["Hexagon", "Octagon", "Pentagon", "Triangle"], ans: 2 },
    { q: "What is 200 / 25?", opts: ["4", "6", "8", "10"], ans: 2 }
  ],
  "General Knowledge": [
    { q: "What is the capital of France?", opts: ["London", "Berlin", "Madrid", "Paris"], ans: 3 },
    { q: "Which is the largest planet in our solar system?", opts: ["Mars", "Venus", "Jupiter", "Saturn"], ans: 2 },
    { q: "Who painted the Mona Lisa?", opts: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"], ans: 2 },
    { q: "Which is the smallest continent by land area?", opts: ["Europe", "Antarctica", "Australia", "South America"], ans: 2 },
    { q: "What is the chemical symbol for Water?", opts: ["Wa", "H2O", "O2", "HO"], ans: 1 },
    { q: "What is the hardest natural substance on Earth?", opts: ["Gold", "Iron", "Diamond", "Platinum"], ans: 2 },
    { q: "Which is the largest mammal?", opts: ["Elephant", "Giraffe", "Blue Whale", "Polar Bear"], ans: 2 },
    { q: "What is the highest mountain peak in the world?", opts: ["K2", "Mount Kilimanjaro", "Mount Everest", "Mount Fuji"], ans: 2 },
    { q: "Who is credited with inventing the practical incandescent light bulb?", opts: ["Nikola Tesla", "Alexander Graham Bell", "Thomas Edison", "Albert Einstein"], ans: 2 },
    { q: "How many continents are there on Earth?", opts: ["5", "6", "7", "8"], ans: 2 },
    { q: "The Sun rises in the...", opts: ["North", "South", "East", "West"], ans: 2 },
    { q: "Who was the first person to walk on the moon?", opts: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "Michael Collins"], ans: 1 },
    { q: "Which planet is closest to the Sun?", opts: ["Venus", "Earth", "Mars", "Mercury"], ans: 3 },
    { q: "Which is generally considered the longest river in the world?", opts: ["Amazon", "Yangtze", "Nile", "Mississippi"], ans: 2 },
    { q: "Which planet is known as the Red Planet?", opts: ["Jupiter", "Venus", "Mars", "Saturn"], ans: 2 },
    { q: "What is the fastest land animal?", opts: ["Lion", "Leopard", "Cheetah", "Horse"], ans: 2 },
    { q: "What is the characteristic cry of a lion called?", opts: ["Bark", "Roar", "Neigh", "Meow"], ans: 1 },
    { q: "How many colors are there in a standard rainbow?", opts: ["5", "6", "7", "8"], ans: 2 },
    { q: "What is the primary diet of a Giant Panda?", opts: ["Eucalyptus", "Meat", "Bamboo", "Fish"], ans: 2 },
    { q: "Rome is the capital of which country?", opts: ["Greece", "Spain", "Italy", "France"], ans: 2 }
  ],
  "Computer Fundamentals": [
    { q: "Which component is considered the 'brain' of a computer?", opts: ["RAM", "Hard Drive", "CPU", "Motherboard"], ans: 2 },
    { q: "What does RAM stand for?", opts: ["Random Access Memory", "Read Access Memory", "Run Access Memory", "Rate Access Memory"], ans: 0 },
    { q: "How many bits make up 1 Byte?", opts: ["4", "8", "16", "32"], ans: 1 },
    { q: "An Operating System is an example of:", opts: ["Application Software", "System Software", "Hardware", "Firmware"], ans: 1 },
    { q: "Who is known as the Father of Computing?", opts: ["Alan Turing", "Charles Babbage", "Bill Gates", "Steve Jobs"], ans: 1 },
    { q: "Which of the following is NOT an input device?", opts: ["Keyboard", "Mouse", "Monitor", "Scanner"], ans: 2 },
    { q: "What does LAN stand for?", opts: ["Local Area Network", "Large Area Network", "Logical Area Network", "Line Area Network"], ans: 0 },
    { q: "What does WWW stand for?", opts: ["World Wide Web", "World Web Wide", "Wide World Web", "Web World Wide"], ans: 0 },
    { q: "What does URL stand for?", opts: ["Uniform Resource Locator", "Universal Resource Locator", "Uniform Reference Link", "Universal Reference Link"], ans: 0 },
    { q: "A keyboard is a type of:", opts: ["Output Device", "Storage Device", "Input Device", "Processing Device"], ans: 2 },
    { q: "Printed output from a computer is called a:", opts: ["Soft Copy", "Hard Copy", "Dry Copy", "Paper Copy"], ans: 1 },
    { q: "1 Kilobyte (KB) is equal to how many Bytes?", opts: ["1000", "1024", "1048", "1056"], ans: 1 },
    { q: "What is the standard keyboard shortcut to copy text?", opts: ["Ctrl + P", "Ctrl + V", "Ctrl + C", "Ctrl + X"], ans: 2 },
    { q: "The main circuit board of a computer is called the:", opts: ["CPU", "GPU", "Motherboard", "RAM"], ans: 2 },
    { q: "What does GUI stand for?", opts: ["Graphical User Interface", "General User Interface", "Global User Interface", "Graphics Utility Interface"], ans: 0 },
    { q: "What does Wi-Fi generally stand for?", opts: ["Wireless Fiber", "Wireless Fidelity", "Wireless Finish", "Wired Fidelity"], ans: 1 },
    { q: "Which of these is volatile (temporary) memory?", opts: ["ROM", "Hard Drive", "SSD", "RAM"], ans: 3 },
    { q: "Who is the primary founder of Microsoft?", opts: ["Steve Jobs", "Mark Zuckerberg", "Bill Gates", "Larry Page"], ans: 2 },
    { q: "Which is considered one of the first general-purpose electronic computers?", opts: ["Macintosh", "IBM PC", "ENIAC", "UNIVAC"], ans: 2 },
    { q: "What does PDF stand for?", opts: ["Portable Document Format", "Printed Document Format", "Public Document Format", "Portable Data Format"], ans: 0 }
  ],
  "C Programming": [
    { q: "Who developed the C programming language?", opts: ["Bjarne Stroustrup", "James Gosling", "Dennis Ritchie", "Guido van Rossum"], ans: 2 },
    { q: "What is the format specifier for an integer in C?", opts: ["%f", "%c", "%s", "%d"], ans: 3 },
    { q: "What is the typical size of an 'int' in a 32-bit compiler?", opts: ["1 byte", "2 bytes", "4 bytes", "8 bytes"], ans: 2 },
    { q: "Which escape sequence represents a newline?", opts: ["\\t", "\\n", "\\r", "\\b"], ans: 1 },
    { q: "Which loop is guaranteed to execute at least once?", opts: ["for loop", "while loop", "do-while loop", "None of these"], ans: 2 },
    { q: "Which function is used to print text to the screen in standard C?", opts: ["print()", "cout", "printf()", "console.log()"], ans: 2 },
    { q: "In C, array indices start at:", opts: ["0", "1", "-1", "Depends on compilation"], ans: 0 },
    { q: "Which symbol acts as the address-of operator in C?", opts: ["*", "&&", "&", "%"], ans: 2 },
    { q: "Which symbol is used to declare a pointer variable?", opts: ["&", "*", "->", "."], ans: 1 },
    { q: "What is the typical return type of the main() function in C?", opts: ["void", "float", "char", "int"], ans: 3 },
    { q: "Which operator is used for Logical AND in C?", opts: ["&", "&&", "||", "AND"], ans: 1 },
    { q: "The 'break' statement is primarily used to:", opts: ["Exit a function", "Skip an iteration", "Exit a loop or switch", "End the program"], ans: 2 },
    { q: "How do you write a single-line comment in modern C?", opts: ["/* comment */", "// comment", "# comment", "<!-- comment -->"], ans: 1 },
    { q: "Which is the equality relational operator in C?", opts: ["=", "==", "===", "!="], ans: 1 },
    { q: "Which of the following is NOT a valid variable name in C?", opts: ["my_var", "_var", "1var", "var1"], ans: 2 },
    { q: "Which library function finds the length of a string?", opts: ["strsize()", "length()", "strlen()", "strlength()"], ans: 2 },
    { q: "What is the standard file extension for C source code?", opts: [" .cpp", ".cs", ".class", ".c"], ans: 3 },
    { q: "Which keyword is used to define a constant value?", opts: ["constant", "#define", "const", "final"], ans: 2 },
    { q: "Which function is typically used to read formatted input from the keyboard?", opts: ["printf()", "scanf()", "gets()", "read()"], ans: 1 },
    { q: "What is a void function?", opts: ["A function that returns 0", "A function that has no body", "A function that returns nothing", "An error"], ans: 2 }
  ],
  "Python": [
    { q: "Who created Python?", opts: ["Dennis Ritchie", "James Gosling", "Guido van Rossum", "Brendan Eich"], ans: 2 },
    { q: "What is the correct file extension for Python files?", opts: [".pt", ".pyth", ".py", ".pyt"], ans: 2 },
    { q: "Which keyword is used to create a function in Python?", opts: ["function", "def", "create", "func"], ans: 1 },
    { q: "What is the correct way to output text in Python?", opts: ["printf()", "echo", "console.log()", "print()"], ans: 3 },
    { q: "What data type is `[1, 2, 3]` in Python?", opts: ["Tuple", "List", "Dictionary", "Set"], ans: 1 },
    { q: "Which character is used to indicate a single-line comment in Python?", opts: ["//", "/*", "--", "#"], ans: 3 },
    { q: "Which operator is used for exponentiation (power) in Python?", opts: ["^", "**", "exp", "//"], ans: 1 },
    { q: "Which method adds an element to the end of a list?", opts: [".add()", ".insert()", ".append()", ".push()"], ans: 2 },
    { q: "What data type is `(1, 2, 3)` in Python?", opts: ["List", "Tuple", "Array", "Dictionary"], ans: 1 },
    { q: "Which of these is a valid loop in Python?", opts: ["for", "repeat", "do-while", "foreach"], ans: 0 },
    { q: "Which function returns the number of items in a list or string?", opts: ["count()", "size()", "len()", "length()"], ans: 2 },
    { q: "A Python dictionary is a collection of:", opts: ["Ordered items", "Key-Value pairs", "Unique values only", "Indexes"], ans: 1 },
    { q: "Which is NOT a core data type in Python?", opts: ["List", "Dictionary", "Class", "Tuple"], ans: 2 },
    { q: "Which Python collection is immutable (cannot be changed once created)?", opts: ["List", "Set", "Dictionary", "Tuple"], ans: 3 },
    { q: "What does the `type()` function do?", opts: ["Prints a variable", "Returns the data type of an object", "Converts a variable", "Creates a variable"], ans: 1 },
    { q: "What does the `None` keyword indicate in Python?", opts: ["Zero", "False", "A null/empty value", "An error"], ans: 2 },
    { q: "How do you take textual input from a user in Python 3?", opts: ["raw_input()", "get()", "scanf()", "input()"], ans: 3 },
    { q: "Which built-in module is used to generate random numbers?", opts: ["math", "random", "rand", "calc"], ans: 1 },
    { q: "Which function converts a string like '10' into an integer?", opts: ["str()", "float()", "int()", "number()"], ans: 2 },
    { q: "The `self` keyword in Python is used in:", opts: ["Global variables", "Class methods", "While loops", "Lists"], ans: 1 }
  ],
  "Java": [
    { q: "Who developed Java?", opts: ["Microsoft", "Oracle", "Sun Microsystems (James Gosling)", "Apple"], ans: 2 },
    { q: "What is the standard file extension for Java source code?", opts: [".jav", ".java", ".class", ".jv"], ans: 1 },
    { q: "Java is primarily a(n):", opts: ["Procedural Language", "Functional Language", "Object-Oriented Language", "Assembly Language"], ans: 2 },
    { q: "Which keyword is used for a class to inherit from another class?", opts: ["inherits", "implements", "extends", "super"], ans: 2 },
    { q: "What is the size of the primitive type `int` in Java?", opts: ["1 byte", "2 bytes", "4 bytes", "8 bytes"], ans: 2 },
    { q: "What is the standard entry point method of a Java application?", opts: ["start()", "run()", "main()", "init()"], ans: 2 },
    { q: "Which is the root class from which all Java classes inherit implicitly?", opts: ["Main", "Class", "System", "Object"], ans: 3 },
    { q: "Which keyword is used to create a new object in memory?", opts: ["create", "allocate", "new", "object"], ans: 2 },
    { q: "What is the standard way to print output to the console in Java?", opts: ["System.out.print()", "printf()", "console.log()", "print()"], ans: 0 },
    { q: "Which of the following is a primitive data type in Java?", opts: ["String", "Array", "Class", "int"], ans: 3 },
    { q: "How do you find the capacity of a Java array named `arr`?", opts: ["arr.size()", "arr.length()", "arr.length", "len(arr)"], ans: 2 },
    { q: "In Java, a `String` is technically a:", opts: ["Primitive", "Keyword", "Class", "Method"], ans: 2 },
    { q: "Which keyword is used to prevent a class from being inherited?", opts: ["static", "const", "private", "final"], ans: 3 },
    { q: "Which access modifier is the most restrictive?", opts: ["public", "protected", "default", "private"], ans: 3 },
    { q: "Which keyword is used to declare an interface?", opts: ["abstract class", "interface", "implements", "protocol"], ans: 1 },
    { q: "Method overriding in Java is generally associated with:", opts: ["Constructors", "Static methods", "Inheritance (Subclasses)", "Variables"], ans: 2 },
    { q: "What is the default value of a boolean variable defined as a class field?", opts: ["true", "false", "0", "null"], ans: 1 },
    { q: "How is memory generally freed in Java?", opts: ["delete keyword", "free() function", "Garbage Collector", "Manual deallocation"], ans: 2 },
    { q: "Which keyword refers to the current object instance inside a method?", opts: ["current", "self", "this", "super"], ans: 2 },
    { q: "Which block is used to catch an exception?", opts: ["try-catch", "try-except", "throw-catch", "catch-finally"], ans: 0 }
  ]
};

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected. Initiating bulk data seed...');

    for (const cat of categoriesData) {
      // Find or create category
      let category = await Category.findOne({ title: cat.title });
      if (!category) {
        category = await Category.create({ title: cat.title, description: cat.desc });
        console.log(`Created Category: ${cat.title}`);
      } else {
        console.log(`Found Category: ${cat.title}`);
      }

      const existingCount = await Question.countDocuments({ categoryId: category._id });
      const questionsToCreate = 20 - existingCount;

      if (questionsToCreate > 0) {
        const questionsBatch = [];
        const requiredSet = actualQuestions[cat.title] || [];
        
        for (let i = 0; i < requiredSet.length; i++) {
          // If we reach 20 in db, stop.
          if (i >= questionsToCreate) break;
          
          const qData = requiredSet[i];
          questionsBatch.push({
            categoryId: category._id,
            questionText: qData.q,
            options: qData.opts,
            correctAnswer: qData.ans
          });
        }
        
        if (questionsBatch.length > 0) {
          await Question.insertMany(questionsBatch);
          console.log(`Inserted ${questionsBatch.length} new questions into ${cat.title}.`);
        }
      } else {
        console.log(`${cat.title} already has ${existingCount} questions. Skipping.`);
      }
    }

    console.log('--- SEED COMPLETION SUCCESSFUL ---');
    process.exit(0);
  } catch (err) {
    console.error('Data Seeding failed: ', err);
    process.exit(1);
  }
};

seedData();
