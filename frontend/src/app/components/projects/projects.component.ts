import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { GithubService, Project } from '../../services/github.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent implements OnInit {
  private githubService = inject(GithubService);

  selectedCategory = signal<string>('All');
  allProjects = signal<Project[]>([]);

  // Dynamically compute the category tags from retrieved projects
  categories = computed(() => {
    const list = this.allProjects();
    const uniqueLangs = Array.from(new Set(list.map(p => p.category)));
    return ['All', ...uniqueLangs];
  });

  // Reactively filter projects by selected category signal
  filteredProjects = computed(() => {
    const category = this.selectedCategory();
    const list = this.allProjects();
    if (category === 'All') {
      return list;
    }
    return list.filter((p) => p.category === category);
  });

  ngOnInit() {
    this.githubService.getProjects().subscribe({
      next: (data) => {
        this.allProjects.set(data);
      },
      error: (err) => {
        console.error('Error retrieving repositories in Projects component', err);
      }
    });
  }

  setFilter(category: string) {
    this.selectedCategory.set(category);
  }
}
