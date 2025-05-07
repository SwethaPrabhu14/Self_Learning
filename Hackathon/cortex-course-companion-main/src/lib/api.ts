import { Course } from "@/components/CourseRecommendations";

// Use environment variable if available, fallback to the provided key
const DEEPSEEK_API_KEY = import.meta.env.VITE_DEEPSEEK_API_KEY || "sk-87f3586217184324871ce1fa6d131955";
const DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions";
const API_TIMEOUT = 8000; // 8 seconds timeout for faster response

// Cache for API responses
const responseCache: Record<string, Course[]> = {};

// Improved fallback courses with better structure
const fallbackCourses: Course[] = [
  {
    id: "1",
    title: "Complete Web Development Bootcamp",
    description: "A comprehensive course covering HTML, CSS, JavaScript, React, and Node.js. Perfect for beginners wanting to build full-stack applications.",
    level: "Beginner",
    duration: "12 weeks",
    rating: 4.8,
    students: "150,000+",
    topics: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    platform: "Udemy",
    reasons: [
      "Comprehensive full-stack curriculum",
      "Project-based learning approach",
      "Covers both frontend and backend technologies",
      "Includes practical real-world exercises"
    ]
  },
  {
    id: "2",
    title: "Machine Learning & Data Science Masterclass",
    description: "Learn the fundamentals of machine learning, data science, and AI applications with Python. Includes hands-on projects and real-world cases.",
    level: "Intermediate",
    duration: "10 weeks",
    rating: 4.7,
    students: "95,000+",
    topics: ["Python", "Machine Learning", "Data Science", "AI"],
    platform: "Coursera",
    reasons: [
      "Practical project-based approach",
      "Covers key ML algorithms and techniques",
      "Includes data visualization and analysis",
      "Provides skills applicable to various industries"
    ]
  },
  {
    id: "3",
    title: "UX/UI Design Professional Certificate",
    description: "Master the principles of user experience design, interface design, and prototyping. Learn industry-standard tools and workflow.",
    level: "Beginner",
    duration: "8 weeks",
    rating: 4.6,
    students: "75,000+",
    topics: ["UX Design", "UI Design", "Figma", "Prototyping"],
    platform: "edX",
    reasons: [
      "Taught by industry professionals",
      "Includes portfolio-building projects",
      "Covers the entire UX/UI design process",
      "Practical assignments with real-world applications"
    ]
  },
  {
    id: "4",
    title: "Advanced JavaScript Programming",
    description: "Take your JavaScript skills to the next level with advanced concepts, patterns, and modern ECMAScript features.",
    level: "Advanced",
    duration: "6 weeks",
    rating: 4.9,
    students: "45,000+",
    topics: ["JavaScript", "ES6+", "Design Patterns", "Performance Optimization"],
    platform: "Frontend Masters",
    reasons: [
      "Covers advanced JavaScript concepts in depth",
      "Teaches professional-level coding patterns",
      "Includes performance optimization techniques",
      "Perfect for experienced developers wanting to level up"
    ]
  }
];

interface FormData {
  interests: string;
  goals: string;
  skillLevel: string;
  timeCommitment: string;
}

// Helper to create a cache key from form data
function createCacheKey(formData: FormData): string {
  return `${formData.interests.slice(0, 50)}_${formData.goals.slice(0, 50)}_${formData.skillLevel}_${formData.timeCommitment}`;
}

// Helper for fast personalized courses when API fails or times out
function getPersonalizedFallbackCourses(formData: FormData): Course[] {
  // Filter courses based on skill level if specified
  let courses = [...fallbackCourses];
  if (formData.skillLevel) {
    const matchingSkillLevelCourses = courses.filter(course => 
      course.level.toLowerCase() === formData.skillLevel.toLowerCase()
    );
    
    if (matchingSkillLevelCourses.length > 0) {
      courses = matchingSkillLevelCourses;
    }
  }
  
  // Sort courses to prioritize those that match interests
  const interests = formData.interests.toLowerCase();
  courses.sort((a, b) => {
    const aMatchesInterests = a.topics.some(topic => interests.includes(topic.toLowerCase()));
    const bMatchesInterests = b.topics.some(topic => interests.includes(topic.toLowerCase()));
    
    if (aMatchesInterests && !bMatchesInterests) return -1;
    if (!aMatchesInterests && bMatchesInterests) return 1;
    return 0;
  });
  
  // Take top 3 courses
  courses = courses.slice(0, 3);
  
  // Add personalization to each course
  return courses.map(course => {
    const personalizedReasons = [...course.reasons];
    
    if (formData.interests) {
      personalizedReasons.push(`Aligned with your interest in ${formData.interests.split(' ').slice(0, 3).join(' ')}...`);
    }
    
    if (formData.goals) {
      personalizedReasons.push(`Helps achieve your goal: ${formData.goals.split(' ').slice(0, 3).join(' ')}...`);
    }
    
    return {
      ...course,
      reasons: personalizedReasons.slice(0, 4) // Keep max 4 reasons
    };
  });
}

export async function getCourseRecommendations(formData: FormData): Promise<Course[]> {
  try {
    // Check cache first
    const cacheKey = createCacheKey(formData);
    if (responseCache[cacheKey]) {
      console.log("Using cached recommendations");
      return responseCache[cacheKey];
    }
    
    console.log("Sending request to DeepSeek API...");
    
    // Use a simplified prompt to get faster responses
    const prompt = generateSimplifiedPrompt(formData);
    
    // Create a promise that will reject after timeout
    const timeoutPromise = new Promise<Response>((_, reject) => {
      setTimeout(() => reject(new Error("API request timed out")), API_TIMEOUT);
    });
    
    // Race the API request against the timeout
    const response = await Promise.race([
      fetch(DEEPSEEK_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${DEEPSEEK_API_KEY}`
        },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages: [
            {
              role: "system",
              content: "You are an educational expert that helps recommend courses. Return only JSON with 3 course recommendations and no explanations."
            },
            {
              role: "user",
              content: prompt
            }
          ],
          temperature: 0.5, // Lower temperature for faster, more consistent responses
          max_tokens: 1000  // Reduced token count for faster responses
        })
      }),
      timeoutPromise
    ]);

    if (!response.ok) {
      console.error(`API request failed with status ${response.status}`);
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    
    // Parse the API response
    const courses = parseResponse(data);
    
    // Cache the response
    responseCache[cacheKey] = courses;
    
    return courses;
  } catch (error) {
    console.error("Error fetching course recommendations:", error);
    console.log("Using fallback course recommendations");
    
    // Get personalized fallback courses
    return getPersonalizedFallbackCourses(formData);
  }
}

// Simplified prompt for faster API response
function generateSimplifiedPrompt(formData: FormData): string {
  return `
    Recommend 3 courses based on:
    - Interests: ${formData.interests}
    - Goals: ${formData.goals}
    - Level: ${formData.skillLevel}
    - Time: ${formData.timeCommitment} hours/week
    
    JSON format:
    [
      {
        "id": "string",
        "title": "string",
        "description": "string (1-2 sentences)",
        "level": "Beginner/Intermediate/Advanced",
        "duration": "string (e.g. '10 weeks')",
        "rating": number (4.0-5.0),
        "students": "string (with + at end)",
        "topics": ["string", "string"],
        "platform": "string",
        "reasons": ["string", "string", "string"]
      }
    ]
  `;
}

function parseResponse(apiResponse: any): Course[] {
  try {
    // Extract the content from the API response
    const content = apiResponse.choices[0]?.message?.content;
    
    if (!content) {
      throw new Error("Invalid API response format");
    }
    
    // Try to parse JSON from the content
    // Extract JSON if the response includes text before/after JSON
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    const jsonString = jsonMatch ? jsonMatch[0] : content;
    
    // Parse the JSON
    const courses = JSON.parse(jsonString);
    
    // Validate and ensure all required properties exist
    return courses.map((course: any) => ({
      id: course.id || String(Math.random().toString(36).substring(2, 9)),
      title: course.title || "Course Title",
      description: course.description || "No description available",
      level: course.level || "Beginner",
      duration: course.duration || "Unknown",
      rating: course.rating || 4.5,
      students: course.students || "Unknown",
      topics: Array.isArray(course.topics) ? course.topics : [],
      platform: course.platform || "Unknown",
      reasons: Array.isArray(course.reasons) ? course.reasons : []
    }));
  } catch (error) {
    console.error("Error parsing API response:", error);
    throw new Error("Failed to parse course recommendations");
  }
} 