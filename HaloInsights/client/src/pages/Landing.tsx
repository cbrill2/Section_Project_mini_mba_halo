import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Zap, Database, Users, Globe, BarChart3 } from "lucide-react";
import haloLogoPath from "@assets/Halo_Logo.png";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <img 
              src={haloLogoPath} 
              alt="Halo Analytics Platform" 
              className="w-70 h-auto drop-shadow-lg" 
              style={{ width: '280px', height: 'auto' }}
            />
          </div>
          <h1 className="text-5xl font-bold text-primary mb-6">
            Halo Analytics Platform
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Integrate cutting-edge AI & Analytics tools within a unified, trusted, and secure platform. 
            Unlock the full power of AI & Analytics with comprehensive, end-to-end solutions that scale as your business grows.
          </p>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            size="lg" 
            className="halo-button-primary text-lg px-8 py-3"
          >
            Sign In to Continue
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="halo-card p-6">
            <div className="w-12 h-12 halo-gradient rounded-xl flex items-center justify-center mb-4">
              <Database className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Data Connectivity</h3>
            <p className="text-muted-foreground">
              Seamlessly integrate and transform data from your vital sources to get the insights you need
            </p>
          </div>

          <div className="halo-card p-6">
            <div className="w-12 h-12 halo-gradient rounded-xl flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">AI & Machine Learning</h3>
            <p className="text-muted-foreground">
              Leverage state-of-the-art AI and ML algorithms to unlock actionable insights from your data
            </p>
          </div>

          <div className="halo-card p-6">
            <div className="w-12 h-12 halo-gradient rounded-xl flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Data Governance & Security</h3>
            <p className="text-muted-foreground">
              Establish and implement governance frameworks that protect critical data assets
            </p>
          </div>

          <div className="halo-card p-6">
            <div className="w-12 h-12 halo-gradient rounded-xl flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Business Intelligence</h3>
            <p className="text-muted-foreground">
              Design and deploy governed and self-service dashboarding solutions with data visualization
            </p>
          </div>

          <div className="halo-card p-6">
            <div className="w-12 h-12 halo-gradient rounded-xl flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Collaboration & Knowledge Sharing</h3>
            <p className="text-muted-foreground">
              Tools built for seamless collaboration across teams to amplify impact
            </p>
          </div>

          <div className="halo-card p-6">
            <div className="w-12 h-12 halo-gradient rounded-xl flex items-center justify-center mb-4">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Scalable & Modular Ecosystem</h3>
            <p className="text-muted-foreground">
              Tailored to your unique needs, designed to scale as you grow with curated tool selection
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="halo-card p-12" style={{ background: 'linear-gradient(135deg, #B5D2E6 0%, rgba(181, 210, 230, 0.1) 100%)' }}>
            <h2 className="text-3xl font-bold text-primary mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Empower your team to make critical data-driven decisions faster and more efficiently with comprehensive end-to-end solutions.
            </p>
            <Button 
              onClick={() => window.location.href = '/api/login'}
              size="lg" 
              className="halo-button-primary text-lg px-8 py-3"
            >
              Sign In Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}