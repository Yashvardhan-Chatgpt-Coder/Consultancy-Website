import React, { useState } from 'react';
import { Search, MapPin, Clock, DollarSign, Filter, Briefcase } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { mockData } from '../mock/data';

export const Apply = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const { jobCategories } = mockData;

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 mb-6">
              🚀 Your Career Awaits
            </Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Find Your Dream Job
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Explore hundreds of opportunities across different industries and experience levels. 
              Your next career move starts here.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="flex items-center bg-white rounded-full shadow-lg border border-gray-200 p-2">
                <Search className="w-5 h-5 text-gray-400 ml-4" />
                <Input
                  type="text"
                  placeholder="Search for jobs, companies, or keywords..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 border-0 focus-visible:ring-0 text-lg px-4 py-3 rounded-full"
                />
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8 py-3 font-medium">
                  Search Jobs
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Browse by Category
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover opportunities in your field of expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobCategories.map((category) => (
              <Card key={category.id} className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-4xl">{category.icon}</div>
                    <Badge className="bg-emerald-100 text-emerald-800">
                      {category.openings} jobs
                    </Badge>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                    {category.name}
                  </h3>
                  <div className="space-y-2">
                    {category.roles.slice(0, 3).map((role, index) => (
                      <div key={index} className="text-sm text-gray-600">
                        • {role}
                      </div>
                    ))}
                    {category.roles.length > 3 && (
                      <div className="text-sm text-emerald-600 font-medium">
                        +{category.roles.length - 3} more roles
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Featured Opportunities
              </h2>
              <p className="text-lg text-gray-600">
                Hand-picked positions from our top partner companies
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-6">
            {[
              {
                title: "Senior Software Engineer",
                company: "TechCorp Inc.",
                location: "San Francisco, CA",
                type: "Full-time",
                salary: "$120,000 - $160,000",
                posted: "2 days ago",
                description: "Join our engineering team to build scalable web applications using React, Node.js, and cloud technologies.",
                skills: ["React", "Node.js", "AWS", "TypeScript"]
              },
              {
                title: "Product Manager",
                company: "StartupX",
                location: "New York, NY",
                type: "Full-time", 
                salary: "$90,000 - $130,000",
                posted: "1 day ago",
                description: "Lead product strategy and roadmap for our B2B SaaS platform serving enterprise clients.",
                skills: ["Product Strategy", "Agile", "Analytics", "B2B SaaS"]
              },
              {
                title: "Data Scientist",
                company: "DataLab",
                location: "Austin, TX",
                type: "Full-time",
                salary: "$110,000 - $140,000", 
                posted: "3 days ago",
                description: "Develop machine learning models and data pipelines to drive business insights and automation.",
                skills: ["Python", "Machine Learning", "SQL", "TensorFlow"]
              },
              {
                title: "UX Designer",
                company: "DesignStudio",
                location: "Los Angeles, CA",
                type: "Contract",
                salary: "$80,000 - $100,000",
                posted: "1 week ago",
                description: "Create intuitive user experiences for mobile and web applications in a fast-paced environment.",
                skills: ["Figma", "User Research", "Prototyping", "Design Systems"]
              }
            ].map((job, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow bg-white">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900 hover:text-emerald-600 cursor-pointer">
                          {job.title}
                        </h3>
                        <Badge variant="secondary" className="bg-emerald-50 text-emerald-700">
                          {job.type}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-4 text-gray-600 mb-3">
                        <div className="flex items-center space-x-1">
                          <Briefcase className="w-4 h-4" />
                          <span>{job.company}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="w-4 h-4" />
                          <span>{job.salary}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{job.posted}</span>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-4">
                        {job.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {job.skills.map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="ml-6 flex flex-col space-y-2">
                      <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-6">
                        Apply Now
                      </Button>
                      <Button variant="outline" className="rounded-full px-6">
                        Save Job
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 rounded-full px-8 py-3 text-lg">
              Load More Jobs
            </Button>
          </div>
        </div>
      </section>

      {/* Application Tips */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Application Tips
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Increase your chances of landing your dream job with our expert advice
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Optimize Your Resume",
                description: "Tailor your resume for each application and highlight relevant experience.",
                tips: ["Use industry keywords", "Quantify achievements", "Keep it concise", "Check for errors"]
              },
              {
                title: "Craft a Cover Letter",
                description: "Write a compelling cover letter that shows your enthusiasm and fit.",
                tips: ["Research the company", "Address specific requirements", "Show personality", "Include a call to action"]
              },
              {
                title: "Prepare for Interviews",
                description: "Practice common questions and research the company thoroughly.",
                tips: ["Practice STAR method", "Prepare questions to ask", "Research company culture", "Plan your outfit"]
              }
            ].map((tip, index) => (
              <Card key={index} className="bg-gray-50 border-0">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {tip.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {tip.description}
                  </p>
                  <ul className="space-y-2">
                    {tip.tips.map((item, tipIndex) => (
                      <li key={tipIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Take the Next Step?
            </h2>
            <p className="text-xl text-emerald-100 mb-8">
              Upload your resume and let our recruiters match you with the perfect opportunities.
            </p>
            <Button className="bg-white text-emerald-600 hover:bg-gray-100 rounded-full px-8 py-3 text-lg font-medium">
              Upload Resume
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};