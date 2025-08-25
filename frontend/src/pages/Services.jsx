import React from 'react';
import { Users, Target, Award, Briefcase, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockData } from '../mock/data';

export const Services = () => {
  const { services } = mockData;

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 mb-6">
              🎯 Comprehensive Solutions
            </Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Our Recruitment Services
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              From executive search to technical recruitment, we provide comprehensive talent solutions 
              tailored to your industry and specific requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={service.id} className="hover:shadow-xl transition-all duration-300 border-0 bg-white">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center">
                        {index === 0 && <Users className="w-8 h-8 text-emerald-600" />}
                        {index === 1 && <Target className="w-8 h-8 text-emerald-600" />}
                        {index === 2 && <Award className="w-8 h-8 text-emerald-600" />}
                        {index === 3 && <Briefcase className="w-8 h-8 text-emerald-600" />}
                      </div>
                      <div>
                        <h3 className="text-2xl font-semibold text-gray-900">{service.title}</h3>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {service.description}
                    </p>

                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-gray-900">Key Services:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center space-x-3">
                            <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                            <span className="text-gray-600">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-lg font-semibold text-gray-900">Industries:</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.industries.map((industry, idx) => (
                          <Badge key={idx} variant="secondary" className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100">
                            {industry}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-full mt-6">
                      Get Started
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Proven Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a systematic approach to ensure successful placements that benefit both candidates and employers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockData.processSteps.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="w-20 h-20 bg-emerald-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
                {index < mockData.processSteps.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute top-10 -right-4 w-6 h-6 text-gray-300" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Why Partner With Us?
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Industry Expertise",
                    description: "Deep knowledge across multiple sectors with specialized recruiters for each domain"
                  },
                  {
                    title: "Quality Assurance",
                    description: "Rigorous screening process ensures only the best candidates reach your desk"
                  },
                  {
                    title: "Fast Turnaround",
                    description: "Average placement time of 30 days without compromising on quality"
                  },
                  {
                    title: "Long-term Partnership",
                    description: "90-day replacement guarantee and ongoing support for successful placements"
                  }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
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
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Success Metrics</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-emerald-600 mb-2">95%</div>
                    <div className="text-gray-600">Client Satisfaction</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-emerald-600 mb-2">2.5K+</div>
                    <div className="text-gray-600">Placements</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-emerald-600 mb-2">30</div>
                    <div className="text-gray-600">Days Average</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-emerald-600 mb-2">500+</div>
                    <div className="text-gray-600">Partners</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Find the Perfect Talent?
            </h2>
            <p className="text-xl text-emerald-100 mb-8">
              Let's discuss your recruitment needs and create a customized solution for your company.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-emerald-600 hover:bg-gray-100 rounded-full px-8 py-3 text-lg font-medium">
                Schedule Consultation
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-600 rounded-full px-8 py-3 text-lg font-medium">
                View Case Studies
              </Button>  
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};