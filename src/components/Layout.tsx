import { motion } from "motion/react";
import { Scale, Shield, Users, Clock, MapPin, Phone, Mail, ChevronRight, Star, Quote } from "lucide-react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-navy/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex flex-col">
          <span className="text-lg font-serif font-bold tracking-tight text-navy leading-tight">
            ΒΛΑΧΟΠΟΥΛΟΥ ΑΝΝΑ-ΦΩΤΕΙΝΗ
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-medium">
            & ΣΥΝΕΡΓΑΤΕΣ | ΔΙΚΗΓΟΡΙΚΟ ΓΡΑΦΕΙΟ
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium hover:text-gold transition-colors">Αρχική</Link>
          <Link to="/services" className="text-sm font-medium hover:text-gold transition-colors">Υπηρεσίες</Link>
          <Link to="/philosophy" className="text-sm font-medium hover:text-gold transition-colors">Η Φιλοσοφία μας</Link>
          <Link to="/contact" className="px-5 py-2 bg-navy text-white text-sm font-medium rounded-sm hover:bg-navy/90 transition-all">
            Επικοινωνία
          </Link>
        </div>
      </div>
    </nav>
  );
};

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
          alt="Minimal Office" 
          className="w-full h-full object-cover opacity-[0.03]"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <span className="inline-block text-[10px] font-bold tracking-[0.3em] text-gold uppercase mb-8">
            Est. 1995 — Professional Excellence
          </span>
          <h1 className="text-6xl md:text-8xl font-serif text-navy leading-[1.05] mb-10">
            Νομική υποστήριξη με <span className="italic font-normal">επίκεντρο</span> τον άνθρωπο.
          </h1>
          <div className="h-px w-24 bg-navy/10 mb-10"></div>
          <p className="text-xl text-navy/60 leading-relaxed mb-12 max-w-2xl font-light">
            Στο γραφείο μας, η νομική επιστήμη συναντά την προσωπική φροντίδα. Προσφέρουμε ουσιαστική ενημέρωση και ένα περιβάλλον απόλυτης εμπιστοσύνης.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link to="/services" className="px-10 py-5 bg-navy text-white text-xs font-bold uppercase tracking-widest hover:bg-navy/90 transition-all">
              Υπηρεσίες
            </Link>
            <Link to="/contact" className="px-10 py-5 border border-navy/10 text-navy text-xs font-bold uppercase tracking-widest hover:bg-navy/5 transition-all">
              Επικοινωνία
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const ServicesGrid = () => {
  const services = [
    {
      title: "Αστικό Δίκαιο",
      desc: "Οικογενειακές διαφορές, κληρονομικά ζητήματα, μισθώσεις και εμπράγματο δίκαιο.",
      icon: <Users className="w-5 h-5 stroke-[1.5px]" />
    },
    {
      title: "Ποινικό Δίκαιο",
      desc: "Υπεράσπιση και εκπροσώπηση σε κάθε στάδιο της ποινικής διαδικασίας.",
      icon: <Shield className="w-5 h-5 stroke-[1.5px]" />
    },
    {
      title: "Εργατικό Δίκαιο",
      desc: "Προστασία δικαιωμάτων εργαζομένων και εργοδοτών, συμβάσεις και αποζημιώσεις.",
      icon: <Scale className="w-5 h-5 stroke-[1.5px]" />
    },
    {
      title: "Διοικητικό Δίκαιο",
      desc: "Διαφορές με το δημόσιο, προσφυγές και αιτήσεις ακυρώσεως.",
      icon: <Clock className="w-5 h-5 stroke-[1.5px]" />
    }
  ];

  return (
    <section className="section-padding bg-white border-y border-navy/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl font-serif text-navy mb-4">Τομείς Εξειδίκευσης</h2>
          <p className="text-navy/40 text-sm uppercase tracking-widest">Expertise & Practice Areas</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              className="group"
            >
              <div className="text-navy/20 mb-6 group-hover:text-navy transition-colors duration-500">
                {s.icon}
              </div>
              <h3 className="text-lg font-serif text-navy mb-4 border-b border-navy/5 pb-4 group-hover:border-navy/20 transition-colors duration-500">{s.title}</h3>
              <p className="text-navy/50 text-sm leading-relaxed font-light">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Testimonials = () => {
  const reviews = [
    {
      text: "Ένας εξαιρετικός άνθρωπος πάνω από όλα. Η κ. Βλαχοπούλου με κέρδισε με το ήθος της και την άμεση ανταπόκρισή της.",
      author: "Μαρία Κ."
    },
    {
      text: "Υπέροχο περιβάλλον που σε κάνει να νιώθεις ασφάλεια. Επαγγελματισμός και ουσιαστική ενημέρωση.",
      author: "Γιώργος Π."
    },
    {
      text: "Η ανθρωποκεντρική προσέγγιση του γραφείου είναι κάτι που σπάνια βρίσκεις σήμερα. Τους συστήνω ανεπιφύλακτα.",
      author: "Ελένη Δ."
    }
  ];

  return (
    <section className="section-padding bg-navy text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 opacity-[0.02] pointer-events-none">
        <Quote className="w-96 h-96 -mr-24 -mt-24" />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-3 gap-20">
          {reviews.map((r, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 1 }}
              className="relative"
            >
              <Quote className="w-6 h-6 text-gold/20 mb-8" />
              <p className="text-xl text-white/80 leading-relaxed mb-10 font-light italic">
                "{r.text}"
              </p>
              <div className="h-px w-12 bg-gold/40 mb-6"></div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold">{r.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const OfficeGallery = () => {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <div>
              <h2 className="text-5xl font-serif text-navy mb-8 leading-tight">Ένας χώρος που <br />εμπνέει ηρεμία</h2>
              <p className="text-navy/50 text-lg leading-relaxed font-light">
                Πιστεύουμε ότι το περιβάλλον στο οποίο συζητάμε τις υποθέσεις σας παίζει καθοριστικό ρόλο. Το γραφείο μας είναι σχεδιασμένο για να προσφέρει μια αίσθηση οικειότητας και φιλοξενίας.
              </p>
            </div>
            <div className="aspect-[16/9] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
              <img 
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1200" 
                alt="Office Detail" 
                className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="aspect-[3/4] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
            <img 
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1200" 
              alt="Main Office Space" 
              className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export const ContactInfo = () => {
  return (
    <section className="section-padding bg-white" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h2 className="text-4xl font-serif text-navy mb-8">Επικοινωνία</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gold/10 text-gold flex items-center justify-center rounded-full shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-navy">Διεύθυνση</p>
                  <p className="text-navy/60">Μελετίου Βασιλείου 19-21,<br />Νέος Κόσμος, Αθήνα</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gold/10 text-gold flex items-center justify-center rounded-full shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-navy">Τηλέφωνο</p>
                  <p className="text-navy/60">210 9020929</p>
                  <p className="text-navy/60">694 0798181</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gold/10 text-gold flex items-center justify-center rounded-full shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-navy">Email</p>
                  <p className="text-navy/60">info@vlachopoulou-law.gr</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-2 h-[400px] bg-sand rounded-sm overflow-hidden border border-navy/5">
            {/* Placeholder for Map */}
            <div className="w-full h-full flex items-center justify-center bg-navy/5 relative">
               <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" 
                alt="Map Placeholder" 
                className="w-full h-full object-cover opacity-50 grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center flex-col text-center p-6">
                <MapPin className="w-12 h-12 text-gold mb-4" />
                <p className="text-navy font-bold text-xl mb-2">Μελετίου Βασιλείου 19-21</p>
                <p className="text-navy/60">Νέος Κόσμος, Αθήνα</p>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Μελετίου+Βασιλείου+19-21+Νέος+Κόσμος+Αθήνα" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-6 px-6 py-3 bg-navy text-white text-sm font-medium rounded-sm hover:bg-navy/90 transition-all"
                >
                  Οδηγίες Χάρτη
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="py-12 px-6 bg-navy text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start">
          <span className="text-lg font-serif font-bold tracking-tight">
            ΒΛΑΧΟΠΟΥΛΟΥ ΑΝΝΑ-ΦΩΤΕΙΝΗ
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-medium">
            & ΣΥΝΕΡΓΑΤΕΣ | ΔΙΚΗΓΟΡΙΚΟ ΓΡΑΦΕΙΟ
          </span>
        </div>
        
        <div className="text-center md:text-right">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} Βλαχοπούλου Άννα-Φωτεινή. Με επιφύλαξη παντός δικαιώματος.
          </p>
          <p className="text-[10px] text-white/20 mt-1 uppercase tracking-widest">
            Σχεδιασμός με έμφαση στην ποιότητα
          </p>
        </div>
      </div>
    </footer>
  );
};
