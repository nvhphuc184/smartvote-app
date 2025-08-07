"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, ArrowLeft } from 'lucide-react'
import Link from "next/link"

// Mock poll data
const pollData = {
  id: 1,
  title: "Best Programming Language 2024",
  description: "Vote for your favorite programming language this year. This poll will help us understand the current trends in the developer community and guide our technology decisions for upcoming projects.",
  endTime: "2024-12-31 23:59",
  totalVotes: 1247,
  status: "active",
  options: [
    { id: 1, text: "JavaScript", votes: 456 },
    { id: 2, text: "Python", votes: 389 },
    { id: 3, text: "TypeScript", votes: 234 },
    { id: 4, text: "Go", votes: 168 }
  ]
}

export default function VotePage() {
  const [selectedOption, setSelectedOption] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const getTimeRemaining = () => {
    const end = new Date(pollData.endTime)
    const now = new Date()
    const diff = end.getTime() - now.getTime()
    
    if (diff <= 0) return "Poll has ended"
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    
    if (days > 0) return `${days} days, ${hours} hours remaining`
    if (hours > 0) return `${hours} hours, ${minutes} minutes remaining`
    return `${minutes} minutes remaining`
  }

  const handleSubmit = () => {
    if (selectedOption) {
      setIsSubmitted(true)
    }
  }

  if (isSubmitted) {
    return (
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-green-600">Vote Submitted!</CardTitle>
            <CardDescription>
              Thank you for participating in this poll. Your vote has been recorded.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-muted-foreground">
              You can view the results at any time to see how the voting is progressing.
            </p>
            <div className="flex justify-center space-x-2">
              <Button asChild>
                <Link href={`/poll/${pollData.id}/results`}>View Results</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/dashboard">Back to Dashboard</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
        </Button>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <CardTitle className="text-2xl">{pollData.title}</CardTitle>
              <CardDescription className="text-base">
                {pollData.description}
              </CardDescription>
            </div>
            <Badge variant="default">Active</Badge>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-muted-foreground pt-4">
            <div className="flex items-center">
              <Clock className="mr-1 h-4 w-4" />
              {getTimeRemaining()}
            </div>
            <div className="flex items-center">
              <Users className="mr-1 h-4 w-4" />
              {pollData.totalVotes} votes so far
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <Label className="text-base font-medium">Choose your option:</Label>
            <RadioGroup value={selectedOption} onValueChange={setSelectedOption}>
              {pollData.options.map((option) => (
                <div key={option.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                  <RadioGroupItem value={option.id.toString()} id={option.id.toString()} />
                  <Label 
                    htmlFor={option.id.toString()} 
                    className="flex-1 cursor-pointer text-base"
                  >
                    {option.text}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" asChild>
              <Link href="/dashboard">Cancel</Link>
            </Button>
            <Button 
              onClick={handleSubmit}
              disabled={!selectedOption}
            >
              Submit Vote
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
