import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plus,
  MessageCircle,
  ThumbsUp,
  ThumbsDown,
  Search,
  Filter,
  MapPin,
  Clock,
  User,
} from "lucide-react";

interface Question {
  id: string;
  title: string;
  content: string;
  category:
    | "travel"
    | "accommodation"
    | "food"
    | "transport"
    | "culture"
    | "safety";
  location?: string;
  author: string;
  timestamp: Date;
  upvotes: number;
  downvotes: number;
  answers: Answer[];
  tags: string[];
}

interface Answer {
  id: string;
  content: string;
  author: string;
  timestamp: Date;
  upvotes: number;
  downvotes: number;
  isAccepted?: boolean;
}

const QandA = () => {
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: "1",
      title: "Best time to visit Tokyo for cherry blossoms?",
      content:
        "I'm planning a trip to Tokyo and really want to see the cherry blossoms. What's the best time of year and which areas should I visit?",
      category: "travel",
      location: "Tokyo, Japan",
      author: "TravelLover23",
      timestamp: new Date(2024, 2, 15),
      upvotes: 12,
      downvotes: 1,
      tags: ["cherry-blossoms", "tokyo", "spring"],
      answers: [
        {
          id: "a1",
          content:
            "Late March to early May is peak season! Ueno Park and Shinjuku Gyoen are must-visits. Book accommodation early as it gets very crowded.",
          author: "TokyoLocal",
          timestamp: new Date(2024, 2, 16),
          upvotes: 8,
          downvotes: 0,
          isAccepted: true,
        },
        {
          id: "a2",
          content:
            "Don't forget about Chidorigafuchi! It's beautiful at night when they light up the trees.",
          author: "JapanExpert",
          timestamp: new Date(2024, 2, 17),
          upvotes: 5,
          downvotes: 0,
        },
      ],
    },
    {
      id: "2",
      title: "Safe areas to stay in Bangkok as a solo female traveler?",
      content:
        "I'm a 25-year-old woman traveling solo to Bangkok for the first time. Which neighborhoods are safest and have good nightlife?",
      category: "safety",
      location: "Bangkok, Thailand",
      author: "SoloAdventurer",
      timestamp: new Date(2024, 2, 10),
      upvotes: 18,
      downvotes: 0,
      tags: ["solo-travel", "safety", "bangkok", "female-travel"],
      answers: [
        {
          id: "a3",
          content:
            "Sukhumvit area (especially around Asok and Phrom Phong) is very safe and well-connected. Lots of expats and good restaurants!",
          author: "BangkokResident",
          timestamp: new Date(2024, 2, 11),
          upvotes: 15,
          downvotes: 1,
          isAccepted: true,
        },
      ],
    },
    {
      id: "3",
      title: "Budget-friendly food options in Paris?",
      content:
        "Paris seems expensive! Where can I find good, authentic French food that won't break the bank?",
      category: "food",
      location: "Paris, France",
      author: "BudgetBackpacker",
      timestamp: new Date(2024, 2, 8),
      upvotes: 9,
      downvotes: 2,
      tags: ["budget", "food", "paris", "authentic"],
      answers: [],
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newQuestion, setNewQuestion] = useState({
    title: "",
    content: "",
    category: "travel" as const,
    location: "",
    tags: "",
  });

  const categories = [
    { value: "travel", label: "Travel", color: "bg-primary" },
    { value: "accommodation", label: "Accommodation", color: "bg-secondary" },
    { value: "food", label: "Food", color: "bg-accent" },
    { value: "transport", label: "Transport", color: "bg-success" },
    { value: "culture", label: "Culture", color: "bg-warning" },
    { value: "safety", label: "Safety", color: "bg-destructive" },
  ];

  const filteredQuestions = questions.filter((question) => {
    const matchesSearch =
      question.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      question.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      question.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    const matchesCategory =
      selectedCategory === "all" || question.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSubmitQuestion = () => {
    const question: Question = {
      id: Date.now().toString(),
      ...newQuestion,
      author: "You",
      timestamp: new Date(),
      upvotes: 0,
      downvotes: 0,
      answers: [],
      tags: newQuestion.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag),
    };

    setQuestions([question, ...questions]);
    setNewQuestion({
      title: "",
      content: "",
      category: "travel",
      location: "",
      tags: "",
    });
    setIsDialogOpen(false);
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60),
    );

    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return date.toLocaleDateString();
  };

  const getCategoryColor = (category: string) => {
    const cat = categories.find((c) => c.value === category);
    return cat?.color || "bg-muted";
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-black uppercase mb-2 text-foreground">
                Q&A FORUM
              </h1>
              <p className="text-lg font-bold text-muted-foreground">
                GET ANSWERS FROM FELLOW TRAVELERS!
              </p>
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="neo-shadow neo-hover neo-active bg-primary text-primary-foreground border-4 border-foreground font-black uppercase px-6 py-3">
                  <Plus className="h-5 w-5 mr-2" />
                  ASK QUESTION
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg bg-background border-4 border-foreground neo-shadow">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-black uppercase">
                    ASK A QUESTION
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title" className="font-bold uppercase">
                      Question Title
                    </Label>
                    <Input
                      id="title"
                      value={newQuestion.title}
                      onChange={(e) =>
                        setNewQuestion({
                          ...newQuestion,
                          title: e.target.value,
                        })
                      }
                      placeholder="What's your question?"
                      className="border-2 border-foreground neo-shadow font-bold"
                    />
                  </div>

                  <div>
                    <Label htmlFor="content" className="font-bold uppercase">
                      Details
                    </Label>
                    <Textarea
                      id="content"
                      value={newQuestion.content}
                      onChange={(e) =>
                        setNewQuestion({
                          ...newQuestion,
                          content: e.target.value,
                        })
                      }
                      placeholder="Provide more details about your question..."
                      rows={4}
                      className="border-2 border-foreground neo-shadow font-bold"
                    />
                  </div>

                  <div>
                    <Label className="font-bold uppercase">Category</Label>
                    <Select
                      value={newQuestion.category}
                      onValueChange={(value: any) =>
                        setNewQuestion({ ...newQuestion, category: value })
                      }
                    >
                      <SelectTrigger className="border-2 border-foreground neo-shadow font-bold">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="border-2 border-foreground">
                        {categories.map((cat) => (
                          <SelectItem
                            key={cat.value}
                            value={cat.value}
                            className="font-bold uppercase"
                          >
                            {cat.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="location" className="font-bold uppercase">
                      Location (Optional)
                    </Label>
                    <Input
                      id="location"
                      value={newQuestion.location}
                      onChange={(e) =>
                        setNewQuestion({
                          ...newQuestion,
                          location: e.target.value,
                        })
                      }
                      placeholder="e.g., Tokyo, Japan"
                      className="border-2 border-foreground neo-shadow font-bold"
                    />
                  </div>

                  <div>
                    <Label htmlFor="tags" className="font-bold uppercase">
                      Tags (comma separated)
                    </Label>
                    <Input
                      id="tags"
                      value={newQuestion.tags}
                      onChange={(e) =>
                        setNewQuestion({ ...newQuestion, tags: e.target.value })
                      }
                      placeholder="e.g., budget, solo-travel, food"
                      className="border-2 border-foreground neo-shadow font-bold"
                    />
                  </div>

                  <Button
                    onClick={handleSubmitQuestion}
                    className="w-full neo-shadow neo-hover neo-active bg-primary text-primary-foreground border-2 border-foreground font-black uppercase"
                  >
                    POST QUESTION
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-foreground" />
              <Input
                placeholder="SEARCH QUESTIONS..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-2 border-foreground neo-shadow font-bold uppercase placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-foreground" />
              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger className="w-48 border-2 border-foreground neo-shadow font-bold">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-2 border-foreground">
                  <SelectItem value="all" className="font-bold uppercase">
                    ALL CATEGORIES
                  </SelectItem>
                  {categories.map((cat) => (
                    <SelectItem
                      key={cat.value}
                      value={cat.value}
                      className="font-bold uppercase"
                    >
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Questions List */}
        <div className="space-y-6">
          {filteredQuestions.length === 0 ? (
            <Card className="border-4 border-foreground neo-shadow bg-card">
              <CardContent className="p-8 text-center">
                <MessageCircle className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-black uppercase mb-2">
                  NO QUESTIONS FOUND
                </h3>
                <p className="text-muted-foreground font-bold">
                  Try adjusting your search or be the first to ask!
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredQuestions.map((question) => (
              <Card
                key={question.id}
                className="border-4 border-foreground neo-shadow neo-hover bg-card"
              >
                <CardHeader className="pb-4">
                  <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge
                          className={`${getCategoryColor(question.category)} text-white border-2 border-foreground font-black uppercase`}
                        >
                          {question.category}
                        </Badge>
                        {question.location && (
                          <div className="flex items-center gap-1 text-sm text-muted-foreground font-bold">
                            <MapPin className="h-4 w-4" />
                            {question.location}
                          </div>
                        )}
                      </div>
                      <CardTitle className="text-xl font-black uppercase mb-2">
                        {question.title}
                      </CardTitle>
                      <CardDescription className="text-foreground font-bold">
                        {question.content}
                      </CardDescription>

                      {/* Tags */}
                      {question.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {question.tags.map((tag, index) => (
                            <Badge
                              key={index}
                              variant="outline"
                              className="border-2 border-foreground font-bold uppercase text-xs"
                            >
                              #{tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Vote buttons */}
                    <div className="flex flex-col items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-2 border-foreground neo-shadow neo-hover neo-active font-bold"
                      >
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        {question.upvotes}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-2 border-foreground neo-shadow neo-hover neo-active font-bold"
                      >
                        <ThumbsDown className="h-4 w-4 mr-1" />
                        {question.downvotes}
                      </Button>
                    </div>
                  </div>

                  {/* Author and timestamp */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground font-bold">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{question.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{formatTimeAgo(question.timestamp)}</span>
                    </div>
                  </div>
                </CardHeader>

                {/* Answers */}
                {question.answers.length > 0 && (
                  <CardContent className="pt-0">
                    <div className="border-t-2 border-foreground pt-4">
                      <h4 className="font-black uppercase mb-3 text-lg">
                        {question.answers.length} ANSWER
                        {question.answers.length !== 1 ? "S" : ""}
                      </h4>
                      <div className="space-y-4">
                        {question.answers.map((answer) => (
                          <div
                            key={answer.id}
                            className={`p-4 border-2 border-foreground neo-shadow ${answer.isAccepted ? "bg-success/20" : "bg-muted/50"}`}
                          >
                            <div className="flex justify-between items-start mb-2">
                              <div className="flex items-center gap-2">
                                <span className="font-bold">
                                  {answer.author}
                                </span>
                                {answer.isAccepted && (
                                  <Badge className="bg-success text-success-foreground border-2 border-foreground font-black uppercase text-xs">
                                    ✓ ACCEPTED
                                  </Badge>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="font-bold"
                                >
                                  <ThumbsUp className="h-3 w-3 mr-1" />
                                  {answer.upvotes}
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="font-bold"
                                >
                                  <ThumbsDown className="h-3 w-3 mr-1" />
                                  {answer.downvotes}
                                </Button>
                              </div>
                            </div>
                            <p className="font-bold text-foreground mb-2">
                              {answer.content}
                            </p>
                            <span className="text-xs text-muted-foreground font-bold">
                              {formatTimeAgo(answer.timestamp)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default QandA;
