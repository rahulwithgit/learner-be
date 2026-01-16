const mongoose = require('mongoose');
const Topic = require('./models/Topic');
const User = require('./models/User');
require('dotenv').config();


const topicsData = [
  {
    name: 'Algorithms',
    subtopics: [
      {
        name: 'Sorting Algorithms',
        leetcodeLink: 'https://leetcode.com/problemset/all/?topicSlugs=sorting',
        youtubeLink: 'https://www.youtube.com/watch?v=PH54YQm5K-8&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop',
        articleLink: 'https://www.geeksforgeeks.org/sorting-algorithms/',
        level: 'EASY'
      },
      {
        name: 'Searching Algorithms',
        leetcodeLink: 'https://leetcode.com/problemset/all/?topicSlugs=binary-search',
        youtubeLink: 'https://www.youtube.com/watch?v=VA9m_l6LpwI&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop',
        articleLink: 'https://www.geeksforgeeks.org/searching-algorithms/',
        level: 'EASY'
      },
      {
        name: 'Dynamic Programming',
        leetcodeLink: 'https://leetcode.com/problemset/all/?topicSlugs=dynamic-programming',
        youtubeLink: 'https://www.youtube.com/watch?v=ntCGbPMeqgg&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop',
        articleLink: 'https://www.geeksforgeeks.org/dynamic-programming/',
        level: 'MEDIUM'
      },
      {
        name: 'Greedy Algorithms',
        leetcodeLink: 'https://leetcode.com/problemset/all/?topicSlugs=greedy',
        youtubeLink: 'https://www.youtube.com/watch?v=HZOUwX-FSg0&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop',
        articleLink: 'https://www.geeksforgeeks.org/greedy-algorithms/',
        level: 'MEDIUM'
      },
      {
        name: 'Divide and Conquer',
        leetcodeLink: 'https://leetcode.com/problemset/all/?topicSlugs=divide-and-conquer',
        youtubeLink: 'https://www.youtube.com/watch?v=2Rr2t9fcrZ0&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop',
        articleLink: 'https://www.geeksforgeeks.org/divide-and-conquer/',
        level: 'MEDIUM'
      },
      {
        name: 'Backtracking',
        leetcodeLink: 'https://leetcode.com/problemset/all/?topicSlugs=backtracking',
        youtubeLink: 'https://www.youtube.com/watch?v=uyetDh-DyDg&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop',
        articleLink: 'https://www.geeksforgeeks.org/backtracking-algorithms/',
        level: 'HARD'
      }
    ]
  },
  {
    name: 'Data Structures',
    subtopics: [
      {
        name: 'Arrays',
        leetcodeLink: 'https://leetcode.com/problemset/all/?topicSlugs=array',
        youtubeLink: 'https://www.youtube.com/watch?v=n60Dn0UsbEk&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop',
        articleLink: 'https://www.geeksforgeeks.org/array-data-structure/',
        level: 'EASY'
      },
      {
        name: 'Linked Lists',
        leetcodeLink: 'https://leetcode.com/problemset/all/?topicSlugs=linked-list',
        youtubeLink: 'https://www.youtube.com/watch?v=oAja8-Ulz6o&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop',
        articleLink: 'https://www.geeksforgeeks.org/data-structures/linked-list/',
        level: 'MEDIUM'
      },
      {
        name: 'Stacks',
        leetcodeLink: 'https://leetcode.com/problemset/all/?topicSlugs=stack',
        youtubeLink: 'https://www.youtube.com/watch?v=JvuaAgDar1c&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop',
        articleLink: 'https://www.geeksforgeeks.org/stack-data-structure/',
        level: 'MEDIUM'
      },
      {
        name: 'Queues',
        leetcodeLink: 'https://leetcode.com/problemset/all/?topicSlugs=queue',
        youtubeLink: 'https://www.youtube.com/watch?v=va_6RmSrKCg&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop',
        articleLink: 'https://www.geeksforgeeks.org/queue-data-structure/',
        level: 'MEDIUM'
      },
      {
        name: 'Trees',
        leetcodeLink: 'https://leetcode.com/problemset/all/?topicSlugs=tree',
        youtubeLink: 'https://www.youtube.com/watch?v=5NiXlPrLslg&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop',
        articleLink: 'https://www.geeksforgeeks.org/binary-tree-data-structure/',
        level: 'HARD'
      },
      {
        name: 'Graphs',
        leetcodeLink: 'https://leetcode.com/problemset/all/?topicSlugs=graph',
        youtubeLink: 'https://www.youtube.com/watch?v=5hPfm_uqXmw&list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop',
        articleLink: 'https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/',
        level: 'HARD'
      }
    ]
  },
  {
    name: 'Databases',
    subtopics: [
      {
        name: 'SQL Basics',
        leetcodeLink: 'https://leetcode.com/problemset/database/',
        youtubeLink: 'https://www.youtube.com/watch?v=5OdVJiiNqWk',
        articleLink: 'https://www.geeksforgeeks.org/sql-tutorial/',
        level: 'EASY'
      },
      {
        name: 'Normalization',
        youtubeLink: 'https://www.youtube.com/watch?v=GFQaEYEc8_8',
        articleLink: 'https://www.geeksforgeeks.org/normalization-in-dbms/',
        level: 'MEDIUM'
      },
      {
        name: 'Indexing',
        youtubeLink: 'https://www.youtube.com/watch?v=-qNSXK7s7_w',
        articleLink: 'https://www.geeksforgeeks.org/indexing-in-databases-set-1/',
        level: 'MEDIUM'
      }
    ]
  },
  {
    name: 'Machine Learning',
    subtopics: [
      {
        name: 'Linear Regression',
        youtubeLink: 'https://www.youtube.com/watch?v=zPG4NjIkCjc',
        articleLink: 'https://www.geeksforgeeks.org/ml-linear-regression/',
        level: 'EASY'
      },
      {
        name: 'Neural Networks',
        youtubeLink: 'https://www.youtube.com/watch?v=aircAruvnKk',
        articleLink: 'https://www.geeksforgeeks.org/introduction-to-neural-networks/',
        level: 'HARD'
      }
    ]
  },
  {
    name: 'Operating Systems',
    subtopics: [
      {
        name: 'Process Management',
        youtubeLink: 'https://www.youtube.com/watch?v=Or3wA3Xf6HU',
        articleLink: 'https://www.geeksforgeeks.org/operating-systems/',
        level: 'MEDIUM'
      },
      {
        name: 'Memory Management',
        youtubeLink: 'https://www.youtube.com/watch?v=qdkxXgD2t-M',
        articleLink: 'https://www.geeksforgeeks.org/operating-system-memory-management/',
        level: 'HARD'
      }
    ]
  },
  {
    name: 'Networks',
    subtopics: [
      {
        name: 'TCP/IP',
        youtubeLink: 'https://www.youtube.com/watch?v=PpsEaqJV_A0',
        articleLink: 'https://www.geeksforgeeks.org/tcp-ip-model/',
        level: 'MEDIUM'
      },
      {
        name: 'HTTP/HTTPS',
        youtubeLink: 'https://www.youtube.com/watch?v=iYM2zFP3Zn0',
        articleLink: 'https://www.geeksforgeeks.org/http-full-form/',
        level: 'EASY'
      }
    ]
  },
  {
    name: 'Mathematics',
    subtopics: [
      {
        name: 'Number Theory',
        leetcodeLink: 'https://leetcode.com/problemset/all/?topicSlugs=math',
        youtubeLink: 'https://www.youtube.com/watch?v=19SW3P_PaQA',
        articleLink: 'https://www.geeksforgeeks.org/number-theory/',
        level: 'MEDIUM'
      },
      {
        name: 'Combinatorics',
        leetcodeLink: 'https://leetcode.com/problemset/all/?topicSlugs=combinatorics',
        youtubeLink: 'https://www.youtube.com/watch?v=Zc54gFhdpLA',
        articleLink: 'https://www.geeksforgeeks.org/combinatorics-gq/',
        level: 'HARD'
      }
    ]
  },
  {
    name: 'Software Engineering',
    subtopics: [
      {
        name: 'Design Patterns',
        youtubeLink: 'https://www.youtube.com/watch?v=v9ejT8FO-7I',
        articleLink: 'https://www.geeksforgeeks.org/software-design-patterns/',
        level: 'MEDIUM'
      },
      {
        name: 'System Design',
        youtubeLink: 'https://www.youtube.com/watch?v=UzLMhqg3WcY',
        articleLink: 'https://www.geeksforgeeks.org/system-design-tutorial/',
        level: 'HARD'
      }
    ]
  },
  {
    name: 'Web Development',
    subtopics: [
      {
        name: 'HTML/CSS',
        youtubeLink: 'https://www.youtube.com/watch?v=qz0aGYrrlhU',
        articleLink: 'https://www.geeksforgeeks.org/web-development/',
        level: 'EASY'
      },
      {
        name: 'JavaScript',
        leetcodeLink: 'https://leetcode.com/problemset/all/?topicSlugs=javascript',
        youtubeLink: 'https://www.youtube.com/watch?v=W6NZfCO5SIk',
        articleLink: 'https://www.geeksforgeeks.org/javascript/',
        level: 'MEDIUM'
      },
      {
        name: 'React',
        youtubeLink: 'https://www.youtube.com/watch?v=SqcY0GlETPk',
        articleLink: 'https://www.geeksforgeeks.org/reactjs-tutorials/',
        level: 'MEDIUM'
      }
    ]
  },
  {
    name: 'Cloud Computing',
    subtopics: [
      {
        name: 'AWS Basics',
        youtubeLink: 'https://www.youtube.com/watch?v=ulprqHHWlng',
        articleLink: 'https://www.geeksforgeeks.org/introduction-to-amazon-web-services/',
        level: 'EASY'
      },
      {
        name: 'Docker',
        youtubeLink: 'https://www.youtube.com/watch?v=fqMOX6JJhGo',
        articleLink: 'https://www.geeksforgeeks.org/docker/',
        level: 'MEDIUM'
      },
      {
        name: 'Kubernetes',
        youtubeLink: 'https://www.youtube.com/watch?v=PH-2FfFD2PU',
        articleLink: 'https://www.geeksforgeeks.org/kubernetes/',
        level: 'HARD'
      }
    ]
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/dsa-sheet', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing topics
    await Topic.deleteMany({});
    console.log('Cleared existing topics');

    // Insert topics
    await Topic.insertMany(topicsData);
    console.log('Seeded topics successfully');

    // Create default test user if it doesn't exist
    const existingUser = await User.findOne({ email: 'test@example.com' });
    if (!existingUser) {
      const testUser = new User({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123'
      });
      await testUser.save();
      console.log('Created default test user:');
      console.log('  Email: test@example.com');
      console.log('  Password: password123');
    } else {
      console.log('Default test user already exists');
    }

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

