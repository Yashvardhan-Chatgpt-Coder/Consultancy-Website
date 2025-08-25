import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Target, Award, CheckCircle, Star, TrendingUp, Clock, Shield } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export const Home = () => {
  const services = [
    {
      icon: Users,
      title: "Executive Search",
      description: "Find top-tier leadership talent for C-suite and senior management positions."
    },
    {
      icon: Target,
      title: "Technical Recruitment",
      description: "Specialized placement for IT, engineering, and technical professionals."
    },
    {
      icon: Award,
      title: "Contract Staffing",
      description: "Flexible staffing solutions for project-based and temporary positions."
    }
  ];

  const stats = [
    { number: "2,500+", label: "Successful Placements" },
    { number: "95%", label: "Client Satisfaction" },
    { number: "30", label: "Average Days to Hire" },
    { number: "500+", label: "Partner Companies" }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      position: "HR Director, TechCorp",
      content: "TalentBridge helped us find exceptional talent quickly. Their understanding of our culture and needs was impressive.",
      rating: 5
    },
    {
      name: "Michael Chen",
      position: "CEO, StartupX",
      content: "The quality of candidates they presented was outstanding. We found our perfect CTO through their executive search service.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      position: "Talent Manager, GlobalTech",
      content: "Professional, efficient, and results-driven. TalentBridge is our go-to recruitment partner.",
      rating: 5
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Consultation",
      description: "We understand your needs, culture, and requirements"
    },
    {
      number: "02", 
      title: "Sourcing",
      description: "Our team identifies and engages top talent from our network"
    },
    {
      number: "03",
      title: "Screening",
      description: "Comprehensive evaluation and interview process"
    },
    {
      number: "04",
      title: "Placement",
      description: "Seamless onboarding and continued support"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-emerald-50 via-white to-teal-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23059669" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
        <div className="container mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
                  ✨ Trusted by 500+ Companies
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Connect with Your
                  <span className="text-emerald-600"> Dream Career</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  We bridge the gap between exceptional talent and outstanding opportunities. Join thousands of professionals who've found their perfect career match through our expert recruitment services.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8 py-3 text-lg font-medium">
                  <Link to="/apply">
                    Find Your Job <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button variant="outline" className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 rounded-full px-8 py-3 text-lg font-medium">
                  View Services
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="flex -space-x-2">
                  <div className="w-12 h-12 rounded-full border-2 border-white bg-gradient-to-r from-blue-400 to-purple-500"></div>
                  <div className="w-12 h-12 rounded-full border-2 border-white bg-gradient-to-r from-green-400 to-blue-500"></div>
                  <div className="w-12 h-12 rounded-full border-2 border-white bg-gradient-to-r from-purple-400 to-pink-400"></div>
                  <div className="w-12 h-12 rounded-full border-2 border-white bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center text-white font-semibold">
                    +2K
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Happy Candidates</p>
                  <p className="text-sm text-gray-600">Successfully placed</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold">Recent Placements</h3>
                    <TrendingUp className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div className="space-y-4">
                    {[
                      { role: "Senior Developer", company: "TechCorp", salary: "$120K" },
                      { role: "Product Manager", company: "StartupX", salary: "$95K" },
                      { role: "Data Scientist", company: "DataLab", salary: "$110K" }
                    ].map((placement, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{placement.role}</p>
                          <p className="text-sm text-gray-600">{placement.company}</p>
                        </div>
                              <div className="text-right">
                          <p className="font-semibold text-emerald-600">{placement.salary}</p>
                          <p className="text-xs text-gray-500">Placed today</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-emerald-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Recruitment Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive talent solutions tailored to your industry and specific needs
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow bg-white border-0">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How We Work
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our proven 4-step process ensures the perfect match between talent and opportunity
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
                {index < steps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute top-8 -right-4 w-6 h-6 text-gray-300" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-emerald-50">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Why Choose TalentBridge?
              </h2>
              <div className="space-y-6">
                {[
                  {
                    icon: Clock,
                    title: "Fast Turnaround",
                    description: "Average placement time of 30 days with quality candidates"
                  },
                  {
                    icon: Shield,
                    title: "Quality Guarantee",
                    description: "90-day replacement guarantee for all permanent placements"
                  },
                  {
                    icon: Users,
                    title: "Industry Expertise",
                    description: "Specialized knowledge across multiple industries and roles"
                  }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-600">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold text-gray-900">Success Metrics</h3>
                  <div className="space-y-4">
                    {[
                      { metric: "Candidate Quality Score", value: "9.2/10", color: "emerald" },
                      { metric: "Client Retention Rate", value: "94%", color: "blue" },
                      { metric: "Time to Fill", value: "30 days", color: "purple" }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-gray-600">{item.metric}</span>
                        <span className={`font-bold text-${item.color}-600`}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from the companies we've helped
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-6 italic">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <p className="font-semibold text-gray-900">
                      {testimonial.name}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {testimonial.position}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Find Your Perfect Match?
            </h2>
            <p className="text-xl text-emerald-100 mb-8">
              Whether you're looking for exceptional talent or your next career opportunity, we're here to help you succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-white text-emerald-600 hover:bg-gray-100 rounded-full px-8 py-3 text-lg font-medium">
                <Link to="/apply">
                  Apply for Jobs
                </Link>
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-600 rounded-full px-8 py-3 text-lg font-medium">
                Hire Talent
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};