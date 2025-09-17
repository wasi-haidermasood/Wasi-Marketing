import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Search, 
  Smartphone, 
  Globe, 
  Target, 
  BarChart3, 
  Palette,
  ArrowRight
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Search,
      title: "Search Engine Optimization",
      description: "Dominate search results with our proven SEO strategies. We optimize your website to rank higher, drive organic traffic, and increase visibility for targeted keywords.",
      features: ["Keyword Research", "On-Page SEO", "Technical SEO", "Local SEO"]
    },
    {
      icon: Smartphone,
      title: "Social Media Marketing",
      description: "Build engaged communities and drive conversions across all major social platforms. From content creation to paid advertising, we maximize your social presence.",
      features: ["Content Strategy", "Paid Advertising", "Community Management", "Analytics & Reporting"]
    },
    {
      icon: Globe,
      title: "Web Development",
      description: "Create stunning, high-performance websites that convert visitors into customers. Mobile-responsive, SEO-optimized, and built for speed and user experience.",
      features: ["Responsive Design", "E-commerce Solutions", "CMS Integration", "Performance Optimization"]
    },
    {
      icon: Target,
      title: "Pay-Per-Click Advertising",
      description: "Maximize ROI with targeted PPC campaigns across Google Ads, Facebook, and other platforms. Drive immediate traffic and qualified leads to your business.",
      features: ["Google Ads", "Facebook Ads", "Campaign Optimization", "Conversion Tracking"]
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description: "Make data-driven decisions with comprehensive analytics and reporting. Track performance, measure ROI, and optimize strategies for continuous growth.",
      features: ["Performance Tracking", "ROI Analysis", "Custom Dashboards", "Monthly Reports"]
    },
    {
      icon: Palette,
      title: "Brand Strategy & Design",
      description: "Develop a compelling brand identity that resonates with your target audience. From logo design to complete brand guidelines and marketing materials.",
      features: ["Brand Identity", "Logo Design", "Marketing Materials", "Brand Guidelines"]
    }
  ];

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="bg-text-gradient bg-clip-text">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive digital marketing solutions designed to accelerate your business growth 
            and establish your dominant online presence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-medium transition-all duration-500 hover:-translate-y-2 border-0 bg-card-gradient animate-fade-in hover-scale"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold text-card-foreground">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            onClick={scrollToContact}
            className="shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105"
          >
            Get Your Free Consultation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;