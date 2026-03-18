import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ZoomIn, Images, Frame } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface GalleryImage {
  src: string;
  title: string;
  description: string;
}

const galleryImages: GalleryImage[] = [
  {
    src: '/gallery-portrait.jpg',
    title: 'The Royal Portrait',
    description: 'Her Majesty in the enchanted gardens',
  },
  {
    src: '/gallery-ballroom.jpg',
    title: 'The Grand Ballroom',
    description: 'Where royal celebrations come to life',
  },
  {
    src: '/gallery-forest.jpg',
    title: 'The Enchanted Forest',
    description: 'Magical realms beyond the castle walls',
  },
  {
    src: '/gallery-garden.jpg',
    title: 'The Royal Gardens',
    description: 'Where roses bloom in eternal spring',
  },
  {
    src: '/gallery-knight.jpg',
    title: 'The Noble Knight',
    description: 'Guardian of the kingdom',
  },
  {
    src: '/gallery-celebration.jpg',
    title: 'The Grand Feast',
    description: 'A celebration fit for a queen',
  },
];

const GallerySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      if (headingRef.current) {
        const trigger = ScrollTrigger.create({
          trigger: headingRef.current,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(
              headingRef.current,
              { y: 60, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
            );
          },
          once: true,
        });
        triggersRef.current.push(trigger);
      }

      // Grid cards animation
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.gallery-card');
        cards.forEach((card, index) => {
          const trigger = ScrollTrigger.create({
            trigger: card,
            start: 'top 85%',
            onEnter: () => {
              gsap.fromTo(
                card,
                { 
                  scale: 0.8, 
                  opacity: 0,
                  rotateX: 15,
                },
                { 
                  scale: 1, 
                  opacity: 1,
                  rotateX: 0,
                  duration: 0.6, 
                  delay: index * 0.1,
                  ease: 'back.out(1.4)',
                }
              );
            },
            once: true,
          });
          triggersRef.current.push(trigger);
        });
      }
    }, sectionRef);

    return () => {
      triggersRef.current.forEach((trigger) => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedImage]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background stars */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Images className="w-6 h-6 text-gold" />
            <span className="font-cinzel text-gold text-sm tracking-widest uppercase">Royal Archives</span>
            <Images className="w-6 h-6 text-gold" />
          </div>
          <h2 className="font-cinzel-decorative text-3xl md:text-5xl text-white mb-4">
            The <span className="text-gold text-glow-gold">Royal Gallery</span>
          </h2>
          <p className="font-crimson text-text-muted text-lg max-w-2xl mx-auto">
            Magical moments captured from throughout the kingdom
          </p>
        </div>

        {/* Gallery Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000"
        >
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="gallery-card group relative cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              {/* Tapestry Frame */}
              <div className="relative bg-gradient-to-br from-medieval-light-purple to-medieval-purple p-3 rounded-lg border-2 border-gold/50 transition-all duration-500 group-hover:border-gold group-hover:shadow-glow-gold preserve-3d">
                {/* Corner ornaments */}
                <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-gold rounded-tl opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-gold rounded-tr opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-gold rounded-bl opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-gold rounded-br opacity-50 group-hover:opacity-100 transition-opacity" />

                {/* Image container */}
                <div className="relative overflow-hidden rounded-md aspect-square">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-medieval-dark/90 via-medieval-dark/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Zoom icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="bg-gold/20 backdrop-blur-sm p-3 rounded-full border border-gold/50">
                      <ZoomIn className="w-6 h-6 text-gold" />
                    </div>
                  </div>

                  {/* Title overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="font-cinzel text-gold text-lg">{image.title}</h3>
                    <p className="font-crimson text-text-light text-sm">{image.description}</p>
                  </div>
                </div>

                {/* Frame decoration */}
                <div className="absolute inset-0 pointer-events-none">
                  <Frame className="absolute top-2 left-2 w-4 h-4 text-gold/30" />
                  <Frame className="absolute top-2 right-2 w-4 h-4 text-gold/30 rotate-90" />
                  <Frame className="absolute bottom-2 left-2 w-4 h-4 text-gold/30 -rotate-90" />
                  <Frame className="absolute bottom-2 right-2 w-4 h-4 text-gold/30 rotate-180" />
                </div>
              </div>

              {/* Hover lift effect */}
              <div className="absolute inset-0 bg-gold/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 translate-y-2" />
            </div>
          ))}
        </div>

        {/* Decorative bottom element */}
        <div className="mt-16 flex justify-center">
          <div className="flex items-center gap-4">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-gold/50" />
            <span className="text-2xl animate-float">🏰</span>
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-gold/50" />
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors p-2"
          >
            <X className="w-8 h-8" />
          </button>

          <div
            className="relative max-w-4xl max-h-[90vh] mx-4 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Frame */}
            <div className="bg-gradient-to-br from-gold/30 to-gold/10 p-2 rounded-xl">
              <div className="bg-medieval-dark p-2 rounded-lg">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="max-w-full max-h-[70vh] object-contain rounded"
                />
              </div>
            </div>

            {/* Caption */}
            <div className="mt-4 text-center">
              <h3 className="font-cinzel-decorative text-2xl text-gold mb-2">
                {selectedImage.title}
              </h3>
              <p className="font-crimson text-text-light">
                {selectedImage.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
