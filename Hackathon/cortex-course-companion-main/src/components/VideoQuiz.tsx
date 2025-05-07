import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

// DeepSeek API key
const DEEPSEEK_API_KEY = "sk-3bd522d602884865a42ceb1b14a03d09";

interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number | null;  // Index of the correct answer
  userAnswer: number | null;     // Index of the user's answer
  explanation: string;
}

const VideoQuiz = ({ videoId }: { videoId: string | null }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [videoTitle, setVideoTitle] = useState<string | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  // Fetch video title when videoId changes
  useEffect(() => {
    if (!videoId) {
      setVideoTitle(null);
      setQuestions([]);
      setQuizSubmitted(false);
      setScore(null);
      return;
    }

    const fetchVideoTitle = async () => {
      try {
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${videoId}&key=AIzaSyB5DqQd9pKjjNlKwBMx2iC-aiCHJAcPDJ0`
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch video data: ${response.status}`);
        }

        const data = await response.json();
        if (data.items && data.items.length > 0) {
          setVideoTitle(data.items[0].snippet.title);
          setError(null);
        } else {
          throw new Error("Video not found");
        }
      } catch (err) {
        console.error("Error fetching video data:", err);
        setError("Failed to fetch video information. Please try again later.");
      }
    };

    fetchVideoTitle();
  }, [videoId]);

  const generateQuestions = async () => {
    if (!videoId || !videoTitle) return;
    
    setIsGenerating(true);
    setError(null);
    setQuizSubmitted(false);
    setScore(null);
    
    try {
      const questions = await callDeepSeekAPI(videoTitle);
      setQuestions(questions);
    } catch (err) {
      console.error("Error generating questions:", err);
      setError("Failed to generate questions. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const callDeepSeekAPI = async (videoTitle: string): Promise<Question[]> => {
    const apiUrl = "https://api.deepseek.com/v1/chat/completions";
    
    const prompt = `Generate 3 multiple-choice questions based on the topic "${videoTitle}". 
    Each question should have 4 options with exactly one correct answer.
    
    The response should be in the following JSON format with no additional text:
    [
      {
        "id": 1,
        "text": "Question text here",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": 0,
        "explanation": "Brief explanation of why the answer is correct"
      },
      ...
    ]
    
    Where "correctAnswer" is the index of the correct option (0-3).
    Make the questions test understanding of key concepts related to "${videoTitle}".`;
    
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 20000); // 20-second timeout
      
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${DEEPSEEK_API_KEY}`
        },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.3,
          max_tokens: 800,
          response_format: { type: "json_object" }
        }),
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw new Error(`API call failed with status: ${response.status}`);
      }
      
      const data = await response.json();
      const content = data.choices[0].message.content;
      
      // Parse the JSON response
      try {
        const parsedQuestions = JSON.parse(content);
        // Ensure we have an array and add userAnswer property
        if (Array.isArray(parsedQuestions)) {
          return parsedQuestions.map(q => ({
            ...q,
            userAnswer: null
          }));
        }
        
        // If the response has a "questions" field, use that
        if (parsedQuestions.questions && Array.isArray(parsedQuestions.questions)) {
          return parsedQuestions.questions.map(q => ({
            ...q,
            userAnswer: null
          }));
        }
        
        throw new Error("Invalid response format");
      } catch (error) {
        console.error("Failed to parse questions:", error);
        throw new Error("Failed to parse questions from the API response");
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        console.error("DeepSeek API call timed out");
        throw new Error("API request timed out. Please try again.");
      }
      console.error("DeepSeek API call failed:", error);
      throw error;
    }
  };

  const evaluateAnswers = async () => {
    if (questions.some(q => q.userAnswer === null)) {
      setError("Please answer all questions before submitting.");
      return;
    }
    
    setIsEvaluating(true);
    setError(null);
    
    try {
      // Calculate score
      let correctCount = 0;
      const evaluatedQuestions = questions.map(question => {
        const isCorrect = question.userAnswer === question.correctAnswer;
        if (isCorrect) correctCount++;
        return question;
      });
      
      setQuestions(evaluatedQuestions);
      setScore(correctCount);
      setQuizSubmitted(true);
    } catch (err) {
      console.error("Error evaluating answers:", err);
      setError("Failed to evaluate answers. Please try again.");
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleAnswerSelection = (questionId: number, optionIndex: number) => {
    if (quizSubmitted) return; // Prevent changing answers after submission
    
    setQuestions(prevQuestions => 
      prevQuestions.map(q => 
        q.id === questionId 
          ? { ...q, userAnswer: optionIndex } 
          : q
      )
    );
  };

  const resetQuiz = () => {
    setQuestions([]);
    setQuizSubmitted(false);
    setScore(null);
    setError(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ask Me a Question</CardTitle>
        <CardDescription>
          Test your understanding with quiz questions about this video
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        {!videoId ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">Please select a video to generate questions</p>
          </div>
        ) : questions.length === 0 ? (
          <div className="text-center py-8">
            <Button 
              onClick={generateQuestions} 
              disabled={isGenerating || !videoTitle}
              size="lg"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating questions...
                </>
              ) : (
                "Generate Quiz Questions"
              )}
            </Button>
          </div>
        ) : (
          <>
            <div className="space-y-6">
              {questions.map((question, index) => (
                <div key={question.id} className="border rounded-lg p-4">
                  <div className="flex items-start gap-2 mb-3">
                    <div className="bg-muted rounded-full h-6 w-6 flex items-center justify-center text-sm">
                      {index + 1}
                    </div>
                    <div className="font-medium">{question.text}</div>
                  </div>
                  
                  <RadioGroup 
                    value={question.userAnswer?.toString() || ""} 
                    className="ml-8 space-y-2"
                    onValueChange={(value) => handleAnswerSelection(question.id, parseInt(value))}
                  >
                    {question.options.map((option, optionIndex) => (
                      <div key={optionIndex} className="flex items-center gap-2">
                        <RadioGroupItem 
                          value={optionIndex.toString()} 
                          id={`q${question.id}-option${optionIndex}`} 
                          disabled={quizSubmitted}
                        />
                        <Label 
                          htmlFor={`q${question.id}-option${optionIndex}`}
                          className={`
                            ${quizSubmitted && question.correctAnswer === optionIndex ? 'text-green-600 font-medium' : ''}
                            ${quizSubmitted && question.userAnswer === optionIndex && question.correctAnswer !== optionIndex ? 'text-red-600 line-through' : ''}
                          `}
                        >
                          {option}
                          {quizSubmitted && question.correctAnswer === optionIndex && (
                            <CheckCircle className="inline ml-1 h-4 w-4 text-green-600" />
                          )}
                          {quizSubmitted && question.userAnswer === optionIndex && question.correctAnswer !== optionIndex && (
                            <XCircle className="inline ml-1 h-4 w-4 text-red-600" />
                          )}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                  
                  {quizSubmitted && (
                    <div className="ml-8 mt-2 text-sm bg-muted p-2 rounded">
                      <span className="font-medium">Explanation: </span>
                      {question.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            {quizSubmitted ? (
              <div className="mt-6 text-center">
                <div className="text-xl font-bold mb-4">
                  Your Score: {score} out of {questions.length} 
                  ({Math.round((score! / questions.length) * 100)}%)
                </div>
                <Button onClick={resetQuiz}>Try Again</Button>
              </div>
            ) : (
              <div className="mt-6 text-center">
                <Button 
                  onClick={evaluateAnswers} 
                  disabled={isEvaluating || questions.some(q => q.userAnswer === null)}
                  size="lg"
                >
                  {isEvaluating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Checking answers...
                    </>
                  ) : (
                    "Submit Answers"
                  )}
                </Button>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default VideoQuiz; 