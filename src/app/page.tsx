"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import SplitAbout from '@/components/sections/about/SplitAbout';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import ContactText from '@/components/sections/contact/ContactText';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import { CheckCircle, DollarSign, Heart, Home, Leaf, Quote, Sparkles, Star, UtensilsCrossed, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="smallMedium"
      sizing="mediumLargeSizeLargeTitles"
      background="floatingGradient"
      cardStyle="soft-shadow"
      primaryButtonStyle="flat"
      secondaryButtonStyle="glass"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Lavish Bite"
          navItems={[
            { name: "Home", id: "home" },
            { name: "About", id: "about" },
            { name: "Menu", id: "menu" },
            { name: "Why Us", id: "why-us" },
            { name: "Location", id: "location" }
          ]}
          button={{
            text: "Order Now",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardTestimonial
          title="Delicious Fast Food in Toba Tek Singh"
          description="Fresh Taste, Fast Service & Quality Food"
          tag="Welcome to Lavish Bite"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "View Menu", href: "#menu" },
            { text: "Order Now", href: "#contact" }
          ]}
          buttonAnimation="blur-reveal"
          imageSrc="http://img.b2bpic.net/free-photo/black-burger-with-beef-tomato-bell-peppers-lettuce-pickled-cucumber_140725-5733.jpg?_wi=1"
          imageAlt="Delicious burger from Lavish Bite"
          mediaAnimation="slide-up"
          testimonials={[
            {
              name: "Ahmed Khan",              handle: "@ahmedkhan",              testimonial: "Best burgers in Toba Tek Singh! Fresh ingredients and quick service.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-happy-woman-work_23-2149304146.jpg?_wi=1"
            },
            {
              name: "Fatima Ali",              handle: "@fatimali",              testimonial: "Family loves their pizza and fries. Highly recommended!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/crazy-young-man-with-table-happy-expression_1194-4633.jpg?_wi=1"
            },
            {
              name: "Usman Malik",              handle: "@usmanmalik",              testimonial: "Perfect spot for quick lunch. Affordable and delicious.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-business-woman-office_1398-6.jpg?_wi=1"
            }
          ]}
          testimonialRotationInterval={5000}
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="About Lavish Bite"
          description="Lavish Bite is a modern fast food restaurant offering a variety of fresh and tasty meals. Whether you want a quick snack, a meal with friends, or a family dinner, Lavish Bite is the perfect place. We are committed to serving delicious food with exceptional service in a comfortable environment."
          tag="Our Story"
          tagIcon={Heart}
          tagAnimation="slide-up"
          bulletPoints={[
            {
              title: "Fresh Ingredients",              description: "We use only the freshest ingredients to prepare every meal",              icon: Leaf
            },
            {
              title: "Quality Taste",              description: "Our skilled team ensures consistent, delicious flavors",              icon: Star
            },
            {
              title: "Fast Service",              description: "Quick preparation without compromising on quality",              icon: Zap
            },
            {
              title: "Comfortable Environment",              description: "Welcoming dine-in space perfect for families and friends",              icon: Home
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/group-friends-fast-food-restaurant-eating-cheeseburgers_23-2148718872.jpg?_wi=1"
          imageAlt="Lavish Bite restaurant interior"
          mediaAnimation="slide-up"
          textboxLayout="split"
          useInvertedBackground={true}
          buttons={[
            { text: "Learn More", href: "#" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardThree
          title="Our Delicious Menu"
          description="Explore our wide variety of fast food options prepared fresh to order. From juicy burgers to crispy fries and delicious pizzas, we have something for everyone."
          tag="Menu"
          tagIcon={UtensilsCrossed}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          carouselMode="buttons"
          products={[
            {
              id: "zinger-burger",              name: "Zinger Burger",              price: "Rs. 350",              imageSrc: "http://img.b2bpic.net/free-photo/selective-focus-big-burger-cooked-cafe-staying-plate_7502-9267.jpg?_wi=1",              imageAlt: "Crispy Zinger Burger"
            },
            {
              id: "chicken-pizza",              name: "Chicken Pizza",              price: "Rs. 550",              imageSrc: "http://img.b2bpic.net/free-photo/pizza-with-sausage-corn-beans-shrimp-bacon-wooden-plate_1150-27088.jpg?_wi=1",              imageAlt: "Fresh Chicken Pizza"
            },
            {
              id: "french-fries",              name: "French Fries",              price: "Rs. 150",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-eating-delicious-dish-poutine_23-2149486038.jpg?_wi=1",              imageAlt: "Golden Crispy French Fries"
            }
          ]}
        />
      </div>

      <div id="why-us" data-section="why-us">
        <FeatureCardTwentyFive
          title="Why Choose Lavish Bite?"
          description="We stand out because of our commitment to quality, taste, and exceptional customer service. Every meal is prepared with care to ensure your satisfaction."
          tag="Benefits"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="slide-up"
          carouselMode="buttons"
          features={[
            {
              title: "Fresh & Delicious Food",              description: "Quality ingredients prepared fresh daily for maximum flavor and nutrition",              icon: Sparkles,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/black-burger-with-beef-tomato-bell-peppers-lettuce-pickled-cucumber_140725-5733.jpg?_wi=2",                  imageAlt: "Fresh ingredients"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/pizza-with-sausage-corn-beans-shrimp-bacon-wooden-plate_1150-27088.jpg?_wi=2",                  imageAlt: "Quality meals"
                }
              ]
            },
            {
              title: "Affordable Prices",              description: "Premium quality food at prices that won't break your budget",              icon: DollarSign,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-eating-delicious-dish-poutine_23-2149486038.jpg?_wi=2",                  imageAlt: "Value meals"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/selective-focus-big-burger-cooked-cafe-staying-plate_7502-9267.jpg?_wi=2",                  imageAlt: "Budget-friendly options"
                }
              ]
            },
            {
              title: "Fast & Friendly Service",              description: "Quick service without compromising on hospitality and care",              icon: Zap,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/group-friends-fast-food-restaurant-eating-cheeseburgers_23-2148718872.jpg?_wi=2",                  imageAlt: "Service excellence"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/black-burger-with-beef-tomato-bell-peppers-lettuce-pickled-cucumber_140725-5733.jpg?_wi=3",                  imageAlt: "Quick preparation"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="location" data-section="location">
        <ContactText
          text="📍 Lavish Bite, Jhang–Toba Tek Singh Road, Near Degree College for Boys, Toba Tek Singh, Punjab, Pakistan\n\n⏰ Opening Hours: 11:00 AM – Late Night\n\n📞 Phone: +92 328 5500443\n\nVisit us today for the best fast food experience in Toba Tek Singh!"
          animationType="entrance-slide"
          buttons={[
            { text: "Call Us", href: "tel:+923285500443" },
            { text: "Order Online", href: "#" }
          ]}
          background={{ variant: "animated-grid" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="What Our Customers Say"
          description="Don't just take our word for it—hear from the families and friends who enjoy Lavish Bite regularly."
          tag="Testimonials"
          tagIcon={Quote}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          showRating={true}
          animationType="slide-up"
          carouselMode="buttons"
          testimonials={[
            {
              id: "1",              name: "Sarah Ahmed",              handle: "@sarahahmed",              testimonial: "Absolutely love their burgers! Fresh, juicy, and perfectly seasoned. The service is super quick even during rush hours.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-happy-woman-work_23-2149304146.jpg?_wi=2"
            },
            {
              id: "2",              name: "Hassan Khan",              handle: "@hassankhan",              testimonial: "Best pizza in town! The cheese melts perfectly and the crust is crispy. Highly recommend for family dinners.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/crazy-young-man-with-table-happy-expression_1194-4633.jpg?_wi=2"
            },
            {
              id: "3",              name: "Aisha Malik",              handle: "@aishamalik",              testimonial: "Great place for quick lunch breaks. The food is delicious and affordable. My go-to spot for fast food!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-business-woman-office_1398-6.jpg?_wi=2"
            },
            {
              id: "4",              name: "Bilal Raza",              handle: "@bilalraza",              testimonial: "Visited with my family last weekend. Amazing experience! Comfortable seating and friendly staff. Will definitely come back.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-confident-businessman-wearing-glasses_158595-5357.jpg"
            }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Quick Links",              items: [
                { label: "Home", href: "#home" },
                { label: "About Us", href: "#about" },
                { label: "Menu", href: "#menu" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Information",              items: [
                { label: "Location", href: "#location" },
                { label: "Hours", href: "#" },
                { label: "Phone", href: "tel:+923285500443" },
                { label: "Privacy Policy", href: "#" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Instagram", href: "https://instagram.com" },
                { label: "WhatsApp", href: "https://wa.me" },
                { label: "Email", href: "mailto:info@lavishbite.com" }
              ]
            }
          ]}
          bottomLeftText="© 2024 Lavish Bite. All rights reserved."
          bottomRightText="Toba Tek Singh, Pakistan"
        />
      </div>
    </ThemeProvider>
  );
}
