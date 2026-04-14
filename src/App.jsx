import { useState, useEffect } from 'react';
import { Moon, Sun, Github, Linkedin, Mail, Phone, MapPin, Download, ExternalLink, Award, Code, GraduationCap, BookOpen, Briefcase } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import '@/App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadResume = () => {
    // Open Google Drive resume link in new tab
    window.open('https://drive.google.com/uc?export=download&id=1QGftyZ-tkDzYylAAAqk-v71bGecTuh-u', '_blank');
  };

  const skills = {
    'Programming Languages': [
      { name: 'C', level: 85 },
      { name: 'C++', level: 85 },
      { name: 'Java', level: 80 },
      { name: 'Python', level: 75 }
    ],
    'Frontend Development': [
      { name: 'React', level: 80 },
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 85 },
      { name: 'JavaScript', level: 80 }
    ],
    'Core Concepts': [
      { name: 'OOP', level: 85 },
      { name: 'Data Structures', level: 80 },
      { name: 'Algorithms', level: 80 },
      { name: 'Problem Solving', level: 85 }
    ],
    'Database': [
      { name: 'MySQL', level: 75 }
    ]
  };

  const projects = [
    {
      title: 'Personal Portfolio Website',
      description: 'Developed and deployed a responsive personal portfolio website using React and tailwind CSS. Implemented mobile-first responsive design to ensure compatibility across devices.',
      tech: ['HTML5', 'CSS3', 'Vercel'],
      highlights: ['Responsive Design', 'Mobile-First Approach', 'Clean UI']
    },
    {
      title: 'WebSocket Client',
      description: 'Developed a C++ WebSocket client using WebSocket++ and ASIO with a CLI for sending and receiving messages. Implemented asynchronous networking with modular design and graceful error handling.',
      tech: ['C++', 'WebSocket++', 'ASIO', 'Linux'],
      highlights: ['Asynchronous Networking', 'CLI Interface', 'Error Handling']
    },
    {
      title: 'Smart File Organizer',
      description: 'Developed a command-line tool that scans target directories and automatically sorts files into specific folders based on file type, size, or modification date with user-friendly CLI.',
      tech: ['C++', 'CLI'],
      highlights: ['File Management', 'Automation', 'User-Friendly Interface']
    }
  ];

  const coursework = [
    { name: 'Data Structures & Algorithms', progress: 90, status: 'Completed' },
    { name: 'Networking', progress: 85, status: 'Completed' },
    { name: 'Cyber Security', progress: 80, status: 'In Progress' },
    { name: 'JavaScript', progress: 88, status: 'Completed' },
    { name: 'Java OOP Concepts', progress: 85, status: 'Completed' }
  ];

  const education = [
    {
      degree: 'Bachelor of Computer Applications',
      institution: 'JECRC University',
      location: 'Jaipur',
      year: '2023 - 2026',
      status: 'Pursuing'
    },
    {
      degree: 'Senior Secondary (Class 12)',
      institution: 'Silver Oak School',
      location: 'Jaipur',
      year: '2023',
      grade: '85%'
    },
    {
      degree: 'Secondary (Class 10)',
      institution: 'Silver Oak School',
      location: 'Jaipur',
      year: '2021',
      grade: '80%'
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-lg border-b border-border"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"
            >
              YB
            </motion.div>
            <div className="hidden md:flex space-x-8">
              {['About', 'Skills', 'Education', 'Certificates', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              className="rounded-full"
              data-testid="theme-toggle-button"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <motion.div style={{ opacity }} className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-cyan-500/20 to-purple-500/20 dark:from-blue-500/10 dark:via-cyan-500/10 dark:to-purple-500/10" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/30 dark:bg-blue-400/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400/30 dark:bg-purple-400/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-cyan-400/30 dark:bg-cyan-400/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </motion.div>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-purple-600 bg-clip-text text-transparent">
                Yash Beniwal
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl md:text-2xl text-muted-foreground mb-8"
            >
              Aspiring Developer | BCA Student | Problem Solver
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap justify-center gap-4 mb-8"
            >
              <a href="https://github.com/yashhbeniwal" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="lg" className="gap-2" data-testid="github-link">
                  <Github className="h-5 w-5" />
                  GitHub
                </Button>
              </a>
              <a href="https://www.linkedin.com/in/yashbeniwal/" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="lg" className="gap-2" data-testid="linkedin-link">
                  <Linkedin className="h-5 w-5" />
                  LinkedIn
                </Button>
              </a>
              <a href="mailto:yashbeniwal78@gmail.com">
                <Button variant="outline" size="lg" className="gap-2" data-testid="email-link">
                  <Mail className="h-5 w-5" />
                  Email
                </Button>
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Button size="lg" className="gap-2" onClick={handleDownloadResume} data-testid="download-resume-button">
                <Download className="h-5 w-5" />
                Download Resume
              </Button>
              <Button size="lg" variant="secondary" className="gap-2" onClick={() => scrollToSection('contact')}>
                Get In Touch
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">About Me</h2>
            <Card className="max-w-4xl mx-auto" data-testid="about-card">
              <CardContent className="pt-6">
                <p className="text-lg text-muted-foreground mb-6">
                  Aspiring Front-End Developer with a strong foundation in web technologies, programming, and problem-solving. Skilled in building responsive and user-friendly interfaces using modern tools and frameworks. Eager to learn, take on challenges, and contribute to creating seamless digital experiences in a dynamic development environment.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>Jaipur, India</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-5 w-5 text-primary" />
                    <span>+91 9166343458</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-primary" />
                    <span>yashbeniwal78@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    <span>JECRC University</span>
                  </div>
                </div>
                <Separator className="my-6" />
                <div>
                  <h3 className="font-semibold mb-3">Languages</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">English</Badge>
                    <Badge variant="secondary">Hindi</Badge>
                    <Badge variant="secondary">Spanish (Beginner)</Badge>
                  </div>
                </div>
                <Separator className="my-6" />
                <div>
                  <h3 className="font-semibold mb-3">Interests</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Web Development</Badge>
                    <Badge variant="outline">Building Personal Projects</Badge>
                    <Badge variant="outline">Exploring Modern Web Tools</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 dark:from-muted/50 dark:via-muted/50 dark:to-muted/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Skills & Expertise</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Object.entries(skills).map(([category, skillList]) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <Card data-testid={`skill-category-${category.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Code className="h-5 w-5 text-primary" />
                        {category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {skillList.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex justify-between mb-2">
                            <span className="font-medium">{skill.name}</span>
                            <span className="text-muted-foreground">{skill.level}%</span>
                          </div>
                          <Progress value={skill.level} className="h-2" />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
            <div className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle>Soft Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="text-base py-2 px-4">Communication</Badge>
                    <Badge variant="secondary" className="text-base py-2 px-4">Active Listener</Badge>
                    <Badge variant="secondary" className="text-base py-2 px-4">Team Collaboration</Badge>
                    <Badge variant="secondary" className="text-base py-2 px-4">Problem Solving</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Education</h2>
            <div className="space-y-6 max-w-4xl mx-auto">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-shadow" data-testid={`education-${index}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="flex items-center gap-2 mb-2">
                            <GraduationCap className="h-5 w-5 text-primary" />
                            {edu.degree}
                          </CardTitle>
                          <CardDescription className="text-base">
                            {edu.institution}, {edu.location}
                          </CardDescription>
                        </div>
                        <Badge variant="outline">{edu.year}</Badge>
                      </div>
                    </CardHeader>
                    {(edu.grade || edu.status) && (
                      <CardContent>
                        {edu.grade && (
                          <div className="flex items-center gap-2">
                            <Award className="h-4 w-4 text-primary" />
                            <span className="font-medium">Grade: {edu.grade}</span>
                          </div>
                        )}
                        {edu.status && (
                          <Badge variant="secondary" className="mt-2">{edu.status}</Badge>
                        )}
                      </CardContent>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-muted/50 dark:via-muted/50 dark:to-muted/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Certifications</h2>
            <div className="max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Card className="hover:shadow-xl transition-all hover:-translate-y-1" data-testid="certificate-internshala">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Award className="h-8 w-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-2xl mb-2">Full Stack Development with AI</CardTitle>
                        <CardDescription className="text-base">Internshala Training</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-muted-foreground">
                        Comprehensive training covering modern full-stack development practices integrated with AI technologies, 
                        including frontend frameworks, backend development, database management, and AI/ML integration.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Badge>Full Stack</Badge>
                        <Badge>AI/ML</Badge>
                        <Badge>Web Development</Badge>
                        <Badge>Modern Frameworks</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Academic Progress Section */}
      <section id="academic-progress" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Academic Progress</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Tracking my learning journey and coursework evaluation over time
            </p>
            <div className="max-w-4xl mx-auto space-y-6">
              {coursework.map((course, index) => (
                <motion.div
                  key={course.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-shadow" data-testid={`coursework-${index}`}>
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <BookOpen className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{course.name}</h3>
                            <Badge
                              variant={course.status === 'Completed' ? 'default' : 'secondary'}
                              className="mt-1"
                            >
                              {course.status}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">{course.progress}%</div>
                          <div className="text-xs text-muted-foreground">Progress</div>
                        </div>
                      </div>
                      <Progress value={course.progress} className="h-3" />
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 dark:from-muted/50 dark:via-muted/50 dark:to-muted/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Featured Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-xl transition-all hover:-translate-y-1" data-testid={`project-${index}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="flex items-center gap-2">
                          <Briefcase className="h-5 w-5 text-primary" />
                          {project.title}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <CardDescription className="text-sm leading-relaxed">
                        {project.description}
                      </CardDescription>
                      <div>
                        <p className="text-sm font-semibold mb-2">Technologies:</p>
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((tech) => (
                            <Badge key={tech} variant="outline">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-semibold mb-2">Key Highlights:</p>
                        <ul className="space-y-1">
                          {project.highlights.map((highlight) => (
                            <li key={highlight} className="text-sm text-muted-foreground flex items-center gap-2">
                              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Get In Touch</h2>
            <Card className="max-w-2xl mx-auto" data-testid="contact-card">
              <CardContent className="pt-6">
                <p className="text-center text-lg text-muted-foreground mb-8">
                  I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <a href="mailto:yashbeniwal78@gmail.com" className="block">
                    <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
                      <CardContent className="pt-6 text-center">
                        <Mail className="h-8 w-8 text-primary mx-auto mb-3" />
                        <h3 className="font-semibold mb-2">Email</h3>
                        <p className="text-sm text-muted-foreground">yashbeniwal78@gmail.com</p>
                      </CardContent>
                    </Card>
                  </a>
                  <a href="tel:+919166343458" className="block">
                    <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
                      <CardContent className="pt-6 text-center">
                        <Phone className="h-8 w-8 text-primary mx-auto mb-3" />
                        <h3 className="font-semibold mb-2">Phone</h3>
                        <p className="text-sm text-muted-foreground">+91 9166343458</p>
                      </CardContent>
                    </Card>
                  </a>
                  <a href="https://www.linkedin.com/in/yashbeniwal/" target="_blank" rel="noopener noreferrer" className="block">
                    <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
                      <CardContent className="pt-6 text-center">
                        <Linkedin className="h-8 w-8 text-primary mx-auto mb-3" />
                        <h3 className="font-semibold mb-2">LinkedIn</h3>
                        <p className="text-sm text-muted-foreground">linkedin.com/in/yashbeniwal</p>
                      </CardContent>
                    </Card>
                  </a>
                  <a href="https://github.com/yashhbeniwal" target="_blank" rel="noopener noreferrer" className="block">
                    <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
                      <CardContent className="pt-6 text-center">
                        <Github className="h-8 w-8 text-primary mx-auto mb-3" />
                        <h3 className="font-semibold mb-2">GitHub</h3>
                        <p className="text-sm text-muted-foreground">github.com/yashhbeniwal</p>
                      </CardContent>
                    </Card>
                  </a>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <p className="text-muted-foreground">
              © {new Date().getFullYear()} Yash Beniwal. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Built with React, Tailwind CSS, and Framer Motion
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
