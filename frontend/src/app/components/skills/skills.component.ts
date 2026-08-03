import { Component } from '@angular/core';

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {
  skillCategories: SkillCategory[] = [
    {
      title: 'Frontend',
      skills: [
        { name: 'Angular', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'JavaScript (ES6+)', level: 88 },
        { name: 'HTML5 & CSS3', level: 95 },
        { name: 'Flutter', level: 85 },
        { name: 'Dart', level: 80 }
      ]
    },
    {
      title: 'Backend & APIs',
      skills: [
        { name: 'Node.js', level: 80 },
        { name: 'Express.js', level: 78 },
        { name: 'MongoDB & SQL', level: 75 },
        { name: 'RESTful APIs', level: 85 },
        { name: 'Firebase', level: 82 }
      ]
    },
    {
      title: 'Tools & Workflows',
      skills: [
        { name: 'Git & GitHub', level: 88 },
        { name: 'Figma (Design)', level: 75 },
        { name: 'Docker & Containers', level: 65 },
        { name: 'Build Tools (NPM)', level: 82 }
      ]
    }
  ];
}
