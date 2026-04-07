import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Navbar, Hero, ServicesGrid, Testimonials, OfficeGallery, ContactInfo, Footer } from "./components/Layout";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const HomePage = () => (
  <>
    <Hero />
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
        <div>
          <span className="text-gold font-bold tracking-[0.3em] uppercase text-[10px] mb-6 block">Our Approach</span>
          <h2 className="text-5xl md:text-6xl font-serif text-navy mb-10 leading-tight">
            Προσωπική ενασχόληση με κάθε υπόθεση
          </h2>
          <p className="text-navy/50 text-lg leading-relaxed mb-8 font-light">
            Στο γραφείο μας, δεν είστε απλά ένας αριθμός υπόθεσης. Η κ. Βλαχοπούλου και οι συνεργάτες της αναλαμβάνουν προσωπικά κάθε πτυχή της νομικής σας εκπροσώπησης.
          </p>
          <p className="text-navy/50 text-lg leading-relaxed font-light">
            Με άψογο επαγγελματισμό και άμεση ενημέρωση, χτίζουμε σχέσεις εμπιστοσύνης που διαρκούν, προσφέροντας λύσεις προσαρμοσμένες στις δικές σας ανάγκες.
          </p>
        </div>
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" 
              alt="Minimal Architecture" 
              className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
    <ServicesGrid />
    <Testimonials />
    <OfficeGallery />
    <ContactInfo />
  </>
);

const ServicesPage = () => (
  <div className="pt-20">
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-serif mb-10">Υπηρεσίες</h1>
        <div className="h-px w-24 bg-navy/10 mb-10"></div>
        <p className="text-navy/50 max-w-2xl text-xl font-light leading-relaxed">
          Εξειδικευμένη νομική υποστήριξη σε ένα ευρύ φάσμα δικαίου, με έμφαση στη λεπτομέρεια και την αποτελεσματικότητα.
        </p>
      </div>
    </section>
    <ServicesGrid />
    <section className="section-padding bg-[#fafafa]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-24">
          {[
            { step: "01", title: "Συνάντηση", desc: "Ακούμε την ιστορία σας και αναλύουμε τα δεδομένα της υπόθεσης σε ένα περιβάλλον απόλυτης εχεμύθειας." },
            { step: "02", title: "Στρατηγική", desc: "Διαμορφώνουμε την καλύτερη δυνατή νομική προσέγγιση με γνώμονα το δικό σας συμφέρον." },
            { step: "03", title: "Αποτέλεσμα", desc: "Προχωράμε στις απαραίτητες ενέργειες, κρατώντας σας ενήμερους σε κάθε στάδιο." }
          ].map((item, i) => (
            <div key={i}>
              <span className="text-xs font-bold text-gold/40 block mb-6 tracking-widest">{item.step}</span>
              <h3 className="text-2xl font-serif text-navy mb-6">{item.title}</h3>
              <p className="text-navy/50 text-sm leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

const PhilosophyPage = () => (
  <div className="pt-20">
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
        <div className="aspect-[4/5] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
          <img 
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1000" 
            alt="Minimal Interior" 
            className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <span className="text-gold font-bold tracking-[0.3em] uppercase text-[10px] mb-6 block">Philosophy</span>
          <h1 className="text-5xl md:text-6xl font-serif text-navy mb-10 leading-tight">Ανθρωποκεντρική Προσέγγιση</h1>
          <p className="text-navy/50 text-lg leading-relaxed mb-10 font-light">
            Πιστεύουμε ότι ο δικηγόρος δεν είναι απλά ένας νομικός παραστάτης, αλλά ένας σύμβουλος και συμπαραστάτης. Η φιλοσοφία μας βασίζεται στο ήθος, την ειλικρίνεια και την ουσιαστική επικοινωνία.
          </p>
          <div className="space-y-8">
            {[
              "Σεβασμός στην προσωπικότητα και τις ανάγκες του κάθε πελάτη.",
              "Απόλυτη διαφάνεια και ειλικρίνεια ως προς την έκβαση της υπόθεσης.",
              "Συνεχής επιστημονική κατάρτιση και προσήλωση στη λεπτομέρεια."
            ].map((text, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="w-px h-12 bg-gold/30 shrink-0"></div>
                <p className="text-navy/70 font-light leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    <Testimonials />
  </div>
);

const ContactPage = () => (
  <div className="pt-20">
    <ContactInfo />
    <section className="section-padding bg-sand border-t border-navy/5">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-serif text-navy mb-6">Είμαστε εδώ για εσάς</h2>
        <p className="text-navy/70 mb-10">
          Μπορείτε να μας καλέσετε για να προγραμματίσουμε μια συνάντηση στο χώρο μας. Θα χαρούμε να σας γνωρίσουμε και να συζητήσουμε την υπόθεσή σας.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-8">
          <a href="tel:2109020929" className="flex flex-col items-center p-8 bg-white rounded-sm shadow-sm hover:shadow-md transition-all border border-navy/5">
            <span className="text-gold text-xs font-bold uppercase tracking-widest mb-2">Σταθερό</span>
            <span className="text-2xl font-serif text-navy">210 9020929</span>
          </a>
          <a href="tel:6940798181" className="flex flex-col items-center p-8 bg-white rounded-sm shadow-sm hover:shadow-md transition-all border border-navy/5">
            <span className="text-gold text-xs font-bold uppercase tracking-widest mb-2">Κινητό</span>
            <span className="text-2xl font-serif text-navy">694 0798181</span>
          </a>
        </div>
      </div>
    </section>
  </div>
);

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/philosophy" element={<PhilosophyPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
