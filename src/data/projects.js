import cowatch from "../assets/projects/cowatch.png";
import blog from "../assets/projects/fullstack-blog.png";
import quizLab from "../assets/projects/quiz-lab.png";
import clock from "../assets/projects/digital-clock.png";

const projects = [
  {
    id: 1,
    title: "CoWatch",
    description:
      "Create a private room, vote on movies and watch together in sync.",
    image: cowatch,
    link: "https://cowatchcinema.online/",
  },
  {
    id: 2,
    title: "Fullstack Blog",
    description:
      "A blogging platform with authentication, post management and an admin panel.",
    image: blog,
    link: "https://github.com/Musa12121/fullstack-blog",
  },
  {
    id: 3,
    title: "Quiz Lab",
    description:
      "An interactive quiz with 15 questions about HTML, CSS and JavaScript.",
    image: quizLab,
    link: "https://github.com/Musa12121/quiz-lab",
  },
  {
    id: 4,
    title: "Digital Clock",
    description:
      "A minimalist real-time digital clock built with React and Tailwind CSS.",
    image: clock,
    link: "https://github.com/Musa12121/digital-clock",
  },
];

export default projects;
