"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Clock, Users, ArrowLeft, RefreshCw } from 'lucide-react'
import Link from "next/link"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from "recharts"

// Mock poll data
const pollData = {
  id: 1,
  title: "Best Programming Language 2024",
  description: "Vote for your favorite programming language this year. This poll will help us understand the current trends in the developer community.",
  endTime: "2024-12-31 23:59",
  totalVotes: 1247,
  status: "active",
  options: [
    { id: 1, text: "JavaScript", votes: 456, color: "#3b82f6" },
    { id: 2, text: "Python", votes: 389, color: "#10b981" },
    { id: 3, text: "TypeScript", votes: 234, color: "#f59e0b" },
    { id: 4, text: "Go", votes: 168, color: "#ef4444" }
  ]
}

const chartConfig = {
  votes: {
    label: "Votes",
  },
  javascript: {
    label: "JavaScript",
    color: "#3b82f6",
  },
  python: {
    label: "Python",
    color: "#10b981",
  },
  typescript: {
    label: "TypeScript",
    color: "#f59e0b",
  },
  go: {
    label: "Go",
    color: "#ef4444",
  },
}

export default function ResultsPage() {
  const getTimeRemaining = () => {
    const end = new Date(pollData.endTime)
    const now = new Date()
    const diff = end.getTime() - now.getTime()
    
    if (diff <= 0) return "Poll has ended"
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    
    if (days > 0) return `${days} days, ${hours} hours remaining`
    return `${hours} hours remaining`
  }

  const getPercentage = (votes: number) => {
    return ((votes / pollData.totalVotes) * 100).toFixed(1)
  }

  const pieData = pollData.options.map(option => ({
    name: option.text,
    value: option.votes,
    fill: option.color
  }))

  const barData = pollData.options.map(option => ({
    name: option.text,
    votes: option.votes,
    fill: option.color
  }))

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
        </Button>
        <Button variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      <div className="space-y-6">
        {/* Poll Info */}
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <CardTitle className="text-2xl">{pollData.title}</CardTitle>
                <CardDescription className="text-base">
                  {pollData.description}
                </CardDescription>
              </div>
              <Badge variant={pollData.status === 'active' ? 'default' : 'secondary'}>
                {pollData.status}
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-muted-foreground pt-4">
              <div className="flex items-center">
                <Clock className="mr-1 h-4 w-4" />
                {getTimeRemaining()}
              </div>
              <div className="flex items-center">
                <Users className="mr-1 h-4 w-4" />
                {pollData.totalVotes} total votes
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Charts */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Vote Distribution</CardTitle>
              <CardDescription>Pie chart showing vote percentages</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Vote Count</CardTitle>
              <CardDescription>Bar chart showing total votes per option</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="votes" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Results */}
        <Card>
          <CardHeader>
            <CardTitle>Detailed Results</CardTitle>
            <CardDescription>Vote breakdown by option</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pollData.options.map((option, index) => (
              <div key={option.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: option.color }}
                    />
                    <span className="font-medium">{option.text}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold">{option.votes} votes</span>
                    <span className="text-muted-foreground ml-2">
                      ({getPercentage(option.votes)}%)
                    </span>
                  </div>
                </div>
                <Progress 
                  value={parseFloat(getPercentage(option.votes))} 
                  className="h-2"
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
