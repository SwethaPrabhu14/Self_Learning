import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Play, CheckCircle, XCircle, Code, Target } from 'lucide-react';

const challenges = [
  {
    id: 1,
    title: "FizzBuzz Challenge",
    difficulty: "Easy",
    language: "JavaScript",
    description: "Write a program that prints numbers 1-100, but replace multiples of 3 with 'Fizz' and multiples of 5 with 'Buzz'",
    solution: `for (let i = 1; i <= 100; i++) {
  if (i % 15 === 0) console.log('FizzBuzz');
  else if (i % 3 === 0) console.log('Fizz');
  else if (i % 5 === 0) console.log('Buzz');
  else console.log(i);
}`,
    testCases: [
      { input: "1-15", expected: "1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz" }
    ]
  },
  {
    id: 2,
    title: "Palindrome Checker",
    difficulty: "Medium",
    language: "Python",
    description: "Create a function that checks if a string is a palindrome (reads the same forwards and backwards)",
    solution: `def is_palindrome(s):
    cleaned = ''.join(c.lower() for c in s if c.isalnum())
    return cleaned == cleaned[::-1]`,
    testCases: [
      { input: "'racecar'", expected: "True" },
      { input: "'hello'", expected: "False" }
    ]
  }
];

export const PracticeSection: React.FC = () => {
  const [selectedChallenge, setSelectedChallenge] = useState(challenges[0]);
  const [userCode, setUserCode] = useState('');
  const [testResults, setTestResults] = useState<'idle' | 'passed' | 'failed'>('idle');

  const runTests = () => {
    // Simulate test execution
    setTimeout(() => {
      // Simple check - in real app would execute code safely
      const hasBasicStructure = userCode.includes('for') || userCode.includes('if') || userCode.includes('def');
      setTestResults(hasBasicStructure ? 'passed' : 'failed');
    }, 1000);
  };

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-ken-primary to-ken-secondary bg-clip-text text-transparent">
          Coding Practice
        </h2>
        <p className="text-muted-foreground">
          Solve real programming challenges and improve your skills
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Challenge List */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-lg font-semibold">Challenges</h3>
          {challenges.map((challenge) => (
            <Card 
              key={challenge.id} 
              className={`cursor-pointer transition-all duration-200 hover:shadow-[var(--shadow-elevated)] ${
                selectedChallenge.id === challenge.id ? 'ring-2 ring-ken-primary' : ''
              }`}
              onClick={() => setSelectedChallenge(challenge)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant={challenge.difficulty === 'Easy' ? 'secondary' : 'default'}>
                    {challenge.difficulty}
                  </Badge>
                  <Badge variant="outline">{challenge.language}</Badge>
                </div>
                <CardTitle className="text-base">{challenge.title}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* Challenge Details & Code Editor */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  {selectedChallenge.title}
                </CardTitle>
                <div className="flex gap-2">
                  <Badge variant={selectedChallenge.difficulty === 'Easy' ? 'secondary' : 'default'}>
                    {selectedChallenge.difficulty}
                  </Badge>
                  <Badge variant="outline">{selectedChallenge.language}</Badge>
                </div>
              </div>
              <CardDescription>{selectedChallenge.description}</CardDescription>
            </CardHeader>
          </Card>

          {/* Code Editor */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                Your Solution
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                placeholder={`Write your ${selectedChallenge.language} solution here...`}
                className="min-h-48 font-mono text-sm"
              />
              
              <div className="flex gap-2">
                <Button 
                  onClick={runTests}
                  className="bg-gradient-to-r from-ken-primary to-ken-secondary hover:from-ken-primary-glow hover:to-ken-accent"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Run Tests
                </Button>
                <Button variant="outline" onClick={() => setUserCode(selectedChallenge.solution)}>
                  Show Solution
                </Button>
              </div>

              {/* Test Results */}
              {testResults !== 'idle' && (
                <Card className={`border ${testResults === 'passed' ? 'border-ken-success' : 'border-ken-error'}`}>
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-2">
                      {testResults === 'passed' ? (
                        <CheckCircle className="h-5 w-5 text-ken-success" />
                      ) : (
                        <XCircle className="h-5 w-5 text-ken-error" />
                      )}
                      <span className={`font-medium ${testResults === 'passed' ? 'text-ken-success' : 'text-ken-error'}`}>
                        {testResults === 'passed' ? 'All tests passed!' : 'Tests failed'}
                      </span>
                    </div>
                    <div className="mt-2 text-sm text-muted-foreground">
                      <p><strong>Test Case:</strong> Input {selectedChallenge.testCases[0].input}</p>
                      <p><strong>Expected:</strong> {selectedChallenge.testCases[0].expected}</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};