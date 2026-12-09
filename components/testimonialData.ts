import type { StaticImageData } from "next/image";

import TestimonialImg01 from "@/public/testimonials/ives.png";
import TestimonialImg02 from "@/public/testimonials/necoline.png";
import TestimonialImg03 from "@/public/testimonials/ioana.png";
import TestimonialImg04 from "@/public/testimonials/joana.png";
import TestimonialImg05 from "@/public/testimonials/tamas.png";
import TestimonialImg06 from "@/public/testimonials/oskar.png";
import TestimonialImg07 from "@/public/testimonials/ian.png";
import TestimonialImg08 from "@/public/testimonials/jamesw.png";
import TestimonialImg09 from "@/public/testimonials/vishwajeet.png";
import TestimonialImg10 from "@/public/testimonials/christian.png";
import TestimonialImg11 from "@/public/testimonials/dan.png";

export interface Testimonial {
  img: StaticImageData;
  url: string;
  quote: string;
  name: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    img: TestimonialImg01,
    url: "https://www.linkedin.com/in/ivesvh/",
    quote:
      "From all the people that I've worked with, James is one of the people who has shown most ownership, reliability and clear communication. It's a joy to work with him, and you can be certain that he gets the job done when asked. He set up the whole support system at CodeSandbox, and even took on extra work like rewriting our website to a new technology stack",
    name: "Ives van Hoorne",
    role: "Founder & CTO",
  },
  {
    img: TestimonialImg02,
    url: "https://www.linkedin.com/in/necoline/",
    quote:
      "In the 2 years of working together James has cultivated a support system that goes beyond resolving customer concerns and has become an essential part of community building, product feedback and an important source of health metrics.",
    name: "Necoline Hubner",
    role: "Head of Product",
  },
  {
    img: TestimonialImg03,
    url: "https://www.linkedin.com/in/ioanachiorean/",
    quote:
      "I was lucky to work directly with James Amey on different initiatives that involved Engineering and Support. He always showed professionalism and cultivated and improved a community and customer support system. His involvement went beyond the role by helping both Product and Engineering with feedback, ideas, and solutions too. He is an instrumental part of dealing with customer success and community building. His attention to requests, managing priorities and severity of multiple tracks and products at times, was always impressive!",
    name: "Ioana Chiorean",
    role: "Engineering Manager",
  },
  {
    img: TestimonialImg04,
    url: "https://www.linkedin.com/in/joana-telker/",
    quote:
      "It is a pleasure to collaborate with James. He takes great pride in driving process improvement initiatives and compliance matters. It's been very refreshing to work with James because he concerns himself with matters beyond his responsibilities and gets involved where reinforcement is needed regardless of his role. I also very much appreciate his support in helping us shape our company culture. He has been fantastic about getting new team members integrated.",
    name: "Joana Telker",
    role: "People Operations Manager",
  },
  {
    img: TestimonialImg05,
    url: "https://www.linkedin.com/in/tamasszuromi/",
    quote:
      "What truly sets James apart is his proactive approach to problem-solving. He not only addressed incoming issues with expertise and empathy but also anticipated potential challenges, offering proactive solutions that enhanced our overall support experience. Beyond his technical proficiency, James is a fantastic collaborator and team player. He seamlessly integrated feedback, communicated effectively with everybody, and fostered a positive working environment that contributed to our collective success.",
    name: "Tamas Szuromi",
    role: "Product Manager & Data Analyst",
  },
  {
    img: TestimonialImg06,
    url: "https://www.linkedin.com/in/vaneeden/",
    quote:
      "For years he's been a driving force in customer support and has shown tremendous adaptation skills in handling different tasks: from streamlining how a product team categorizes and learns from support channel feedback, designing weekly reporting all the way up to handling vendor deals with an awareness of economics.",
    name: "Oskar van Eeden",
    role: "Head of Business Operations",
  },
  {
    img: TestimonialImg07,
    url: "https://www.linkedin.com/in/ianrobertlyon/",
    quote:
      "James is one of a small handful of people I'd turn to if I need someone guaranteed to be great; there's not many people with the ability to turn their hand to pretty much anything, but James' approach to work and his adaptability have been absolutely stellar in every instance I've had the pleasure of working with him.\n\nHe's committed to doing things properly, with no half-measures, and every process or system he's ever touched has been improved immensely from his involvement.\n\nIf you hire James, you're getting someone with a deep well of experience across the board and the grit and tenacity to roll up his sleeves and put the work in to drive your company forward, whether that's by leading from the front or getting deeply involved in the minutiae, James works hard without ego or assumption and always delivers to an unbelievably high standard.",
    name: "Ian Lyon",
    role: "TechOps Lead",
  },
  {
    img: TestimonialImg08,
    url: "https://www.linkedin.com/in/jamesswhite/",
    quote:
      "I worked with James on the founding Support team at Together. I enjoyed collaborating and working with him as we tried to build out process and pipeline supporting our customers and sharing a common passion in making pizza. James comes with the ability to go both wide on technical topics but also dig deep. He also built tooling integrations into existing systems at Together to optimize and streamline our workflows. He has a mind for process and was someone I could bounce ideas off of. I think any team would benefit from his skill.",
    name: "James White",
    role: "Technical Account Manager",
  },
  {
    img: TestimonialImg09,
    url: "https://www.linkedin.com/in/vishwajeetdabholkar/",
    quote:
      "I have had the pleasure of working with James since I joined Together AI as a Customer Support Engineer, and I can confidently say he's one of the most humble, kind, and enthusiastic people I've worked with.\n\n From day one, James made sure I felt comfortable and supported, he helped me ramp up quickly, walked me through our processes end-to-end, and ensured I never felt overwhelmed while settling into the role. In my first few weeks, he consistently guided me case by case, always taking the time to explain context, share best practices, and help me build confidence in my decisions.\n\nJames is not only deeply knowledgeable, but also exceptionally good at simplifying complex topics in the most approachable way. He has been a guide, a mentor, and a great friend, and I would highly recommend working with him, whether as a teammate or under his leadership.",
    name: "Vishwajeet Dabholkar",
    role: "Customer Support Engineer",
  },
  {
    img: TestimonialImg10,
    url: "https://www.linkedin.com/in/christian-alfoni-a127a856/",
    quote:
      "Earlier in my career I did work with support and customer care. In a very different domain, but I got first hands experience on what it means to build customer relationships through support and how to navigate that incredibly tricky space of managing customer expectations, showing dedication and taking the time to find that human connection.\n\nWorking with James at CodeSandbox I experienced that same focus and value set. He is incredibly dedicated to his work. He is constantly looking for opportunities to improve the communication internally and externally. Often support can become this after thought in product development, but James sees support as an equally critical role. He wants to be there as the product develops, he demands time from product teams to talk about support and over time he makes support as natural part of product development and company strategies as any other role.",
    name: "Christian Alfoni",
    role: "Principal Engineer",
  },
  {
    img: TestimonialImg11,
    url: "https://www.linkedin.com/in/danwaters007/",
    quote:
      "As one of Together's first support engineers, and first based abroad, James had the tall task of managing support across a high-volume, US-based, product-led business. To address the sheer variety and technical depth required, James built tools, automation, and processes that the CX team relies on daily to understand & triage customer health and issues. Beyond his technical skillset, James is known for his friendly demeanor and problem-solving focus. James possesses a unique mix of strong critical thinking skills, genuine customer empathy, and the ability to just get things done, even when the rest of the team might be across an ocean.",
    name: "Dan Waters",
    role: "Staff Solutions Architect",
  },
];