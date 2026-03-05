import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Users, 
  Camera, 
  Map, 
  Bell, 
  MessageCircle, 
  Home, 
  ChevronRight,
  Info,
  Calendar,
  Eye,
  History,
  Phone,
  Mail
} from 'lucide-react';

interface Member {
  name: string;
  role: string;
  bio: string;
  intro: string;
  interests: string[];
  specialty: string;
  image: string;
}

const members: Member[] = [
  {
    name: "Rajkumar Sharma",
    role: "Digital Visionary & Connector",
    intro: "राजकुमार जी एक pragmatic और emotionally intelligent व्यक्ति हैं, जो परिवार और रिश्तों को जोड़ने में विश्वास रखते हैं।",
    bio: "परिवार को digitally जोड़ने और Mandawara Groups website को आगे बढ़ाने के मुख्य प्रेरक।",
    interests: ["Expressive communication", "तकनीकी troubleshooting", "Workflow automation"],
    specialty: "रिश्तों में clarity और भावनात्मक जुड़ाव लाना, साथ ही practical solutions देना।",
    image: "https://picsum.photos/seed/rajkumar/400/400"
  },
  {
    name: "Rakesh Sharma",
    role: "Family Pillar & Land Manager",
    intro: "राकेश जी परिवार के pillar हैं, जो परंपरा और आधुनिकता दोनों को संतुलित करते हैं।",
    bio: "Golya और Mandawari ज़मीन के प्रबंधन और परिवारिक निर्णयों में सक्रिय योगदान।",
    interests: ["खेती-बाड़ी", "परिवारिक आयोजन", "सामाजिक जुड़ाव"],
    specialty: "सरल स्वभाव, सहयोगी दृष्टिकोण और परिवार को एकजुट रखने की क्षमता।",
    image: "https://picsum.photos/seed/rakesh/400/400"
  }
];

const landRecords = [
  {
    village: "Golya",
    totalArea: "15 Bigha",
    details: [
      { khasra: "102/1", share: "Full", type: "Irrigated" },
      { khasra: "105", share: "1/2", type: "Agricultural" }
    ]
  },
  {
    village: "Mandawari",
    totalArea: "12 Bigha",
    details: [
      { khasra: "45", share: "Full", type: "Ancestral" },
      { khasra: "48/2", share: "1/3", type: "Orchard" }
    ]
  }
];

const updates = [
  {
    date: "March 2024",
    title: "Mandawara Groups Website Launch",
    content: "परिवार को digitally जोड़ने की हमारी पहल आज से शुरू हो रही है।",
    type: "Announcement"
  },
  {
    date: "April 2024",
    title: "Holi Celebration at Farmhouse",
    content: "इस साल की होली हम सब मिलकर फार्महाउस पर मनाएंगे।",
    type: "Event"
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'farmhouse' | 'members' | 'land' | 'news' | 'gallery' | 'contact'>('home');

  return (
    <div className="min-h-screen bg-[#f5f5f0] selection:bg-[#5A5A40] selection:text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-200 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <div className="serif text-2xl font-bold text-[#5A5A40] whitespace-nowrap mr-8">Mandawara Groups</div>
            <div className="flex space-x-1">
              {[
                { id: 'home', label: 'Home', icon: Home },
                { id: 'about', label: 'About', icon: History },
                { id: 'farmhouse', label: 'Farmhouse', icon: Home },
                { id: 'members', label: 'Members', icon: Users },
                { id: 'land', label: 'Land', icon: Map },
                { id: 'news', label: 'Updates', icon: Bell },
                { id: 'gallery', label: 'Gallery', icon: Camera },
                { id: 'contact', label: 'Contact', icon: MessageCircle },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-full flex items-center gap-2 text-xs uppercase tracking-widest transition-all whitespace-nowrap ${
                    activeTab === tab.id ? 'bg-[#5A5A40] text-white' : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <tab.icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence mode="wait">
        {activeTab === 'home' && (
          <motion.div 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <header className="relative h-[85vh] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0">
                <img 
                  src="https://picsum.photos/seed/mandawara-main/1920/1080" 
                  alt="Mandawara Heritage" 
                  className="w-full h-full object-cover scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
              </div>
              <div className="relative text-center text-white px-6 max-w-4xl">
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="serif italic text-2xl mb-6 block tracking-widest"
                >
                  Mandawara Groups में आपका स्वागत है
                </motion.span>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="serif text-5xl md:text-8xl font-light mb-8 leading-tight"
                >
                  परिवार, रिश्ते और हमारी ज़मीन की कहानी।
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-lg md:text-xl font-light opacity-90 leading-relaxed mb-10"
                >
                  एक डिजिटल संगम जहाँ हम अपनी जड़ों, अपने फार्महाउस और अपने परिवार की खुशियों को संजोते हैं।
                </motion.p>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab('about')}
                  className="bg-white text-[#5A5A40] px-10 py-4 rounded-full serif text-xl font-medium"
                >
                  Explore Our Legacy
                </motion.button>
              </div>
            </header>

            <section className="py-24 px-6 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden card-shadow">
                  <img src="https://picsum.photos/seed/farmhouse-h/800/1000" alt="Farmhouse" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden card-shadow mt-12">
                  <img src="https://picsum.photos/seed/family-h/800/1000" alt="Family" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden card-shadow">
                  <img src="https://picsum.photos/seed/land-h/800/1000" alt="Land" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'about' && (
          <motion.div 
            key="about"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto py-24 px-6"
          >
            <div className="text-center mb-20">
              <History className="w-12 h-12 text-[#5A5A40] mx-auto mb-6 opacity-40" />
              <h2 className="serif text-5xl mb-6">About Us</h2>
              <div className="h-px w-24 bg-[#5A5A40]/20 mx-auto"></div>
            </div>

            <div className="space-y-20">
              <section>
                <h3 className="serif text-3xl mb-6 text-[#5A5A40]">Family Background</h3>
                <div className="prose prose-lg text-gray-600 leading-relaxed">
                  <p>Golya और Mandawari गाँव की ज़मीन हमारे परिवार की पहचान है। पीढ़ियों से हमारा जुड़ाव इन खेतों और मिट्टी से रहा है।</p>
                  <p>दोनों परिवारों का इतिहास आपसी प्रेम, सम्मान और सहयोग की एक मिसाल है। यह वेबसाइट उसी जुड़ाव को डिजिटल रूप देने की एक कोशिश है।</p>
                </div>
              </section>

              <section className="bg-white p-12 rounded-[3rem] card-shadow">
                <div className="flex items-center gap-4 mb-8">
                  <Eye className="w-8 h-8 text-[#5A5A40]" />
                  <h3 className="serif text-3xl text-[#5A5A40]">Our Vision</h3>
                </div>
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-[#5A5A40] mt-2.5 shrink-0"></div>
                    <p className="text-lg text-gray-600">परिवार को digitally जोड़ना और दूरियों को कम करना।</p>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-[#5A5A40] mt-2.5 shrink-0"></div>
                    <p className="text-lg text-gray-600">आने वाली पीढ़ियों के लिए यादें, संस्कार और जानकारी सुरक्षित रखना।</p>
                  </li>
                </ul>
              </section>
            </div>
          </motion.div>
        )}

        {activeTab === 'farmhouse' && (
          <motion.div 
            key="farmhouse"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-7xl mx-auto py-24 px-6"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
              <div>
                <h2 className="serif text-5xl mb-8">The Farmhouse</h2>
                <p className="text-xl text-gray-600 leading-relaxed mb-10 serif italic">
                  खेत, घर, और आसपास की प्राकृतिक सुंदरता का एक अद्भुत संगम।
                </p>
                <div className="space-y-8">
                  <div className="bg-white p-8 rounded-3xl card-shadow">
                    <h4 className="serif text-2xl mb-4 text-[#5A5A40]">Activities</h4>
                    <div className="flex flex-wrap gap-3">
                      {['खेती', 'त्योहार', 'परिवारिक मिलन', 'प्रकृति दर्शन'].map(tag => (
                        <span key={tag} className="bg-[#f5f5f0] px-4 py-2 rounded-full text-sm font-medium text-gray-600">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    हमारा फार्महाउस शांति और सुकून का केंद्र है। यहाँ की ताजी हवा और हरियाली हमें अपनी जड़ों से जोड़े रखती है।
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <img src="https://picsum.photos/seed/farm-1/600/800" alt="Farm" className="rounded-[2rem] aspect-[3/4] object-cover" referrerPolicy="no-referrer" />
                <img src="https://picsum.photos/seed/farm-2/600/800" alt="Farm" className="rounded-[2rem] aspect-[3/4] object-cover mt-12" referrerPolicy="no-referrer" />
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'members' && (
          <motion.div 
            key="members"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-7xl mx-auto py-24 px-6"
          >
            <h2 className="serif text-5xl text-center mb-20">Family Members</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {members.map((member) => (
                <div key={member.name} className="bg-white p-10 rounded-[3rem] card-shadow flex flex-col md:flex-row gap-10">
                  <div className="shrink-0">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-48 h-48 rounded-[2rem] object-cover border-8 border-[#f5f5f0]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h3 className="serif text-3xl mb-2">{member.name}</h3>
                    <p className="text-[#5A5A40] text-sm font-bold uppercase tracking-widest mb-6">{member.role}</p>
                    <p className="text-gray-700 font-medium mb-4 leading-relaxed">{member.intro}</p>
                    <p className="text-gray-500 text-sm mb-6">{member.bio}</p>
                    
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {member.interests.map(interest => (
                          <span key={interest} className="bg-[#f5f5f0] px-3 py-1 rounded-lg text-xs font-semibold text-[#5A5A40]">
                            {interest}
                          </span>
                        ))}
                      </div>
                      <div className="bg-[#f5f5f0] p-4 rounded-2xl">
                        <p className="text-xs font-bold uppercase text-gray-400 mb-1">विशेषता</p>
                        <p className="text-sm text-gray-600">{member.specialty}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'land' && (
          <motion.div 
            key="land"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-5xl mx-auto py-24 px-6"
          >
            <div className="text-center mb-20">
              <Map className="w-12 h-12 text-[#5A5A40] mx-auto mb-6 opacity-40" />
              <h2 className="serif text-5xl mb-4">Land Records</h2>
              <p className="text-gray-500">Golya और Mandawari ज़मीन का हिसाब</p>
            </div>

            <div className="space-y-12">
              {landRecords.map((record) => (
                <div key={record.village} className="bg-white rounded-[3rem] overflow-hidden card-shadow">
                  <div className="bg-[#5A5A40] p-8 text-white flex justify-between items-center">
                    <h3 className="serif text-3xl">{record.village} Land</h3>
                    <div className="text-right">
                      <p className="text-xs uppercase opacity-70">Total Area</p>
                      <p className="text-2xl font-light">{record.totalArea}</p>
                    </div>
                  </div>
                  <div className="p-8">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left border-b border-gray-100">
                          <th className="pb-4 text-xs uppercase tracking-widest text-gray-400">खसरा नंबर</th>
                          <th className="pb-4 text-xs uppercase tracking-widest text-gray-400">हिस्सा</th>
                          <th className="pb-4 text-xs uppercase tracking-widest text-gray-400">Type</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {record.details.map((detail, i) => (
                          <tr key={i}>
                            <td className="py-4 font-medium">{detail.khasra}</td>
                            <td className="py-4 text-gray-600">{detail.share}</td>
                            <td className="py-4">
                              <span className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-500">
                                {detail.type}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'news' && (
          <motion.div 
            key="news"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-3xl mx-auto py-24 px-6"
          >
            <h2 className="serif text-5xl text-center mb-20">News & Updates</h2>
            <div className="space-y-8">
              {updates.map((update, i) => (
                <div key={i} className="bg-white p-10 rounded-[2.5rem] card-shadow relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-[#5A5A40] text-white px-6 py-2 rounded-bl-2xl text-xs font-bold uppercase tracking-widest">
                    {update.type}
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">
                    <Calendar className="w-4 h-4" />
                    {update.date}
                  </div>
                  <h3 className="serif text-2xl mb-4">{update.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{update.content}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'gallery' && (
          <motion.div 
            key="gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-7xl mx-auto py-24 px-6"
          >
            <h2 className="serif text-5xl text-center mb-20">Gallery</h2>
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                <div key={i} className="break-inside-avoid rounded-[2rem] overflow-hidden card-shadow group">
                  <img 
                    src={`https://picsum.photos/seed/mandawara-gal-${i}/800/${i % 3 === 0 ? '1200' : '800'}`} 
                    alt="Gallery" 
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'contact' && (
          <motion.div 
            key="contact"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto py-24 px-6"
          >
            <div className="text-center mb-20">
              <MessageCircle className="w-12 h-12 text-[#5A5A40] mx-auto mb-6 opacity-40" />
              <h2 className="serif text-5xl mb-6">Connect with Us</h2>
              <p className="text-gray-500">परिवार के सदस्यों से जुड़ने का तरीका।</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <a href="https://wa.me/" target="_blank" rel="noreferrer" className="bg-white p-8 rounded-[2rem] card-shadow flex items-center gap-6 hover:scale-105 transition-transform">
                <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-gray-400">WhatsApp</p>
                  <p className="serif text-xl">Chat with Family</p>
                </div>
              </a>
              <a href="mailto:contact@mandawara.com" className="bg-white p-8 rounded-[2rem] card-shadow flex items-center gap-6 hover:scale-105 transition-transform">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-gray-400">Email</p>
                  <p className="serif text-xl">Send an Email</p>
                </div>
              </a>
            </div>

            <div className="bg-white p-12 rounded-[3rem] card-shadow">
              <h3 className="serif text-2xl mb-8 text-center">Suggestion Box</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" placeholder="Name" className="w-full bg-[#f5f5f0] px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20" />
                  <input type="email" placeholder="Email" className="w-full bg-[#f5f5f0] px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20" />
                </div>
                <textarea placeholder="Your Suggestion / Feedback" className="w-full bg-[#f5f5f0] px-6 py-4 rounded-2xl h-40 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20"></textarea>
                <button className="w-full bg-[#5A5A40] text-white py-5 rounded-2xl serif text-xl hover:bg-[#4a4a35] transition-colors">
                  Submit Feedback
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="py-12 text-center text-gray-400 text-xs uppercase tracking-[0.3em] border-t border-gray-200">
        &copy; 2024 Mandawara Groups Heritage Portal
      </footer>
    </div>
  );
}


