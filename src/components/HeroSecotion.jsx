import React, { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import momo from "../assets/momo.png";
import springrolls from "../assets/springrolls.png";
import cornsoup from "../assets/cornsoup.png";
import paneer from "../assets/paneer.png";
import noodless from "../assets/noodles.png";
import potatos from "../assets/potatoes.png";

const baseImages = [
  {
    src: momo,
    title: "Steamed Momo",
    desc: "Soft, juicy momos served hot.",
    price: "$8.99",
    servings: "Serves 2-3",
    ingredients: "Flour, minced meat, onions, ginger, garlic",
    calories: "280 cal",
    prepTime: "20 mins",
  },
  {
    src: springrolls,
    title: "Spring Rolls",
    desc: "Crispy fried spring rolls with fiery sauce.",
    price: "$6.99",
    servings: "Serves 2",
    ingredients: "Spring roll wrapper, vegetables, shrimp, sweet chili sauce",
    calories: "220 cal",
    prepTime: "15 mins",
  },
  {
    src: cornsoup,
    title: "Corn Soup",
    desc: "Creamy and aromatic corn soup.",
    price: "$5.99",
    servings: "Single bowl",
    ingredients: "Corn kernels, chicken broth, cream, scallions",
    calories: "180 cal",
    prepTime: "10 mins",
  },
  {
    src: paneer,
    title: "Paneer Tikka",
    desc: "Tender paneer with rich spices.",
    price: "$9.99",
    servings: "Serves 2",
    ingredients: "Paneer, yogurt, garam masala, lemon, cilantro",
    calories: "310 cal",
    prepTime: "25 mins",
  },
  {
    src: noodless,
    title: "Szechuan Noodles",
    desc: "Twisted noodles with fiery sauce.",
    price: "$7.99",
    servings: "Serves 2",
    ingredients: "Egg noodles, soy sauce, chili oil, garlic, sesame",
    calories: "350 cal",
    prepTime: "18 mins",
  },
  {
    src: potatos,
    title: "Crispy Potatoes",
    desc: "Golden fried potatoes with seasoning.",
    price: "$4.99",
    servings: "Single portion",
    ingredients: "Fresh potatoes, sea salt, spices, rosemary",
    calories: "200 cal",
    prepTime: "12 mins",
  },
];

const images = baseImages;

export default function HeroSecotion() {
  const [index, setIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const carouselImgsRef = useRef([]);
  const headingRef = useRef(null);
  const descRef = useRef(null);
  const buttonRef = useRef(null);
  const bgBlobsRef = useRef({
    blob1: null,
    blob2: null,
    blob3: null,
  });

  // Calculate circular positions for carousel (all dishes in a circle)
  const getCircularPositions = (currentIndex) => {
    const positions = [];
    const radius = 320; // Distance from center
    const angleSlice = (Math.PI * 2) / images.length;

    images.forEach((_, i) => {
      // Calculate angle for each dish
      const angle =
        angleSlice * ((i - currentIndex + images.length) % images.length);

      // Calculate x, y position on circle
      const x = Math.sin(angle) * radius;
      const y = Math.cos(angle) * radius;

      const distance = (i - currentIndex + images.length) % images.length;
      const isCentered = distance === 0;

      positions[i] = {
        x,
        y,
        scale: isCentered ? 1.8 : 0.65,
        opacity: isCentered ? 1 : 0.6,
        rotateY: 0,
        filter: isCentered
          ? "drop-shadow(0 0 60px rgba(248, 113, 113, 1))"
          : "drop-shadow(0 0 12px rgba(0, 0, 0, 0.3))",
        zIndex: isCentered ? 50 : 10 - distance,
        angle: angle * (180 / Math.PI),
      };
    });

    return positions;
  };

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    const nextIndex = (index + 1) % images.length;
    animateSlideTransition(index, nextIndex, true);
    setIndex(nextIndex);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    const prevIndex = (index - 1 + images.length) % images.length;
    animateSlideTransition(index, prevIndex, false);
    setIndex(prevIndex);
  };

  const selectSlide = (i) => {
    if (isAnimating || i === index) return;
    setIsAnimating(true);
    animateSlideTransition(index, i, i > index);
    setIndex(i);
  };

  const animateSlideTransition = (fromIndex, toIndex, isForward) => {
    const tl = gsap.timeline({
      onComplete: () => setIsAnimating(false),
    });

    const fromPositions = getCircularPositions(fromIndex);
    const toPositions = getCircularPositions(toIndex);

    // Animate all carousel images in circular motion
    carouselImgsRef.current.forEach((img, i) => {
      if (!img) return;
      const fromPos = fromPositions[i];
      const toPos = toPositions[i];

      tl.to(
        img,
        {
          x: toPos.x,
          y: toPos.y,
          scale: toPos.scale,
          opacity: toPos.opacity,
          rotationY: toPos.rotateY,
          rotate: isForward ? "+=360deg" : "-=360deg",
          filter: toPos.filter,
          zIndex: toPos.zIndex,
          duration: 1,
          ease: "power3.inOut",
        },
        0
      );
    });

    // Animate text content with stagger
    if (headingRef.current) {
      tl.to(
        headingRef.current,
        {
          x: -50,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
        },
        0
      );
      tl.to(
        headingRef.current,
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
        },
        0.3
      );
    }

    if (descRef.current) {
      tl.to(
        descRef.current,
        {
          x: -50,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
        },
        0
      );
      tl.to(
        descRef.current,
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
        },
        0.4
      );
    }

    if (buttonRef.current) {
      tl.to(
        buttonRef.current,
        {
          x: -50,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
        },
        0
      );
      tl.to(
        buttonRef.current,
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
        },
        0.5
      );
    }
  };

  // Initialize animations on mount
  useEffect(() => {
    const positions = getCircularPositions(index);

    carouselImgsRef.current.forEach((img, i) => {
      if (!img) return;
      const pos = positions[i];
      gsap.set(img, {
        x: pos.x,
        y: pos.y,
        scale: pos.scale,
        opacity: pos.opacity,
        rotationY: pos.rotateY,
        filter: pos.filter,
        zIndex: pos.zIndex,
      });
    });
  }, []);

  // Animate background blobs
  useEffect(() => {
    if (bgBlobsRef.current.blob1) {
      gsap.to(bgBlobsRef.current.blob1, {
        y: -40,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }
    if (bgBlobsRef.current.blob2) {
      gsap.to(bgBlobsRef.current.blob2, {
        y: 40,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1,
      });
    }
    if (bgBlobsRef.current.blob3) {
      gsap.to(bgBlobsRef.current.blob3, {
        x: -50,
        y: -50,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2,
      });
    }
  }, []);

  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex flex-col items-center justify-center">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          ref={(el) => (bgBlobsRef.current.blob1 = el)}
          className="absolute top-20 left-10 w-72 h-72 bg-red-600 rounded-full opacity-10 blur-3xl"
        ></div>
        <div
          ref={(el) => (bgBlobsRef.current.blob2 = el)}
          className="absolute bottom-20 right-10 w-72 h-72 bg-orange-600 rounded-full opacity-10 blur-3xl"
        ></div>
        <div
          ref={(el) => (bgBlobsRef.current.blob3 = el)}
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-yellow-500 rounded-full opacity-5 blur-3xl"
        ></div>
      </div>

      {/* Main Content */}
      <div className="relative w-full flex flex-col lg:flex-row items-center justify-center gap-16 px-8 md:px-16 z-10">
        {/* Left - Circular Carousel */}
        <div className="flex-1 flex flex-col items-center">
          {/* Main Circular Carousel */}
          <div
            className="relative w-full h-screen md:h-96 flex items-center justify-center mb-12 max-w-4xl"
            style={{
              perspective: "1200px",
            }}
          >
            {images.map((item, i) => (
              <img
                key={i}
                ref={(el) => (carouselImgsRef.current[i] = el)}
                src={item.src}
                alt={item.title}
                className="absolute w-56 h-56 rounded-3xl object-cover cursor-pointer transition-all"
                onClick={() => selectSlide(i)}
                style={{
                  willChange: "transform",
                  backfaceVisibility: "hidden",
                }}
              />
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-6">
            <button
              onClick={nextSlide}
              disabled={isAnimating}
              className="bg-linear-to-r from-red-700 to-orange-600 text-white font-bold py-3 px-12 rounded-xl hover:from-red-600 hover:to-orange-500 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
            >
              Next Dish →
            </button>
          </div>
        </div>

        {/* Right - Content */}
        <div className="flex-1 text-center lg:text-left max-w-lg">
          <h1
            ref={headingRef}
            className="text-5xl md:text-6xl font-bold mb-6 bg-linear-to-r from-yellow-400 via-red-500 to-orange-500 bg-clip-text text-transparent"
            style={{
              letterSpacing: "0.02em",
            }}
          >
            {images[index].title}
          </h1>

          <div className="h-1 bg-linear-to-r from-red-600 to-orange-500 rounded-full mb-8 w-32"></div>

          <p
            ref={descRef}
            className="text-lg text-gray-300 mb-8 leading-relaxed"
          >
            {images[index].desc}
          </p>

          {/* Detailed Info Grid */}
          <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
            <div className="bg-gray-900 bg-opacity-50 p-4 rounded-lg border border-orange-500 border-opacity-30">
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-2">
                Price
              </p>
              <p className="text-orange-400 font-bold text-lg">
                {images[index].price}
              </p>
            </div>
            <div className="bg-gray-900 bg-opacity-50 p-4 rounded-lg border border-orange-500 border-opacity-30">
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-2">
                Servings
              </p>
              <p className="text-yellow-300 font-bold">
                {images[index].servings}
              </p>
            </div>
            <div className="bg-gray-900 bg-opacity-50 p-4 rounded-lg border border-orange-500 border-opacity-30">
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-2">
                Calories
              </p>
              <p className="text-red-400 font-bold">{images[index].calories}</p>
            </div>
            <div className="bg-gray-900 bg-opacity-50 p-4 rounded-lg border border-orange-500 border-opacity-30">
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-2">
                Prep Time
              </p>
              <p className="text-green-400 font-bold">
                {images[index].prepTime}
              </p>
            </div>
          </div>

          {/* Ingredients */}
          <div className="mb-8 bg-gray-900 bg-opacity-40 p-4 rounded-lg border border-red-600 border-opacity-30">
            <p className="text-gray-400 text-xs uppercase tracking-wide mb-3 font-bold">
              Key Ingredients
            </p>
            <p className="text-gray-300 text-sm leading-relaxed">
              {images[index].ingredients}
            </p>
          </div>

          <button
            ref={buttonRef}
            onClick={nextSlide}
            disabled={isAnimating}
            className="w-full bg-linear-to-r from-red-700 to-orange-600 hover:from-red-600 hover:to-orange-500 text-yellow-300 font-bold py-4 px-12 rounded-xl shadow-2xl text-lg transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50"
            style={{
              textShadow: "0 0 10px rgba(0, 0, 0, 0.5)",
            }}
          >
            Order Now
          </button>
        </div>
      </div>
    </section>
  );
}
