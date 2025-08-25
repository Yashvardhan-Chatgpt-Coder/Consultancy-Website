import React from 'react';
import { Users, Target, Award, Heart, CheckCircle, Trophy, Clock, Shield } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockData } from '../mock/data';

export const About = () => {
  const { company, team, stats } = mockData;

  const values = [
    {
      icon: Heart,
      title: "People First",
      description: "We believe in putting people at the center of everything we do, treating every candidate and client with respect and care."
    },
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for excellence in every placement, ensuring the perfect match between talent and opportunity."
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "We operate with complete transparency and honesty, building trust through our actions and commitments."
    },
    {
      icon: Trophy,
      title: "Innovation",
      description: "We continuously evolve our processes and technology to provide better results for our clients and candidates."
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 mb-6">
              🏢 About TalentBridge
            </Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Bridging Talent and Opportunity
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              {company.description} Since {company.founded}, we've been dedicated to creating meaningful connections 
              that transform careers and businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Founded in {company.founded}, TalentBridge was born from a simple yet powerful vision: 
                  to create meaningful connections between exceptional talent and outstanding companies.
                </p>
                <p>
                  Our founders recognized that traditional recruitment was broken. Companies struggled to find 
                  the right talent, while qualified candidates couldn't access the best opportunities. 
                  We set out to change that.
                </p>
                <p>
                  Today, with offices in {company.locations.join(', ')}, we've successfully placed over 
                  {stats.placements} professionals across diverse industries, maintaining a {stats.clientSatisfaction} 
                  client satisfaction rate.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-emerald-600 mb-2">{company.founded}</div>
                    <div className="text-gray-600">Founded</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-emerald-600 mb-2">{company.employees}</div>
                    <div className="text-gray-600">Team Size</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-emerald-600 mb-2">{company.locations.length}</div>
                    <div className="text-gray-600">Locations</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-emerald-600 mb-2">{stats.placements}</div>
                    <div className="text-gray-600">Placements</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide every decision we make and every relationship we build
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow bg-white border-0">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Industry veterans with decades of combined experience in talent acquisition and business development
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <Card key={member.id} className="text-center hover:shadow-lg transition-shadow bg-white">
                <CardContent className="p-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-emerald-600 font-medium mb-4">
                    {member.position}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {member.bio}
                  </p>
                  <div className="space-y-2 text-xs text-gray-500">
                    <p>{member.experience}</p>
                    <p>{member.education}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats & Achievements */}
      <section className="py-20 bg-emerald-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Impact in Numbers
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Measurable results that demonstrate our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              { number: stats.placements, label: "Successful Placements" },
              { number: stats.clientSatisfaction, label: "Client Satisfaction" },
              { number: stats.averageDays, label: "Average Days to Hire" },
              { number: stats.partnerCompanies, label: "Partner Companies" },
              { number: stats.candidateQuality, label: "Candidate Quality Score" },
              { number: stats.retentionRate, label: "Client Retention Rate" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-emerald-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-0">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To bridge the gap between exceptional talent and outstanding opportunities, 
                  creating value for both candidates and employers through our expertise, 
                  integrity, and commitment to excellence.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-teal-50 to-emerald-50 border-0">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-teal-600 rounded-2xl flex items-center justify-center mb-6">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To be the most trusted recruitment partner globally, known for our innovative 
                  approach, deep industry expertise, and unwavering commitment to creating 
                  meaningful career connections.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Partner With Us?
            </h2>
            <p className="text-xl text-emerald-100 mb-8">
              Whether you're looking for exceptional talent or your next career opportunity, 
              let's start a conversation about how we can help you succeed.
            </p>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href={`mailto:${company.contact.email}`}
                  className="bg-white text-emerald-600 hover:bg-gray-100 rounded-full px-8 py-3 text-lg font-medium inline-flex items-center justify-center transition-colors"
                >
                  Get in Touch
                </a>
                <a 
                  href={`tel:${company.contact.phone}`}
                  className="border-2 border-white text-white hover:bg-white hover:text-emerald-600 rounded-full px-8 py-3 text-lg font-medium inline-flex items-center justify-center transition-colors"
                >
                  Call Us Today
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};