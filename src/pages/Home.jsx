import React from 'react';
import { Button, StatCard, FeatureCard } from '../components/UIPrimitives';
import { ArrowRight, Sparkles, Trophy, Users } from 'lucide-react';

const Home = () => {
  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="grid lg:grid-cols-2 gap-12 items-start mt-8">
        <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
          <div className="bg-charcoal/5 px-4 py-2 rounded-full inline-block text-accent text-xs font-bold tracking-widest uppercase">
            SMIT Grand Coding Night 2026
          </div>
          <h1 className="text-7xl font-bold tracking-tighter leading-[0.9] text-charcoal">
            Find help faster. <br />
            Become help that matters.
          </h1>
          <p className="text-charcoal/60 text-lg max-w-lg leading-relaxed">
            HelpHub AI is a community-supported support network for students, mentors, creators, and builders. Ask for help, offer help, track impact, and let AI surface smarter matches across the platform.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Button variant="primary">Open product demo</Button>
            <Button variant="outline">Post a request</Button>
          </div>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 pt-12">
            <StatCard 
              label="Members" 
              value="384+" 
              description="Students, mentors, and helpers in the loop." 
            />
            <StatCard 
              label="Requests" 
              value="54+" 
              description="Support posts shared across learning journeys." 
            />
            <StatCard 
              label="Solved" 
              value="23+" 
              description="Problems resolved through fast community action." 
            />
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid gap-6 animate-in fade-in slide-in-from-right duration-1000 delay-200">
          <FeatureCard 
            dark
            title="More than a form. More like an ecosystem."
            description="A polished multi-page experience inspired by product platforms, with AI summaries, trust scores, contribution signals, notifications, and leaderboard momentum built directly in HTML, CSS, JavaScript, and LocalStorage."
          />
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#E4E2D1] p-8 rounded-[32px] space-y-4">
               <h4 className="font-bold text-xl">AI request intelligence</h4>
               <p className="text-charcoal/50 text-sm leading-relaxed">Auto-categorization, urgency detection, tags, rewrite suggestions, and trend snapshots.</p>
            </div>
            <div className="bg-[#E4E2D1] p-8 rounded-[32px] space-y-4">
               <h4 className="font-bold text-xl">Community trust graph</h4>
               <p className="text-charcoal/50 text-sm leading-relaxed">Badges, helper rankings, trust score boosts, and visible contribution history.</p>
            </div>
          </div>
          <div className="bg-[#E4E2D1] p-8 rounded-[32px] flex items-center justify-between">
            <div>
              <div className="text-4xl font-black text-charcoal tracking-tighter">92%</div>
              <p className="text-charcoal/50 text-xs font-bold uppercase mt-1">Top trust score currently active</p>
            </div>
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
              <Sparkles className="text-accent" />
            </div>
          </div>
        </div>
      </section>

      {/* Core Flow Section */}
      <section className="space-y-12">
        <div className="flex items-end justify-between">
          <div className="space-y-4">
            <div className="text-accent font-bold text-xs tracking-widest uppercase">Core Flow</div>
            <h2 className="text-5xl font-bold tracking-tighter text-charcoal">From struggling alone to solving together</h2>
          </div>
          <Button variant="outline" icon={Sparkles}>Try onboarding AI</Button>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
           {[
             { title: "Ask for help clearly", desc: "Create structured requests with category, urgency, AI suggestions, and tags that attract the right people." },
             { title: "Discover the right people", desc: "Use the explore feed, helper lists, notifications, and messaging to move quickly once a match happens." },
             { title: "Track real contribution", desc: "Trust scores, badges, solved requests, and rankings help the community recognize meaningful support." }
           ].map((item, i) => (
             <div key={i} className="bg-white p-10 rounded-[40px] border border-charcoal/5 shadow-sm space-y-4 group hover:border-accent/20 transition-colors">
               <h3 className="text-2xl font-bold">{item.title}</h3>
               <p className="text-charcoal/50 leading-relaxed text-sm">{item.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Featured Requests Section */}
      <section className="space-y-12 pb-20">
         <div className="flex items-end justify-between">
            <div className="space-y-4">
              <div className="text-accent font-bold text-xs tracking-widest uppercase">Featured Requests</div>
              <h2 className="text-5xl font-bold tracking-tighter text-charcoal">Community problems currently in motion</h2>
            </div>
            <Button variant="outline">View full feed</Button>
         </div>
         
         <div className="grid md:grid-cols-3 gap-6">
            {/* I'll implement these as a separate RequestCard later, for now just placeholders to match Screenshot 1 */}
            <PlaceholderRequestCard 
               tag="Web Development" 
               urgency="High" 
               title="Need help making my portfolio responsive before demo day" 
               requester="Sara Noor" 
            />
            <PlaceholderRequestCard 
               tag="Design" 
               urgency="Medium" 
               title="Looking for Figma feedback on a volunteer event poster" 
               requester="Ayesha Khan" 
            />
            <PlaceholderRequestCard 
               tag="Career" 
               urgency="Low" 
               title="Need mock interview support for internship applications" 
               requester="Sara Noor" 
               solved
            />
         </div>
      </section>
    </div>
  );
};

// Internal Placeholder for now
const PlaceholderRequestCard = ({ tag, urgency, title, requester, solved = false }) => (
  <div className="bg-white p-8 rounded-[40px] border border-charcoal/5 flex flex-col justify-between h-[450px] group hover:shadow-xl transition-all duration-500">
    <div className="space-y-6">
      <div className="flex gap-2">
        <span className="bg-accent/5 text-accent text-[10px] uppercase font-bold px-3 py-1.5 rounded-full">{tag}</span>
        <span className={cn(
          "text-[10px] uppercase font-bold px-3 py-1.5 rounded-full",
          urgency === 'High' ? 'bg-red-50 text-red-500' : 'bg-charcoal/5 text-charcoal/40'
        )}>{urgency}</span>
        {solved && <span className="bg-green-50 text-green-500 text-[10px] uppercase font-bold px-3 py-1.5 rounded-full">Solved</span>}
      </div>
      <h3 className="text-3xl font-bold leading-[1.1] tracking-tight group-hover:text-accent transition-colors">{title}</h3>
      <p className="text-charcoal/50 text-sm leading-relaxed">
        {title.includes('portfolio') ? 'My HTML/CSS portfolio breaks on tablets and I need layout guidance...' : 'Applying to frontend internships and need someone to practice behavioral...'}
      </p>
    </div>
    <div className="pt-8 border-t border-charcoal/5 flex items-center justify-between">
      <div>
        <div className="text-sm font-bold">{requester}</div>
        <div className="text-xs text-charcoal/40 mt-0.5">Karachi • 1 helper interested</div>
      </div>
      <button className="bg-white border-2 border-charcoal/5 px-4 py-2 rounded-full text-xs font-bold hover:border-charcoal/10">Open details</button>
    </div>
  </div>
);

export default Home;
