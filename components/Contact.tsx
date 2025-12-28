import React from 'react';
import { 
  Mail, MapPin, Linkedin, Globe, Users, Megaphone, 
  PenTool, TrendingUp, ShieldAlert, 
  Share2, Network 
} from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const NetworkingWeb: React.FC = () => {
  // Static layout definition for a perfect "web" shape matching the reference images
  // Using percentages for responsive positioning relative to container
  const nodes = [
    // Center Hub
    { id: 'hub', icon: Globe, label: 'Global Strategy', x: 50, y: 50, type: 'hub' },
    
    // Surrounding Nodes (Hexagonal layout)
    { id: 'media', icon: Megaphone, label: 'Media Relations', x: 50, y: 15, type: 'satellite' }, // Top
    { id: 'social', icon: Share2, label: 'Social Media', x: 82, y: 32, type: 'satellite' }, // Top Right
    { id: 'crisis', icon: ShieldAlert, label: 'Crisis Comms', x: 82, y: 68, type: 'satellite' }, // Bottom Right
    { id: 'analytics', icon: TrendingUp, label: 'Analytics', x: 50, y: 85, type: 'satellite' }, // Bottom
    { id: 'content', icon: PenTool, label: 'Content', x: 18, y: 68, type: 'satellite' }, // Bottom Left
    { id: 'engagement', icon: Users, label: 'Engagement', x: 18, y: 32, type: 'satellite' }, // Top Left
  ];

  return (
    <div className="w-full h-[450px] bg-stone-50 border border-stone-200 shadow-xl rounded-sm overflow-hidden relative group">
        {/* SVG Layer for Network Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            {/* Ring Connections (Perimeter) */}
             <line x1="50%" y1="15%" x2="82%" y2="32%" stroke="#e7e5e4" strokeWidth="1" />
             <line x1="82%" y1="32%" x2="82%" y2="68%" stroke="#e7e5e4" strokeWidth="1" />
             <line x1="82%" y1="68%" x2="50%" y2="85%" stroke="#e7e5e4" strokeWidth="1" />
             <line x1="50%" y1="85%" x2="18%" y2="68%" stroke="#e7e5e4" strokeWidth="1" />
             <line x1="18%" y1="68%" x2="18%" y2="32%" stroke="#e7e5e4" strokeWidth="1" />
             <line x1="18%" y1="32%" x2="50%" y2="15%" stroke="#e7e5e4" strokeWidth="1" />

            {/* Hub Connections (Spokes) */}
            {nodes.filter(n => n.type === 'satellite').map((node, i) => (
                <line 
                    key={`line-hub-${i}`}
                    x1="50%" y1="50%"
                    x2={`${node.x}%`} y2={`${node.y}%`}
                    stroke="#d6d3d1" // stone-300
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    className="opacity-60"
                />
            ))}
        </svg>

        {/* Nodes (Icons) */}
        {nodes.map((node, i) => (
            <div 
                key={node.id}
                className="absolute flex flex-col items-center justify-center cursor-default z-10"
                style={{ 
                    left: `${node.x}%`, 
                    top: `${node.y}%`,
                    // We apply the transform translate in CSS via a class or inline to center the element
                    transform: 'translate(-50%, -50%)',
                    // Inline animation for unique delay per node
                    animation: `float 4s ease-in-out infinite ${i * 0.7}s`
                }}
            >
                {/* Icon Circle */}
                <div className={`
                    rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:border-amber-400
                    ${node.type === 'hub' 
                        ? 'w-24 h-24 bg-white text-amber-800 border-2 border-amber-100 z-20' 
                        : 'w-16 h-16 bg-white text-stone-600 border border-stone-200 z-10'
                    }
                `}>
                    <node.icon size={node.type === 'hub' ? 36 : 22} strokeWidth={1.5} />
                </div>

                {/* Label */}
                <div className={`
                    mt-3 px-3 py-1 bg-white/95 backdrop-blur border border-stone-200 rounded-full text-[10px] font-bold uppercase tracking-wider text-stone-600 shadow-sm whitespace-nowrap
                    ${node.type === 'hub' ? 'text-amber-900 border-amber-100' : ''}
                `}>
                    {node.label}
                </div>
            </div>
        ))}
        
        {/* Simple floating animation keyframes injected via style tag for self-containment */}
        <style>{`
            @keyframes float {
                0%, 100% { transform: translate(-50%, -50%) translateY(0); }
                50% { transform: translate(-50%, -50%) translateY(-8px); }
            }
        `}</style>
    </div>
  );
};

export const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-stone-100 pt-24 pb-12 border-t border-stone-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 mb-20 items-center">
          
          {/* Contact Info */}
          <div>
            <h2 className="font-serif text-4xl text-stone-900 mb-6">Let's Connect</h2>
            <p className="text-stone-600 mb-10 text-lg leading-relaxed">
              I am currently open to opportunities in Public Relations, Communications, and Digital Marketing strategies. Feel free to reach out via email or connect with me on LinkedIn to discuss how we can work together.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-stone-700 group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-stone-200 shadow-sm text-amber-700 group-hover:border-amber-700 transition-colors">
                  <Mail size={20} />
                </div>
                <a href={`mailto:${SOCIAL_LINKS.email}`} className="hover:text-amber-800 transition-colors font-medium text-lg">
                  {SOCIAL_LINKS.email}
                </a>
              </div>
              
              <div className="flex items-center gap-4 text-stone-700 group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-stone-200 shadow-sm text-amber-700 group-hover:border-amber-700 transition-colors">
                  <Linkedin size={20} />
                </div>
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-amber-800 transition-colors font-medium text-lg">
                  LinkedIn Profile
                </a>
              </div>

              <div className="flex items-center gap-4 text-stone-700 group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-stone-200 shadow-sm text-amber-700 group-hover:border-amber-700 transition-colors">
                  <MapPin size={20} />
                </div>
                <span className="text-lg">{SOCIAL_LINKS.location}</span>
              </div>
            </div>
          </div>

          {/* Interactive Networking Web */}
          <NetworkingWeb />
        </div>

        <div className="text-center pt-12 border-t border-stone-200 text-stone-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Malik Harris. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};