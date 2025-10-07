import { Controller, Get, Render } from '@nestjs/common';

@Controller()
export class AppController {
  // Dynamic route using Handlebars template (views/index.hbs)
  @Get('dynamic')
  @Render('index')
  getDynamic() {
    return {
      name: 'Mayuri Janjalkar',
      description: 'Creative Web Designer & Front-End Developer building modern, responsive, and visually appealing websites.',
      phone: '+91 8262039631',
      location: 'Nagpur, Maharashtra',
      email: 'mayurijanjalkar27@gmail.com',
      linkedin: 'https://linkedin.com/in/mayuri-janjalkar-a56bbb264',
      portfolio: 'https://mayuri-portfolio-showcase.lovable.app',
      skills: [
        { name: 'HTML5', pct: '90%' },
        { name: 'CSS3', pct: '85%' },
        { name: 'JavaScript', pct: '60%' },
        { name: 'Figma', pct: '95%' },
      ],
      experience: [
        { role: 'Full Stack Development Intern', org: 'Probuz Technologies', period: 'Jan 2025 – Jul 2025' },
        { role: 'Power BI Intern', org: 'TopDataWorks', period: 'Aug 2025' }
      ]
    };
  }

  // Redirect root to static index.html for the static option
  @Get()
  root() {
    return { status: 302, url: '/index.html' } as any;
  }
}
