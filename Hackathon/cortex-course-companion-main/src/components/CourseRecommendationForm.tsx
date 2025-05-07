import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

interface FormData {
  interests: string;
  goals: string;
  skillLevel: string;
  timeCommitment: string;
}

interface CourseRecommendationFormProps {
  onSubmit: (data: FormData) => void;
  isLoading: boolean;
}

const CourseRecommendationForm = ({ onSubmit, isLoading }: CourseRecommendationFormProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>({
    interests: "",
    goals: "",
    skillLevel: "beginner",
    timeCommitment: "1-3",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.interests.trim() || !formData.goals.trim()) {
      toast({
        title: "Missing information",
        description: "Please tell us about your interests and goals.",
        variant: "destructive",
      });
      return;
    }
    
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
      <div className="space-y-2">
        <Label htmlFor="interests">What topics are you interested in learning?</Label>
        <Textarea
          id="interests"
          name="interests"
          placeholder="E.g., machine learning, web development, graphic design, etc."
          value={formData.interests}
          onChange={handleChange}
          className="resize-none min-h-[100px]"
          required
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="goals">What are your learning goals?</Label>
        <Textarea
          id="goals"
          name="goals"
          placeholder="E.g., career advancement, personal project, academic requirement, etc."
          value={formData.goals}
          onChange={handleChange}
          className="resize-none min-h-[100px]"
          required
        />
      </div>
      
      <div className="space-y-2">
        <Label>What is your current skill level in this area?</Label>
        <RadioGroup
          defaultValue={formData.skillLevel}
          onValueChange={(value) => handleSelectChange("skillLevel", value)}
          className="flex flex-col space-y-1"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="beginner" id="beginner" />
            <Label htmlFor="beginner">Beginner - New to the subject</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="intermediate" id="intermediate" />
            <Label htmlFor="intermediate">Intermediate - Some knowledge</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="advanced" id="advanced" />
            <Label htmlFor="advanced">Advanced - Significant experience</Label>
          </div>
        </RadioGroup>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="timeCommitment">How many hours per week can you commit?</Label>
        <Select 
          defaultValue={formData.timeCommitment} 
          onValueChange={(value) => handleSelectChange("timeCommitment", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select hours per week" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1-3">1-3 hours/week</SelectItem>
            <SelectItem value="4-6">4-6 hours/week</SelectItem>
            <SelectItem value="7-10">7-10 hours/week</SelectItem>
            <SelectItem value="10+">10+ hours/week</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Generating Recommendations...
          </>
        ) : (
          <>
            <div className="ai-icon-pulse"></div>
            Get Course Recommendations
          </>
        )}
      </Button>
    </form>
  );
};

export default CourseRecommendationForm;
